/** Anonymous browser scopes: bearer capability, not user authentication. */
const { randomBytes, createHmac, timingSafeEqual } = require("node:crypto");
const COOKIE_NAME = "spendlog_browser";
const COOKIE_MAX_AGE = 180 * 24 * 60 * 60;
function getSecret() {
  const secret = process.env.ANON_OWNER_SECRET;
  if (!secret || secret.length < 32 || secret.includes("REPLACE_WITH_"))
    throw new Error(
      "ANON_OWNER_SECRET must be a stable random secret of at least 32 characters.",
    );
  return secret;
}
function parseCookie(header, name = COOKIE_NAME) {
  if (typeof header !== "string") return null;
  for (const part of header.split(";")) {
    const at = part.indexOf("=");
    if (at !== -1 && part.slice(0, at).trim() === name)
      return part.slice(at + 1).trim();
  }
  return null;
}
function ownerFromToken(token, secret = getSecret()) {
  if (typeof token !== "string" || !/^[a-f0-9]{64}$/.test(token)) return null;
  return createHmac("sha256", secret)
    .update("spendlog-owner-v1:")
    .update(token)
    .digest("hex");
}
function issueCookie(res, token, isProduction) {
  const secure = isProduction ? "; Secure" : "";
  res.setHeader(
    "Set-Cookie",
    `${COOKIE_NAME}=${token}; Max-Age=${COOKIE_MAX_AGE}; Path=/api/v1; HttpOnly; SameSite=Lax${secure}`,
  );
}
function anonymousSession(req, res, next) {
  try {
    const secret = getSecret();
    let token = parseCookie(req.headers.cookie);
    if (!ownerFromToken(token, secret)) {
      token = randomBytes(32).toString("hex");
      issueCookie(res, token, process.env.NODE_ENV === "production");
    }
    req.ownerKey = ownerFromToken(token, secret);
    next();
  } catch (e) {
    next(e);
  }
}
/**
 * Protect cookie-authenticated writes against cross-origin browser requests.
 * On Render, the proxy's upstream Host header may not equal the public URL.
 * PUBLIC_ORIGIN is the explicit canonical browser origin (scheme + host).
 * No wildcard, suffix matching, or client-provided proxy headers are trusted.
 */
function configuredOrigin() {
  const raw = process.env.PUBLIC_ORIGIN;
  if (!raw) return null;
  let url;
  try {
    url = new URL(raw);
  } catch {
    throw new Error("PUBLIC_ORIGIN must be an absolute http(s) origin URL.");
  }
  if (
    !["http:", "https:"].includes(url.protocol) ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash
  ) {
    throw new Error(
      "PUBLIC_ORIGIN must contain only scheme and hostname (and optional port).",
    );
  }
  if (process.env.NODE_ENV === "production" && url.protocol !== "https:") {
    throw new Error("PUBLIC_ORIGIN must use HTTPS in production.");
  }
  return url.origin;
}
function sameOriginWrites(req, res, next) {
  if (!["POST", "PATCH", "PUT", "DELETE"].includes(req.method)) return next();
  const origin = req.headers.origin;
  if (!origin) return next(); // Non-browser API clients; no browser cookies to attach automatically.
  let incoming;
  try {
    incoming = new URL(origin);
    if (
      incoming.origin !== origin ||
      !["https:", "http:"].includes(incoming.protocol)
    )
      throw new Error("invalid");
  } catch {
    return res
      .status(403)
      .json({
        error: {
          code: "INVALID_ORIGIN",
          message: "Request origin not allowed.",
        },
      });
  }
  let expected;
  try {
    expected = configuredOrigin();
    if (!expected) {
      // Development fallback for localhost, when no public origin is configured.
      const scheme = process.env.NODE_ENV === "production" ? "https:" : "http:";
      const host = req.get("host");
      expected = new URL(`${scheme}//${host}`).origin;
    }
  } catch (err) {
    return next(err);
  }
  if (incoming.origin !== expected) {
    return res
      .status(403)
      .json({
        error: {
          code: "INVALID_ORIGIN",
          message: "Request origin not allowed.",
        },
      });
  }
  next();
}
module.exports = {
  anonymousSession,
  sameOriginWrites,
  ownerFromToken,
  parseCookie,
  issueCookie,
  COOKIE_NAME,
  getSecret,
  configuredOrigin,
};
