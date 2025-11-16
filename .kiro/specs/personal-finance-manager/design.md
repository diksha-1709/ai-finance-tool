# Design Document: Personal Finance Manager

## Overview

The Personal Finance Manager is a full-stack web application built with a modern architecture separating frontend and backend concerns. The system uses a RESTful API backend with JWT-based authentication and a responsive React frontend with Chart.js for data visualization.

### Technology Stack

**Backend:**
- Node.js with Express.js framework
- PostgreSQL database with Sequelize ORM
- JWT for authentication
- bcrypt for password hashing
- Passport.js for authentication strategies (local and Google OAuth)

**Frontend:**
- React with functional components and hooks
- React Router for navigation
- Axios for API communication
- Chart.js with react-chartjs-2 for visualizations
- CSS modules or Tailwind CSS for styling
- Context API for state management

## Architecture

### System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         Frontend (React)                     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │  Auth Pages  │  │  Dashboard   │  │ Expense/Budget│      │
│  │              │  │              │  │    Forms      │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│           │                │                  │              │
│           └────────────────┴──────────────────┘              │
│                            │                                 │
│                    ┌───────▼────────┐                        │
│                    │  API Service   │                        │
│                    │  (Axios)       │                        │
│                    └───────┬────────┘                        │
└────────────────────────────┼──────────────────────────────────┘
                             │ HTTP/REST
                             │
┌────────────────────────────▼──────────────────────────────────┐
│                    Backend (Express.js)                        │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐       │
│  │Auth Routes   │  │Expense Routes│  │Budget Routes │       │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘       │
│         │                  │                  │               │
│  ┌──────▼──────────────────▼──────────────────▼───────┐      │
│  │           Middleware Layer                         │      │
│  │  (Authentication, Validation, Error Handling)      │      │
│  └──────┬──────────────────┬──────────────────┬───────┘      │
│         │                  │                  │               │
│  ┌──────▼───────┐  ┌──────▼───────┐  ┌──────▼───────┐       │
│  │Auth Service  │  │Expense Service│  │Budget Service│       │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘       │
│         │                  │                  │               │
│  ┌──────▼──────────────────▼──────────────────▼───────┐      │
│  │              Data Access Layer                     │      │
│  │         (Sequelize Models & Repositories)          │      │
│  └──────┬──────────────────┬──────────────────┬───────┘      │
└─────────┼──────────────────┼──────────────────┼───────────────┘
          │                  │                  │
┌─────────▼──────────────────▼──────────────────▼───────────────┐
│                    PostgreSQL Database                         │
│         ┌────────┐    ┌─────────┐    ┌─────────┐             │
│         │ users  │    │expenses │    │ budgets │             │
│         └────────┘    └─────────┘    └─────────┘             │
└────────────────────────────────────────────────────────────────┘
```

### Design Patterns

- **MVC Pattern**: Separation of routes (controllers), services (business logic), and models (data)
- **Repository Pattern**: Data access abstraction through Sequelize models
- **Middleware Chain**: Request processing pipeline for authentication, validation, and error handling
- **Component-Based UI**: Reusable React components with single responsibility

## Components and Interfaces

### Backend Components

#### 1. Authentication Module

**Routes:**
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/google` - Google OAuth callback (optional)

**AuthService:**
```javascript
class AuthService {
  async register(email, password)
  async login(email, password)
  async verifyToken(token)
  generateToken(userId)
}
```

**Middleware:**
- `authenticateJWT`: Validates JWT token and attaches user to request
- `validateRegistration`: Validates registration input
- `validateLogin`: Validates login input

#### 2. Expense Module

**Routes:**
- `POST /api/expenses` - Create expense
- `GET /api/expenses?month=YYYY-MM` - Get expenses by month
- `PUT /api/expenses/:id` - Update expense
- `DELETE /api/expenses/:id` - Delete expense

**ExpenseService:**
```javascript
class ExpenseService {
  async createExpense(userId, expenseData)
  async getExpensesByMonth(userId, month)
  async updateExpense(userId, expenseId, expenseData)
  async deleteExpense(userId, expenseId)
  async getMonthlyTotal(userId, month)
  async getCategoryTotals(userId, month)
}
```

