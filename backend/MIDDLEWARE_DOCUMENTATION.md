# Middleware Documentation

This document describes the middleware components implemented in the Personal Finance Manager backend.

## Overview

The application uses several middleware layers to handle:
- Request logging
- Rate limiting
- Error handling
- CORS configuration
- Authentication
- Input validation

## Middleware Components

### 1. Request Logger (`middleware/requestLogger.js`)

Logs all incoming HTTP requests with timestamp, method, URL, IP address, and response time.

**Features:**
- Logs request start with timestamp
- Logs response completion with status code and duration
- Automatically disabled in test environment

**Usage:**
```javascript
app.use(requestLogger);
```

**Example Output:**
```
[2025-11-16T10:30:00.000Z] POST /api/expenses - IP: ::1
[2025-11-16T10:30:00.123Z] POST /api/expenses - 201 - 123ms
```

### 2. Rate Limiter (`middleware/rateLimiter.js`)

Implements rate limiting to prevent abuse and brute force attacks.

**Available Limiters:**

#### `apiLimiter`
- **Window:** 15 minutes
- **Max Requests:** 100 per IP
- **Applied to:** All `/api/*` routes
- **Purpose:** General API protection

#### `authLimiter`
- **Window:** 15 minutes
- **Max Requests:** 5 per IP
- **Applied to:** `/api/auth/register` and `/api/auth/login`
- **Purpose:** Prevent brute force authentication attacks

#### `createLimiter`
- **Window:** 1 minute
- **Max Requests:** 20 per IP
- **Applied to:** POST endpoints for expenses and budgets
- **Purpose:** Prevent spam and abuse of data creation

**Usage:**
```javascript
// Apply to all API routes
app.use('/api', apiLimiter);

// Apply to specific routes
router.post('/login', authLimiter, validateLogin, loginHandler);
router.post('/expenses', createLimiter, validateExpense, createExpenseHandler);
```

**Error Response:**
```json
{
  "error": {
    "message": "Too many requests from this IP, please try again later",
    "code": "RATE_LIMIT_EXCEEDED",
    "details": {}
  }
}
```

### 3. Error Handler (`middleware/errorHandler.js`)

Provides comprehensive error handling with consistent error response format.

**Components:**

#### `AppError` Class
Custom error class for application-specific errors.

```javascript
const { AppError } = require('./middleware/errorHandler');

// Usage
throw new AppError('Resource not found', 404, 'RESOURCE_NOT_FOUND', { id: 123 });
```

#### `errorLogger`
Logs errors with request context for debugging.

**Logged Information:**
- Timestamp
- HTTP method and URL
- Client IP address
- Error message and code
- Stack trace (development only)

#### `errorHandler`
Global error handler that formats all errors consistently.

**Handles:**
- Sequelize validation errors
- Sequelize unique constraint errors
- Sequelize foreign key errors
- JWT errors (invalid/expired tokens)
- Custom application errors
- Unexpected errors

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

**HTTP Status Codes:**
- `400` - Bad Request (validation errors)
- `401` - Unauthorized (authentication errors)
- `403` - Forbidden (permission errors)
- `404` - Not Found (resource not found)
- `409` - Conflict (duplicate resources)
- `429` - Too Many Requests (rate limit exceeded)
- `500` - Internal Server Error

#### `notFoundHandler`
Handles requests to undefined routes.

**Usage:**
```javascript
// Must be placed after all route definitions
app.use(notFoundHandler);
app.use(errorLogger);
app.use(errorHandler);
```

### 4. Authentication Middleware (`middleware/auth.js`)

Validates JWT tokens and attaches user information to requests.

**Features:**
- Extracts token from Authorization header
- Validates Bearer token format
- Verifies JWT signature and expiration
- Fetches user from database
- Attaches user object to request

**Usage:**
```javascript
const { authenticateJWT } = require('./middleware/auth');

router.get('/expenses', authenticateJWT, getExpensesHandler);
```

**Request Object:**
After successful authentication, `req.user` contains:
```javascript
{
  id: 1,
  email: "user@example.com"
}
```

### 5. Validation Middleware (`middleware/validation.js`)

Validates request data using express-validator.

**Available Validators:**

#### `validateRegistration`
- Email: required, valid format, normalized
- Password: required, minimum 8 characters

#### `validateLogin`
- Email: required, valid format
- Password: required

