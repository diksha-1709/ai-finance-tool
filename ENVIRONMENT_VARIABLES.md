# Environment Variables Documentation

This document describes all environment variables used in the Personal Finance Manager application.

## Backend Environment Variables

### Required Variables

#### `NODE_ENV`
- **Description**: Application environment
- **Values**: `development`, `production`, `test`
- **Default**: `development`
- **Example**: `NODE_ENV=production`

#### `PORT`
- **Description**: Port number for the backend server
- **Default**: `5000`
- **Example**: `PORT=5000`

#### `DATABASE_URL`
- **Description**: PostgreSQL connection string
- **Format**: `postgresql://username:password@host:port/database_name`
- **Example**: `DATABASE_URL=postgresql://user:pass@localhost:5432/finance_manager`
- **Production**: Use connection string from your database provider
  - Heroku: Automatically set as `DATABASE_URL`
  - Railway: Available in database settings
  - AWS RDS: Construct from endpoint details

#### `JWT_SECRET`
- **Description**: Secret key for signing JWT tokens
- **Requirements**: 
  - Minimum 32 characters
  - Use cryptographically secure random string
  - Never reuse across environments
- **Generate**: 
  ```bash
  node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
  ```
- **Example**: `JWT_SECRET=a1b2c3d4e5f6...` (64+ characters)
- **Security**: Never commit to version control

