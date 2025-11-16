const { Budget } = require('../models');
const expenseService = require('./expenseService');

/**
 * BudgetService - Handles all budget-related business logic
 */
class BudgetService {
  /**
   * Create a new budget
   * @param {number} userId - User ID
   * @param {string} month - Month in YYYY-MM format
   * @param {number} amount - Budget amount
   * @returns {Promise<Object>} Created budget
   */
  async createBudget(userId, month, amount) {
    // Check if budget already exists for this user and month
    const existingBudget = await Budget.findOne({
      where: {
        userId,
        month
      }
    });
    
    if (existingBudget) {
      const error = new Error('Budget already exists for this month');
      error.status = 409;
      error.code = 'BUDGET_ALREADY_EXISTS';
      throw error;
    }
    
    const budget = await Budget.create({
      userId,
      month,
      amount
    });
    
    return budget;
  }

  /**
   * Get budget by month for a user
   * @param {number} userId - User ID
   * @param {string} month - Month in YYYY-MM format
   * @returns {Promise<Object|null>} Budget or null if not found
   */
  async getBudgetByMonth(userId, month) {
    const budget = await Budget.findOne({
      where: {
        userId,
        month
      }
    });
    
    return budget;
  }

  /**
   * Update a budget
   * @param {number} userId - User ID
   * @param {number} budgetId - Budget ID
   * @param {number} amount - New budget amount
   * @returns {Promise<Object>} Updated budget
   */
  async updateBudget(userId, budgetId, amount) {
    const budget = await Budget.findByPk(budgetId);
    
    if (!budget) {
      const error = new Error('Budget not found');
      error.status = 404;
      error.code = 'BUDGET_NOT_FOUND';
      throw error;
    }
    
    // Verify ownership
    if (budget.userId !== userId) {
      const error = new Error('You do not have permission to update this budget');
      error.status = 403;
      error.code = 'FORBIDDEN';
      throw error;
    }
    
    // Update budget
    await budget.update({ amount });
    
    return budget;
  }

  /**
   * Get remaining budget for a user in a month
   * @param {number} userId - User ID
   * @param {string} month - Month in YYYY-MM format
   * @returns {Promise<number>} Remaining budget (can be negative)
   */
  async getRemainingBudget(userId, month) {
    const budget = await this.getBudgetByMonth(userId, month);
    
    if (!budget) {
      return null;
    }
    
    const totalExpenses = await expenseService.getMonthlyTotal(userId, month);
    const remaining = parseFloat(budget.amount) - totalExpenses;
    
    return remaining;
  }

  /**
   * Check if budget is exceeded for a user in a month
   * @param {number} userId - User ID
   * @param {string} month - Month in YYYY-MM format
   * @returns {Promise<boolean>} True if expenses exceed budget
   */
  async checkBudgetExceeded(userId, month) {
    const budget = await this.getBudgetByMonth(userId, month);
    
    if (!budget) {
      return false;
    }
    
    const totalExpenses = await expenseService.getMonthlyTotal(userId, month);
    
    return totalExpenses > parseFloat(budget.amount);
  }
}

module.exports = new BudgetService();
