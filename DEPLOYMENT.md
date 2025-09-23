# 🚀 Deployment Guide

This guide covers deploying Nitesh's MERN Portfolio to various platforms.

## 📋 Pre-deployment Checklist

- [ ] Environment variables configured
- [ ] Database setup completed
- [ ] Build process tested locally
- [ ] Performance optimized
- [ ] Security measures implemented

## 🌐 Frontend Deployment

### Netlify (Recommended)

1. **Connect Repository**
   ```bash
   # Push to GitHub
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Netlify Configuration**
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Node version: `18`

3. **Environment Variables**
   ```
   VITE_API_URL=https://your-backend-url.com/api
   ```

### Vercel

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel --prod
   ```

3. **Configuration (vercel.json)**
   ```json
   {
     "framework": "vite",
     "buildCommand": "npm run build",
     "outputDirectory": "dist",
     "installCommand": "npm install",
     "env": {
       "VITE_API_URL": "@vite-api-url"
     }
   }
   ```

### GitHub Pages

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add deployment script**
   ```json
   {
     "scripts": {
       "deploy": "npm run build && gh-pages -d dist"
     }
   }
   ```

3. **Deploy**
   ```bash
   npm run deploy
   ```

## 🔧 Backend Deployment

### Heroku

1. **Install Heroku CLI**
   ```bash
   # Follow: https://devcenter.heroku.com/articles/heroku-cli
   ```

2. **Create Heroku App**
   ```bash
   heroku create your-portfolio-api
   heroku addons:create mongolab:sandbox
   ```

3. **Configure Environment Variables**
   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set JWT_SECRET=your-jwt-secret
   heroku config:set EMAIL_USER=your-email
   # ... other variables
   ```

4. **Procfile**
   ```
   web: cd server && npm start
   ```

5. **Deploy**
   ```bash
   git push heroku main
   ```

### Railway

1. **Connect GitHub Repository**
   - Visit railway.app
   - Connect GitHub repo
   - Select server directory

2. **Environment Variables**
   ```
   NODE_ENV=production
   MONGODB_URI=${{ MONGODB_URI }}
   PORT=${{ PORT }}
   ```

3. **Railway.json**
   ```json
   {
     "build": {
       "builder": "NIXPACKS"
     },
     "deploy": {
       "startCommand": "cd server && npm start",
       "restartPolicyType": "ON_FAILURE"
     }
   }
   ```

### DigitalOcean App Platform

1. **App Spec (app.yaml)**
   ```yaml
   name: portfolio-api
   services:
   - name: api
     source_dir: /server
     github:
       repo: your-username/portfolio
       branch: main
     run_command: npm start
     environment_slug: node-js
     instance_count: 1
     instance_size_slug: basic-xxs
     envs:
     - key: NODE_ENV
       value: production
   ```

## 💾 Database Deployment

### MongoDB Atlas (Recommended)

1. **Create Cluster**
   - Visit mongodb.com/cloud/atlas
   - Create free cluster
   - Note connection string

2. **Security Setup**
   ```bash
   # Whitelist IP addresses
   # Create database user
   # Configure network access
   ```

3. **Connection String**
   ```
   mongodb+srv://username:password@cluster.mongodb.net/portfolio?retryWrites=true&w=majority
   ```

### Local MongoDB with Docker

1. **docker-compose.yml**
   ```yaml
   version: '3.8'
   services:
     mongodb:
       image: mongo:latest
       container_name: portfolio-mongo
       restart: unless-stopped
       ports:
         - "27017:27017"
       environment:
         MONGO_INITDB_ROOT_USERNAME: admin
         MONGO_INITDB_ROOT_PASSWORD: password
       volumes:
         - mongodb_data:/data/db
   
   volumes:
     mongodb_data:
   ```

## 🐳 Docker Deployment

### Dockerfile (Full Stack)

```dockerfile
# Multi-stage build for frontend
FROM node:18-alpine AS frontend-build
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build

# Backend stage
FROM node:18-alpine AS backend
WORKDIR /app
COPY server/package*.json ./
RUN npm ci --only=production
COPY server/ ./

# Final stage
FROM node:18-alpine
WORKDIR /app

# Copy backend
COPY --from=backend /app ./server
# Copy frontend build
COPY --from=frontend-build /app/dist ./public

