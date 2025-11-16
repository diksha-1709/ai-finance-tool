# Hosting Platform Quick Start Guides

Quick setup guides for popular hosting platforms.

## Table of Contents

- [Heroku](#heroku)
- [Railway](#railway)
- [Vercel (Frontend)](#vercel-frontend)
- [Netlify (Frontend)](#netlify-frontend)
- [DigitalOcean](#digitalocean)
- [Docker Deployment](#docker-deployment)

---

## Heroku

### Backend Deployment

1. **Install Heroku CLI:**
   ```bash
   # Download from https://devcenter.heroku.com/articles/heroku-cli
   ```

2. **Login to Heroku:**
   ```bash
   heroku login
   ```

3. **Create Heroku app:**
   ```bash
   heroku create your-finance-app-backend
   ```

4. **Add PostgreSQL:**
   ```bash
   heroku addons:create heroku-postgresql:mini
   ```

5. **Set environment variables:**
   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set JWT_SECRET=$(node -e "console.log(require('crypto').randomBytes(64).toString('hex'))")
   heroku config:set FRONTEND_URL=https://your-frontend-domain.com
   ```

6. **Deploy backend:**
   ```bash
   # From project root
   git subtree push --prefix backend heroku main
   ```
   
   Or create a separate Git repository for backend:
   ```bash
   cd backend
   git init
   git add .
   git commit -m "Initial commit"
   heroku git:remote -a your-finance-app-backend
   git push heroku main
   ```

7. **Run migrations:**
   ```bash
   heroku run node scripts/migrate-production.js
   ```

8. **Verify deployment:**
   ```bash
   heroku open
   # Visit /health endpoint
   heroku logs --tail
   ```

### Notes:
- Heroku automatically detects Node.js and uses `Procfile`
- Database URL is automatically set
- Free tier available (with limitations)

---

## Railway

### Backend Deployment

1. **Sign up at [railway.app](https://railway.app)**

2. **Create new project:**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Connect your repository

3. **Configure backend service:**
   - Set root directory: `backend`
   - Railway auto-detects Node.js

4. **Add PostgreSQL:**
   - Click "New" → "Database" → "PostgreSQL"
   - Database URL automatically injected as `DATABASE_URL`

5. **Set environment variables:**
   - Go to service settings → Variables
   - Add:
     ```
     NODE_ENV=production
     JWT_SECRET=<generate-strong-secret>
     FRONTEND_URL=https://your-frontend.vercel.app
     ```

6. **Deploy:**
   - Push to GitHub
   - Railway automatically deploys

7. **Get backend URL:**
   - Go to Settings → Generate Domain
   - Use this URL in frontend configuration

### Frontend Deployment

Railway can also host frontend:
1. Create new service
2. Set root directory: `frontend`
3. Build command: `npm run build`
4. Start command: `npx serve dist`
5. Add environment variable: `VITE_API_URL=<backend-url>`

### Notes:
- $5/month free credit
- Automatic HTTPS
- Easy database management

---

## Vercel (Frontend)

### Deployment

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Login:**
   ```bash
   vercel login
   ```

3. **Deploy from frontend directory:**
   ```bash
   cd frontend
   vercel
   ```

4. **Configure project:**
   - Framework: Vite
   - Build command: `npm run build`
   - Output directory: `dist`
   - Root directory: `frontend` (if deploying from root)

5. **Set environment variables:**
   - Go to project settings → Environment Variables
   - Add `VITE_API_URL` with your backend URL
   - Set for Production, Preview, and Development

6. **Deploy to production:**
   ```bash
   vercel --prod
   ```

### Alternative: GitHub Integration

1. Go to [vercel.com](https://vercel.com)
2. Click "Import Project"
3. Connect GitHub repository
4. Configure:
   - Root directory: `frontend`
   - Framework: Vite
   - Build command: `npm run build`
   - Output: `dist`
5. Add environment variables
6. Deploy

### Custom Domain

1. Go to project settings → Domains
2. Add your domain
3. Configure DNS records as shown
4. SSL automatically configured

### Notes:
- Free tier available
- Automatic HTTPS
- Global CDN
- Perfect for React/Vite apps

---

## Netlify (Frontend)

### Deployment

1. **Install Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login:**
   ```bash
   netlify login
   ```

3. **Deploy from frontend directory:**
   ```bash
   cd frontend
   netlify init
   ```

4. **Configure:**
   - Build command: `npm run build`
   - Publish directory: `dist`

5. **Set environment variables:**
   ```bash
   netlify env:set VITE_API_URL https://your-backend.com
   ```

6. **Deploy:**
   ```bash
   netlify deploy --prod
   ```

### Alternative: Drag and Drop

1. Build locally:
   ```bash
   cd frontend
   npm run build
   ```

2. Go to [netlify.com](https://netlify.com)
3. Drag `dist` folder to deploy area
4. Configure environment variables in site settings

### Alternative: GitHub Integration

1. Go to Netlify dashboard
2. Click "New site from Git"
3. Connect repository
4. Configure:
   - Base directory: `frontend`
   - Build command: `npm run build`
   - Publish directory: `frontend/dist`
5. Add environment variables
6. Deploy

### Notes:
- Free tier available
- Automatic HTTPS
- Form handling
- Serverless functions available

---

## DigitalOcean

### App Platform (Easiest)

1. **Create account at [digitalocean.com](https://digitalocean.com)**

2. **Create App:**
   - Go to Apps → Create App
   - Connect GitHub repository

3. **Configure Backend:**
   - Type: Web Service
   - Source directory: `backend`
   - Build command: `npm ci --production`
   - Run command: `npm start`
   - HTTP port: 5000

4. **Add Database:**
   - Add Resource → Database
   - Choose PostgreSQL
   - Database URL automatically injected

5. **Set environment variables:**
   - Add to backend component:
     ```
     NODE_ENV=production
     JWT_SECRET=<strong-secret>
     FRONTEND_URL=<frontend-url>
     ```

6. **Configure Frontend:**
   - Type: Static Site
   - Source directory: `frontend`
   - Build command: `npm run build`
   - Output directory: `dist`
   - Environment: `VITE_API_URL=<backend-url>`

7. **Deploy:**
   - Click "Create Resources"
   - Automatic deployment on Git push

### Droplet (VPS) Deployment

1. **Create Droplet:**
   - Choose Ubuntu 22.04
   - Select size (minimum $6/month)
   - Add SSH key

2. **Connect to Droplet:**
   ```bash
   ssh root@your-droplet-ip
   ```

3. **Install dependencies:**
   ```bash
   # Update system
   apt update && apt upgrade -y
   
   # Install Node.js
   curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
   apt install -y nodejs
   
   # Install PostgreSQL
   apt install -y postgresql postgresql-contrib
   
   # Install Nginx
   apt install -y nginx
   
   # Install PM2
   npm install -g pm2
   ```

4. **Setup PostgreSQL:**
   ```bash
   sudo -u postgres psql
   CREATE DATABASE finance_manager;
   CREATE USER financeuser WITH PASSWORD 'secure_password';
   GRANT ALL PRIVILEGES ON DATABASE finance_manager TO financeuser;
   \q
   ```

5. **Clone and setup backend:**
   ```bash
   cd /var/www
   git clone <your-repo-url>
   cd personal-finance-manager/backend
   npm ci --production
   
   # Create .env.production
   nano .env.production
   # Add all environment variables
   
   # Run migrations
   NODE_ENV=production node scripts/migrate-production.js
   
   # Start with PM2
   pm2 start ecosystem.config.js --env production
   pm2 save
   pm2 startup
   ```

6. **Configure Nginx:**
   ```bash
   nano /etc/nginx/sites-available/finance-manager
   ```
   
   Add configuration (see DEPLOYMENT.md for Nginx config)
   
   ```bash
   ln -s /etc/nginx/sites-available/finance-manager /etc/nginx/sites-enabled/
   nginx -t
   systemctl restart nginx
   ```

7. **Setup SSL with Let's Encrypt:**
   ```bash
   apt install -y certbot python3-certbot-nginx
   certbot --nginx -d api.yourdomain.com
   ```

8. **Deploy frontend:**
   - Build locally and upload `dist` folder
   - Or use Vercel/Netlify for frontend

### Notes:
- More control than PaaS
- Requires server management
- Good for learning
- Cost-effective for multiple apps

---

## Docker Deployment

### Local Docker Compose

1. **Install Docker and Docker Compose**

2. **Set environment variables:**
   ```bash
   # Create .env in project root
   echo "JWT_SECRET=$(node -e "console.log(require('crypto').randomBytes(64).toString('hex'))")" > .env
   ```

3. **Start services:**
   ```bash
   docker-compose up -d
   ```

4. **Check status:**
   ```bash
   docker-compose ps
   docker-compose logs -f backend
   ```

5. **Stop services:**
   ```bash
   docker-compose down
   ```

### Production Docker Deployment

1. **Build images:**
   ```bash
   # Backend
   cd backend
   docker build -t finance-manager-backend:latest .
   
   # Frontend (if needed)
   cd ../frontend
   docker build -t finance-manager-frontend:latest .
   ```

2. **Push to registry:**
   ```bash
   docker tag finance-manager-backend:latest your-registry/finance-backend:latest
   docker push your-registry/finance-backend:latest
   ```

3. **Deploy to server:**
   ```bash
   # On production server
   docker pull your-registry/finance-backend:latest
   docker run -d \
     -p 5000:5000 \
     -e NODE_ENV=production \
     -e DATABASE_URL=<db-url> \
     -e JWT_SECRET=<secret> \
     -e FRONTEND_URL=<frontend-url> \
     --name finance-backend \
     your-registry/finance-backend:latest
   ```

### Kubernetes Deployment

See DEPLOYMENT.md for Kubernetes configuration examples.

---

## Comparison Table

| Platform | Backend | Frontend | Database | Free Tier | Difficulty |
|----------|---------|----------|----------|-----------|------------|
| Heroku | ✅ | ❌ | ✅ | Limited | Easy |
| Railway | ✅ | ✅ | ✅ | $5/month | Easy |
| Vercel | ❌ | ✅ | ❌ | Yes | Easy |
| Netlify | ❌ | ✅ | ❌ | Yes | Easy |
| DigitalOcean App | ✅ | ✅ | ✅ | No | Easy |
| DigitalOcean Droplet | ✅ | ✅ | ✅ | No | Medium |
| Docker | ✅ | ✅ | ✅ | N/A | Medium |

## Recommended Combinations

### Best for Beginners
- **Frontend:** Vercel or Netlify
- **Backend:** Railway or Heroku
- **Database:** Included with Railway/Heroku

### Best for Learning
- **All:** DigitalOcean Droplet
- Full control and understanding

### Best for Production
- **Frontend:** Vercel (with CDN)
- **Backend:** Railway or DigitalOcean App Platform
- **Database:** Managed PostgreSQL

### Best for Cost
- **Frontend:** Vercel (free)
- **Backend:** Railway ($5 credit) or Heroku (limited free)
- **Database:** Included

## Next Steps

1. Choose your hosting platforms
2. Follow the specific guide above
3. Use DEPLOYMENT_CHECKLIST.md to verify
4. Refer to DEPLOYMENT.md for detailed configuration
5. Check ENVIRONMENT_VARIABLES.md for all required variables
