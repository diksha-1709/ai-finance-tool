# Implementation Plan

- [x] 1. Initialize project structure and dependencies





  - Create backend directory with Express.js setup
  - Create frontend directory with React setup using Create React App or Vite
  - Install backend dependencies: express, sequelize, pg, bcrypt, jsonwebtoken, express-validator, cors, dotenv
  - Install frontend dependencies: react-router-dom, axios, chart.js, react-chartjs-2
  - Set up environment configuration files for both backend and frontend
  - Create basic folder structure: routes, services, models, middleware for backend; components, services, contexts for frontend
  - _Requirements: 1.1, 2.1, 3.1, 11.1_

- [x] 2. Set up database and core models





  - Configure PostgreSQL connection using Sequelize
  - Create User model with email and password fields
  - Create Expense model with userId, amount, category, date, and notes fields
  - Create Budget model with userId, month, and amount fields
  - Define model associations (User hasMany Expenses, User hasMany Budgets)
  - Create database migrations for all tables with proper indexes
  - _Requirements: 1.1, 3.1, 7.1_

- [ ]* 2.1 Create database seed data for development
  - Write seed files with sample users, expenses, and budgets for testing
  - _Requirements: 1.1, 3.1, 7.1_

- [ ] 3. Implement authentication system









  - Create AuthService with register, login, and token generation methods
  - Implement password hashing using bcrypt with 10 salt rounds
  - Implement JWT token generation and verification
  - Create authentication middleware to validate JWT tokens
  - Create POST /api/auth/register route with email validation and password requirements
  - Create POST /api/auth/login route with credential validation
  - Implement input validation middleware for registration and login
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 2.1, 2.2, 2.3_

- [ ]* 3.1 Write unit tests for AuthService
  - Test password hashing and verification
  - Test JWT token generation and validation
  - Test registration with duplicate email handling
  - _Requirements: 1.1, 1.2, 2.1, 2.2_

- [ ]* 3.2 Write integration tests for auth endpoints
  - Test registration endpoint with valid and invalid data
  - Test login endpoint with correct and incorrect credentials
  - _Requirements: 1.1, 1.2, 2.1, 2.2_


- [x] 4. Implement expense management backend




  - Create ExpenseService with CRUD methods and aggregation functions
  - Implement createExpense method with validation for amount, category, date, and notes
  - Implement getExpensesByMonth method with filtering and sorting
  - Implement updateExpense method with ownership verification
  - Implement deleteExpense method with ownership verification
  - Implement getMonthlyTotal and getCategoryTotals helper methods
  - Create POST /api/expenses route with authentication and validation middleware
  - Create GET /api/expenses route with month query parameter support
  - Create PUT /api/expenses/:id route with ownership check
  - Create DELETE /api/expenses/:id route with ownership check
  - Implement expense validation middleware for amount (positive number), category (enum), date (valid format), and notes (max 500 chars)
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 4.1, 4.2, 4.3, 4.4, 5.1, 5.2, 5.3, 6.1, 6.2, 6.3, 6.4_

- [ ]* 4.1 Write unit tests for ExpenseService
  - Test expense creation with valid and invalid data
  - Test monthly total calculation
  - Test category totals aggregation
  - Test ownership verification logic
  - _Requirements: 3.1, 4.1, 6.3, 6.4_

- [ ]* 4.2 Write integration tests for expense endpoints
  - Test creating expense with authentication
  - Test retrieving expenses by month
  - Test updating and deleting expenses with ownership checks
  - _Requirements: 3.1, 4.1, 5.1, 6.1_

- [x] 5. Implement budget management backend





  - Create BudgetService with CRUD methods and budget calculation functions
  - Implement createBudget method with validation and uniqueness check for userId and month
  - Implement getBudgetByMonth method
  - Implement updateBudget method with ownership verification
  - Implement getRemainingBudget method that calculates budget minus total expenses
  - Implement checkBudgetExceeded method that returns true when expenses exceed budget
  - Create POST /api/budget route with authentication and validation middleware
  - Create GET /api/budget route with month query parameter
  - Create PUT /api/budget/:id route with ownership check
  - Implement budget validation middleware for amount (positive number) and month format (YYYY-MM)
  - Handle duplicate budget creation with 409 Conflict response
  - _Requirements: 7.1, 7.2, 7.3, 7.4, 8.1, 8.2, 8.3, 8.4, 9.1, 9.2, 9.3, 9.4, 10.1_

