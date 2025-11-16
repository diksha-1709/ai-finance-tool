# 🚀 Quick Start - Frontend Testing

## You're All Set! No Database Needed!

I've configured the frontend to use **mock data**, so you can test it immediately without PostgreSQL or Docker.

## Start Testing Now

### Step 1: Open Terminal in Frontend Directory

```bash
cd frontend
```

### Step 2: Install Dependencies (First Time Only)

```bash
npm install
```

### Step 3: Start the Development Server

```bash
npm run dev
```

You should see:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

### Step 4: Open in Browser

Click the link or open: **http://localhost:5173**

## 🎯 What to Test

### 1. Register a New Account
- Click "Register" or navigate to register page
- Email: `test@example.com`
- Password: `password123` (min 8 characters)
- Click "Register"
- ✅ You should be logged in and redirected to Dashboard

### 2. Test Dashboard
- Should see:
  - Total Expenses: $195.50 (from mock data)
  - Budget metrics
  - Category chart (Pie or Bar chart)
  - Recent expenses list
- Try changing the month selector

### 3. Test Expenses Page
- Click "Expenses" in navigation
- You'll see 3 mock expenses already loaded
- **Add New Expense:**
  - Click "Add Expense" button
  - Amount: 25.50
  - Category: Food
  - Date: Today
  - Notes: Coffee and snacks
  - Click "Save"
  - ✅ Should appear in the list immediately
- **Edit Expense:**
  - Click "Edit" on any expense
  - Change the amount or notes
  - Click "Save"
  - ✅ Should update immediately
- **Delete Expense:**
  - Click "Delete" on any expense
  - Confirm deletion
  - ✅ Should be removed from list

### 4. Test Budget Page
- Click "Budget" in navigation
- You'll see a budget of $1000 already set
- **Update Budget:**
  - Change amount to 1500
  - Click "Save Budget"
  - ✅ Should show updated remaining amount
- **Test Budget Warning:**
  - Set budget to 100 (less than expenses)
  - ✅ Should show warning that budget is exceeded

### 5. Test Responsive Design
- Press `F12` to open DevTools
- Press `Ctrl+Shift+M` to toggle device toolbar
- Try different screen sizes:
  - iPhone SE (375px)
  - iPad (768px)
  - Desktop (1920px)
- ✅ Layout should adapt to each size

### 6. Test Logout
- Click "Logout" in navigation
- ✅ Should redirect to login page
- ✅ Token should be cleared

## 🎨 Features You Can Test

✅ **Authentication** - Login/Register/Logout
✅ **Expense Management** - Create, Read, Update, Delete
✅ **Budget Management** - Set and update monthly budget
✅ **Dashboard** - View metrics and charts
✅ **Month Filtering** - View data for different months
✅ **Responsive Design** - Mobile, tablet, desktop
✅ **Form Validation** - Try invalid inputs
✅ **Loading States** - See spinners during operations
✅ **Success Messages** - Toast notifications
✅ **Error Handling** - Try invalid data

## 🔄 Switch to Real Backend Later

When you're ready to use the real backend:

1. **Install PostgreSQL** (see FRONTEND_TESTING_GUIDE.md)

2. **Update `frontend/.env`:**
   ```bash
   VITE_USE_MOCK_API=false
   ```

3. **Start backend:**
   ```bash
   cd backend
   node server.js
   ```

4. **Restart frontend:**
   ```bash
   cd frontend
   npm run dev
   ```

## 🐛 Troubleshooting

### Port Already in Use
- Vite will automatically use next available port (5174, 5175, etc.)
- Or stop other processes using port 5173

### Blank Page
- Press `F12` to open browser console
- Check for JavaScript errors
- Make sure `npm install` completed successfully

### Changes Not Showing
- Vite has hot reload - changes should appear automatically
- If not, refresh the page (Ctrl+R)

### Mock Data Reset
- Refresh the page to reset mock data
- Mock data is stored in memory only

## 📊 Mock Data Included

**Expenses:**
- $45.50 - Food - Lunch at restaurant
- $120.00 - Bills - Internet bill
- $30.00 - Travel - Taxi to work

**Budget:**
- $1000 for current month

**User:**
- Email: test@example.com
- Password: Any password (8+ characters)

## 🎯 Testing Checklist

- [ ] Frontend starts without errors
- [ ] Can register new account
- [ ] Can login
- [ ] Dashboard displays correctly
- [ ] Can create expense
- [ ] Can edit expense
- [ ] Can delete expense
- [ ] Can set budget
- [ ] Charts render properly
- [ ] Month selector works
- [ ] Responsive on mobile
- [ ] Logout works

## 💡 Tips

- **Browser DevTools (F12):**
  - Console: See logs and errors
  - Network: See API calls (will show mock mode)
  - Elements: Inspect HTML/CSS
  - Application: View localStorage (token storage)

- **Test Different Scenarios:**
  - Try invalid email format
  - Try short password (< 8 chars)
  - Try negative expense amounts
  - Try future dates
  - Try empty form fields

- **Performance:**
  - Mock API has 300ms delay to simulate real API
  - This helps test loading states

## 🎉 You're Ready!

Just run:
```bash
cd frontend
npm install
npm run dev
```

Then open http://localhost:5173 and start testing!

---

**Need help?** Check:
- `FRONTEND_TESTING_GUIDE.md` - Comprehensive testing guide
- `frontend/INTEGRATION_TEST_GUIDE.md` - Integration testing details
- `frontend/RESPONSIVE_TESTING_GUIDE.md` - Responsive design testing
- Browser console (F12) for error messages
