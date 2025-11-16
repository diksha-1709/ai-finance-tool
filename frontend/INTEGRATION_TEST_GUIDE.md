# Frontend-Backend Integration Test Guide

This document provides a comprehensive guide to test all API integrations and error handling features implemented in Task 15.

## Features Implemented

### 1. Enhanced API Service (`frontend/src/services/api.js`)
- ✅ JWT token automatically attached to all requests
- ✅ Automatic retry logic for network errors (max 2 retries)
- ✅ 401 error handling with automatic logout and redirect
- ✅ User-friendly error messages via toast notifications
- ✅ Request timeout (10 seconds)
- ✅ Validation error extraction for inline form display

### 2. Toast Notification System
- ✅ Success notifications for all operations
- ✅ Error notifications with specific messages
- ✅ Retry notifications during network issues
- ✅ Session expiration notifications

### 3. Inline Validation Error Handling
- ✅ API validation errors displayed inline with form fields
- ✅ Client-side validation combined with server-side validation
- ✅ Real-time error clearing as user types

## Test Scenarios

### A. Authentication Flow

#### Test 1: Successful Registration
1. Navigate to `/register`
2. Enter valid email and password (8+ characters)
3. Click "Register"
4. **Expected**: 
   - Green success toast appears
   - Redirected to login page
   - Success message displayed on login page

#### Test 2: Registration with Existing Email
1. Navigate to `/register`
2. Enter an email that already exists
3. Click "Register"
4. **Expected**: 
   - Red error toast appears with "Email already exists" message
   - Form remains on page for correction

#### Test 3: Registration with Invalid Data
1. Navigate to `/register`
2. Enter invalid email format or short password
3. Click "Register"
4. **Expected**: 
   - Inline validation errors appear below fields
   - Red error toast appears
   - Form remains on page

#### Test 4: Successful Login
1. Navigate to `/login`
2. Enter valid credentials
3. Click "Login"
4. **Expected**: 
   - Green success toast: "Login successful!"
   - Redirected to dashboard
   - User data stored in localStorage

#### Test 5: Login with Invalid Credentials
1. Navigate to `/login`
2. Enter wrong email or password
3. Click "Login"
4. **Expected**: 
   - Red error toast with "Invalid credentials" message
   - Form remains on page

#### Test 6: Session Expiration
1. Log in successfully
2. Manually delete token from localStorage or wait for expiration
3. Try to access any protected route or make API call
4. **Expected**: 
   - Red error toast: "Session expired. Please log in again."
   - Automatically redirected to login page after 1 second

### B. Expense Management

#### Test 7: Create Expense Successfully
1. Navigate to `/expenses`
2. Click "Add New Expense"
3. Fill in all required fields with valid data
4. Click "Add Expense"
5. **Expected**: 
   - Green success toast: "Expense created successfully!"
   - Form closes
   - New expense appears in list
   - Dashboard updates automatically

#### Test 8: Create Expense with Invalid Data
1. Navigate to `/expenses`
2. Click "Add New Expense"
3. Enter negative amount or leave required fields empty
4. Click "Add Expense"
5. **Expected**: 
   - Inline validation errors appear
   - Red error toast appears
   - Form remains open for correction

#### Test 9: Update Expense Successfully
1. Navigate to `/expenses`
2. Click edit icon on an expense
3. Modify the data
4. Click "Update Expense"
5. **Expected**: 
   - Green success toast: "Expense updated successfully!"
   - Updated data appears in list
   - Dashboard updates automatically

#### Test 10: Delete Expense
1. Navigate to `/expenses`
2. Click delete icon on an expense
3. Confirm deletion in dialog
4. **Expected**: 
   - Green success toast: "Expense deleted successfully!"
   - Expense removed from list
   - Dashboard updates automatically

#### Test 11: Fetch Expenses for Different Month
1. Navigate to `/expenses`
2. Change month selector
3. **Expected**: 
   - Loading spinner appears briefly
   - Expenses for selected month displayed
   - Monthly total and category totals updated

### C. Budget Management

#### Test 12: Create Budget Successfully
1. Navigate to `/budget`
2. Enter valid budget amount
3. Click "Set Budget"
4. **Expected**: 
   - Green success toast: "Budget created successfully!"
   - Budget display shows amount and remaining
   - Dashboard updates automatically

#### Test 13: Create Duplicate Budget
1. Navigate to `/budget`
2. Try to create budget for month that already has one
3. **Expected**: 
   - Red error toast: "Resource already exists"
   - Error message displayed on page

#### Test 14: Update Budget Successfully
1. Navigate to `/budget`
2. Click edit on existing budget
3. Change amount
4. Click "Update Budget"
5. **Expected**: 
   - Green success toast: "Budget updated successfully!"
   - Updated amount displayed
   - Dashboard updates automatically

### D. Network Error Handling