- [ ]* 5.1 Write unit tests for BudgetService
  - Test budget creation with duplicate month handling
  - Test remaining budget calculation
  - Test budget exceeded detection
  - _Requirements: 7.1, 9.1, 10.1_

- [ ]* 5.2 Write integration tests for budget endpoints
  - Test creating budget with authentication
  - Test retrieving budget by month
  - Test updating budget
  - Test duplicate budget prevention
  - _Requirements: 7.1, 8.1, 9.1_

- [x] 6. Implement dashboard API endpoint





  - Create DashboardService that aggregates data from ExpenseService and BudgetService
  - Implement getDashboardData method that returns monthly total, budget info, category totals, and recent expenses
  - Create GET /api/dashboard route with month query parameter and authentication
  - Fetch monthly total expenses using ExpenseService
  - Fetch budget data and calculate used vs remaining using BudgetService
  - Fetch category-wise totals using ExpenseService
  - Fetch 5 most recent expenses sorted by date descending
  - Include budget exceeded flag in response
  - _Requirements: 9.1, 9.2, 10.1, 11.1, 11.2, 11.3, 11.4, 12.1_

- [ ]* 6.1 Write integration tests for dashboard endpoint
  - Test dashboard data aggregation
  - Test with and without budget set
  - Test with various expense scenarios
  - _Requirements: 11.1, 11.2, 11.3, 11.4_

- [x] 7. Implement global error handling and middleware





  - Create global error handler middleware that formats error responses
  - Implement error response format with message, code, and details
  - Add error logging for debugging
  - Configure CORS middleware to allow frontend domain
  - Add request logging middleware
  - Implement rate limiting for API endpoints
  - _Requirements: All requirements (error handling support)_

- [x] 8. Set up frontend project structure and routing





  - Create React app with routing configuration
  - Set up React Router with routes for login, register, dashboard, expenses, and budget pages
  - Create AuthContext for managing authentication state
  - Implement useAuth hook for accessing auth methods
  - Create PrivateRoute component that redirects to login if not authenticated
  - Create API service module with axios instance configured with base URL and token interceptor
  - Create Layout component with navigation structure
  - _Requirements: 2.3, 13.2, 14.2_

- [x] 9. Implement authentication UI components





  - Create LoginPage component with email and password form fields
  - Create RegisterPage component with email and password form fields
  - Implement form validation for email format and password length (min 8 characters)
  - Connect login form to POST /api/auth/login endpoint
  - Connect register form to POST /api/auth/register endpoint
  - Store JWT token in localStorage or sessionStorage upon successful login
  - Implement logout functionality that clears token and redirects to login
  - Display error messages for failed authentication attempts
  - Add loading states during API calls
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 2.1, 2.2, 2.3_

- [ ]* 9.1 Implement Google OAuth login button (optional)
  - Add Google OAuth button to login page
  - Configure Google OAuth strategy in backend
  - Create POST /api/auth/google endpoint
  - _Requirements: 2.4_

- [x] 10. Implement expense management UI components





  - Create ExpenseForm component with fields for amount, category dropdown, date picker, and notes textarea
  - Implement form validation for required fields and amount (positive number)
  - Create ExpenseList component that displays expenses in a table or card layout
  - Create ExpenseItem component with edit and delete action buttons
  - Implement month selector component for filtering expenses
  - Connect ExpenseForm to POST /api/expenses for creating new expenses
  - Connect ExpenseForm to PUT /api/expenses/:id for updating expenses
  - Implement delete functionality with confirmation dialog connected to DELETE /api/expenses/:id
  - Fetch and display expenses using GET /api/expenses with month parameter
  - Display monthly total and category totals
  - Show loading spinner during API calls
  - Display error messages for failed operations
  - Update expense list in real-time after create, update, or delete operations
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 4.1, 4.2, 4.3, 4.4, 5.1, 5.2, 5.3, 6.1, 6.2, 6.3, 6.4, 13.2_

