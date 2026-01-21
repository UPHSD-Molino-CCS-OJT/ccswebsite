# Deploying to Vercel - Quick Start Guide

## Prerequisites
- Vercel account (sign up at https://vercel.com)
- MySQL database hosted externally (PlanetScale, Railway, or similar)
- GitHub repository (recommended for continuous deployment)

## Step 1: Prepare Database
Since Vercel is serverless, you need an external MySQL database. Options:
- **PlanetScale** (recommended): Free tier, serverless MySQL compatible
- **Railway**: Offers MySQL with generous free tier
- **AWS RDS / DigitalOcean**: Managed database services

Export your local database:
```bash
mysqldump -u root -p ccsblogs > ccsblogs_backup.sql
```

Import to your hosted database using their respective tools.

## Step 2: Install Vercel CLI (Optional)
```bash
npm i -g vercel
```

## Step 3: Deploy via Vercel Dashboard

1. **Connect Repository**
   - Go to https://vercel.com/new
   - Import your Git repository
   - Vercel auto-detects Node.js projects

2. **Configure Environment Variables**
   Add these in Vercel Dashboard → Settings → Environment Variables:
   ```
   NODE_ENV=production
   PORT=3000
   DB_HOST=your-database-host
   DB_USER=your-database-user
   DB_PASSWORD=your-database-password
   DB_NAME=ccsblogs
   JWT_SECRET=your-secure-random-secret-key
   JWT_EXPIRE=7d
   MAX_FILE_SIZE=5242880
   ```

3. **Deploy**
   - Click "Deploy"
   - Vercel will build and deploy automatically

## Step 4: Deploy via CLI (Alternative)

```bash
# Login to Vercel
vercel login

# Deploy from project root
vercel

# Follow prompts to link project and set environment variables
```

## Important Notes

### File Uploads on Vercel
⚠️ **Vercel's serverless functions have ephemeral file systems** - uploaded files are NOT persisted between requests.

**Solutions:**
1. **Cloud Storage (Recommended)**: Migrate to AWS S3, Cloudinary, or Vercel Blob
2. **Vercel Blob**: Vercel's own file storage solution
   ```bash
   npm install @vercel/blob
   ```

### Database Connection Pooling
Update `config/database.js` for serverless environments to prevent connection exhaustion. Consider using connection limits or PlanetScale (which handles this automatically).

## Post-Deployment Checklist

- [ ] Test all API endpoints
- [ ] Verify admin login works
- [ ] Test file upload (implement cloud storage if needed)
- [ ] Check database connection
- [ ] Create admin account in production database
- [ ] Test authentication flows
- [ ] Verify CORS settings allow your domain

## Continuous Deployment

Once connected to Git, Vercel automatically:
- Deploys on every push to main branch
- Creates preview deployments for pull requests
- Provides unique URLs for each deployment

## Troubleshooting

**Database Connection Errors:**
- Verify environment variables in Vercel dashboard
- Check database allows connections from Vercel IPs (0.0.0.0/0 for most services)
- Ensure SSL/TLS settings match your database provider

**File Upload Issues:**
- Implement cloud storage (Vercel's filesystem is read-only for deployed files)
- Use Vercel Blob or AWS S3

**Authentication Problems:**
- Verify JWT_SECRET is set in environment variables
- Check CORS settings in server.js

## Custom Domain (Optional)

1. Go to Project Settings → Domains
2. Add your custom domain
3. Configure DNS records as instructed
4. Vercel provides automatic HTTPS
