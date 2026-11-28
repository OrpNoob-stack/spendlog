const Expense = require("../models/Expense");
const { parseRange, buildDateQuery } = require("../utils/validators");
const { summarize } = require("../services/reports");
const { fail } = require("../middleware/error");
async function report(req, res, next) {
  try {
    const bounds = parseRange(req.query);
    if (bounds.error) return fail(res, 400, "INVALID_RANGE", bounds.error);
    const q = {
      ownerKey: req.ownerKey,
      ...buildDateQuery(bounds.start, bounds.end),
    };
    const expenses = await Expense.find(q)
      .select("date category amount -_id")
      .lean();
    res.json({
      data: {
        range: { startDate: bounds.start, endDate: bounds.end },
        ...summarize(expenses),
      },
    });
  } catch (err) {
    next(err);
  }
}
module.exports = { report };
