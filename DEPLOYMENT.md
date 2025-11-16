# Deployment Guide

This guide covers deploying the Personal Finance Manager application to production.

## Table of Contents

- [Prerequisites](#prerequisites)
- [Environment Variables](#environment-variables)
- [Database Setup](#database-setup)
- [Backend Deployment](#backend-deployment)
- [Frontend Deployment](#frontend-deployment)
- [HTTPS Configuration](#https-configuration)
- [Monitoring and Maintenance](#monitoring-and-maintenance)

## Prerequisites

### Required Software

- Node.js 16+ and npm
- PostgreSQL 12+
- Git

### Recommended Hosting Providers

**Backend:**
- Heroku
- Railway
- DigitalOcean App Platform
- AWS EC2 / Elastic Beanstalk
- Google Cloud Run

**Frontend:**
- Vercel (recommended)
- Netlify
- AWS S3 + CloudFront
- GitHub Pages (with custom domain)

**Database:**
- Heroku Postgres
- Railway Postgres
- AWS RDS
- DigitalOcean Managed Databases
- Supabase

## Environment Variables

### Backend Environment Variables

Create `backend/.env.production` with the following variables:

```bash
NODE_ENV=production
PORT=5000

# Database - Use your production database URL
DATABASE_URL=postgresql://username:password@host:port/database_name

# JWT Secret - Generate with: node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
JWT_SECRET=your-production-jwt-secret-minimum-32-characters

# Frontend URL - Your production frontend domain
FRONTEND_URL=https://your-frontend-domain.com

# Optional: Google OAuth
# GOOGLE_CLIENT_ID=your-google-client-id
# GOOGLE_CLIENT_SECRET=your-google-client-secret
```

**Security Notes:**
- Never commit `.env.production` to version control
- Use strong, randomly generated JWT_SECRET (64+ characters)
- Keep DATABASE_URL credentials secure

### Frontend Environment Variables

Create `frontend/.env.production` with:

```bash
# Backend API URL - Your production backend domain
VITE_API_URL=https://your-backend-domain.com

# Optional: Google OAuth Client ID
# VITE_GOOGLE_CLIENT_ID=your-google-client-id
```

## Database Setup

### 1. Create Production Database

Create a PostgreSQL database on your hosting provider:

```sql
CREATE DATABASE finance_manager_prod;
```

### 2. Run Migrations

After deploying the backend, run migrations:

```bash
cd backend
NODE_ENV=production node scripts/migrate-production.js
```

The migration script will:
- Test database connection
- Create all required tables
- Set up indexes and constraints

## Backend Deployment

### Option 1: Using Deployment Script

**Linux/Mac:**
```bash
chmod +x deploy-backend.sh
./deploy-backend.sh
```

**Windows:**
```cmd
deploy-backend.bat
```

### Option 2: Manual Deployment

1. **Install dependencies:**
   ```bash
   cd backend
   npm ci --production
   ```

2. **Set environment variables:**
   - Copy `.env.production` to server
   - Or set variables in hosting provider dashboard

3. **Run migrations:**
   ```bash
   NODE_ENV=production node scripts/migrate-production.js
   ```

4. **Start server:**
   ```bash
   NODE_ENV=production npm start
   ```

### Option 3: Using PM2 (Recommended for VPS)

PM2 provides process management, auto-restart, and load balancing:

1. **Install PM2:**
   ```bash
   npm install -g pm2
   ```

2. **Start application:**
   ```bash
   cd backend
   pm2 start ecosystem.config.js --env production
   ```

3. **Setup auto-start on reboot:**
   ```bash
   pm2 startup
   pm2 save
   ```

4. **Monitor application:**
   ```bash
   pm2 status
   pm2 logs finance-manager-api
   pm2 monit
   ```

### Platform-Specific Deployment

#### Heroku

1. **Create Heroku app:**
   ```bash
   heroku create your-app-name
   ```

2. **Add PostgreSQL:**
   ```bash
   heroku addons:create heroku-postgresql:mini
   ```

3. **Set environment variables:**
   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set JWT_SECRET=your-secret
   heroku config:set FRONTEND_URL=https://your-frontend.com
   ```

4. **Deploy:**
   ```bash
   git subtree push --prefix backend heroku main
   ```

#### Railway

1. Create new project on Railway
2. Connect GitHub repository
3. Set root directory to `backend`
4. Add PostgreSQL database
5. Configure environment variables in dashboard
6. Deploy automatically on push

## Frontend Deployment

### Option 1: Using Deployment Script

**Linux/Mac:**
```bash
chmod +x deploy-frontend.sh
./deploy-frontend.sh
```

**Windows:**
```cmd
deploy-frontend.bat
```

This creates a `frontend/dist` folder ready for deployment.

### Option 2: Vercel (Recommended)

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   cd frontend
   vercel --prod
   ```

3. **Configure:**
   - Set root directory to `frontend`
   - Set build command: `npm run build`
   - Set output directory: `dist`
   - Add environment variables in Vercel dashboard

#### Vercel Configuration File

Create `frontend/vercel.json`:
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

### Option 3: Netlify

1. **Install Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   ```

2. **Deploy:**
   ```bash
   cd frontend
   netlify deploy --prod
   ```

3. **Configure:**
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Add environment variables in Netlify dashboard

#### Netlify Configuration File

Create `frontend/netlify.toml`:
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Option 4: AWS S3 + CloudFront

1. **Build application:**
   ```bash
   cd frontend
   npm run build
   ```

2. **Upload to S3:**
   ```bash
   aws s3 sync dist/ s3://your-bucket-name --delete
   ```

3. **Configure CloudFront:**
   - Create CloudFront distribution
   - Point to S3 bucket
   - Configure custom domain and SSL certificate

## HTTPS Configuration

### Backend HTTPS

#### Option 1: Reverse Proxy (Nginx)

Create `/etc/nginx/sites-available/finance-manager`:

```nginx
server {
    listen 80;
    server_name api.yourdomain.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name api.yourdomain.com;

    ssl_certificate /etc/letsencrypt/live/api.yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/api.yourdomain.com/privkey.pem;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

#### Option 2: Let's Encrypt SSL

```bash
# Install Certbot
sudo apt-get install certbot python3-certbot-nginx

# Obtain certificate
sudo certbot --nginx -d api.yourdomain.com

# Auto-renewal
sudo certbot renew --dry-run
```

#### Option 3: Platform SSL

Most hosting providers (Heroku, Railway, Vercel) provide automatic HTTPS.

### Frontend HTTPS

- Vercel and Netlify provide automatic HTTPS
- For custom domains, add SSL certificate in provider dashboard
- AWS CloudFront supports ACM certificates

## CORS Configuration

The backend is configured to accept requests from the frontend URL specified in `FRONTEND_URL` environment variable.

**Production CORS settings in `backend/server.js`:**
```javascript
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}));
```

**Important:**
- Set `FRONTEND_URL` to your exact production frontend domain
- Include protocol (https://)
- No trailing slash

## Monitoring and Maintenance

### Health Checks

The backend provides a health check endpoint:
```
GET https://your-backend-domain.com/health
```

Response:
```json
{
  "status": "ok",
  "message": "Server is running"
}
```

### Logging

**PM2 Logs:**
```bash
pm2 logs finance-manager-api
pm2 logs --lines 100
```

**Application Logs:**
- Backend logs are in `backend/logs/`
- Configure log rotation for production

### Database Backups

**Automated backups:**
- Most managed database providers offer automatic backups
- Configure backup retention policy

**Manual backup:**
```bash
pg_dump -h host -U username -d database_name > backup.sql
```

**Restore:**
```bash
psql -h host -U username -d database_name < backup.sql
```

### Performance Monitoring

**Recommended tools:**
- PM2 monitoring: `pm2 monit`
- Application Performance Monitoring (APM): New Relic, DataDog
- Error tracking: Sentry
- Uptime monitoring: UptimeRobot, Pingdom

### Security Updates

```bash
# Check for vulnerabilities
npm audit

# Update dependencies
npm update

# Fix vulnerabilities
npm audit fix
```

## Troubleshooting

### Common Issues

**Database connection fails:**
- Verify DATABASE_URL is correct
- Check database server is accessible
- Verify firewall rules allow connection

**CORS errors:**
- Verify FRONTEND_URL matches exactly
- Check protocol (http vs https)
- Ensure no trailing slash

**JWT authentication fails:**
- Verify JWT_SECRET is set
- Check token expiration settings
- Ensure frontend sends token in Authorization header

**Build fails:**
- Clear node_modules and reinstall
- Check Node.js version compatibility
- Verify all environment variables are set

### Getting Help

- Check application logs
- Review error messages
- Consult hosting provider documentation
- Check GitHub issues

## Rollback Procedure

If deployment fails:

1. **Backend:**
   ```bash
   pm2 stop finance-manager-api
   git checkout previous-version
   npm ci --production
   pm2 restart finance-manager-api
   ```

2. **Frontend:**
   - Revert to previous deployment in hosting dashboard
   - Or redeploy previous Git commit

3. **Database:**
   - Restore from backup if schema changed
   - Run previous migration version

## Post-Deployment Checklist

- [ ] Backend health check returns 200 OK
- [ ] Database migrations completed successfully
- [ ] Frontend loads without errors
- [ ] User registration works
- [ ] User login works
- [ ] Expense CRUD operations work
- [ ] Budget CRUD operations work
- [ ] Dashboard displays correctly
- [ ] Charts render properly
- [ ] Mobile responsiveness verified
- [ ] HTTPS enabled on both frontend and backend
- [ ] CORS configured correctly
- [ ] Environment variables set correctly
- [ ] Monitoring and logging configured
- [ ] Database backups scheduled
- [ ] Error tracking enabled

## Maintenance Schedule

**Daily:**
- Monitor application logs
- Check error rates

**Weekly:**
- Review performance metrics
- Check disk space and memory usage

**Monthly:**
- Update dependencies
- Review security advisories
- Test backup restoration

**Quarterly:**
- Security audit
- Performance optimization review
- Cost optimization review
