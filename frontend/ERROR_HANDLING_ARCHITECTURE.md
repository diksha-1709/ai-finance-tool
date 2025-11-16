# Error Handling Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         React Application                        │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                    ToastContainer                          │ │
│  │  (Displays notifications in top-right corner)              │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                   Page Components                          │ │
│  │  - LoginPage, RegisterPage                                 │ │
│  │  - ExpensesPage, BudgetPage, DashboardPage                │ │
│  │                                                             │ │
│  │  ┌──────────────────────────────────────────────────────┐ │ │
│  │  │              Form Components                         │ │ │
│  │  │  - ExpenseForm, BudgetForm                          │ │ │
│  │  │  - Inline validation error display                  │ │ │
│  │  └──────────────────────────────────────────────────────┘ │ │
│  └────────────────────────────────────────────────────────────┘ │
│                            ↓ ↑                                   │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                   API Service Layer                        │ │
│  │                  (services/api.js)                         │ │
│  │                                                             │ │
│  │  ┌──────────────────────────────────────────────────────┐ │ │
│  │  │           Request Interceptor                        │ │ │
│  │  │  • Attach JWT token from localStorage               │ │ │
│  │  │  • Initialize retry counter                         │ │ │
│  │  │  • Set request timeout (10s)                        │ │ │
│  │  └──────────────────────────────────────────────────────┘ │ │
│  │                            ↓                                │ │
│  │  ┌──────────────────────────────────────────────────────┐ │ │
│  │  │          Response Interceptor                        │ │ │
│  │  │                                                       │ │ │
│  │  │  Success? → Return response                          │ │ │
│  │  │                                                       │ │ │
│  │  │  401 Error? → Clear auth → Redirect → Toast         │ │ │
│  │  │                                                       │ │ │
│  │  │  Network/5xx Error? → Retry (max 2) → Toast         │ │ │
│  │  │                                                       │ │ │
│  │  │  400 Error? → Extract validation → Toast            │ │ │
│  │  │                                                       │ │ │
│  │  │  Other Error? → Show appropriate toast              │ │ │
│  │  └──────────────────────────────────────────────────────┘ │ │
│  └────────────────────────────────────────────────────────────┘ │
│                            ↓ ↑                                   │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                  Utility Functions                         │ │
│  │  - extractValidationErrors()                               │ │
│  │  - mergeValidationErrors()                                 │ │
│  │  - showSuccess(), showError(), showInfo()                  │ │
│  └────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                            ↓ ↑
                    HTTP/REST API Calls
                            ↓ ↑
┌─────────────────────────────────────────────────────────────────┐
│                      Backend API Server                          │
│                     (Express.js + PostgreSQL)                    │
└─────────────────────────────────────────────────────────────────┘
```

## Error Flow Diagram

```
User Action (e.g., Create Expense)
    │
    ├─→ Client-side Validation
    │       │
    │       ├─→ Invalid? → Show inline errors → Stop
    │       │
    │       └─→ Valid? → Continue
    │
    ├─→ API Request
    │       │
    │       ├─→ Request Interceptor
    │       │       └─→ Attach JWT token
    │       │
    │       └─→ Send to Backend
    │
    ├─→ Response Received
    │       │
    │       ├─→ Success (2xx)
    │       │       ├─→ Return data
    │       │       ├─→ Show success toast
    │       │       └─→ Update UI
    │       │
    │       ├─→ 401 Unauthorized
    │       │       ├─→ Clear localStorage
    │       │       ├─→ Show "Session expired" toast
    │       │       ├─→ Emit auth-logout event
    │       │       └─→ Redirect to /login
    │       │
    │       ├─→ 400 Bad Request
    │       │       ├─→ Extract validation errors
    │       │       ├─→ Show error toast
    │       │       ├─→ Return errors to form
    │       │       └─→ Display inline errors
    │       │
    │       ├─→ 404 Not Found
    │       │       ├─→ Show "Resource not found" toast
    │       │       └─→ Return error
    │       │
    │       ├─→ 409 Conflict
    │       │       ├─→ Show "Already exists" toast
    │       │       └─→ Return error
    │       │
    │       ├─→ 5xx Server Error
    │       │       ├─→ Retry attempt 1 (after 1s)
    │       │       │       └─→ Show "Retrying (1/2)" toast
    │       │       ├─→ Retry attempt 2 (after 2s)
    │       │       │       └─→ Show "Retrying (2/2)" toast
    │       │       └─→ All retries failed
    │       │               ├─→ Show "Server error" toast
    │       │               └─→ Return error
    │       │
    │       └─→ Network Error (no response)
    │               ├─→ Retry attempt 1 (after 1s)
    │               │       └─→ Show "Retrying (1/2)" toast
    │               ├─→ Retry attempt 2 (after 2s)
    │               │       └─→ Show "Retrying (2/2)" toast
    │               └─→ All retries failed
    │                       ├─→ Show "Network error" toast
    │                       └─→ Return error
    │
    └─→ Update UI based on result
