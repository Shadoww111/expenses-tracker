const express = require("express");
const { body, validationResult } = require("express-validator");
const Expense = require("../models/Expense");
const auth = require("../middleware/auth");

const router = express.Router();
router.use(auth);

// GET /api/expenses
router.get("/", async (req, res) => {
  try {
    const expenses = await Expense.findAll({
      where: { userId: req.user.id },
      order: [["date", "DESC"]],
    });
    res.json({ expenses });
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
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

      const { title, amount, category, date, notes } = req.body;
      const expense = await Expense.create({
        title, amount, category,
        date: date || new Date(),
        notes, userId: req.user.id,
      });
      res.status(201).json(expense);
    } catch (error) {
      console.error("Create expense error:", error);
      res.status(500).json({ message: "Server error" });
    }
  }
);

module.exports = router;
