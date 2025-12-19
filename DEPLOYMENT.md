# Deployment Guide - Student Dropout Analysis System

Guide for deploying the application to production environments.

## 📋 Deployment Options

- [Heroku](#heroku-deployment)
- [AWS](#aws-deployment)
- [Digital Ocean](#digital-ocean-deployment)
- [Vercel + Heroku](#vercel--heroku-deployment)

## 🚀 Pre-Deployment Checklist

- [ ] All environment variables configured
- [ ] Database backups created
- [ ] SSL certificates obtained
- [ ] Domain purchased and configured
- [ ] Security headers configured
- [ ] CORS settings updated
- [ ] API rate limiting enabled
- [ ] Error logging configured
- [ ] Performance optimized
- [ ] All tests passing

## 🏆 Heroku Deployment

### Backend Deployment

#### Step 1: Prepare Backend

```bash
cd server

# Create Procfile
echo "web: node server.js" > Procfile

# Verify package.json has start script
# Should contain: "start": "node server.js"
```

#### Step 2: Deploy to Heroku

```bash
# Install Heroku CLI
# https://devcenter.heroku.com/articles/heroku-cli

# Login to Heroku
heroku login

# Create Heroku app
heroku create your-app-name-backend

# Add MongoDB Atlas URI
heroku config:set MONGODB_URI="your_mongodb_uri"
heroku config:set JWT_SECRET="your_jwt_secret"
heroku config:set NODE_ENV="production"

# Deploy
git push heroku main

# View logs
heroku logs --tail
```

#### Step 3: Get Backend URL

```bash
# Check deployed app
heroku apps:info your-app-name-backend

# Your backend will be: https://your-app-name-backend.herokuapp.com
```

### Frontend Deployment

#### Step 1: Build Frontend

```bash
cd client

# Create production build
npm run build

# Output: build/ folder (ready for deployment)
```

#### Step 2: Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy from client directory
vercel

# During setup, set environment variable:
# REACT_APP_API_URL=https://your-app-name-backend.herokuapp.com/api

# Output: https://project-name.vercel.app
```

## ☁️ AWS Deployment

### Backend on EC2

#### Step 1: Create EC2 Instance

```bash
# 1. Go to AWS Console
# 2. Launch EC2 instance (Ubuntu 20.04)
# 3. Allow ports: 22 (SSH), 5000 (App), 80 (HTTP), 443 (HTTPS)
```

#### Step 2: Connect and Setup

```bash
# SSH into instance
ssh -i your-key.pem ubuntu@your-instance-ip

# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2 (process manager)
sudo npm install -g pm2

# Install MongoDB (or use MongoDB Atlas)
sudo apt-get install -y mongodb-server
```

#### Step 3: Deploy Application

```bash
# Clone repository
git clone your-repo-url
cd project/server

# Install dependencies
npm install

# Create .env
cp .env.example .env
# Edit with nano/vi to add credentials

# Start with PM2
pm2 start server.js --name "dropout-backend"
pm2 startup
pm2 save

# Check status
pm2 status
```

#### Step 4: Configure Nginx (Reverse Proxy)

```bash
# Install Nginx
sudo apt-get install -y nginx

# Create Nginx config
sudo nano /etc/nginx/sites-available/default
```

Add this configuration:
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
# Test and restart Nginx
sudo nginx -t
sudo systemctl restart nginx
```

### Frontend on S3 + CloudFront

```bash
# 1. Create S3 bucket
# 2. Enable static website hosting
# 3. Upload build files
# 4. Create CloudFront distribution
# 5. Update DNS records

# Build frontend
cd client
npm run build

# Upload to S3 (using AWS CLI)
aws s3 sync build/ s3://your-bucket-name --delete
```

## 💧 Digital Ocean Deployment

### Using App Platform (Easiest)

#### Step 1: Deploy Backend

```bash
# 1. Go to Digital Ocean Console
# 2. Create new App
# 3. Connect GitHub repository
# 4. Configure build command:
#    cd server && npm install && npm run build
# 5. Set environment variables:
#    MONGODB_URI, JWT_SECRET, NODE_ENV
# 6. Deploy
```

#### Step 2: Deploy Frontend

```bash
# 1. Create new App for client
# 2. Connect GitHub
# 3. Build command: cd client && npm install && npm run build
# 4. Output directory: client/build
# 5. Set environment variable:
#    REACT_APP_API_URL=your-backend-url
# 6. Deploy
```

## 🔐 Production Security

### 1. Environment Variables

Create `.env.production` for production:

```env
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/db
JWT_SECRET=very-long-random-secret-key-min-32-chars
NODE_ENV=production
FRONTEND_URL=https://your-frontend-domain.com
```

### 2. Update CORS

```javascript
// server/server.js
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}));
```

### 3. Enable HTTPS

```bash
# Using Let's Encrypt (free SSL)
sudo apt-get install -y certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

### 4. Rate Limiting

```bash
# Install rate limiter
npm install express-rate-limit
```

```javascript
// server/server.js
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use('/api/', limiter);
```

### 5. Security Headers

```bash
npm install helmet
```

```javascript
// server/server.js
const helmet = require('helmet');
app.use(helmet());
```

## 🗄️ Database Management

### MongoDB Atlas (Recommended)

```bash
# 1. Create cluster at mongodb.com/cloud/atlas
# 2. Create database user
# 3. Whitelist IP addresses
# 4. Get connection string
# 5. Update MONGODB_URI

# Backup
# Enable automatic backups in Atlas console

# Monitoring
# Check Performance tab in Atlas console
```

### Backup Strategy

```bash
# Manual backup
mongodump --uri "mongodb+srv://..." --out ./backup

# Restore
mongorestore --uri "mongodb+srv://..." ./backup
```

## 📊 Monitoring & Logging

### Backend Logs

```bash
# Using PM2
pm2 logs dropout-backend

# Using Heroku
heroku logs --tail

# Send to external service
npm install winston
```

### Frontend Error Tracking

```bash
# Add error tracking service
npm install @sentry/react
```

```javascript
// client/src/index.jsx
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "your-sentry-dsn",
  environment: "production"
});
```

## 📈 Performance Optimization

### Frontend

```bash
# Build production version
npm run build

# Analyze bundle size
npm install --save-dev webpack-bundle-analyzer
```

### Backend

```javascript
// Add caching
app.use(express.static('public', { maxAge: '1d' }));

// Add gzip compression
const compression = require('compression');
app.use(compression());
```

## 🔄 Continuous Deployment

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Heroku
        uses: akhileshns/heroku-deploy@v3.12.12
        with:
          heroku_api_key: ${{secrets.HEROKU_API_KEY}}
          heroku_app_name: ${{secrets.HEROKU_APP_NAME}}
          heroku_email: ${{secrets.HEROKU_EMAIL}}
```

## 🚨 Troubleshooting Deployment

### Issue: 502 Bad Gateway

```bash
# Check if backend is running
pm2 status
pm2 restart all

# Check logs
pm2 logs
```

### Issue: CORS Errors

Update backend CORS:
```javascript
app.use(cors({
  origin: "https://your-frontend-domain.com",
  credentials: true
}));
```

### Issue: Slow Performance

```bash
# Check database indexes
db.students.createIndex({ university: 1 })
db.dropouts.createIndex({ university: 1, year: 1 })

# Check Node.js memory
node --max-old-space-size=2048 server.js
```

## 📋 Deployment Checklist

After deploying to production:

- [ ] Test all API endpoints
- [ ] Test authentication flow
- [ ] Verify data persistence
- [ ] Check SSL certificate
- [ ] Test on mobile devices
- [ ] Monitor error logs
- [ ] Backup database
- [ ] Document deployment procedure
- [ ] Set up monitoring alerts
- [ ] Performance test

## 📞 Post-Deployment Support

- Monitor application 24/7
- Set up error alerts
- Regular database backups
- Security patches updates
- Performance monitoring
- User support documentation

---

**Deployment Complete! 🎉**