**Middleware:**
- `validateExpense`: Validates expense input data
- `checkExpenseOwnership`: Ensures user owns the expense

#### 3. Budget Module

**Routes:**
- `POST /api/budget` - Create budget
- `GET /api/budget?month=YYYY-MM` - Get budget by month
- `PUT /api/budget/:id` - Update budget

**BudgetService:**
```javascript
class BudgetService {
  async createBudget(userId, month, amount)
  async getBudgetByMonth(userId, month)
  async updateBudget(userId, budgetId, amount)
  async getRemainingBudget(userId, month)
  async checkBudgetExceeded(userId, month)
}
```

**Middleware:**
- `validateBudget`: Validates budget input data
- `checkBudgetOwnership`: Ensures user owns the budget

#### 4. Dashboard Module

**Routes:**
- `GET /api/dashboard?month=YYYY-MM` - Get dashboard data

**DashboardService:**
```javascript
class DashboardService {
  async getDashboardData(userId, month) {
    // Returns aggregated data:
    // - Monthly total expenses
    // - Budget used vs remaining
    // - Category-wise totals
    // - Recent 5 expenses
    // - Budget exceeded flag
  }
}
```

### Frontend Components

#### 1. Authentication Components

**Components:**
- `LoginPage`: Login form with email/password fields
- `RegisterPage`: Registration form
- `GoogleLoginButton`: Google OAuth button (optional)
- `PrivateRoute`: Route wrapper for authenticated pages

**State Management:**
- `AuthContext`: Stores user authentication state and token
- `useAuth` hook: Provides authentication methods

#### 2. Dashboard Components

**Components:**
- `Dashboard`: Main container component
- `MetricsCard`: Reusable card for displaying metrics
- `BudgetGauge`: Visual representation of budget usage
- `CategoryChart`: Bar/Pie chart for category breakdown
- `RecentExpensesList`: List of recent 5 expenses
- `BudgetWarning`: Warning banner when budget exceeded

#### 3. Expense Management Components

**Components:**
- `ExpenseForm`: Form for creating/editing expenses
- `ExpenseList`: List view of all expenses
- `ExpenseItem`: Individual expense row with edit/delete actions
- `CategorySelector`: Dropdown for category selection
- `DatePicker`: Date input component
- `MonthSelector`: Month filter component

#### 4. Budget Management Components

**Components:**
- `BudgetForm`: Form for setting/editing budget
- `BudgetDisplay`: Shows current budget and remaining amount

#### 5. Shared Components

**Components:**
- `Layout`: Main layout wrapper with navigation
- `Navigation`: Top navigation bar
- `LoadingSpinner`: Loading indicator
- `ErrorMessage`: Error display component
- `ConfirmDialog`: Confirmation modal for delete actions

## Data Models

### Database Schema

#### Users Table
```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Sequelize Model:**
```javascript
User {
  id: INTEGER (PK, Auto-increment)
  email: STRING (Unique, Not Null, Validated)
  password: STRING (Not Null, Hashed)
  createdAt: DATE
  updatedAt: DATE
  
  // Associations
  hasMany: Expense
  hasMany: Budget
}
```

#### Expenses Table
```sql
CREATE TABLE expenses (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  amount DECIMAL(10, 2) NOT NULL,
  category VARCHAR(50) NOT NULL,
  date DATE NOT NULL,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_expenses_user_date ON expenses(user_id, date);
CREATE INDEX idx_expenses_user_category ON expenses(user_id, category);
```

**Sequelize Model:**
```javascript
Expense {
  id: INTEGER (PK, Auto-increment)
  userId: INTEGER (FK to User, Not Null)
  amount: DECIMAL(10, 2) (Not Null, Min: 0.01)
  category: ENUM('Food', 'Travel', 'Bills', 'Shopping', 'Health', 'Others') (Not Null)
  date: DATEONLY (Not Null)
  notes: TEXT (Max: 500 chars)
  createdAt: DATE
  updatedAt: DATE
  
  // Associations
  belongsTo: User
}
```

#### Budgets Table
```sql
CREATE TABLE budgets (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  month VARCHAR(7) NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id, month)
);

