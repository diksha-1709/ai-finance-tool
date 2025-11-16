# Personal Finance Manager

A full-stack web application for tracking expenses, managing budgets, and visualizing spending patterns.

## Features

- 🔐 Secure user authentication with JWT
- 💰 Expense tracking with categories (Food, Travel, Bills, Shopping, Health, Others)
- 📊 Monthly budget management with overspending warnings
- 📈 Interactive charts and visualizations using Chart.js
- 📱 Responsive design for mobile and desktop
- 🎯 Real-time dashboard with financial metrics

## Project Structure

```
.
├── backend/              # Express.js backend API
│   ├── middleware/       # Authentication, validation, error handling
│   ├── models/          # Sequelize database models
│   ├── routes/          # API route handlers
│   ├── services/        # Business logic layer
│   ├── server.js        # Express server entry point
│   └── package.json     # Backend dependencies
│
└── frontend/            # React frontend application
    ├── src/
    │   ├── components/  # React components
    │   ├── contexts/    # React context providers
    │   ├── services/    # API service layer
    │   ├── App.jsx      # Main app component
    │   └── main.jsx     # React entry point
    ├── index.html       # HTML template
    └── package.json     # Frontend dependencies
```

## Quick Start

### Prerequisites

- Node.js 16+ and npm
- PostgreSQL 12+
- Git

### Development Setup

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd personal-finance-manager
   ```

2. **Set up the database:**
   ```bash
   # Create PostgreSQL database
   createdb finance_manager
   ```

3. **Backend setup:**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Edit .env with your database credentials and JWT secret
   npm run migrate  # Run database migrations
   npm run dev      # Start development server
   ```
   Backend runs on `http://localhost:5000`

4. **Frontend setup (in a new terminal):**
   ```bash
   cd frontend
   npm install
   cp .env.example .env
   # Edit .env if needed (default points to localhost:5000)
   npm run dev      # Start development server
   ```
   Frontend runs on `http://localhost:3000`

5. **Access the application:**
   - Open `http://localhost:3000` in your browser
   - Register a new account to get started

### Environment Variables

#### Backend (.env)
```bash
NODE_ENV=development
PORT=5000
DATABASE_URL=postgresql://user:password@localhost:5432/finance_manager
JWT_SECRET=your-secret-key-change-in-production
FRONTEND_URL=http://localhost:3000
```

#### Frontend (.env)
```bash
VITE_API_URL=http://localhost:5000
```

## Technology Stack

### Backend
- Node.js with Express.js
- PostgreSQL with Sequelize ORM
- JWT authentication
- bcrypt for password hashing
- express-validator for input validation

### Frontend
- React 18
- React Router for navigation
- Axios for API calls
- Chart.js for data visualization
- Vite for build tooling

## Deployment

### Documentation

- **[DEPLOYMENT.md](DEPLOYMENT.md)** - Complete deployment guide with HTTPS, monitoring, and troubleshooting
- **[HOSTING_GUIDES.md](HOSTING_GUIDES.md)** - Quick start guides for Heroku, Railway, Vercel, Netlify, DigitalOcean, Docker
- **[ENVIRONMENT_VARIABLES.md](ENVIRONMENT_VARIABLES.md)** - Detailed documentation of all environment variables
- **[DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md)** - Step-by-step deployment verification checklist

### Quick Deploy

**Backend:**
```bash
./deploy-backend.sh  # Linux/Mac
deploy-backend.bat   # Windows
```

**Frontend:**
```bash
./deploy-frontend.sh  # Linux/Mac
deploy-frontend.bat   # Windows
```

### Production Environment Variables

Create production environment files:
- `backend/.env.production` - Backend production config
- `frontend/.env.production` - Frontend production config

**Generate JWT Secret:**
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

### Recommended Hosting

- **Frontend:** Vercel or Netlify (free tier available)
- **Backend:** Railway or Heroku (free/low-cost options)
- **Database:** Included with Railway/Heroku, or use managed PostgreSQL

See [HOSTING_GUIDES.md](HOSTING_GUIDES.md) for platform-specific instructions.

## API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Expense Endpoints
- `POST /api/expenses` - Create expense
- `GET /api/expenses?month=YYYY-MM` - Get expenses by month
- `PUT /api/expenses/:id` - Update expense
- `DELETE /api/expenses/:id` - Delete expense

### Budget Endpoints
- `POST /api/budget` - Create budget
- `GET /api/budget?month=YYYY-MM` - Get budget by month
- `PUT /api/budget/:id` - Update budget

### Dashboard Endpoint
- `GET /api/dashboard?month=YYYY-MM` - Get dashboard data

All endpoints except auth require JWT token in Authorization header:
```
Authorization: Bearer <token>
```

## Development

The project follows spec-driven development methodology. See `.kiro/specs/personal-finance-manager/` for:
- `requirements.md` - Feature requirements
- `design.md` - System design and architecture
- `tasks.md` - Implementation task list

### Available Scripts

**Backend:**
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm run migrate` - Run database migrations
- `npm run db:sync` - Sync database schema

**Frontend:**
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Project Structure

```
.
├── backend/              # Express.js backend API
│   ├── config/          # Database configuration
│   ├── middleware/      # Authentication, validation, error handling
│   ├── models/          # Sequelize database models
│   ├── routes/          # API route handlers
│   ├── services/        # Business logic layer
│   ├── scripts/         # Database migration scripts
│   ├── server.js        # Express server entry point
│   ├── .env.example     # Environment variables template
│   └── ecosystem.config.js  # PM2 configuration
│
├── frontend/            # React frontend application
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── contexts/    # React context providers
│   │   ├── pages/       # Page components
│   │   ├── services/    # API service layer
│   │   ├── styles/      # CSS modules
│   │   ├── App.jsx      # Main app component
│   │   └── main.jsx     # React entry point
│   ├── .env.example     # Environment variables template
│   └── vite.config.js   # Vite configuration
│
├── deploy-backend.sh    # Backend deployment script (Linux/Mac)
├── deploy-backend.bat   # Backend deployment script (Windows)
├── deploy-frontend.sh   # Frontend deployment script (Linux/Mac)
├── deploy-frontend.bat  # Frontend deployment script (Windows)
├── DEPLOYMENT.md        # Detailed deployment guide
└── README.md           # This file
```

## Troubleshooting

### Database Connection Issues
- Verify PostgreSQL is running
- Check DATABASE_URL in .env file
- Ensure database exists: `createdb finance_manager`

### CORS Errors
- Verify FRONTEND_URL in backend .env matches frontend URL
- Check VITE_API_URL in frontend .env points to backend

### Port Already in Use
- Backend: Change PORT in backend/.env
- Frontend: Vite will prompt for alternative port

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

ISC