```

## Toast Notification Types

```
┌─────────────────────────────────────────────────────────────┐
│  SUCCESS (Green)                                            │
│  ✓ Login successful!                                        │
│  ✓ Expense created successfully!                           │
│  ✓ Budget updated successfully!                            │
│  ✓ Logged out successfully                                 │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  ERROR (Red)                                                │
│  ✗ Session expired. Please log in again.                   │
│  ✗ Invalid request data                                    │
│  ✗ Network error. Please check your connection.            │
│  ✗ Server error. Please try again later.                   │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  INFO (Blue)                                                │
│  ℹ Connection issue. Retrying... (1/2)                     │
│  ℹ Connection issue. Retrying... (2/2)                     │
└─────────────────────────────────────────────────────────────┘
```

## Inline Validation Display

```
┌─────────────────────────────────────────────────────────────┐
│  Expense Form                                               │
│                                                             │
│  Amount *                                                   │
│  ┌───────────────────────────────────────────────────────┐ │
│  │ -50                                                   │ │ ← Red border
│  └───────────────────────────────────────────────────────┘ │
│  ⚠ Amount must be a positive number                        │ ← Red text
│                                                             │
│  Category *                                                 │
│  ┌───────────────────────────────────────────────────────┐ │
│  │ Food                                              ▼   │ │
│  └───────────────────────────────────────────────────────┘ │
│                                                             │
│  Date *                                                     │
│  ┌───────────────────────────────────────────────────────┐ │
│  │                                                       │ │ ← Red border
│  └───────────────────────────────────────────────────────┘ │
│  ⚠ Date is required                                        │ ← Red text
│                                                             │
│  [Cancel]  [Add Expense]                                   │
└─────────────────────────────────────────────────────────────┘
```

## Retry Logic Visualization

```
Request Attempt 1
    │
    ├─→ Network Error
    │
    ├─→ Wait 1 second
    │
    ├─→ Show toast: "Connection issue. Retrying... (1/2)"
    │
Request Attempt 2
    │
    ├─→ Network Error
    │
    ├─→ Wait 2 seconds
    │
    ├─→ Show toast: "Connection issue. Retrying... (2/2)"
    │
Request Attempt 3
    │
    ├─→ Network Error
    │
    └─→ Show toast: "Network error. Please check your connection."
```

## Authentication Flow

```
┌─────────────────────────────────────────────────────────────┐
│  User logs in                                               │
│      ↓                                                      │
│  POST /api/auth/login                                       │
│      ↓                                                      │
│  Success: Receive token + user data                         │
│      ↓                                                      │
│  Store in localStorage                                      │
│      ├─→ token: "jwt.token.here"                           │
│      └─→ user: { id, email }                               │
│      ↓                                                      │
│  Show success toast                                         │
│      ↓                                                      │
│  Redirect to /dashboard                                     │
│                                                             │
│  ─────────────────────────────────────────────────────────  │
│                                                             │
│  User makes API request                                     │
│      ↓                                                      │
│  Request interceptor adds:                                  │
│      Authorization: Bearer jwt.token.here                   │
│      ↓                                                      │
│  Backend validates token                                    │
│      ↓                                                      │
│  Token expired/invalid → 401 response                       │
│      ↓                                                      │
│  Response interceptor detects 401                           │
│      ↓                                                      │
│  Clear localStorage                                         │
│      ↓                                                      │
│  Emit auth-logout event                                     │
│      ↓                                                      │
│  AuthContext updates state                                  │
│      ↓                                                      │
│  Show "Session expired" toast                               │
│      ↓                                                      │
│  Redirect to /login (after 1s)                              │
└─────────────────────────────────────────────────────────────┘
```

## Key Features Summary

### 1. Automatic Token Management
- ✅ Token attached to every request
- ✅ No manual header management
- ✅ Stored in localStorage
- ✅ Cleared on logout/expiration

### 2. Intelligent Retry Logic
- ✅ Retries network errors
- ✅ Retries server errors (5xx)
- ✅ Does NOT retry client errors (4xx)
- ✅ Exponential backoff (1s, 2s)
- ✅ User notification during retries
- ✅ Maximum 2 retry attempts

### 3. Comprehensive Error Handling
- ✅ Network errors
- ✅ Authentication errors (401)
- ✅ Validation errors (400)
- ✅ Permission errors (403)
- ✅ Not found errors (404)
- ✅ Conflict errors (409)
- ✅ Rate limit errors (429)
- ✅ Server errors (5xx)

### 4. User-Friendly Notifications
- ✅ Success toasts (green)
- ✅ Error toasts (red)
- ✅ Info toasts (blue)
- ✅ Auto-dismiss after 3s
- ✅ Pause on hover
- ✅ Draggable
- ✅ Progress bar

### 5. Inline Validation
- ✅ Client-side validation
- ✅ Server-side validation
- ✅ Field-specific errors
- ✅ Red border on invalid fields
- ✅ Error text below fields
- ✅ Auto-clear on typing

### 6. Session Management
- ✅ Automatic logout on 401
- ✅ Clear authentication state
- ✅ Redirect to login
- ✅ User notification
- ✅ Event-based state sync

## Configuration

### API Service Configuration
```javascript
const api = axios.create({
  baseURL: 'http://localhost:5000',
  timeout: 10000,  // 10 seconds
  headers: {
    'Content-Type': 'application/json',
  },
});
```

### Toast Configuration
```javascript
<ToastContainer
  position="top-right"
  autoClose={3000}
  hideProgressBar={false}
  newestOnTop={true}
  closeOnClick
  pauseOnHover
  theme="light"
/>
```

### Retry Configuration
```javascript
const MAX_RETRIES = 2;
const RETRY_DELAY = 1000; // 1 second base delay
```

## Benefits

### For Users
- Clear feedback on all actions
- Automatic recovery from network issues
- Graceful session expiration handling
- Specific error messages
- No confusion about what went wrong

### For Developers
- Centralized error handling
- Consistent error patterns
- Easy to extend
- Reduced boilerplate
- Better debugging

### For the Application
- More resilient to network issues
- Better user experience
- Reduced support requests
- Professional appearance
- Production-ready error handling