CREATE INDEX idx_budgets_user_month ON budgets(user_id, month);
```

**Sequelize Model:**
```javascript
Budget {
  id: INTEGER (PK, Auto-increment)
  userId: INTEGER (FK to User, Not Null)
  month: STRING (Format: YYYY-MM, Not Null)
  amount: DECIMAL(10, 2) (Not Null, Min: 0.01)
  createdAt: DATE
  updatedAt: DATE
  
  // Associations
  belongsTo: User
  
  // Unique constraint on (userId, month)
}
```

### API Request/Response Formats

#### Authentication

**POST /api/auth/register**
```json
Request:
{
  "email": "user@example.com",
  "password": "securepassword123"
}

Response (201):
{
  "message": "User registered successfully",
  "userId": 1
}
```

**POST /api/auth/login**
```json
Request:
{
  "email": "user@example.com",
  "password": "securepassword123"
}

Response (200):
{
  "token": "jwt.token.here",
  "user": {
    "id": 1,
    "email": "user@example.com"
  }
}
```

#### Expenses

**POST /api/expenses**
```json
Request:
{
  "amount": 45.50,
  "category": "Food",
  "date": "2025-11-15",
  "notes": "Lunch at restaurant"
}

Response (201):
{
  "id": 1,
  "userId": 1,
  "amount": 45.50,
  "category": "Food",
  "date": "2025-11-15",
  "notes": "Lunch at restaurant",
  "createdAt": "2025-11-15T10:30:00Z"
}
```

**GET /api/expenses?month=2025-11**
```json
Response (200):
{
  "expenses": [
    {
      "id": 1,
      "amount": 45.50,
      "category": "Food",
      "date": "2025-11-15",
      "notes": "Lunch at restaurant",
      "createdAt": "2025-11-15T10:30:00Z"
    }
  ],
  "monthlyTotal": 45.50,
  "categoryTotals": {
    "Food": 45.50
  }
}
```

#### Budget

**POST /api/budget**
```json
Request:
{
  "month": "2025-11",
  "amount": 2000.00
}

