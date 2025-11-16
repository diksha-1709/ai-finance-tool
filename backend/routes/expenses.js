const express = require('express');
const router = express.Router();
const expenseService = require('../services/expenseService');
const { authenticateJWT } = require('../middleware/auth');
const { validateExpense } = require('../middleware/validation');
const { createLimiter } = require('../middleware/rateLimiter');

/**
 * POST /api/expenses
 * Create a new expense
 */
router.post('/', authenticateJWT, createLimiter, validateExpense, async (req, res, next) => {
  try {
    const { amount, category, date, notes } = req.body;
    const userId = req.user.id;
    
    const expense = await expenseService.createExpense(userId, {
      amount,
      category,
      date,
      notes
    });
    
    res.status(201).json({
      id: expense.id,
      userId: expense.userId,
      amount: parseFloat(expense.amount),
      category: expense.category,
      date: expense.date,
      notes: expense.notes,
      createdAt: expense.createdAt
    });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/expenses?month=YYYY-MM
 * Get expenses by month
 */
router.get('/', authenticateJWT, async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { month } = req.query;
    
    // Validate month format
    if (!month || !/^\d{4}-\d{2}$/.test(month)) {
      return res.status(400).json({
        error: {
          message: 'Month parameter is required in YYYY-MM format',
          code: 'INVALID_MONTH_FORMAT',
          details: {}
        }
      });
    }
    
    const expenses = await expenseService.getExpensesByMonth(userId, month);
    const monthlyTotal = await expenseService.getMonthlyTotal(userId, month);
    const categoryTotals = await expenseService.getCategoryTotals(userId, month);
    
    res.status(200).json({
      expenses: expenses.map(expense => ({
        id: expense.id,
        amount: parseFloat(expense.amount),
        category: expense.category,
        date: expense.date,
        notes: expense.notes,
        createdAt: expense.createdAt
      })),
      monthlyTotal: parseFloat(monthlyTotal),
      categoryTotals
    });
  } catch (error) {
    next(error);
  }
});

/**
 * PUT /api/expenses/:id
 * Update an expense
 */
router.put('/:id', authenticateJWT, validateExpense, async (req, res, next) => {
  try {
    const userId = req.user.id;
    const expenseId = parseInt(req.params.id);
    const { amount, category, date, notes } = req.body;
    
    if (isNaN(expenseId)) {
      return res.status(400).json({
        error: {
          message: 'Invalid expense ID',
          code: 'INVALID_ID',
          details: {}
        }
      });
    }
    
    const expense = await expenseService.updateExpense(userId, expenseId, {
      amount,
      category,
      date,
      notes
    });
    
    res.status(200).json({
      id: expense.id,
      userId: expense.userId,
      amount: parseFloat(expense.amount),
      category: expense.category,
      date: expense.date,
      notes: expense.notes,
      updatedAt: expense.updatedAt
    });
  } catch (error) {
    next(error);
  }
});

/**
 * DELETE /api/expenses/:id
 * Delete an expense
 */
router.delete('/:id', authenticateJWT, async (req, res, next) => {
  try {
    const userId = req.user.id;
    const expenseId = parseInt(req.params.id);
    
    if (isNaN(expenseId)) {
      return res.status(400).json({
        error: {
          message: 'Invalid expense ID',
          code: 'INVALID_ID',
          details: {}
        }
      });
    }
    
    await expenseService.deleteExpense(userId, expenseId);
    
    res.status(200).json({
      message: 'Expense deleted successfully'
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
