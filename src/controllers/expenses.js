const mongoose = require("mongoose");
const Expense = require("../models/Expense");
const { validateExpense } = require("../utils/validators");
const { fail } = require("../middleware/error");
const fields = "date description category amount createdAt updatedAt";
function safe(e) {
  return {
    id: String(e._id),
    date: e.date,
    description: e.description,
    category: e.category,
    amount: e.amount,
    createdAt: e.createdAt,
    updatedAt: e.updatedAt,
  };
}
function checkID(req, res) {
  if (!mongoose.isObjectIdOrHexString(req.params.id)) {
    fail(res, 400, "INVALID_ID", "Invalid expense ID.");
    return false;
  }
  return true;
}
async function list(req, res, next) {
  try {
    const category = req.query.category;
    const { CATEGORIES } = require("../utils/constants");
    if (category && !CATEGORIES.includes(category))
      return fail(res, 400, "INVALID_CATEGORY", "Invalid category filter.");
    const sort = req.query.sort || "newest";
    if (!["newest", "oldest", "highest", "lowest"].includes(sort))
      return fail(res, 400, "INVALID_SORT", "Invalid sort option.");
    const search = String(req.query.search || "").trim();
    if (search.length > 120)
      return fail(res, 400, "INVALID_SEARCH", "Search text is too long.");
    const page = Number(req.query.page || 1),
      limit = Number(req.query.limit || 10);
    if (
      !Number.isSafeInteger(page) ||
      page < 1 ||
      page > 100000 ||
      !Number.isSafeInteger(limit) ||
      limit < 1 ||
      limit > 10
    )
      return fail(res, 400, "INVALID_PAGE", "Invalid page or limit.");

    const query = { ownerKey: req.ownerKey };
    if (category) query.category = category;
    if (search) {
      const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      query.$or = [
        { description: { $regex: escaped, $options: "i" } },
        { category: { $regex: escaped, $options: "i" } },
      ];
    }
    const orders = {
      newest: { date: -1, _id: -1 },
      oldest: { date: 1, _id: 1 },
      highest: { amount: -1, _id: -1 },
      lowest: { amount: 1, _id: 1 },
    };
    const [docs, count] = await Promise.all([
      Expense.find(query)
        .select(fields)
        .sort(orders[sort])
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Expense.countDocuments(query),
    ]);
    res.json({
      data: docs.map(safe),
      pagination: {
        page,
        limit,
        total: count,
        pages: Math.ceil(count / limit),
      },
    });
  } catch (err) {
    next(err);
  }
}
async function get(req, res, next) {
  try {
    if (!checkID(req, res)) return;
    const e = await Expense.findOne({
      _id: req.params.id,
      ownerKey: req.ownerKey,
    })
      .select(fields)
      .lean();
    if (!e) return fail(res, 404, "NOT_FOUND", "Expense not found.");
    res.json({ data: safe(e) });
  } catch (err) {
    next(err);
  }
}
async function create(req, res, next) {
  try {
    const parsed = validateExpense(req.body);
    if (parsed.error) return fail(res, 400, "VALIDATION_ERROR", parsed.error);
    const e = await Expense.create({ ...parsed.value, ownerKey: req.ownerKey });
    res.status(201).json({ data: safe(e) });
  } catch (err) {
    next(err);
  }
}
async function update(req, res, next) {
  try {
    if (!checkID(req, res)) return;
    const parsed = validateExpense(req.body, true);
    if (parsed.error) return fail(res, 400, "VALIDATION_ERROR", parsed.error);
    const e = await Expense.findOneAndUpdate(
      { _id: req.params.id, ownerKey: req.ownerKey },
      { $set: parsed.value },
      { new: true, runValidators: true },
    ).lean();
    if (!e) return fail(res, 404, "NOT_FOUND", "Expense not found.");
    res.json({ data: safe(e) });
  } catch (err) {
    next(err);
  }
}
async function remove(req, res, next) {
  try {
    if (!checkID(req, res)) return;
    const e = await Expense.findOneAndDelete({
      _id: req.params.id,
      ownerKey: req.ownerKey,
    });
    if (!e) return fail(res, 404, "NOT_FOUND", "Expense not found.");
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
module.exports = { list, get, create, update, remove };
