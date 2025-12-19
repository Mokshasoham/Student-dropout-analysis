# Setup Guide - Student Dropout Analysis System

Complete setup instructions for the full-stack application.

## 📋 Table of Contents
1. [Prerequisites](#prerequisites)
2. [Project Setup](#project-setup)
3. [Backend Configuration](#backend-configuration)
4. [Frontend Configuration](#frontend-configuration)
5. [Database Setup](#database-setup)
6. [Running the Application](#running-the-application)
7. [Verification](#verification)

## 📦 Prerequisites

Before you begin, ensure you have installed:

- **Node.js** (v14.0.0 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **MongoDB** (v4.4 or higher)
  - Local: [Download Community Edition](https://www.mongodb.com/try/download/community)
  - Cloud: [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- **Git** (for version control)
- A code editor (VS Code recommended)

### Verify Installation

```bash
# Check Node.js
node --version
# Expected: v14.0.0+

# Check npm
npm --version
# Expected: 6.0.0+

# Check MongoDB (if local installation)
mongod --version
```

## 🚀 Project Setup

### Step 1: Extract/Clone Project

```bash
# Navigate to your workspace
cd "Desktop\project"

# List contents to verify structure
dir
```

You should see:
- `server/` - Backend application
- `client/` - Frontend application
- `README.md` - Main project documentation

### Step 2: Install Backend Dependencies

```bash
cd server

# Install all dependencies
npm install

# Verify installation
npm list
```

**Expected packages:**
- express
- mongoose
- jsonwebtoken
- bcryptjs
- cors
- dotenv

### Step 3: Install Frontend Dependencies

```bash
cd ../client

# Install all dependencies
npm install

# Verify installation
npm list
```

**Expected packages:**
- react
- react-router-dom
- axios
- recharts
- tailwindcss

## 🔧 Backend Configuration

### Step 1: Create Environment File

```bash
cd server

# Create .env file from template
copy .env.example .env
```

### Step 2: Configure Environment Variables

Open `server/.env` and update:

```env
# Server Port
PORT=5000

# MongoDB Connection
# Option A: Local MongoDB
MONGODB_URI=mongodb://localhost:27017/student-dropout-db

# Option B: MongoDB Atlas (Cloud)
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/student-dropout-db?retryWrites=true&w=majority

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

# Environment
NODE_ENV=development
```

### Step 3: Verify Backend Setup

```bash
# Start MongoDB (if using local)
# On Windows: Run mongod from PowerShell
# On Linux/Mac: mongod

# Test backend server
npm start
```

Expected output:
```
Server running on port 5000
MongoDB connected
```

If you see errors, check:
- MongoDB is running
- Port 5000 is not in use
- Environment variables are correct

## 🎨 Frontend Configuration

### Step 1: Create Environment File

```bash
cd client

# Create .env.local (or verify existing)
# The file should already contain:
REACT_APP_API_URL=http://localhost:5000/api
```

### Step 2: Configure Backend URL

If backend is on a different URL, update `.env.local`:

```env
REACT_APP_API_URL=http://your-backend-url:5000/api
```

### Step 3: Verify Frontend Setup

```bash
# Test development server
npm start
```

Expected:
- Browser opens to `http://localhost:3000`
- You see the login page
- No console errors

## 🗄️ Database Setup

### Option A: Local MongoDB

#### Windows
```bash
# 1. Download MongoDB Community Edition
# 2. Run installer and complete setup
# 3. MongoDB runs as a service

# Start MongoDB
mongod
```

#### Linux (Ubuntu/Debian)
```bash
# Install MongoDB
sudo apt-get install mongodb

# Start MongoDB
sudo systemctl start mongod

# Check status
sudo systemctl status mongod
```

#### macOS
```bash
# Install via Homebrew
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB
brew services start mongodb-community

# Check status
brew services list
```

### Option B: MongoDB Atlas (Cloud)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create free account
3. Create new cluster
4. Get connection string
5. Update `MONGODB_URI` in `.env`

Example connection string:
```
mongodb+srv://username:password@cluster.mongodb.net/student-dropout-db?retryWrites=true&w=majority
```

### Step 3: Verify Database Connection

```bash
# Using MongoDB Compass (GUI)
# 1. Download MongoDB Compass
# 2. Connect to: mongodb://localhost:27017
# 3. Should see default databases

# Or via MongoDB shell
mongosh

# In shell
show databases
use student-dropout-db
show collections
```

## ▶️ Running the Application

### Terminal Setup

Open **4 terminals** in your project directory:

#### Terminal 1: Start MongoDB (if local)
```bash
mongod
```

#### Terminal 2: Start Backend
```bash
cd server
npm start

# or for development mode with auto-reload
npm run dev
```

Expected output:
```
Server running on port 5000
MongoDB connected
```

#### Terminal 3: Start Frontend
```bash
cd client
npm start
```

Expected output:
```
Compiled successfully!
You can now view the app in your browser.
  Local:            http://localhost:3000
```

#### Terminal 4: (Optional) Keep for commands
```bash
# Keep available for running additional commands
cd project
```

## ✅ Verification

### Step 1: Check Backend

```bash
# Test in new terminal
curl http://localhost:5000/api/auth/register
# or visit: http://localhost:5000/api/auth/register

# Should show error about missing data (expected)
```

### Step 2: Check Frontend

- Open browser to `http://localhost:3000`
- You should see the login page
- Check browser console (F12) for errors

### Step 3: Test Authentication

1. Go to `http://localhost:3000`
2. Click "Sign Up"
3. Register with:
   - Name: Test User
   - Email: test@example.com
   - Password: password123
4. You should be logged in to dashboard

### Step 4: Test Dashboard

After login, verify:
- Dashboard loads with charts
- Statistics cards display
- Filter bar is interactive
- Navigation works

### Step 5: Check Database

Using MongoDB Compass or Shell:
```bash
mongosh
use student-dropout-db
db.users.find()  # Should show your registered user
```

## 🆘 Troubleshooting

### MongoDB Connection Error

**Error:** `MongoServerSelectionError: connect ECONNREFUSED`

**Solutions:**
- Ensure MongoDB is running (`mongod` in separate terminal)
- Check MONGODB_URI is correct
- If using Atlas, verify IP whitelist in MongoDB console

### Backend Port Already in Use

**Error:** `Error: listen EADDRINUSE: address already in use :::5000`

**Solutions:**
```bash
# Windows: Find process using port 5000
netstat -ano | findstr :5000

# Kill process
taskkill /PID <PID> /F

# macOS/Linux: Find and kill
lsof -i :5000
kill -9 <PID>
```

### Frontend Cannot Connect to Backend

**Error:** `CORS error` or `Failed to fetch`

**Solutions:**
- Backend must be running on port 5000
- Check REACT_APP_API_URL in `.env.local`
- Check backend CORS configuration
- Clear browser cache (Ctrl+Shift+Delete)

### npm Install Fails

**Error:** `ERR! code ERESOLVE`

**Solutions:**
```bash
# Clear npm cache
npm cache clean --force

# Try install again
npm install

# Or use legacy dependency resolution
npm install --legacy-peer-deps
```

### Port 3000 Already in Use

**Error:** `Something is already running on port 3000`

**Solutions:**
```bash
# Find process
lsof -i :3000  # macOS/Linux
netstat -ano | findstr :3000  # Windows

# Kill process and restart
npm start
```

## 📝 Default Demo Credentials

```
Email: admin@example.com
Password: password
```

You can use these to login or create your own account.

## 🔄 Development Workflow

1. Backend changes require manual restart
2. Frontend auto-reloads on file save
3. Database changes persist between restarts
4. Monitor all 3 terminals for errors

## 📚 Next Steps

After successful setup:

1. **Add Sample Data:**
   - Use Students page to add students
   - Use Dropouts page to add dropout records

2. **Explore Features:**
   - Check Dashboard analytics
   - Try different filters
   - Export data functionality

3. **Customization:**
   - Modify UI in `client/src/components/`
   - Update API in `server/controllers/`
   - Extend database models in `server/models/`

## 🎓 Learning Resources

- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Recharts](https://recharts.org/)

## 📞 Support

If you encounter issues:

1. Check this guide's Troubleshooting section
2. Review error messages carefully
3. Check backend/frontend terminal outputs
4. Verify all prerequisites are installed
5. Ensure all services are running

---

**Setup Complete! 🎉**

Your Student Dropout Analysis System is ready to use!