#### `FRONTEND_URL`
- **Description**: URL of the frontend application (for CORS)
- **Development**: `http://localhost:3000`
- **Production**: Your production frontend domain
- **Example**: `FRONTEND_URL=https://finance-app.vercel.app`
- **Important**: 
  - Include protocol (http:// or https://)
  - No trailing slash
  - Must match exactly

### Optional Variables

#### `GOOGLE_CLIENT_ID`
- **Description**: Google OAuth client ID (if implementing Google login)
- **Required**: Only if using Google OAuth
- **Obtain**: Google Cloud Console
- **Example**: `GOOGLE_CLIENT_ID=123456789-abc.apps.googleusercontent.com`

#### `GOOGLE_CLIENT_SECRET`
- **Description**: Google OAuth client secret
- **Required**: Only if using Google OAuth
- **Obtain**: Google Cloud Console
- **Example**: `GOOGLE_CLIENT_SECRET=GOCSPX-abc123...`
- **Security**: Never commit to version control

## Frontend Environment Variables

### Required Variables

#### `VITE_API_URL`
- **Description**: Backend API base URL
- **Development**: `http://localhost:5000`
- **Production**: Your production backend domain
- **Example**: `VITE_API_URL=https://api.finance-app.com`
- **Important**: 
  - Include protocol (http:// or https://)
  - No trailing slash
  - Must be accessible from browser

### Optional Variables

#### `VITE_GOOGLE_CLIENT_ID`
- **Description**: Google OAuth client ID for frontend
- **Required**: Only if using Google OAuth
- **Example**: `VITE_GOOGLE_CLIENT_ID=123456789-abc.apps.googleusercontent.com`
- **Note**: Can be committed (public client ID)

## Environment-Specific Configuration

### Development Environment

**Backend (.env):**
```bash
NODE_ENV=development
PORT=5000
DATABASE_URL=postgresql://user:password@localhost:5432/finance_manager
JWT_SECRET=dev-secret-key-not-for-production
FRONTEND_URL=http://localhost:3000
```

**Frontend (.env):**
```bash
VITE_API_URL=http://localhost:5000
```

### Production Environment

**Backend (.env.production):**
```bash
NODE_ENV=production
PORT=5000
DATABASE_URL=postgresql://prod_user:secure_pass@db.provider.com:5432/finance_prod
JWT_SECRET=<64-character-random-string>
FRONTEND_URL=https://your-app.vercel.app
```

**Frontend (.env.production):**
```bash
VITE_API_URL=https://api.your-domain.com
```

### Test Environment

**Backend (.env.test):**
```bash
NODE_ENV=test
PORT=5001
DATABASE_URL=postgresql://user:password@localhost:5432/finance_manager_test
JWT_SECRET=test-secret-key
FRONTEND_URL=http://localhost:3001
```

## Platform-Specific Configuration

### Heroku

Set environment variables using Heroku CLI:
```bash
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=<your-secret>
heroku config:set FRONTEND_URL=https://your-frontend.com
```

Database URL is automatically set by Heroku Postgres addon.

### Railway

1. Go to your project settings
2. Navigate to "Variables" tab
3. Add each environment variable
4. Database URL is automatically injected

### Vercel (Frontend)

1. Go to project settings
2. Navigate to "Environment Variables"
3. Add `VITE_API_URL`
4. Set for Production, Preview, and Development environments

### Netlify (Frontend)

1. Go to Site settings
2. Navigate to "Build & deploy" → "Environment"
3. Add `VITE_API_URL`

### AWS / DigitalOcean / VPS

Create `.env.production` file on server:
```bash
# On server
cd /path/to/backend
nano .env.production
# Add all required variables
```

Or use environment variables in systemd service file.

## Docker Configuration

### Docker Compose

Environment variables can be set in `docker-compose.yml`:
```yaml
environment:
  NODE_ENV: production
  JWT_SECRET: ${JWT_SECRET}
  DATABASE_URL: postgresql://user:pass@db:5432/dbname
```

Or use `.env` file in project root:
```bash
JWT_SECRET=your-secret-here
```

### Kubernetes

Create ConfigMap for non-sensitive data:
```yaml
apiVersion: v1
kind: ConfigMap
metadata:
  name: finance-manager-config
data:
  NODE_ENV: production
  PORT: "5000"
  FRONTEND_URL: https://your-frontend.com
```

Create Secret for sensitive data:
```yaml
apiVersion: v1
kind: Secret
metadata:
  name: finance-manager-secrets
type: Opaque
stringData:
  JWT_SECRET: your-secret-here
  DATABASE_URL: postgresql://...
```

## Security Best Practices

### DO:
- ✅ Use different JWT secrets for each environment
- ✅ Generate JWT secrets with cryptographic randomness
- ✅ Use `.env.production` for production (not committed)
- ✅ Use environment variable management tools (AWS Secrets Manager, HashiCorp Vault)
- ✅ Rotate secrets periodically
- ✅ Use HTTPS in production
- ✅ Restrict database access by IP

### DON'T:
- ❌ Commit `.env.production` to version control
- ❌ Use the same JWT secret across environments
- ❌ Use weak or short JWT secrets
- ❌ Expose database credentials in logs
- ❌ Use development secrets in production
- ❌ Share secrets via email or chat

## Validation Checklist

Before deploying, verify:

- [ ] All required environment variables are set
- [ ] JWT_SECRET is strong and unique (64+ characters)
- [ ] DATABASE_URL points to correct database
- [ ] FRONTEND_URL matches actual frontend domain
- [ ] VITE_API_URL matches actual backend domain
- [ ] CORS will allow frontend to access backend
- [ ] No secrets are committed to version control
- [ ] Production uses HTTPS for both frontend and backend
- [ ] Database credentials are secure
- [ ] Environment variables are backed up securely

## Troubleshooting

### "CORS Error" in browser console
- Check `FRONTEND_URL` in backend matches frontend domain exactly
- Verify protocol (http vs https)
- Remove trailing slashes

### "Cannot connect to database"
- Verify `DATABASE_URL` format is correct
- Check database server is accessible
- Verify credentials are correct
- Check firewall rules

### "Invalid token" or authentication errors
- Verify `JWT_SECRET` is set and consistent
- Check token is being sent in Authorization header
- Verify token hasn't expired

### "API request failed" in frontend
- Check `VITE_API_URL` points to correct backend
- Verify backend is running and accessible
- Check network tab in browser dev tools

## Getting Help

If you encounter issues with environment variables:

1. Check this documentation
2. Verify all variables are set correctly
3. Check application logs for specific errors
4. Review hosting provider documentation
5. Check CORS and network connectivity
