const expenseService = require('./expenseService');
const budgetService = require('./budgetService');
const { Expense } = require('../models');
const { Op } = require('sequelize');

/**
 * DashboardService - Aggregates data from ExpenseService and BudgetService
 */
class DashboardService {
  /**
   * Get dashboard data for a user in a specific month
   * @param {number} userId - User ID
   * @param {string} month - Month in YYYY-MM format
   * @returns {Promise<Object>} Dashboard data including monthly total, budget info, category totals, and recent expenses
   */
  async getDashboardData(userId, month) {
    // Fetch monthly total expenses
    const monthlyTotal = await expenseService.getMonthlyTotal(userId, month);
    
    // Fetch budget data
    const budget = await budgetService.getBudgetByMonth(userId, month);
    let budgetInfo = null;
    
    if (budget) {
      const budgetAmount = parseFloat(budget.amount);
      const remaining = budgetAmount - monthlyTotal;
      const exceeded = monthlyTotal > budgetAmount;
      
      budgetInfo = {
        amount: budgetAmount,
        used: monthlyTotal,
        remaining: remaining,
        exceeded: exceeded
      };
    }
    
    // Fetch category-wise totals
    const categoryTotals = await expenseService.getCategoryTotals(userId, month);
    
    // Fetch 5 most recent expenses
    const recentExpenses = await this.getRecentExpenses(userId, month, 5);
    
    return {
      monthlyTotal,
      budget: budgetInfo,
      categoryTotals,
      recentExpenses
    };
  }

  /**
   * Get recent expenses for a user in a specific month
   * @param {number} userId - User ID
   * @param {string} month - Month in YYYY-MM format
   * @param {number} limit - Number of expenses to fetch
   * @returns {Promise<Array>} Array of recent expenses
   */
  async getRecentExpenses(userId, month, limit = 5) {
    const [year, monthNum] = month.split('-');
    const startDate = new Date(year, monthNum - 1, 1);
    const endDate = new Date(year, monthNum, 0);
    
    const expenses = await Expense.findAll({
      where: {
        userId,
        date: {
          [Op.between]: [startDate, endDate]
        }
      },
      order: [['date', 'DESC'], ['createdAt', 'DESC']],
      limit: limit,
      attributes: ['id', 'amount', 'category', 'date', 'notes']
    });
    
    return expenses;
  }
}

module.exports = new DashboardService();
