# Frontend Testing Guide

Quick guide to run and test the Personal Finance Manager frontend application.

## Prerequisites

Before testing the frontend, you need:

1. **Node.js** (16+) - Already installed ✅
2. **PostgreSQL** (12+) - Needs to be installed
3. **Backend running** - Needs database connection

## Option 1: Full Stack Testing (Recommended)

### Step 1: Install PostgreSQL

**Windows:**
1. Download from: https://www.postgresql.org/download/windows/
2. Run installer (use default port 5432)
3. Set password for postgres user (remember this!)
4. Complete installation

**Or use Docker:**
```bash
docker run --name finance-postgres -e POSTGRES_PASSWORD=password -e POSTGRES_DB=finance_manager -p 5432:5432 -d postgres:15
```

### Step 2: Create Database

Open Command Prompt or PowerShell:

```bash
# Using psql (if installed with PostgreSQL)
psql -U postgres

# In psql:
CREATE DATABASE finance_manager;
\q
```

### Step 3: Configure Backend

Update `backend/.env`:
```bash
NODE_ENV=development
PORT=5000
DATABASE_URL=postgresql://postgres:your-password@localhost:5432/finance_manager
JWT_SECRET=dev-secret-key-not-for-production
FRONTEND_URL=http://localhost:3000
```

### Step 4: Start Backend

```bash
cd backend
npm install
node server.js
```

You should see:
```
Database connection established successfully.
Server is running on port 5000
```

### Step 5: Start Frontend

Open a **new terminal**:

```bash
cd frontend
npm install
npm run dev
```

You should see:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

### Step 6: Test the Application

1. **Open browser:** http://localhost:5173 (or the URL shown)

2. **Register a new account:**
   - Click "Register" or go to register page
   - Enter email: `test@example.com`
   - Enter password: `password123`
   - Click "Register"

3. **Login:**
   - Enter your credentials
   - Click "Login"
   - You should be redirected to Dashboard

4. **Test Expenses:**
   - Go to "Expenses" page
   - Click "Add Expense"
   - Fill in:
     - Amount: 50
     - Category: Food
     - Date: Today
     - Notes: Lunch
   - Click "Save"
   - Expense should appear in the list

5. **Test Budget:**
   - Go to "Budget" page
   - Set budget: 1000
   - Click "Save Budget"
   - Should show remaining budget

6. **Test Dashboard:**
   - Go to "Dashboard"
   - Should see:
     - Total expenses
     - Budget remaining
     - Category chart
     - Recent expenses

## Option 2: Frontend Only Testing (Mock Backend)

If you can't set up PostgreSQL right now, you can test the frontend UI:

### Step 1: Create Mock API

Create `frontend/src/services/mockApi.js`:

```javascript
// Mock data for testing
const mockUser = { id: 1, email: 'test@example.com' };
const mockToken = 'mock-jwt-token';
let mockExpenses = [];
let mockBudget = null;

export const mockApi = {
  // Auth
  login: async (email, password) => {
    return { token: mockToken, user: mockUser };
  },
  
  register: async (email, password) => {
    return { token: mockToken, user: mockUser };
  },
  
  // Expenses
  getExpenses: async (month) => {
    return mockExpenses;
  },
  
  createExpense: async (expense) => {
    const newExpense = { ...expense, id: Date.now() };
    mockExpenses.push(newExpense);
    return newExpense;
  },
  
  updateExpense: async (id, expense) => {
    const index = mockExpenses.findIndex(e => e.id === id);
    if (index !== -1) {
      mockExpenses[index] = { ...expense, id };
    }
    return mockExpenses[index];
  },
  
  deleteExpense: async (id) => {
    mockExpenses = mockExpenses.filter(e => e.id !== id);
    return { message: 'Deleted' };
  },
  
  // Budget
  getBudget: async (month) => {
    return mockBudget;
  },
  
  createBudget: async (budget) => {
    mockBudget = { ...budget, id: 1 };
    return mockBudget;
  },
  
  updateBudget: async (id, budget) => {
    mockBudget = { ...budget, id };
    return mockBudget;
  },
  
  // Dashboard
  getDashboard: async (month) => {
    const totalExpenses = mockExpenses.reduce((sum, e) => sum + parseFloat(e.amount), 0);
    const categoryTotals = {};
    mockExpenses.forEach(e => {
      categoryTotals[e.category] = (categoryTotals[e.category] || 0) + parseFloat(e.amount);
    });
    
    return {
      totalExpenses,
      budget: mockBudget?.amount || 0,
      remaining: (mockBudget?.amount || 0) - totalExpenses,
      budgetExceeded: totalExpenses > (mockBudget?.amount || 0),
      categoryTotals,
      recentExpenses: mockExpenses.slice(-5)
    };
  }
};
```

