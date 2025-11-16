const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Expense = sequelize.define('Expense', {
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
  amount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    validate: {
      min: {
        args: [0.01],
        msg: 'Amount must be greater than 0'
      }
    }
  },
  category: {
    type: DataTypes.ENUM('Food', 'Travel', 'Bills', 'Shopping', 'Health', 'Others'),
    allowNull: false
  },
  date: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true,
    validate: {
      len: {
        args: [0, 500],
        msg: 'Notes must not exceed 500 characters'
      }
    }
  }
}, {
  tableName: 'expenses',
  timestamps: true,
  underscored: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  indexes: [
    {
      name: 'idx_expenses_user_date',
      fields: ['user_id', 'date']
    },
    {
      name: 'idx_expenses_user_category',
      fields: ['user_id', 'category']
    }
  ]
});

module.exports = Expense;