#### Test 15: Network Failure with Retry
1. Disconnect from network or stop backend server
2. Try to perform any API operation (create expense, etc.)
3. **Expected**: 
   - Blue info toast: "Connection issue. Retrying... (1/2)"
   - After 1 second, retry attempt
   - Blue info toast: "Connection issue. Retrying... (2/2)"
   - After 2 seconds, final retry
   - Red error toast: "Network error. Please check your connection and try again."

#### Test 16: Server Error (500)
1. Cause a server error (modify backend to throw error)
2. Try to perform API operation
3. **Expected**: 
   - Retry attempts (2 times)
   - Red error toast: "Server error. Please try again later."

#### Test 17: Request Timeout
1. Modify backend to delay response > 10 seconds
2. Try to perform API operation
3. **Expected**: 
   - Request times out after 10 seconds
   - Retry logic kicks in
   - Error toast appears

### E. Dashboard Integration

#### Test 18: Dashboard Data Refresh
1. Navigate to `/dashboard`
2. Note current metrics
3. Navigate to `/expenses` and add new expense
4. Return to `/dashboard`
5. **Expected**: 
   - Dashboard automatically refreshes
   - New expense included in totals
   - Chart updates with new data

#### Test 19: Budget Warning Display
1. Navigate to `/budget` and set low budget
2. Navigate to `/expenses` and add expenses exceeding budget
3. Navigate to `/dashboard`
4. **Expected**: 
   - Budget warning banner appears
   - Warning styled prominently (red color)
   - Remaining budget shows negative value

### F. Validation Error Display

#### Test 20: Inline Validation Errors
1. Navigate to `/expenses`
2. Click "Add New Expense"
3. Enter invalid data (e.g., negative amount)
4. Click "Add Expense"
5. **Expected**: 
   - Red error text appears below amount field
   - Field border turns red
   - Error clears when user starts typing

#### Test 21: API Validation Errors
1. Use browser dev tools to modify form validation
2. Submit invalid data that passes client validation
3. **Expected**: 
   - Server returns 400 error
   - Inline errors appear for specific fields
   - Toast notification shows general error
   - Form remains open for correction

### G. Cross-Browser Testing

#### Test 22: Chrome
- Run all above tests in Chrome
- Verify toast notifications appear correctly
- Verify all API calls work

#### Test 23: Firefox
- Run all above tests in Firefox
- Verify toast notifications appear correctly
- Verify all API calls work

#### Test 24: Edge
- Run all above tests in Edge
- Verify toast notifications appear correctly
- Verify all API calls work

## Manual Testing Checklist

- [ ] All authentication flows work correctly
- [ ] Success toasts appear for all successful operations
- [ ] Error toasts appear for all failed operations
- [ ] Retry logic works for network errors
- [ ] Session expiration redirects to login
- [ ] Inline validation errors display correctly
- [ ] API validation errors display inline
- [ ] Dashboard updates after expense/budget changes
- [ ] All forms handle errors gracefully
- [ ] Toast notifications are readable and well-positioned
- [ ] Loading states display during API calls
- [ ] Error messages are user-friendly
- [ ] No console errors during normal operation

## Automated Testing Commands

```bash
# Start backend server
cd backend
npm start

# Start frontend development server (in new terminal)
cd frontend
npm run dev

# Access application
# Open browser to http://localhost:5173
```

## Debugging Tips

### Check Network Requests
1. Open browser DevTools (F12)
2. Go to Network tab
3. Filter by "XHR" or "Fetch"
4. Verify:
   - Authorization header is present on protected routes
   - Request/response payloads are correct
   - Status codes are as expected

### Check Console Logs
1. Open browser DevTools (F12)
2. Go to Console tab
3. Look for:
   - API errors
   - Validation errors
   - Network errors
   - Any unexpected warnings

### Check LocalStorage
1. Open browser DevTools (F12)
2. Go to Application tab > Local Storage
3. Verify:
   - `token` is stored after login
   - `user` object is stored after login
   - Both are cleared after logout

### Test Toast Notifications
1. Open browser DevTools (F12)
2. Go to Elements tab
3. Look for `.Toastify` container
4. Verify toast appears and disappears correctly

## Known Issues and Limitations

1. **Retry Logic**: Only retries on network errors and 5xx server errors, not on 4xx client errors
2. **Token Refresh**: Currently implements re-login on 401, not automatic token refresh
3. **Offline Detection**: No explicit offline mode indicator
4. **Rate Limiting**: Backend has rate limiting that may affect rapid testing

## Success Criteria

✅ All API requests include JWT token when authenticated
✅ 401 errors trigger automatic logout and redirect
✅ Network errors trigger retry logic (max 2 retries)
✅ All operations show success/error toast notifications
✅ Validation errors display inline with form fields
✅ User-friendly error messages for all error types
✅ Dashboard updates automatically after data changes
✅ No breaking errors in console during normal operation
