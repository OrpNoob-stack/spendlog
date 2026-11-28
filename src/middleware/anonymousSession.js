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
/** Reject cross-origin browser writes. Cookie uses SameSite, too. */
function sameOriginWrites(req, res, next) {
  if (!["POST", "PATCH", "PUT", "DELETE"].includes(req.method)) return next();
  const origin = req.headers.origin;
  // Browsers send Origin for JSON fetch writes. Allow non-browser requests for API testing.
  if (!origin) return next();
  let provided;
  try {
    provided = new URL(origin);
  } catch {
    return res.status(403).json({
      error: {
        code: "INVALID_ORIGIN",
        message: "Request origin not allowed.",
      },
    });
  }
  if (
    !["https:", "http:"].includes(provided.protocol) ||
    provided.host !== req.get("host")
  ) {
    return res.status(403).json({
      error: {
        code: "INVALID_ORIGIN",
        message: "Request origin not allowed.",
      },
    });
  }
  // On Render the browser uses HTTPS while the internal upstream may be HTTP.
  const expectedScheme =
    process.env.NODE_ENV === "production" ? "https:" : "http:";
  if (provided.protocol !== expectedScheme)
    return res.status(403).json({
      error: {
        code: "INVALID_ORIGIN",
        message: "Request origin not allowed.",
      },
    });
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
};