### Step 2: Update API Service

Temporarily modify `frontend/src/services/api.js` to use mock:

```javascript
// At the top of the file, add:
import { mockApi } from './mockApi';

// Then replace API calls with mock calls
// For example, in login:
export const login = async (email, password) => {
  return mockApi.login(email, password);
};
```

### Step 3: Run Frontend

```bash
cd frontend
npm run dev
```

Now you can test the UI without a backend!

## Option 3: Use Existing Backend (If Available)

If there's already a deployed backend:

1. Update `frontend/.env`:
   ```bash
   VITE_API_URL=https://your-backend-url.com
   ```

2. Start frontend:
   ```bash
   cd frontend
   npm run dev
   ```

## Testing Checklist

### Visual Testing
- [ ] All pages load without errors
- [ ] Navigation works (click all menu items)
- [ ] Forms display correctly
- [ ] Buttons are clickable
- [ ] Colors and styling look good

### Responsive Testing
- [ ] Resize browser window
- [ ] Test on mobile size (< 640px)
- [ ] Test on tablet size (640px - 1024px)
- [ ] Test on desktop size (> 1024px)
- [ ] Open browser DevTools (F12)
- [ ] Toggle device toolbar (Ctrl+Shift+M)
- [ ] Test different devices

### Functional Testing (with backend)
- [ ] Register new user
- [ ] Login with credentials
- [ ] Logout
- [ ] Create expense
- [ ] Edit expense
- [ ] Delete expense
- [ ] Filter expenses by month
- [ ] Create budget
- [ ] Edit budget
- [ ] View dashboard
- [ ] Charts render correctly
- [ ] Budget warning shows when exceeded

### Browser Testing
- [ ] Chrome/Edge
- [ ] Firefox
- [ ] Safari (if on Mac)

### Error Testing
- [ ] Try invalid login
- [ ] Try invalid form data
- [ ] Check error messages display
- [ ] Check loading states work

## Common Issues

### Port Already in Use

If you see "Port 5173 is already in use":
- Vite will automatically try the next port (5174, 5175, etc.)
- Or kill the process using that port

### Cannot Connect to Backend

Check:
1. Backend is running on port 5000
2. `frontend/.env` has `VITE_API_URL=http://localhost:5000`
3. No CORS errors in browser console (F12)

### Database Connection Failed

Check:
1. PostgreSQL is running
2. Database exists: `finance_manager`
3. Credentials in `backend/.env` are correct
4. Port 5432 is not blocked

### Blank Page

Check browser console (F12):
1. Look for JavaScript errors
2. Check Network tab for failed requests
3. Verify all dependencies installed: `npm install`

## Quick Commands Reference

```bash
# Backend
cd backend
npm install          # Install dependencies
node server.js       # Start server

# Frontend
cd frontend
npm install          # Install dependencies
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build

# Database (if using Docker)
docker run --name finance-postgres -e POSTGRES_PASSWORD=password -e POSTGRES_DB=finance_manager -p 5432:5432 -d postgres:15
docker start finance-postgres   # Start existing container
docker stop finance-postgres    # Stop container
```

## Browser DevTools Tips

**Open DevTools:** Press `F12` or `Ctrl+Shift+I`

**Console Tab:**
- See JavaScript errors
- View console.log messages
- Check for API errors

**Network Tab:**
- See all API requests
- Check request/response data
- Verify status codes (200 = success, 401 = unauthorized, etc.)

**Elements Tab:**
- Inspect HTML structure
- View applied CSS styles
- Test CSS changes live

**Application Tab:**
- View localStorage (where JWT token is stored)
- Clear storage if needed

## Next Steps

1. **Start with Option 1** if you want full functionality
2. **Use Option 2** for quick UI testing
3. **Check browser console** for any errors
4. **Test responsive design** using DevTools device toolbar
5. **Try all features** using the testing checklist above

## Need Help?

- Check `frontend/INTEGRATION_TEST_GUIDE.md` for more details
- Check `frontend/RESPONSIVE_TESTING_GUIDE.md` for responsive testing
- Look at browser console for error messages
- Verify backend is running and accessible
