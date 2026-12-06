const { CATEGORIES } = require("./constants");

function todayManila() {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Manila",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    })
      .formatToParts(new Date())
      .map((x) => [x.type, x.value]),
  );
  return `${parts.year}-${parts.month}-${parts.day}`;
}

function isCalendarDate(s) {
  if (typeof s !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const [y, m, d] = s.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return (
    date.getUTCFullYear() === y &&
    date.getUTCMonth() === m - 1 &&
    date.getUTCDate() === d
  );
}

function validateExpense(body, partial = false) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { error: "Invalid expense input." };
  }
  const allowed = ["date", "description", "category", "amount"];
  const keys = Object.keys(body);
  if (keys.some((k) => !allowed.includes(k))) {
    return { error: "Unexpected expense field." };
  }
  if (!partial && allowed.some((k) => !Object.hasOwn(body, k))) {
    return { error: "Date, description, category, and amount are required." };
  }
  if (partial && keys.length === 0) {
    return { error: "Provide at least one field to update." };
  }

  const value = {};
  if (Object.hasOwn(body, "date")) {
    if (!isCalendarDate(body.date)) {
      return { error: "Enter a valid expense date (YYYY-MM-DD)." };
    }
    if (body.date > todayManila()) {
      return { error: "Expense date cannot be in the future." };
    }
    value.date = body.date;
  }
  if (Object.hasOwn(body, "description")) {
    if (
      typeof body.description !== "string" ||
      body.description.trim().length < 1 ||
      body.description.trim().length > 120
    ) {
      return { error: "Description must be 1–120 characters." };
    }
    value.description = body.description.trim();
  }
  if (Object.hasOwn(body, "category")) {
    if (
      typeof body.category !== "string" ||
      !CATEGORIES.includes(body.category)
    ) {
      return { error: "Choose a valid category." };
    }
    value.category = body.category;
  }
  if (Object.hasOwn(body, "amount")) {
    if (
      typeof body.amount !== "number" ||
      !Number.isSafeInteger(body.amount) ||
      body.amount < 100 ||
      body.amount % 100 !== 0 ||
      body.amount > 9999999900
    ) {
      return { error: "Amount must be a positive whole peso value." };
    }
    value.amount = body.amount;
  }
  return { value };
}

function parseRange(query) {
  const start = query.startDate || null;
  const end = query.endDate || null;
  const maxDate = todayManila();

  if (start !== null && !isCalendarDate(start)) {
    return { error: "Invalid startDate." };
  }
  if (end !== null && !isCalendarDate(end)) {
    return { error: "Invalid endDate." };
  }
  if (start && start > maxDate) {
    return { error: "Start date cannot be in the future." };
  }
  if (end && end > maxDate) {
    return { error: "End date cannot be in the future." };
  }
  if (start && end && start > end) {
    return { error: "Start date cannot be after end date." };
  }
  return { start, end };
}

function buildDateQuery(start, end) {
  if (!start && !end) return {};
  return {
    date: { ...(start ? { $gte: start } : {}), ...(end ? { $lte: end } : {}) },
  };
}

module.exports = {
  todayManila,
  isCalendarDate,
  validateExpense,
  parseRange,
  buildDateQuery,
};