EXPOSE 5000
CMD ["node", "server/index.js"]
```

### Docker Compose (Development)

```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "5000:5000"
    environment:
      - NODE_ENV=production
      - MONGODB_URI=mongodb://mongo:27017/portfolio
    depends_on:
      - mongo
    restart: unless-stopped

  mongo:
    image: mongo:latest
    ports:
      - "27017:27017"
    volumes:
      - mongodb_data:/data/db
    restart: unless-stopped

volumes:
  mongodb_data:
```

## 🔐 Security Configuration

### Environment Variables

```bash
# Production Security
NODE_ENV=production
CORS_ORIGIN=https://your-domain.com
JWT_SECRET=super-long-random-string-here
RATE_LIMIT_WINDOW=900000
RATE_LIMIT_MAX=100

# Database Security
MONGODB_URI=mongodb+srv://secure-connection
DB_SSL=true
```

### Security Headers

```javascript
// server/middleware/security.js
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
}));
```

## 🚀 CI/CD Pipeline

### GitHub Actions

```yaml
# .github/workflows/deploy.yml
name: Deploy Portfolio

on:
  push:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run lint
      - run: npm run type-check
      - run: npm run build

  deploy-frontend:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy to Netlify
        uses: nwtgck/actions-netlify@v2.0
        with:
          publish-dir: './dist'
        env:
          NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
          NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}

  deploy-backend:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy to Heroku
        uses: akhileshns/heroku-deploy@v3.12.12
        with:
          heroku_api_key: ${{ secrets.HEROKU_API_KEY }}
          heroku_app_name: "your-portfolio-api"
          heroku_email: "your-email@example.com"
```

## 📊 Performance Optimization

### Build Optimization

```javascript
// vite.config.ts
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          animations: ['framer-motion'],
          ui: ['lucide-react'],
        },
      },
    },
    chunkSizeWarningLimit: 1000,
  },
});
```

### Image Optimization

```bash
# Install image optimization tools
npm install --save-dev imagemin imagemin-webp

# Optimize images before deployment
npm run optimize-images
```

## 🔍 Monitoring & Analytics

### Error Tracking (Sentry)

```javascript
// Frontend
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: process.env.VITE_SENTRY_DSN,
  environment: process.env.NODE_ENV,
});

// Backend  
import * as Sentry from "@sentry/node";

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
});
```

### Analytics (Google Analytics 4)

```html
<!-- Add to index.html -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## 🎯 Domain & SSL

### Custom Domain Setup

1. **DNS Configuration**
   ```
   Type: CNAME
   Name: www
   Value: your-app.netlify.app
   
   Type: A
   Name: @
   Values: 
     75.2.60.5
     99.83.190.102
   ```

2. **SSL Certificate**
   - Most platforms provide automatic HTTPS
   - For custom setup, use Let's Encrypt

### Domain Providers
- **Namecheap** - Affordable domains
- **Google Domains** - Easy integration
- **Cloudflare** - DNS + CDN + Security

## 🔧 Troubleshooting

### Common Issues

1. **Build Failures**
   ```bash
   # Clear cache and reinstall
   npm run clean
   rm package-lock.json
   npm install
   ```

2. **Environment Variables Not Loading**
   ```bash
   # Check variable names (VITE_ prefix for frontend)
   # Restart development server
   # Verify platform-specific configuration
   ```

3. **CORS Issues**
   ```javascript
   // Update CORS configuration
   app.use(cors({
     origin: process.env.FRONTEND_URL,
     credentials: true
   }));
   ```

4. **Database Connection Issues**
   ```bash
   # Check MongoDB URI format
   # Verify network access whitelist
   # Test connection string locally
   ```

### Deployment Checklist

- [ ] All environment variables set
- [ ] Database accessible from deployment platform
- [ ] Build process completes without errors
- [ ] Static assets loading correctly
- [ ] API endpoints responding
- [ ] HTTPS enforced
- [ ] Error tracking configured
- [ ] Analytics tracking active
- [ ] Performance optimized (Lighthouse score > 90)
- [ ] SEO meta tags configured

---

## 🆘 Support

If you encounter issues during deployment:

1. **Check Platform Status Pages**
   - Netlify Status
   - Heroku Status  
   - Vercel Status

2. **Review Logs**
   ```bash
   # Netlify
   netlify logs
   
   # Heroku
   heroku logs --tail
   
   # Vercel
   vercel logs
   ```

3. **Community Support**
   - Platform-specific documentation
   - Stack Overflow
   - GitHub Issues

**Happy Deploying! 🚀**