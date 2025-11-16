# Authentication System Implementation

## Overview
This document describes the authentication system implementation for the Personal Finance Manager application.

## Components Implemented

### 1. AuthService (`services/authService.js`)
Core authentication business logic with the following methods:

- **`register(email, password)`**
  - Checks for existing user with the same email
  - Hashes password using bcrypt with 10 salt rounds
  - Creates new user in database
  - Returns user object without password
  - Throws 409 error if email already exists

- **`login(email, password)`**
  - Finds user by email
  - Verifies password using bcrypt.compare()
  - Generates JWT token on successful authentication
  - Returns token and user data (without password)
  - Throws 401 error for invalid credentials

- **`generateToken(userId)`**
  - Creates JWT token with userId payload
  - Sets expiration to 24 hours
  - Uses JWT_SECRET from environment variables

- **`verifyToken(token)`**
  - Verifies JWT token signature and expiration
  - Returns decoded payload
  - Throws 401 error for invalid/expired tokens

### 2. Authentication Middleware (`middleware/auth.js`)

- **`authenticateJWT(req, res, next)`**
  - Extracts token from Authorization header (Bearer format)
  - Verifies token using authService.verifyToken()
  - Fetches user from database
  - Attaches user object to req.user
  - Returns 401 error for missing/invalid tokens

### 3. Validation Middleware (`middleware/validation.js`)

- **`validateRegistration`**
  - Email: required, valid email format, normalized
  - Password: required, minimum 8 characters

- **`validateLogin`**
  - Email: required, valid email format, normalized
  - Password: required

- **`handleValidationErrors`**
  - Processes validation results
  - Returns 400 error with detailed field-level errors

### 4. Auth Routes (`routes/auth.js`)

- **`POST /api/auth/register`**
  - Validates input using validateRegistration middleware
  - Calls authService.register()
  - Returns 201 with success message and userId
  - Handles errors via global error handler

- **`POST /api/auth/login`**
  - Validates input using validateLogin middleware
  - Calls authService.login()
  - Returns 200 with token and user data
  - Handles errors via global error handler

## Security Features

1. **Password Security**
   - Bcrypt hashing with 10 salt rounds
   - Passwords never returned in API responses
   - Secure password comparison

2. **Token Security**
   - JWT tokens with 24-hour expiration
   - Signed with secret key from environment
   - Token verification on protected routes

3. **Input Validation**
   - Email format validation
   - Password length requirements (min 8 characters)
   - Input sanitization and normalization

4. **Error Handling**
   - Consistent error response format
   - Appropriate HTTP status codes
   - No sensitive information in error messages

## API Endpoints

### Register User
```
POST /api/auth/register
Content-Type: application/json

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

Error (409 - Email exists):
{
  "error": {
    "message": "Email already registered",
    "code": "EMAIL_EXISTS",
    "details": {}
  }
}

Error (400 - Validation):
{
  "error": {
    "message": "Validation failed",
    "code": "VALIDATION_ERROR",
    "details": [
      {
        "field": "password",
        "message": "Password must be at least 8 characters long",
        "value": "short"
      }
    ]
  }
}
```

### Login User
```
POST /api/auth/login
Content-Type: application/json

Request:
{
  "email": "user@example.com",
  "password": "securepassword123"
}

Response (200):
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "createdAt": "2025-11-16T10:00:00.000Z",
    "updatedAt": "2025-11-16T10:00:00.000Z"
  }
}

Error (401 - Invalid credentials):
{
  "error": {
    "message": "Invalid credentials",
    "code": "INVALID_CREDENTIALS",
    "details": {}
  }
}
```

### Using Authentication Token
```
GET /api/protected-route
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

The authenticateJWT middleware will:
1. Extract and verify the token
2. Attach user to req.user
3. Allow access to the route

Error (401 - No token):
{
  "error": {
    "message": "No authorization token provided",
    "code": "NO_TOKEN",
    "details": {}
  }
}

Error (401 - Invalid token):
{
  "error": {
    "message": "Invalid or expired token",
    "code": "INVALID_TOKEN",
    "details": {}
  }
}
```

## Testing

### Core Functionality Tests
Run the test script to verify core authentication logic:
```bash
node backend/test-auth.js
```

Tests include:
- Password hashing with bcrypt
- Password verification
- JWT token generation
- JWT token verification
- Invalid token rejection
- Expired token rejection

### Integration Testing
To test the full API endpoints, ensure:
1. PostgreSQL database is running
2. Environment variables are set in `.env`
3. Database tables are created (run migrations)
4. Server is running

Then use tools like Postman, curl, or automated tests to verify:
- User registration with valid/invalid data
- Login with correct/incorrect credentials
- Protected route access with valid/invalid tokens

## Requirements Satisfied

✅ **1.1** - User registration with email and password
✅ **1.2** - Duplicate email rejection
✅ **1.3** - Email format validation
✅ **1.4** - Password minimum 8 characters
✅ **2.1** - User login with credentials
✅ **2.2** - Invalid credential rejection
✅ **2.3** - Session management via JWT tokens

## Usage in Other Routes

To protect routes with authentication, use the authenticateJWT middleware:

```javascript
const { authenticateJWT } = require('../middleware/auth');

router.get('/protected', authenticateJWT, async (req, res) => {
  // req.user contains authenticated user data
  const userId = req.user.id;
  // ... route logic
});
```

## Environment Variables Required

```
JWT_SECRET=your-secret-key-change-in-production
DATABASE_URL=postgresql://user:password@localhost:5432/finance_manager
```

## Next Steps

The authentication system is now complete and ready to be used by:
- Expense management routes (Task 4)
- Budget management routes (Task 5)
- Dashboard routes (Task 6)

All future protected routes should use the `authenticateJWT` middleware to ensure only authenticated users can access them.