- [x] 11. Implement budget management UI components




  - Create BudgetForm component with fields for month and amount
  - Implement form validation for amount (positive number) and month format
  - Create BudgetDisplay component showing budget amount and remaining budget
  - Connect BudgetForm to POST /api/budget for creating budget
  - Connect BudgetForm to PUT /api/budget/:id for updating budget
  - Fetch budget data using GET /api/budget with month parameter
  - Display remaining budget with visual indicator (positive in green, negative in red)
  - Handle case when no budget is set for the month
  - Show loading and error states
  - _Requirements: 7.1, 7.2, 7.3, 7.4, 8.1, 8.2, 8.3, 8.4, 9.1, 9.2, 9.3, 9.4_

- [x] 12. Implement dashboard UI with metrics and visualizations



  - Create Dashboard component as main container
  - Create MetricsCard component for displaying individual metrics
  - Display monthly total expenses in a card using data from GET /api/dashboard
  - Display budget used and remaining amounts in a card with visual gauge or progress bar

  - Create BudgetWarning component that displays when budget is exceeded
  - Show budget warning banner when exceeded flag is true
  - Create RecentExpensesList component displaying 5 most recent expenses
  - Display category-wise spending chart using Chart.js
  - Implement chart type selection logic: use Pie chart when categories <= 6, Bar chart when > 6
  - Configure Chart.js with responsive sizing and interactive tooltips
  - Use predefined color scheme for expense categories
  - Handle empty state when no expenses exist with call-to-action message
  - Fetch all dashboard data from GET /api/dashboard endpoint
  - Add month selector to view different months
  - Implement auto-refresh of dashboard data after expense or budget changes
  - _Requirements: 9.1, 9.2, 10.1, 10.2, 10.3, 10.4, 11.1, 11.2, 11.3, 11.4, 12.1, 12.2, 12.3, 12.4, 12.5_

- [x] 13. Implement responsive design and styling





  - Apply CSS framework (Tailwind CSS or CSS modules) to all components
  - Implement card-based layout for dashboard metrics
  - Create responsive grid layout that stacks on mobile (< 640px)
  - Style forms to be mobile-friendly with full-width inputs on small screens
  - Ensure buttons are touch-friendly with minimum 44x44px size
  - Implement responsive navigation with hamburger menu on mobile
  - Optimize chart sizing for mobile devices
  - Test and adjust layouts for tablet (640px-1024px) and desktop (> 1024px) breakpoints
  - Ensure consistent visual styling across all pages
  - Implement loading spinners and error message styling
  - Style budget warning with prominent color and icon
  - _Requirements: 13.1, 13.2, 13.3, 13.4, 14.1, 14.2, 14.3, 14.4_


- [x] 15. Connect frontend and backend with proper error handling


  - Configure axios interceptors to attach JWT token to all requests
  - Implement automatic token refresh or re-login on 401 errors
  - Add request/response interceptors for error handling
  - Implement retry logic for failed network requests
  - Display user-friendly error messages from API responses
  - Handle validation errors and display them inline with form fields
  - Implement toast notifications for operation success/failure
  - Test all API integrations end-to-end
  - _Requirements: All requirements (integration support)_

- [ ]* 16. Perform end-to-end testing and bug fixes
  - Test complete user registration and login flow
  - Test expense CRUD operations across all scenarios
  - Test budget CRUD operations
  - Test dashboard data accuracy with various data combinations
  - Test chart rendering with different numbers of categories
  - Test budget warning display when exceeded
  - Test mobile responsiveness on various devices
  - Test cross-browser compatibility (Chrome, Firefox, Safari, Edge)
  - Fix any bugs discovered during testing
  - _Requirements: All requirements_



- [x] 17. Set up deployment configuration


  - Create production environment configuration files
  - Set up database migrations for production
  - Configure CORS for production frontend URL
  - Set up HTTPS configuration
  - Create deployment scripts for backend and frontend
  - Document environment variables needed for deployment
  - Create README with setup and deployment instructions
  - _Requirements: All requirements (deployment support)_
