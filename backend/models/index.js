const sequelize = require('../config/database');
const User = require('./User');
const Expense = require('./Expense');
const Budget = require('./Budget');

// Define associations
User.hasMany(Expense, {
  foreignKey: 'userId',
  as: 'expenses',
  onDelete: 'CASCADE'
});

Expense.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user'
});

User.hasMany(Budget, {
  foreignKey: 'userId',
  as: 'budgets',
  onDelete: 'CASCADE'
});

Budget.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user'
});

module.exports = {
  sequelize,
  User,
  Expense,
  Budget
};
