const express = require("express");
const e = require("../controllers/expenses");
const r = require("../controllers/reports");
const router = express.Router();
const {
  anonymousSession,
  sameOriginWrites,
} = require("../middleware/anonymousSession");
router.get("/health", (req, res) =>
  res.json({ status: "ok", service: "SpendLog", version: "1.0.0" }),
);
router.use(
  ["/session", "/expenses", "/expenses/:id", "/reports"],
  sameOriginWrites,
  anonymousSession,
);
router.get("/session", (req, res) =>
  res.json({ status: "ok", scope: "browser" }),
);
router.get("/expenses", e.list);
router.post("/expenses", e.create);
router.get("/expenses/:id", e.get);
router.patch("/expenses/:id", e.update);
router.delete("/expenses/:id", e.remove);
router.get("/reports", r.report);
module.exports = router;
