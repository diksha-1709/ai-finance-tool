# Quick Start Testing Guide

## Prerequisites

1. **PostgreSQL Database Running**
   - Ensure PostgreSQL is installed and running
   - Database should be configured as per `backend/.env`

2. **Dependencies Installed**
   ```bash
   # Backend
   cd backend
   npm install
   
   # Frontend
   cd frontend
   npm install
   ```

## Start the Application

### Terminal 1: Start Backend
```bash
cd backend
npm start
```

**Expected Output:**
```
Database connection established successfully.
Server is running on port 5000
```

### Terminal 2: Start Frontend
```bash
cd frontend
npm run dev
```

**Expected Output:**
```
VITE v5.0.0  ready in XXX ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

## Quick Test Scenarios

### 1. Test Authentication (2 minutes)

**Register New User:**
1. Open http://localhost:5173/register
2. Enter email: `test@example.com`
3. Enter password: `password123`
4. Click "Register"
5. ✅ **Expected**: Green toast "Registration successful!" → Redirected to login

**Login:**
1. On login page, enter same credentials
2. Click "Login"
3. ✅ **Expected**: Green toast "Login successful!" → Redirected to dashboard

### 2. Test Expense Management (3 minutes)

**Create Expense:**
1. Navigate to "Expenses" page
2. Click "Add New Expense"
3. Enter:
   - Amount: 50.00
   - Category: Food
   - Date: Today
   - Notes: "Lunch"
4. Click "Add Expense"
5. ✅ **Expected**: Green toast "Expense created successfully!" → Expense appears in list

**Edit Expense:**
1. Click edit icon on the expense
2. Change amount to 55.00
3. Click "Update Expense"
4. ✅ **Expected**: Green toast "Expense updated successfully!" → Updated amount shown

**Delete Expense:**
1. Click delete icon on the expense
2. Confirm deletion
3. ✅ **Expected**: Green toast "Expense deleted successfully!" → Expense removed

### 3. Test Budget Management (2 minutes)

**Set Budget:**
1. Navigate to "Budget" page
2. Enter amount: 2000.00
3. Click "Set Budget"
4. ✅ **Expected**: Green toast "Budget created successfully!" → Budget displayed

**Update Budget:**
1. Click edit button
2. Change amount to 2500.00
3. Click "Update Budget"
4. ✅ **Expected**: Green toast "Budget updated successfully!" → Updated amount shown

### 4. Test Error Handling (3 minutes)

**Validation Error:**
1. Go to Expenses page
2. Click "Add New Expense"
3. Enter negative amount: -50
4. Click "Add Expense"
5. ✅ **Expected**: Red error text below amount field + Red toast

**Network Error (Retry Logic):**
1. Stop the backend server (Ctrl+C in Terminal 1)
2. Try to create an expense
3. ✅ **Expected**: 
   - Blue toast "Connection issue. Retrying... (1/2)"
   - Blue toast "Connection issue. Retrying... (2/2)"
   - Red toast "Network error. Please check your connection."

**Session Expiration:**
1. Open browser DevTools (F12)
2. Go to Application → Local Storage
3. Delete the "token" item
4. Try to create an expense
5. ✅ **Expected**: 
   - Red toast "Session expired. Please log in again."
   - Redirected to login page after 1 second

### 5. Test Dashboard Integration (2 minutes)

**Verify Auto-Refresh:**
1. Go to Dashboard
2. Note the monthly total
3. Go to Expenses and add a new expense
4. Return to Dashboard
5. ✅ **Expected**: Dashboard shows updated total (auto-refreshed)

**Verify Budget Warning:**
1. Set a low budget (e.g., $50)
2. Add expenses exceeding the budget
3. Go to Dashboard
4. ✅ **Expected**: Red warning banner "Budget Exceeded!"

## Visual Verification Checklist

### Toast Notifications
- [ ] Toasts appear in top-right corner
- [ ] Success toasts are green with checkmark
- [ ] Error toasts are red with X icon
- [ ] Info toasts are blue with info icon
- [ ] Toasts auto-dismiss after 3 seconds
- [ ] Toasts pause when hovering
- [ ] Progress bar shows countdown

### Inline Validation
- [ ] Invalid fields have red border
- [ ] Error text appears below invalid fields
- [ ] Errors clear when user starts typing
- [ ] Multiple errors can show simultaneously

### Loading States
- [ ] Loading spinner appears during API calls
- [ ] Buttons show "Loading..." text when disabled
- [ ] UI remains responsive during loading

### Error Messages
- [ ] Error messages are clear and actionable
- [ ] No technical jargon in user-facing messages
- [ ] Errors don't expose sensitive information

## Browser DevTools Verification

### Network Tab
1. Open DevTools (F12) → Network tab
2. Filter by "XHR" or "Fetch"
3. Make an API call (e.g., create expense)
4. Click on the request
5. **Verify**:
   - [ ] Request Headers include `Authorization: Bearer <token>`
   - [ ] Response status is 200/201 for success
   - [ ] Response body contains expected data

### Console Tab
1. Open DevTools (F12) → Console tab
2. Perform various actions
3. **Verify**:
   - [ ] No red errors during normal operation
   - [ ] No warnings about missing dependencies
   - [ ] API errors are handled gracefully

### Application Tab
1. Open DevTools (F12) → Application tab
2. Go to Local Storage → http://localhost:5173
3. **Verify**:
   - [ ] `token` is stored after login
   - [ ] `user` object is stored after login
   - [ ] Both are cleared after logout

## Common Issues and Solutions

### Issue: Backend won't start
**Error**: `Unable to connect to the database`
**Solution**: 
1. Ensure PostgreSQL is running
2. Check `backend/.env` for correct database credentials
3. Run migrations: `cd backend && npm run migrate`

### Issue: Frontend shows CORS error
**Error**: `Access to XMLHttpRequest has been blocked by CORS policy`
**Solution**:
1. Check `backend/server.js` CORS configuration
2. Ensure `FRONTEND_URL` in `backend/.env` matches frontend URL
3. Restart backend server

### Issue: Toast notifications don't appear
**Solution**:
1. Check browser console for errors
2. Verify `react-toastify` is installed: `npm list react-toastify`
3. Check that `ToastContainer` is in `App.jsx`
4. Clear browser cache and reload

### Issue: Token not attached to requests
**Solution**:
1. Check that user is logged in
2. Verify token exists in localStorage
3. Check browser console for interceptor errors
4. Try logging out and logging back in

## Performance Testing

### Load Time
- [ ] Initial page load < 2 seconds
- [ ] API responses < 1 second
- [ ] Dashboard renders < 500ms

### Responsiveness
- [ ] UI remains responsive during API calls
- [ ] No UI freezing or blocking
- [ ] Smooth transitions and animations

## Success Criteria

✅ All authentication flows work correctly
✅ All CRUD operations complete successfully
✅ Toast notifications appear for all operations
✅ Inline validation errors display correctly
✅ Retry logic works for network errors
✅ Session expiration handled gracefully
✅ Dashboard auto-refreshes after changes
✅ No console errors during normal operation

## Next Steps After Testing

1. **If all tests pass**: Task 15 is complete! ✅
2. **If issues found**: 
   - Document the issue
   - Check the relevant section in `INTEGRATION_TEST_GUIDE.md`
   - Review code in affected files
   - Test fix and verify

## Additional Resources

- **Detailed Testing**: See `INTEGRATION_TEST_GUIDE.md`
- **Architecture**: See `ERROR_HANDLING_ARCHITECTURE.md`
- **Implementation Details**: See `TASK_15_IMPLEMENTATION_SUMMARY.md`

## Estimated Testing Time

- Quick test (all scenarios): **12 minutes**
- Comprehensive test (with verification): **30 minutes**
- Full regression test: **1 hour**

---

**Happy Testing! 🚀**
