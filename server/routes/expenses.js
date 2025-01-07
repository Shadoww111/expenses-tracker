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

// PUT /api/expenses/:id
router.put("/:id", async (req, res) => {
  try {
    const expense = await Expense.findOne({
      where: { id: req.params.id, userId: req.user.id },
    });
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
    const expense = await Expense.findOne({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!expense) return res.status(404).json({ message: "Expense not found" });

    await expense.destroy();
    res.json({ message: "Expense deleted" });
  } catch (error) {
    console.error("Delete expense error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
