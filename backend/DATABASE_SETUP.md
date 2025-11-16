# Database Setup Guide

## Prerequisites

- PostgreSQL installed and running
- Database created (e.g., `finance_manager`)

## Configuration

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Update the `DATABASE_URL` in `.env` with your PostgreSQL credentials:
   ```
   DATABASE_URL=postgresql://username:password@localhost:5432/finance_manager
   ```

## Running Migrations

### Option 1: Using Migration Scripts (Recommended for Production)
```bash
npm run migrate
```

This will run all migration files in order and create the tables with proper indexes.

### Option 2: Using Sequelize Sync (Development Only)
```bash
npm run db:sync
```

This will synchronize the models with the database. Use `alter: true` mode in development.

## Database Schema

### Users Table
- `id` (INTEGER, Primary Key, Auto-increment)
- `email` (VARCHAR(255), Unique, Not Null)
- `password` (VARCHAR(255), Not Null)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

### Expenses Table
- `id` (INTEGER, Primary Key, Auto-increment)
- `user_id` (INTEGER, Foreign Key → users.id, CASCADE DELETE)
- `amount` (DECIMAL(10,2), Not Null)
- `category` (ENUM: Food, Travel, Bills, Shopping, Health, Others)
- `date` (DATE, Not Null)
- `notes` (TEXT, Optional, Max 500 chars)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

**Indexes:**
- `idx_expenses_user_date` on (user_id, date)
- `idx_expenses_user_category` on (user_id, category)

### Budgets Table
- `id` (INTEGER, Primary Key, Auto-increment)
- `user_id` (INTEGER, Foreign Key → users.id, CASCADE DELETE)
- `month` (VARCHAR(7), Format: YYYY-MM)
- `amount` (DECIMAL(10,2), Not Null)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

**Indexes:**
- `idx_budgets_user_month` on (user_id, month)
- `unique_user_month` UNIQUE constraint on (user_id, month)

## Model Associations

- User `hasMany` Expenses (one-to-many)
- User `hasMany` Budgets (one-to-many)
- Expense `belongsTo` User
- Budget `belongsTo` User

## Testing the Connection

Start the server to test the database connection:
```bash
npm run dev
```

The server will attempt to authenticate with the database on startup.
