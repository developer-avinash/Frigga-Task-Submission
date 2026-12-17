const Transaction = require("../models/Transaction");
const { CATEGORIES } = require("../models/Transaction");

const isValidDate = (value) => {
  const d = new Date(value);
  return !Number.isNaN(d.getTime());
};

const buildFilter = (query) => {
  const filter = {};
  const { type, category, from, to, search, month } = query;

  if (type) {
    if (!["income", "expense"].includes(type)) {
      const err = new Error("Type must be income or expense");
      err.statusCode = 400;
      throw err;
    }
    filter.type = type;
  }

  if (category) {
    if (!CATEGORIES.includes(category)) {
      const err = new Error("Invalid category filter");
      err.statusCode = 400;
      throw err;
    }
    filter.category = category;
  }

  // Month filter takes precedence for the summary/dashboard convenience (format: YYYY-MM)
  if (month) {
    const match = /^\d{4}-\d{2}$/.test(month);
    if (!match) {
      const err = new Error("Month must be in YYYY-MM format");
      err.statusCode = 400;
      throw err;
    }
    const [year, m] = month.split("-").map(Number);
    const start = new Date(Date.UTC(year, m - 1, 1, 0, 0, 0, 0));
    const end = new Date(Date.UTC(year, m, 1, 0, 0, 0, 0));
    filter.date = { $gte: start, $lt: end };
  } else if (from || to) {
    filter.date = {};
    if (from) {
      if (!isValidDate(from)) {
        const err = new Error("Invalid 'from' date");
        err.statusCode = 400;
        throw err;
      }
      filter.date.$gte = new Date(from);
    }
    if (to) {
      if (!isValidDate(to)) {
        const err = new Error("Invalid 'to' date");
        err.statusCode = 400;
        throw err;
      }
      // include the whole 'to' day when only a date is provided
      const toDate = new Date(to);
      if (/^\d{4}-\d{2}-\d{2}$/.test(to)) {
        toDate.setUTCHours(23, 59, 59, 999);
      }
      filter.date.$lte = toDate;
    }
  }

  if (search) {
    const safe = String(search).trim().slice(0, 100);
    if (safe) {
      filter.$or = [
        { note: { $regex: safe, $options: "i" } },
        { category: { $regex: safe, $options: "i" } },
      ];
    }
  }

  return filter;
};

const parsePayload = (body, { partial = false } = {}) => {
  const payload = {};
  const { type, amount, category, date, note } = body;

  if (!partial || type !== undefined) {
    if (type === undefined || type === null || String(type).trim() === "") {
      if (!partial) throw Object.assign(new Error("Type is required"), { statusCode: 400 });
    } else {
      const normalizedType = String(type).toLowerCase().trim();
      if (!["income", "expense"].includes(normalizedType)) {
        throw Object.assign(new Error("Type must be income or expense"), { statusCode: 400 });
      }
      payload.type = normalizedType;
    }
  }

  if (!partial || amount !== undefined) {
    if (amount === undefined || amount === null || amount === "") {
      if (!partial) throw Object.assign(new Error("Amount is required"), { statusCode: 400 });
    } else {
      const num = Number(amount);
      if (!Number.isFinite(num) || num <= 0) {
        throw Object.assign(new Error("Amount must be a number greater than 0"), { statusCode: 400 });
      }
      // round to 2 decimals to avoid float drift
      payload.amount = Math.round(num * 100) / 100;
    }
  }

  if (!partial || category !== undefined) {
    if (category === undefined || category === null || String(category).trim() === "") {
      if (!partial) throw Object.assign(new Error("Category is required"), { statusCode: 400 });
    } else {
      const cat = String(category).trim();
      if (!CATEGORIES.includes(cat)) {
        throw Object.assign(new Error("Invalid category"), { statusCode: 400 });
      }
      payload.category = cat;
    }
  }

  if (!partial || date !== undefined) {
    if (date === undefined || date === null || String(date).trim() === "") {
      if (!partial) throw Object.assign(new Error("Date is required"), { statusCode: 400 });
    } else {
      if (!isValidDate(date)) {
        throw Object.assign(new Error("Invalid date"), { statusCode: 400 });
      }
      payload.date = new Date(date);
    }
  }

  if (note !== undefined) {
    const noteStr = String(note);
    if (noteStr.length > 200) {
      throw Object.assign(new Error("Note cannot exceed 200 characters"), { statusCode: 400 });
    }
    payload.note = noteStr.trim();
  } else if (!partial) {
    payload.note = "";
  }

  return payload;
};

const getTransactions = async (req, res, next) => {
  try {
    const filter = buildFilter(req.query);
    const transactions = await Transaction.find(filter).sort({ date: -1, createdAt: -1 });
    res.status(200).json({
      success: true,
      count: transactions.length,
      data: transactions,
    });
  } catch (error) {
    next(error);
  }
};

const getTransactionById = async (req, res, next) => {
  try {
    const transaction = await Transaction.findById(req.params.id);
    if (!transaction) {
      return res.status(404).json({ success: false, message: "Transaction not found" });
    }
    res.status(200).json({ success: true, data: transaction });
  } catch (error) {
    next(error);
  }
};

const createTransaction = async (req, res, next) => {
  try {
    const payload = parsePayload(req.body);
    const transaction = await Transaction.create(payload);
    res.status(201).json({
      success: true,
      message: "Transaction created successfully",
      data: transaction,
    });
  } catch (error) {
    next(error);
  }
};

const updateTransaction = async (req, res, next) => {
  try {
    const payload = parsePayload(req.body);
    const transaction = await Transaction.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true,
    });
    if (!transaction) {
      return res.status(404).json({ success: false, message: "Transaction not found" });
    }
    res.status(200).json({
      success: true,
      message: "Transaction updated successfully",
      data: transaction,
    });
  } catch (error) {
    next(error);
  }
};

const deleteTransaction = async (req, res, next) => {
  try {
    const transaction = await Transaction.findByIdAndDelete(req.params.id);
    if (!transaction) {
      return res.status(404).json({ success: false, message: "Transaction not found" });
    }
    res.status(200).json({
      success: true,
      message: "Transaction deleted successfully",
      data: transaction,
    });
  } catch (error) {
    next(error);
  }
};

const getSummary = async (req, res, next) => {
  try {
    const filter = buildFilter(req.query);
    const result = await Transaction.aggregate([
      { $match: filter },
      {
        $group: {
          _id: "$type",
          total: { $sum: "$amount" },
        },
      },
    ]);

    let totalIncome = 0;
    let totalExpense = 0;
    for (const row of result) {
      if (row._id === "income") totalIncome = row.total;
      if (row._id === "expense") totalExpense = row.total;
    }

    // round to 2 decimals
    totalIncome = Math.round(totalIncome * 100) / 100;
    totalExpense = Math.round(totalExpense * 100) / 100;
    const balance = Math.round((totalIncome - totalExpense) * 100) / 100;

    res.status(200).json({
      success: true,
      data: { totalIncome, totalExpense, balance },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTransactions,
  getTransactionById,
  createTransaction,
  updateTransaction,
  deleteTransaction,
  getSummary,
};