#### `validateExpense`
- Amount: required, positive number > 0
- Category: required, one of predefined categories
- Date: required, valid date format (YYYY-MM-DD)
- Notes: optional, max 500 characters

#### `validateBudget`
- Amount: required, positive number > 0
- Month: optional, YYYY-MM format

**Usage:**
```javascript
const { validateExpense } = require('./middleware/validation');

router.post('/expenses', authenticateJWT, validateExpense, createExpenseHandler);
```

**Validation Error Response:**
```json
{
  "error": {
    "message": "Validation failed",
    "code": "VALIDATION_ERROR",
    "details": [
      {
        "field": "amount",
        "message": "Amount must be a positive number greater than 0",
        "value": -10
      }
    ]
  }
}
```

## Middleware Order

The order of middleware is critical. Here's the correct order in `server.js`:

```javascript
// 1. Request logging (first to log all requests)
app.use(requestLogger);

// 2. CORS configuration
app.use(cors({ ... }));

// 3. Body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 4. Rate limiting
app.use('/api', apiLimiter);

// 5. Routes
app.use('/api/auth', authRoutes);
app.use('/api/expenses', expenseRoutes);
// ... other routes

// 6. 404 handler (after all routes)
app.use(notFoundHandler);

// 7. Error logging
app.use(errorLogger);

// 8. Error handler (must be last)
app.use(errorHandler);
```

## CORS Configuration

CORS is configured to allow requests from the frontend domain.

**Configuration:**
```javascript
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
```

**Environment Variable:**
Set `FRONTEND_URL` in `.env` file:
```
FRONTEND_URL=https://your-frontend-domain.com
```

## Error Handling Best Practices

### In Route Handlers

Always use try-catch with next():
```javascript
router.post('/expenses', authenticateJWT, async (req, res, next) => {
  try {
    // Your code here
    res.json(result);
  } catch (error) {
    next(error); // Pass error to error handler
  }
});
```

### In Services

Throw errors with proper status and code:
```javascript
if (!expense) {
  const error = new Error('Expense not found');
  error.status = 404;
  error.code = 'EXPENSE_NOT_FOUND';
  throw error;
}
```

### Using AppError Class

```javascript
const { AppError } = require('./middleware/errorHandler');

throw new AppError(
  'Budget already exists for this month',
  409,
  'BUDGET_ALREADY_EXISTS'
);
```

## Testing Middleware

### Manual Testing

1. **Rate Limiting:**
   ```bash
   # Send multiple requests quickly
   for i in {1..10}; do curl http://localhost:5000/api/auth/login; done
   ```

2. **Error Handling:**
   ```bash
   # Test 404
   curl http://localhost:5000/api/nonexistent
   
   # Test validation error
   curl -X POST http://localhost:5000/api/expenses \
     -H "Content-Type: application/json" \
     -d '{"amount": -10}'
   ```

3. **Authentication:**
   ```bash
   # Test without token
   curl http://localhost:5000/api/expenses
   
   # Test with invalid token
   curl http://localhost:5000/api/expenses \
     -H "Authorization: Bearer invalid-token"
   ```

## Security Considerations

1. **Rate Limiting:** Prevents brute force attacks and API abuse
2. **JWT Validation:** Ensures only authenticated users access protected routes
3. **Input Validation:** Prevents injection attacks and invalid data
4. **Error Messages:** Production mode hides sensitive error details
5. **CORS:** Restricts API access to authorized domains only

## Environment Variables

Required environment variables for middleware:

```env
# JWT Configuration
JWT_SECRET=your-secret-key-here

# CORS Configuration
FRONTEND_URL=http://localhost:3000

# Environment
NODE_ENV=development
```

## Troubleshooting

### Rate Limit Issues

If legitimate users are being rate limited:
- Increase the `max` value in rate limiter configuration
- Adjust the `windowMs` duration
- Consider implementing user-based rate limiting instead of IP-based

### CORS Errors

If frontend can't connect:
- Verify `FRONTEND_URL` matches your frontend domain exactly
- Check that `credentials: true` is set if using cookies
- Ensure frontend sends requests with proper headers

### Authentication Errors

If JWT validation fails:
- Verify `JWT_SECRET` is set in environment
- Check token expiration (default: 24 hours)
- Ensure Authorization header format: `Bearer <token>`

## Future Enhancements

Potential improvements:
- User-based rate limiting (instead of IP-based)
- Request ID tracking for distributed logging
- Performance monitoring middleware
- API versioning support
- Request/response compression
- Security headers (helmet.js)
