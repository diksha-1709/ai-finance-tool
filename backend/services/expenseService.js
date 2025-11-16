const { Expense } = require('../models');
const { Op } = require('sequelize');
const sequelize = require('../config/database');

/**
 * ExpenseService - Handles all expense-related business logic
 */
class ExpenseService {
  /**
   * Create a new expense
   * @param {number} userId - User ID
   * @param {Object} expenseData - Expense data (amount, category, date, notes)
   * @returns {Promise<Object>} Created expense
   */
  async createExpense(userId, expenseData) {
    const { amount, category, date, notes } = expenseData;
    
    const expense = await Expense.create({
      userId,
      amount,
      category,
      date,
      notes: notes || null
    });
    
    return expense;
  }

  /**
   * Get expenses by month for a user
   * @param {number} userId - User ID
   * @param {string} month - Month in YYYY-MM format
   * @returns {Promise<Array>} Array of expenses
   */
  async getExpensesByMonth(userId, month) {
    // Parse month to get start and end dates
    const [year, monthNum] = month.split('-');
    const startDate = new Date(year, monthNum - 1, 1);
    const endDate = new Date(year, monthNum, 0); // Last day of month
    
    const expenses = await Expense.findAll({
      where: {
        userId,
        date: {
          [Op.between]: [startDate, endDate]
        }
      },
      order: [['date', 'DESC'], ['createdAt', 'DESC']]
    });
    
    return expenses;
  }

  /**
   * Update an expense
   * @param {number} userId - User ID
   * @param {number} expenseId - Expense ID
   * @param {Object} expenseData - Updated expense data
   * @returns {Promise<Object>} Updated expense
   */
  async updateExpense(userId, expenseId, expenseData) {
    const expense = await Expense.findByPk(expenseId);
    
    if (!expense) {
      const error = new Error('Expense not found');
      error.status = 404;
      error.code = 'EXPENSE_NOT_FOUND';
      throw error;
    }
    
    // Verify ownership
    if (expense.userId !== userId) {
      const error = new Error('You do not have permission to update this expense');
      error.status = 403;
      error.code = 'FORBIDDEN';
      throw error;
    }
    
    // Update expense
    const { amount, category, date, notes } = expenseData;
    await expense.update({
      amount: amount !== undefined ? amount : expense.amount,
      category: category !== undefined ? category : expense.category,
      date: date !== undefined ? date : expense.date,
      notes: notes !== undefined ? notes : expense.notes
    });
    
    return expense;
  }

  /**
   * Delete an expense
   * @param {number} userId - User ID
   * @param {number} expenseId - Expense ID
   * @returns {Promise<void>}
   */
  async deleteExpense(userId, expenseId) {
    const expense = await Expense.findByPk(expenseId);
    
    if (!expense) {
      const error = new Error('Expense not found');
      error.status = 404;
      error.code = 'EXPENSE_NOT_FOUND';
      throw error;
    }
    
    // Verify ownership
    if (expense.userId !== userId) {
      const error = new Error('You do not have permission to delete this expense');
      error.status = 403;
      error.code = 'FORBIDDEN';
      throw error;
    }
    
    await expense.destroy();
  }

  /**
   * Get monthly total expenses for a user
   * @param {number} userId - User ID
   * @param {string} month - Month in YYYY-MM format
   * @returns {Promise<number>} Total expenses
   */
  async getMonthlyTotal(userId, month) {
    const [year, monthNum] = month.split('-');
    const startDate = new Date(year, monthNum - 1, 1);
    const endDate = new Date(year, monthNum, 0);
    
    const result = await Expense.sum('amount', {
      where: {
        userId,
        date: {
          [Op.between]: [startDate, endDate]
        }
      }
    });
    
    return result || 0;
  }

  /**
   * Get category-wise totals for a user in a month
   * @param {number} userId - User ID
   * @param {string} month - Month in YYYY-MM format
   * @returns {Promise<Object>} Category totals
   */
  async getCategoryTotals(userId, month) {
    const [year, monthNum] = month.split('-');
    const startDate = new Date(year, monthNum - 1, 1);
    const endDate = new Date(year, monthNum, 0);
    
    const results = await Expense.findAll({
      attributes: [
        'category',
        [sequelize.fn('SUM', sequelize.col('amount')), 'total']
      ],
      where: {
        userId,
        date: {
          [Op.between]: [startDate, endDate]
        }
      },
      group: ['category'],
      raw: true
    });
    
    // Convert array to object
    const categoryTotals = {};
    results.forEach(result => {
      categoryTotals[result.category] = parseFloat(result.total);
    });
    
    return categoryTotals;
  }
}

module.exports = new ExpenseService();
