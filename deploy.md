# 🚀 Deployment Guide for Coffee Menu Website

## 🎯 Quick Solution (Recommended)

### Option 1: Netlify Functions (Current Setup)
**This is already configured and ready to deploy!**

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify:**
   - Go to [netlify.com](https://netlify.com)
   - Sign up/Login
   - Click "New site from Git"
   - Connect your GitHub repository
   - Set build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click "Deploy site"

3. **✅ Done!** The Netlify function will automatically handle the backend data

---

## 🔄 Alternative: Static Data (No Backend)

If you want to eliminate the backend entirely:

1. **Switch to static data:**
   ```bash
   # Replace the import in CoffeeMenu.jsx
   # Change: import fetchCoffeeData from "../services/CoffeeData";
   # To: import fetchCoffeeData from "../services/CoffeeDataStatic";
   ```

2. **Build and deploy:**
   ```bash
   npm run build
   # Deploy the dist folder to any static hosting service
   ```

---

## 🛠️ Other Deployment Options

### Option 2: Separate Backend Hosting

**Frontend (Netlify):**
- Deploy `dist` folder
- Update API URL in `CoffeeData.jsx` to point to your backend

**Backend (Choose one):**
- **Railway**: `railway.app` - Easy Node.js deployment
- **Render**: `render.com` - Free tier available
- **Heroku**: `heroku.com` - Popular choice
- **Vercel**: `vercel.com` - Great for Node.js
- **DigitalOcean App Platform**: `digitalocean.com`

### Option 3: Full-Stack Deployment

**Deploy both together:**
- **Vercel**: Supports both frontend and backend
- **Netlify**: Frontend + Functions (current setup)
- **Railway**: Full-stack deployment

---

## 📁 Current File Structure

```
coffee-menu-website/
├── netlify/
│   └── functions/
│       └── coffee-menu.js          # Serverless function
├── src/
│   ├── data/
│   │   └── coffeeData.js           # Static data (alternative)
│   ├── services/
│   │   ├── CoffeeData.jsx          # API version (current)
│   │   └── CoffeeDataStatic.jsx    # Static version (alternative)
│   └── ...
├── netlify.toml                     # Netlify configuration
├── public/
│   └── _redirects                   # SPA routing
└── deploy.md                        # This guide
```

---

## 🧪 Testing Locally

### Test Netlify Functions:
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Run locally with functions
netlify dev
```

### Test Static Version:
```bash
# Switch to static data
# Update CoffeeMenu.jsx import
npm run dev
```

---

## ✅ What's Already Done

- ✅ Netlify function created (`netlify/functions/coffee-menu.js`)
- ✅ Frontend configured to use Netlify function in production
- ✅ Static data alternative created (`src/data/coffeeData.js`)
- ✅ Netlify configuration (`netlify.toml`)
- ✅ SPA routing configured (`public/_redirects`)
- ✅ Environment-based API URL switching

---

## 🚀 Ready to Deploy!

**Just run these commands:**

```bash
# Build the project
npm run build

# Deploy to Netlify (drag & drop dist folder)
# OR connect your GitHub repo to Netlify
```

**Your app will work immediately with the Netlify function handling all data!** 🎉
