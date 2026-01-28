# 🚀 Deployment Guide

This guide will walk you through deploying your Book Inventory Management System to Vercel or Netlify.

## 📋 Prerequisites

Before deploying, ensure you have:
- ✅ A GitHub account
- ✅ Your code pushed to a GitHub repository
- ✅ All dependencies properly configured in `package.json`
- ✅ The application runs locally without errors

## 🔷 Option 1: Deploy to Vercel (Recommended)

Vercel is optimized for React applications and offers seamless deployment.

### Method A: Deploy via Vercel Dashboard (Easiest)

1. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Book Inventory Management System"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Go to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Click "Sign Up" or "Log In" with GitHub

3. **Import your project**
   - Click "Add New..." → "Project"
   - Select your GitHub repository
   - Vercel will auto-detect it's a Vite/React project

4. **Configure build settings** (usually auto-detected):
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

5. **Deploy**
   - Click "Deploy"
   - Wait 1-2 minutes for deployment to complete
   - Your app will be live at `https://your-app-name.vercel.app`

### Method B: Deploy via Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel
   ```
   
   Follow the prompts:
   - Set up and deploy? **Y**
   - Which scope? Select your account
   - Link to existing project? **N**
   - What's your project's name? **book-inventory-management**
   - In which directory is your code located? **.**
   - Want to override settings? **N**

4. **Deploy to production**
   ```bash
   vercel --prod
   ```

### Vercel Features:
- ✅ Automatic HTTPS
- ✅ Global CDN
- ✅ Instant rollbacks
- ✅ Preview deployments for branches
- ✅ Custom domains (free)

---

## 🟢 Option 2: Deploy to Netlify

Netlify is another excellent hosting platform with great React support.

### Method A: Deploy via Netlify Dashboard (Easiest)

1. **Push your code to GitHub** (same as Vercel step 1)

2. **Go to Netlify**
   - Visit [netlify.com](https://netlify.com)
   - Click "Sign Up" or "Log In" with GitHub

3. **Import your project**
   - Click "Add new site" → "Import an existing project"
   - Choose "Deploy with GitHub"
   - Authorize Netlify to access your repositories
   - Select your repository

4. **Configure build settings**:
   - **Branch to deploy**: `main`
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`

5. **Deploy**
   - Click "Deploy site"
   - Wait 1-2 minutes for deployment
   - Your app will be live at `https://random-name-12345.netlify.app`
   - You can customize this URL in Site Settings

### Method B: Deploy via Netlify CLI

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Build your project**
   ```bash
   npm run build
   ```

3. **Login to Netlify**
   ```bash
   netlify login
   ```

4. **Deploy**
   ```bash
   netlify deploy
   ```
   
   Follow the prompts:
   - Create & configure a new site? **Y**
   - Team: Select your team
   - Site name: **book-inventory-management** (or leave blank)
   - Publish directory: **dist**

5. **Deploy to production**
   ```bash
   netlify deploy --prod
   ```

### Netlify Features:
- ✅ Automatic HTTPS
- ✅ Global CDN
- ✅ Continuous deployment
- ✅ Form handling
- ✅ Serverless functions
- ✅ Custom domains (free)

---

## 🔄 Continuous Deployment

Both Vercel and Netlify support continuous deployment. Once set up:

1. **Make changes** to your code locally
2. **Commit and push** to GitHub:
   ```bash
   git add .
   git commit -m "Your commit message"
   git push
   ```
3. **Automatic deployment** happens within 1-2 minutes
4. **View your changes** at your deployment URL

---

## 🌐 Custom Domain Setup

### For Vercel:
1. Go to your project dashboard
2. Click "Settings" → "Domains"
3. Add your custom domain
4. Update your DNS records as instructed
5. Wait for DNS propagation (up to 48 hours)

### For Netlify:
1. Go to "Site settings" → "Domain management"
2. Click "Add custom domain"
3. Add your domain name
4. Update your DNS records as instructed
5. Enable HTTPS (automatic)

---

## 🐛 Troubleshooting

### Build Fails

**Issue**: "Command failed: npm run build"

**Solutions**:
1. Ensure all dependencies are in `package.json`
2. Test build locally: `npm run build`
3. Check for TypeScript errors
4. Verify Node.js version compatibility

### Blank Page After Deployment

**Issue**: Deployed site shows blank page

**Solutions**:
1. Check browser console for errors (F12)
2. Verify build directory is set to `dist` (Vite) or `build` (CRA)
3. Check that `index.html` is in the build output
4. Ensure all assets are properly referenced

### 404 on Routes (if using React Router)

**Issue**: Direct URLs return 404

**Solutions**:

**For Netlify**: Create `public/_redirects` file:
```
/*    /index.html   200
```

**For Vercel**: Create `vercel.json`:
```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/" }
  ]
}
```

---

## 📊 Monitoring

### Vercel Analytics
- Enable in project settings
- View real-time metrics
- Track Core Web Vitals

### Netlify Analytics
- Available on paid plans
- Server-side analytics
- No cookies needed

---

## 🔒 Environment Variables

If you need API keys or secrets:

### Vercel:
1. Project Settings → "Environment Variables"
2. Add key-value pairs
3. Choose environments (Production, Preview, Development)
4. Redeploy to apply changes

### Netlify:
1. Site Settings → "Environment variables"
2. Add key-value pairs
3. They're available in build and runtime

**Important**: Never commit API keys to GitHub!

---

## 📝 Deployment Checklist

Before deploying, verify:

- [ ] Code is pushed to GitHub
- [ ] Application runs locally (`npm run dev`)
- [ ] Build succeeds locally (`npm run build`)
- [ ] All dependencies are in `package.json`
- [ ] `.gitignore` includes `node_modules`, `dist`, `.env`
- [ ] README is complete with setup instructions
- [ ] No sensitive data in code
- [ ] API endpoints are configured correctly
- [ ] Error handling is implemented

---

## 🎉 Success!

Your Book Inventory Management System is now live!

**Next Steps:**
1. Share your deployment URL
2. Test all features on the live site
3. Monitor for any errors
4. Set up custom domain (optional)
5. Enable analytics (optional)

---

## 📞 Need Help?

- **Vercel Docs**: https://vercel.com/docs
- **Netlify Docs**: https://docs.netlify.com
- **Vite Docs**: https://vitejs.dev/guide/
- **React Docs**: https://react.dev

---

**Last Updated**: January 2026