Response (201):
{
  "id": 1,
  "userId": 1,
  "month": "2025-11",
  "amount": 2000.00,
  "createdAt": "2025-11-01T10:00:00Z"
}
```

**GET /api/budget?month=2025-11**
```json
Response (200):
{
  "budget": {
    "id": 1,
    "month": "2025-11",
    "amount": 2000.00
  },
  "totalExpenses": 450.00,
  "remaining": 1550.00,
  "exceeded": false
}
```

#### Dashboard

**GET /api/dashboard?month=2025-11**
```json
Response (200):
{
  "monthlyTotal": 450.00,
  "budget": {
    "amount": 2000.00,
    "used": 450.00,
    "remaining": 1550.00,
    "exceeded": false
  },
  "categoryTotals": {
    "Food": 200.00,
    "Travel": 150.00,
    "Bills": 100.00
  },
  "recentExpenses": [
    {
      "id": 5,
      "amount": 45.50,
      "category": "Food",
      "date": "2025-11-15",
      "notes": "Lunch"
    }
  ]
}
```

## Error Handling

### Backend Error Handling

**Error Response Format:**
```json
{
  "error": {
    "message": "Human-readable error message",
    "code": "ERROR_CODE",
    "details": {}
  }
}
```

**Error Types:**
- `400 Bad Request`: Validation errors, invalid input
- `401 Unauthorized`: Missing or invalid authentication token
- `403 Forbidden`: User doesn't own the resource
- `404 Not Found`: Resource doesn't exist
- `409 Conflict`: Duplicate resource (e.g., budget already exists for month)
- `500 Internal Server Error`: Unexpected server errors

**Global Error Middleware:**
```javascript
errorHandler(err, req, res, next) {
  // Log error
  // Determine error type
  // Send appropriate response
  // Hide sensitive information in production
}
```

**Validation Errors:**
- Use express-validator for input validation
- Return detailed validation errors with field names
- Sanitize inputs to prevent injection attacks

### Frontend Error Handling

**Error Handling Strategy:**
- Display user-friendly error messages
- Show validation errors inline with form fields
- Use toast notifications for operation results
- Implement error boundaries for React components
- Retry logic for network failures
- Graceful degradation when API is unavailable

**Error States:**
- Loading state during API calls
- Empty state when no data exists
- Error state with retry option
- Offline state detection

## Testing Strategy

### Backend Testing

**Unit Tests:**
- Service layer methods (AuthService, ExpenseService, BudgetService)
- Utility functions (token generation, password hashing)
- Validation middleware
- Test framework: Jest

**Integration Tests:**
- API endpoint testing with supertest
- Database operations with test database
- Authentication flow
- CRUD operations for expenses and budgets

**Test Coverage Goals:**
- Service layer: 80%+
- Routes: 70%+
- Critical paths: 100%

### Frontend Testing

**Unit Tests:**
- Component rendering
- User interactions (form submissions, button clicks)
- State management logic
- Utility functions
- Test framework: Jest + React Testing Library

**Integration Tests:**
- API service integration
- Authentication flow
- Form validation
- Chart rendering

**E2E Tests (Optional):**
- Complete user workflows
- Test framework: Cypress or Playwright

### Manual Testing Checklist

- [ ] User registration and login
- [ ] Expense CRUD operations
- [ ] Budget CRUD operations
- [ ] Dashboard data accuracy
- [ ] Chart rendering with various data sets
- [ ] Budget warning display
- [ ] Mobile responsiveness
- [ ] Cross-browser compatibility
- [ ] Error handling and validation messages

## Security Considerations

### Authentication & Authorization

- JWT tokens with expiration (24 hours recommended)
- Secure password hashing with bcrypt (10+ salt rounds)
- HTTPS only in production
- HTTP-only cookies for token storage (alternative to localStorage)
- CORS configuration to allow only frontend domain

### Input Validation

- Server-side validation for all inputs
- SQL injection prevention via Sequelize parameterized queries
- XSS prevention via input sanitization
- CSRF protection for state-changing operations

### Data Protection

- User can only access their own data
- Ownership checks on all resource operations
- Database foreign key constraints with CASCADE delete
- Environment variables for sensitive configuration

## Deployment Considerations

### Environment Configuration

**Backend (.env):**
```
NODE_ENV=production
PORT=5000
DATABASE_URL=postgresql://user:pass@host:5432/dbname
JWT_SECRET=random-secret-key
GOOGLE_CLIENT_ID=optional
GOOGLE_CLIENT_SECRET=optional
FRONTEND_URL=https://frontend-domain.com
```

**Frontend (.env):**
```
REACT_APP_API_URL=https://api-domain.com
REACT_APP_GOOGLE_CLIENT_ID=optional
```

### Database Migrations

- Use Sequelize migrations for schema changes
- Seed data for development/testing
- Backup strategy for production database

### Performance Optimization

- Database indexing on frequently queried fields
- API response caching for dashboard data
- Lazy loading for React components
- Code splitting for frontend bundles
- Compression middleware for API responses
- CDN for static assets

## Chart Implementation Details

### Chart.js Configuration

**Category-wise Spending Chart:**
- Use Pie Chart when categories <= 6
- Use Bar Chart when categories > 6
- Color scheme: Predefined colors for each category
- Interactive tooltips showing amount and percentage
- Responsive sizing for mobile devices

**Chart Data Structure:**
```javascript
{
  labels: ['Food', 'Travel', 'Bills'],
  datasets: [{
    data: [200, 150, 100],
    backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56']
  }]
}
```

**Empty State:**
- Display message when no expenses exist
- Provide call-to-action to add first expense

## Mobile Responsiveness

### Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

### Mobile Optimizations

- Stack cards vertically on mobile
- Full-width forms on mobile
- Touch-friendly buttons (min 44x44px)
- Simplified navigation (hamburger menu)
- Optimized chart sizes for small screens
- Swipe gestures for expense list actions (optional)

## Future Enhancements (Out of Scope)

- Recurring expenses
- Multiple currency support
- Export data to CSV/PDF
- Expense receipt uploads
- Spending trends over multiple months
- Budget recommendations based on spending patterns
- Shared budgets for families
- Push notifications for budget alerts
