/**
 * Mock API for testing frontend without backend
 * This simulates the backend API responses
 */

// Mock data storage
let mockExpenses = [
  {
    id: 1,
    amount: 45.50,
    category: 'Food',
    date: '2024-01-15',
    notes: 'Lunch at restaurant',
    userId: 1
  },
  {
    id: 2,
    amount: 120.00,
    category: 'Bills',
    date: '2024-01-10',
    notes: 'Internet bill',
    userId: 1
  },
  {
    id: 3,
    amount: 30.00,
    category: 'Travel',
    date: '2024-01-12',
    notes: 'Taxi to work',
    userId: 1
  }
];

let mockBudget = {
  id: 1,
  month: '2024-01',
  amount: 1000,
  userId: 1
};

const mockUser = {
  id: 1,
  email: 'test@example.com'
};

const mockToken = 'mock-jwt-token-12345';

// Helper to simulate API delay
const delay = (ms = 300) => new Promise(resolve => setTimeout(resolve, ms));

// Helper to get current month in YYYY-MM format
const getCurrentMonth = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
};

export const mockApi = {
  // Authentication
  login: async (email, password) => {
    await delay();
    if (password.length < 8) {
      throw new Error('Password must be at least 8 characters');
    }
    return {
      token: mockToken,
      user: { ...mockUser, email }
    };
  },

  register: async (email, password) => {
    await delay();
    if (password.length < 8) {
      throw new Error('Password must be at least 8 characters');
    }
    if (!email.includes('@')) {
      throw new Error('Invalid email format');
    }
    return {
      token: mockToken,
      user: { ...mockUser, email }
    };
  },

  // Expenses
  getExpenses: async (month) => {
    await delay();
    const targetMonth = month || getCurrentMonth();
    return mockExpenses.filter(e => e.date.startsWith(targetMonth));
  },

  createExpense: async (expenseData) => {
    await delay();
    const newExpense = {
      ...expenseData,
      id: Date.now(),
      userId: 1,
      amount: parseFloat(expenseData.amount)
    };
    mockExpenses.push(newExpense);
    return newExpense;
  },

  updateExpense: async (id, expenseData) => {
    await delay();
    const index = mockExpenses.findIndex(e => e.id === parseInt(id));
    if (index === -1) {
      throw new Error('Expense not found');
    }
    mockExpenses[index] = {
      ...mockExpenses[index],
      ...expenseData,
      id: parseInt(id),
      amount: parseFloat(expenseData.amount)
    };
    return mockExpenses[index];
  },

  deleteExpense: async (id) => {
    await delay();
    const index = mockExpenses.findIndex(e => e.id === parseInt(id));
    if (index === -1) {
      throw new Error('Expense not found');
    }
    mockExpenses.splice(index, 1);
    return { message: 'Expense deleted successfully' };
  },

  // Budget
  getBudget: async (month) => {
    await delay();
    const targetMonth = month || getCurrentMonth();
    if (mockBudget && mockBudget.month === targetMonth) {
      return mockBudget;
    }
    return null;
  },

  createBudget: async (budgetData) => {
    await delay();
    mockBudget = {
      ...budgetData,
      id: mockBudget ? mockBudget.id : 1,
      userId: 1,
      amount: parseFloat(budgetData.amount)
    };
    return mockBudget;
  },

  updateBudget: async (id, budgetData) => {
    await delay();
    mockBudget = {
      ...mockBudget,
      ...budgetData,
      id: parseInt(id),
      amount: parseFloat(budgetData.amount)
    };
    return mockBudget;
  },

  // Dashboard
  getDashboard: async (month) => {
    await delay();
    const targetMonth = month || getCurrentMonth();
    
    // Filter expenses for the month
    const monthExpenses = mockExpenses.filter(e => e.date.startsWith(targetMonth));
    
    // Calculate totals
    const totalExpenses = monthExpenses.reduce((sum, e) => sum + parseFloat(e.amount), 0);
    
    // Calculate category totals
    const categoryTotals = {};
    monthExpenses.forEach(e => {
      categoryTotals[e.category] = (categoryTotals[e.category] || 0) + parseFloat(e.amount);
    });
    
    // Get budget for the month
    const budget = (mockBudget && mockBudget.month === targetMonth) ? mockBudget.amount : 0;
    const remaining = budget - totalExpenses;
    const budgetExceeded = budget > 0 && totalExpenses > budget;
    
    // Get recent expenses (last 5)
    const recentExpenses = [...monthExpenses]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5);
    
    return {
      totalExpenses: parseFloat(totalExpenses.toFixed(2)),
      budget: parseFloat(budget.toFixed(2)),
      remaining: parseFloat(remaining.toFixed(2)),
      budgetExceeded,
      categoryTotals,
      recentExpenses
    };
  }
};

// Export flag to indicate mock mode
// Set to true to always use mock mode (no backend needed)
export const MOCK_MODE = true;
