# Student Dropout Analysis System - Quick Start Guide

## 🎯 Project Overview

A comprehensive full-stack web application for analyzing university student dropout patterns. Built with:
- **Frontend:** React.js with Tailwind CSS
- **Backend:** Node.js/Express with MongoDB
- **Visualization:** Interactive charts with Recharts

## 📁 What's Included

```
project/
├── server/              # Express backend with APIs
├── client/              # React frontend dashboard
├── README.md            # Main documentation
├── SETUP.md             # Installation guide
├── DEPLOYMENT.md        # Deployment instructions
└── .gitignore           # Git ignore file
```

## ⚡ Quick Start (5 Minutes)

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)
- npm or yarn

### 1️⃣ Install Backend

```bash
cd server
npm install
cp .env.example .env
# Edit .env with your MongoDB URI
npm start
```

### 2️⃣ Install Frontend

```bash
cd ../client
npm install
npm start
```

### 3️⃣ Login

Open `http://localhost:3000`
- Email: `admin@example.com`
- Password: `password`

## 🔑 Key Features

### 📊 Dashboard
- Real-time analytics and statistics
- Interactive charts (bar, pie, line)
- High-risk student group identification
- Department and gender-based analysis

### 🔍 Advanced Filtering
- Filter by University
- Filter by Year
- Filter by Gender
- Filter by Caste/Category
- Filter by Area (Urban/Rural)

### 👥 Data Management
- Student enrollment tracking
- Dropout record management
- CRUD operations for all data
- Search and filter capabilities

### 🔐 Security
- JWT authentication
- Password hashing
- Role-based access (Admin/Analyst/Viewer)
- Secure API endpoints

## 🌐 API Endpoints

### Authentication
```
POST /api/auth/register     - Create new user
POST /api/auth/login        - Login user
```

### Students
```
GET    /api/students        - List all students
POST   /api/students        - Create student
PUT    /api/students/:id    - Update student
DELETE /api/students/:id    - Delete student
```

### Dropouts
```
GET    /api/dropouts        - List all dropout records
POST   /api/dropouts        - Create dropout record
PUT    /api/dropouts/:id    - Update dropout record
DELETE /api/dropouts/:id    - Delete dropout record
```

### Analytics
```
GET /api/analytics/stats              - Overall statistics
GET /api/analytics/by-university      - By university
GET /api/analytics/by-gender          - By gender
GET /api/analytics/by-caste           - By caste/category
GET /api/analytics/by-area            - By area type
GET /api/analytics/by-year-semester   - By year and semester
GET /api/analytics/trends             - Historical trends
GET /api/analytics/high-risk-groups   - At-risk demographics
```

## 📊 Database Models

### User
- Name, Email, Password (hashed)
- Role (admin/analyst/viewer)
- University affiliation

### Student
- Enrollment ID, Name, Gender, Age
- Caste/Category, University, College
- Course, Area, Region
- Enrollment Year, Semester, Status

### Dropout
- Student reference, Enrollment ID
- Dropout Date, Year, Semester
- Reason (Financial/Academic/Personal/etc.)
- Demographics (Gender, Caste, Area)

## 🛠️ Tech Stack

### Frontend
- React 18.2
- React Router v6
- Recharts
- Tailwind CSS
- Axios

### Backend
- Express.js
- MongoDB/Mongoose
- JWT
- bcryptjs
- CORS

## 📚 Documentation

- **[SETUP.md](./SETUP.md)** - Detailed installation and setup guide
- **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Production deployment guide
- **[server/README.md](./server/README.md)** - Backend documentation
- **[client/README.md](./client/README.md)** - Frontend documentation

## 🚀 Development Workflow

### Terminal 1 - MongoDB
```bash
mongod
```

### Terminal 2 - Backend
```bash
cd server
npm run dev  # with auto-reload
```

### Terminal 3 - Frontend
```bash
cd client
npm start
```

## 📋 Sample Data

The system comes with sample data structures. Add test data through:
1. Login to application
2. Go to "Students" page
3. Click "Add Student"
4. Fill in details and submit

## 🔐 Default Credentials

```
Email:    admin@example.com
Password: password
```

You can also create new accounts via sign-up.

## 🌍 Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/student-dropout-db
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

### Frontend (.env.local)
```
REACT_APP_API_URL=http://localhost:5000/api
```

## 🎨 UI Components

- **Dashboard** - Main analytics view
- **Filter Bar** - Multi-criteria filtering
- **Stat Cards** - Key metrics display
- **Bar Chart** - University comparison
- **Pie Chart** - Gender/Category distribution
- **Line Chart** - Trend analysis
- **Header** - Navigation and user menu
- **Sidebar** - Page navigation

## 🔄 Key Workflows

### Adding a Student
1. Navigate to Students page
2. Click "Add Student"
3. Fill in enrollment details
4. Submit form

### Recording a Dropout
1. Navigate to Dropouts page
2. Click "Add Dropout Record"
3. Select reason and demographics
4. Submit

### Analyzing Dropouts
1. Go to Dashboard/Analytics
2. View charts and statistics
3. Use filters for specific analysis
4. Identify high-risk groups

## 📈 Analytics Features

- Dropout rate by university
- Gender-wise distribution
- Category-wise analysis
- Urban vs Rural comparison
- Year-over-year trends
- At-risk group identification
- Demographic breakdowns

## 🆘 Troubleshooting

**Backend won't start:**
- Check if port 5000 is in use
- Verify MongoDB is running
- Check environment variables

**Frontend won't load:**
- Clear browser cache
- Check if backend is running
- Verify .env.local settings

**Database connection error:**
- Ensure MongoDB is running
- Check MONGODB_URI
- For Atlas, verify IP whitelist

See [SETUP.md](./SETUP.md) for detailed troubleshooting.

## 📞 Support

For detailed guides, see:
- **Installation:** [SETUP.md](./SETUP.md)
- **Deployment:** [DEPLOYMENT.md](./DEPLOYMENT.md)
- **Backend:** [server/README.md](./server/README.md)
- **Frontend:** [client/README.md](./client/README.md)

## 🎓 Learning Path

1. Complete setup following [SETUP.md](./SETUP.md)
2. Explore Dashboard and features
3. Add sample data
4. Review backend code in `server/controllers/`
5. Review frontend code in `client/src/components/`
6. Customize for your needs

## ✨ Features Roadmap

- [ ] Data export (Excel/PDF)
- [ ] Advanced data filtering
- [ ] Email alerts
- [ ] Mobile app
- [ ] Predictive analytics
- [ ] Multi-language support
- [ ] Dark mode
- [ ] Performance dashboard

## 📄 Project Files

- `package.json` - Dependencies for backend
- `client/package.json` - Dependencies for frontend
- `server.js` - Main backend entry point
- `client/src/App.jsx` - Main frontend entry point
- `models/` - Database schemas
- `controllers/` - Business logic
- `routes/` - API endpoints

## 🎯 Next Steps

1. Follow [SETUP.md](./SETUP.md) for installation
2. Login with demo credentials
3. Explore the dashboard
4. Add your own data
5. Customize the application

---

## 📞 Quick Reference

| Task | Command |
|------|---------|
| Install backend | `cd server && npm install` |
| Install frontend | `cd client && npm install` |
| Start backend | `npm start` or `npm run dev` |
| Start frontend | `npm start` |
| Start MongoDB | `mongod` |
| Build frontend | `npm run build` |

---

**Ready to get started? Follow [SETUP.md](./SETUP.md)** 🚀

---

*Student Dropout Analysis System - Supporting Education Policy Decisions*
