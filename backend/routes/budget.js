const express = require('express');
const router = express.Router();
const budgetService = require('../services/budgetService');
const expenseService = require('../services/expenseService');
const { authenticateJWT } = require('../middleware/auth');
const { validateBudget } = require('../middleware/validation');
const { createLimiter } = require('../middleware/rateLimiter');

/**
 * POST /api/budget
 * Create a new budget
 */
router.post('/', authenticateJWT, createLimiter, validateBudget, async (req, res, next) => {
  try {
    const { month, amount } = req.body;
    const userId = req.user.id;
    
    // Validate month format
    if (!month || !/^\d{4}-\d{2}$/.test(month)) {
      return res.status(400).json({
        error: {
          message: 'Month is required in YYYY-MM format',
          code: 'INVALID_MONTH_FORMAT',
          details: {}
        }
      });
    }
    
    const budget = await budgetService.createBudget(userId, month, amount);
    
    res.status(201).json({
      id: budget.id,
      userId: budget.userId,
      month: budget.month,
      amount: parseFloat(budget.amount),
      createdAt: budget.createdAt
    });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/budget?month=YYYY-MM
 * Get budget by month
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
    
    const budget = await budgetService.getBudgetByMonth(userId, month);
    
    if (!budget) {
      return res.status(200).json({
        budget: null,
        totalExpenses: 0,
        remaining: null,
        exceeded: false
      });
    }
    
    const totalExpenses = await expenseService.getMonthlyTotal(userId, month);
    const remaining = parseFloat(budget.amount) - totalExpenses;
    const exceeded = totalExpenses > parseFloat(budget.amount);
    
    res.status(200).json({
      budget: {
        id: budget.id,
        month: budget.month,
        amount: parseFloat(budget.amount)
      },
      totalExpenses: parseFloat(totalExpenses),
      remaining: parseFloat(remaining.toFixed(2)),
      exceeded
    });
  } catch (error) {
    next(error);
  }
});

/**
 * PUT /api/budget/:id
 * Update a budget
 */
router.put('/:id', authenticateJWT, validateBudget, async (req, res, next) => {
  try {
    const userId = req.user.id;
    const budgetId = parseInt(req.params.id);
    const { amount } = req.body;
    
    if (isNaN(budgetId)) {
      return res.status(400).json({
        error: {
          message: 'Invalid budget ID',
          code: 'INVALID_ID',
          details: {}
        }
      });
    }
    
    const budget = await budgetService.updateBudget(userId, budgetId, amount);
    
    res.status(200).json({
      id: budget.id,
      userId: budget.userId,
      month: budget.month,
      amount: parseFloat(budget.amount),
      updatedAt: budget.updatedAt
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
