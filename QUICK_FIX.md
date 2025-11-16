# 🔧 Quick Fix - Mock Mode Not Working

## The Problem
The frontend is trying to connect to the real backend (localhost:5000) instead of using mock data.

## The Solution

### Step 1: Stop the Frontend Server
If it's running, press `Ctrl + C` in the terminal to stop it.

### Step 2: Verify Environment Variable

Make sure `frontend/.env` contains:
```
VITE_API_URL=http://localhost:5000

# Set to 'true' to use mock API (no backend needed)
# Set to 'false' to use real backend
VITE_USE_MOCK_API=true
```

✅ This file is already correct!

### Step 3: Restart the Frontend

**Important:** Vite only reads `.env` files when it starts, so you MUST restart after any `.env` changes.

```bash
cd frontend
npm run dev
```

### Step 4: Hard Refresh Browser

After the server restarts:
1. Open http://localhost:5173 (or the URL shown)
2. Press `Ctrl + Shift + R` (hard refresh) to clear cache
3. Look for **"🟢 MOCK MODE ACTIVE"** indicator in bottom-right corner

### Step 5: Test Register

Now try to register:
- Email: `test@example.com`
- Password: `password123`
- Click "Register"

✅ Should work without backend!

## Alternative: Force Mock Mode

If the environment variable still doesn't work, I've set `MOCK_MODE = true` in `frontend/src/services/mockApi.js`, which should force mock mode regardless of the environment variable.

## Verify Mock Mode is Active

You should see:
1. **Green indicator** in bottom-right: "🟢 MOCK MODE ACTIVE"
2. **No network errors** in browser console (F12)
3. **Successful registration** with toast notification

## Still Not Working?

### Check Browser Console (F12)
Look for any errors. If you see:
- `ERR_CONNECTION_REFUSED` → Mock mode is NOT active
- `Registration successful!` toast → Mock mode IS working

### Force Clear Everything
```bash
# Stop server (Ctrl+C)
# Delete node_modules and reinstall
cd frontend
rm -rf node_modules
rm -rf dist
npm install
npm run dev
```

### Check the Code
Open `frontend/src/services/api.js` and look for:
```javascript
const USE_MOCK = import.meta.env.VITE_USE_MOCK_API === 'true' || MOCK_MODE;
```

Add a console.log to debug:
```javascript
const USE_MOCK = import.meta.env.VITE_USE_MOCK_API === 'true' || MOCK_MODE;
console.log('Mock Mode:', USE_MOCK, 'Env:', import.meta.env.VITE_USE_MOCK_API, 'MOCK_MODE:', MOCK_MODE);
```

Then check browser console to see the values.

## What I've Done

1. ✅ Created `mockApi.js` with sample data
2. ✅ Updated `api.js` to support mock mode
3. ✅ Set `MOCK_MODE = true` in mockApi.js (fallback)
4. ✅ Set `VITE_USE_MOCK_API=true` in .env
5. ✅ Added `MockModeIndicator` component to show when mock is active

## Next Steps

1. **Restart frontend server** (this is crucial!)
2. **Hard refresh browser** (Ctrl+Shift+R)
3. **Look for green indicator** in bottom-right
4. **Try registering again**

If you still see connection errors, let me know and I'll add more debugging!
