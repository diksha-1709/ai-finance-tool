const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Budget = sequelize.define('Budget', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'user_id',
    references: {
      model: 'users',
      key: 'id'
    },
    onDelete: 'CASCADE'
  },
  month: {
    type: DataTypes.STRING(7),
    allowNull: false,
    validate: {
      is: {
        args: /^\d{4}-\d{2}$/,
        msg: 'Month must be in YYYY-MM format'
      }
    }
  },
  amount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    validate: {
      min: {
        args: [0.01],
        msg: 'Amount must be greater than 0'
      }
    }
  }
}, {
  tableName: 'budgets',
  timestamps: true,
  underscored: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  indexes: [
    {
      name: 'idx_budgets_user_month',
      fields: ['user_id', 'month']
    },
    {
      name: 'unique_user_month',
      unique: true,
      fields: ['user_id', 'month']
    }
  ]
});

module.exports = Budget;
