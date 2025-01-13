const express = require("express");
const { body, query, validationResult } = require("express-validator");
const { Op } = require("sequelize");
const Expense = require("../models/Expense");
const auth = require("../middleware/auth");

const router = express.Router();
router.use(auth);

// GET /api/expenses
router.get("/", async (req, res) => {
  try {
    const { category, startDate, endDate, sort, order, page, limit } = req.query;

    const where = { userId: req.user.id };
    if (category) where.category = category;
    if (startDate && endDate) {
      where.date = { [Op.between]: [startDate, endDate] };
    } else if (startDate) {
      where.date = { [Op.gte]: startDate };
    } else if (endDate) {
      where.date = { [Op.lte]: endDate };
    }

    const pageNum = parseInt(page) || 1;
    const pageSize = parseInt(limit) || 20;
    const offset = (pageNum - 1) * pageSize;

    const { count, rows } = await Expense.findAndCountAll({
      where,
      order: [[sort || "date", order || "DESC"]],
      limit: pageSize,
      offset,
    });

    res.json({
      expenses: rows,
      pagination: { total: count, page: pageNum, totalPages: Math.ceil(count / pageSize), limit: pageSize },
    });
  } catch (error) {
    console.error("Get expenses error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/expenses
router.post(
  "/",
  [
    body("title").trim().isLength({ min: 1, max: 100 }),
    body("amount").isFloat({ min: 0.01 }),
    body("category").isIn(["food","transport","entertainment","shopping","bills","health","education","travel","other"]),
    body("date").optional().isDate(),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

      const { title, amount, category, date, notes } = req.body;
      const expense = await Expense.create({ title, amount, category, date: date || new Date(), notes, userId: req.user.id });
      res.status(201).json(expense);
    } catch (error) {
      console.error("Create expense error:", error);
      res.status(500).json({ message: "Server error" });
    }
  }
);

// PUT /api/expenses/:id
router.put("/:id", async (req, res) => {
  try {
    const expense = await Expense.findOne({ where: { id: req.params.id, userId: req.user.id } });
    if (!expense) return res.status(404).json({ message: "Expense not found" });

    const { title, amount, category, date, notes } = req.body;
    await expense.update({
      title: title || expense.title,
      amount: amount || expense.amount,
      category: category || expense.category,
      date: date || expense.date,
      notes: notes !== undefined ? notes : expense.notes,
    });
    res.json(expense);
  } catch (error) {
    console.error("Update expense error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE /api/expenses/:id
router.delete("/:id", async (req, res) => {
  try {
    const expense = await Expense.findOne({ where: { id: req.params.id, userId: req.user.id } });
    if (!expense) return res.status(404).json({ message: "Expense not found" });
    await expense.destroy();
    res.json({ message: "Expense deleted" });
  } catch (error) {
    console.error("Delete expense error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;

// GET /api/expenses/stats
const { sequelize } = require("../config/db");

router.get("/stats", async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    const where = { userId: req.user.id };
    if (startDate && endDate) where.date = { [Op.between]: [startDate, endDate] };

    const totalResult = await Expense.findOne({
      where,
      attributes: [
        [sequelize.fn("SUM", sequelize.col("amount")), "total"],
        [sequelize.fn("COUNT", sequelize.col("id")), "count"],
        [sequelize.fn("AVG", sequelize.col("amount")), "average"],
      ],
      raw: true,
    });

    const byCategory = await Expense.findAll({
      where,
      attributes: ["category", [sequelize.fn("SUM", sequelize.col("amount")), "total"], [sequelize.fn("COUNT", sequelize.col("id")), "count"]],
      group: ["category"],
      order: [[sequelize.fn("SUM", sequelize.col("amount")), "DESC"]],
      raw: true,
    });

    const monthly = await Expense.findAll({
      where: { userId: req.user.id, date: { [Op.gte]: new Date(new Date().setMonth(new Date().getMonth() - 12)) } },
      attributes: [
        [sequelize.fn("YEAR", sequelize.col("date")), "year"],
        [sequelize.fn("MONTH", sequelize.col("date")), "month"],
        [sequelize.fn("SUM", sequelize.col("amount")), "total"],
        [sequelize.fn("COUNT", sequelize.col("id")), "count"],
      ],
      group: [sequelize.fn("YEAR", sequelize.col("date")), sequelize.fn("MONTH", sequelize.col("date"))],
      order: [[sequelize.fn("YEAR", sequelize.col("date")), "ASC"], [sequelize.fn("MONTH", sequelize.col("date")), "ASC"]],
      raw: true,
    });

    res.json({
      total: parseFloat(totalResult.total) || 0,
      count: parseInt(totalResult.count) || 0,
      average: parseFloat(totalResult.average) || 0,
      byCategory,
      monthly,
    });
  } catch (error) {
    console.error("Get stats error:", error);
    res.status(500).json({ message: "Server error" });
  }
});
