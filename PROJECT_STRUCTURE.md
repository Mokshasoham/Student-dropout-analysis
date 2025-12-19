# Project Structure Documentation

Complete file tree and descriptions for the Student Dropout Analysis System.

## 📂 Complete Project Structure

```
project/
│
├── 📄 README.md                    # Main project documentation
├── 📄 QUICKSTART.md               # Quick start guide (5 minutes)
├── 📄 SETUP.md                    # Detailed setup instructions
├── 📄 DEPLOYMENT.md               # Production deployment guide
├── 📄 .gitignore                  # Git ignore rules
│
├── 📁 server/                     # Backend Application
│   ├── 📄 package.json            # Backend dependencies
│   ├── 📄 .env.example            # Environment template
│   ├── 📄 .gitignore              # Git ignore for backend
│   ├── 📄 README.md               # Backend documentation
│   ├── 📄 server.js               # Main entry point
│   ├── 📄 seedData.js             # Sample data for development
│   │
│   ├── 📁 config/
│   │   └── db.js                  # MongoDB connection
│   │
│   ├── 📁 middleware/
│   │   ├── auth.js                # JWT authentication
│   │   └── validation.js          # Input validation
│   │
│   ├── 📁 models/
│   │   ├── User.js                # User schema
│   │   ├── Student.js             # Student enrollment schema
│   │   └── Dropout.js             # Dropout record schema
│   │
│   ├── 📁 controllers/
│   │   ├── authController.js      # Login/Register logic
│   │   ├── studentController.js   # Student CRUD operations
│   │   ├── dropoutController.js   # Dropout CRUD operations
│   │   └── analyticsController.js # Analytics aggregations
│   │
│   ├── 📁 routes/
│   │   ├── auth.js                # Auth endpoints
│   │   ├── students.js            # Student endpoints
│   │   ├── dropouts.js            # Dropout endpoints
│   │   └── analytics.js           # Analytics endpoints
│   │
│   └── 📁 utils/
│       └── errorHandler.js        # Error handling utilities
│
├── 📁 client/                     # Frontend Application
│   ├── 📄 package.json            # Frontend dependencies
│   ├── 📄 .env.local              # Frontend env (configured)
│   ├── 📄 .env.example            # Environment template
│   ├── 📄 .gitignore              # Git ignore for frontend
│   ├── 📄 README.md               # Frontend documentation
│   ├── 📄 tailwind.config.js      # Tailwind CSS config
│   ├── 📄 postcss.config.js       # PostCSS config
│   ├── 📄 tsconfig.json           # TypeScript config
│   │
│   ├── 📁 public/
│   │   └── index.html             # HTML template
│   │
│   └── 📁 src/
│       ├── 📄 index.jsx           # React entry point
│       ├── 📄 index.css           # Global styles
│       ├── 📄 App.jsx             # Main App component
│       │
│       ├── 📁 components/
│       │   ├── Dashboard.jsx      # Main dashboard
│       │   ├── FilterBar.jsx      # Filter component
│       │   ├── Header.jsx         # Top navigation
│       │   ├── Sidebar.jsx        # Side navigation
│       │   ├── StatCard.jsx       # Statistics card
│       │   ├── BarChart.jsx       # Bar chart component
│       │   ├── PieChart.jsx       # Pie chart component
│       │   ├── LineChart.jsx      # Line chart component
│       │   ├── ErrorBoundary.jsx  # Error handling
│       │   └── LoadingSpinner.jsx # Loading indicator
│       │
│       ├── 📁 pages/
│       │   ├── LoginPage.jsx      # Login/Register page
│       │   ├── StudentsPage.jsx   # Students management
│       │   ├── DroppoutsPage.jsx  # Dropout records
│       │   └── AnalyticsPage.jsx  # Analytics view
│       │
│       ├── 📁 services/
│       │   └── api.js             # API service layer
│       │
│       └── 📁 utils/
│           ├── helpers.js         # Utility functions
│           └── sampleData.js      # Sample data
│
└── 📁 .github/
    └── 📁 workflows/              # GitHub Actions (optional)
```

## 📖 File Descriptions

### Root Level Files

| File | Purpose |
|------|---------|
| `README.md` | Main project documentation with features and setup |
| `QUICKSTART.md` | 5-minute quick start guide |
| `SETUP.md` | Comprehensive installation guide |
| `DEPLOYMENT.md` | Production deployment instructions |
| `.gitignore` | Global git ignore rules |

### Backend Files

#### Configuration & Entry
| File | Purpose |
|------|---------|
| `server.js` | Express app initialization, middleware setup |
| `package.json` | Node dependencies and scripts |
| `.env.example` | Environment variable template |
| `seedData.js` | Sample data for testing |

#### Database (`config/`)
| File | Purpose |
|------|---------|
| `db.js` | MongoDB connection function |

#### Middleware (`middleware/`)
| File | Purpose |
|------|---------|
| `auth.js` | JWT token verification middleware |
| `validation.js` | Input validation middleware |

#### Models (`models/`)
| File | Purpose |
|------|---------|
| `User.js` | User schema (name, email, password, role) |
| `Student.js` | Student schema (enrollment, demographics) |
| `Dropout.js` | Dropout schema (reasons, dates, demographics) |

#### Controllers (`controllers/`)
| File | Purpose |
|------|---------|
| `authController.js` | Register and login logic |
| `studentController.js` | CRUD operations for students |
| `dropoutController.js` | CRUD operations for dropouts |
| `analyticsController.js` | Data aggregation and analytics |

#### Routes (`routes/`)
| File | Purpose |
|------|---------|
| `auth.js` | Authentication endpoints |
| `students.js` | Student management endpoints |
| `dropouts.js` | Dropout record endpoints |
| `analytics.js` | Analytics endpoints |

#### Utils (`utils/`)
| File | Purpose |
|------|---------|
| `errorHandler.js` | Error handling utilities |

### Frontend Files

#### Configuration & Entry
| File | Purpose |
|------|---------|
| `src/index.jsx` | React app entry point |
| `src/App.jsx` | Main app component with routing |
| `package.json` | React dependencies and scripts |
| `tailwind.config.js` | Tailwind CSS configuration |
| `postcss.config.js` | PostCSS plugins |

#### Components (`src/components/`)
| File | Purpose |
|------|---------|
| `Dashboard.jsx` | Main dashboard with all charts |
| `FilterBar.jsx` | Multi-criteria filter interface |
| `Header.jsx` | Top navigation bar |
| `Sidebar.jsx` | Side navigation menu |
| `StatCard.jsx` | Statistics display cards |
| `BarChart.jsx` | Bar chart visualization |
| `PieChart.jsx` | Pie chart visualization |
| `LineChart.jsx` | Line chart visualization |
| `ErrorBoundary.jsx` | Error handling component |
| `LoadingSpinner.jsx` | Loading indicator |

#### Pages (`src/pages/`)
| File | Purpose |
|------|---------|
| `LoginPage.jsx` | Login and registration page |
| `StudentsPage.jsx` | Student management interface |
| `DroppoutsPage.jsx` | Dropout record management |
| `AnalyticsPage.jsx` | Analytics dashboard wrapper |

#### Services (`src/services/`)
| File | Purpose |
|------|---------|
| `api.js` | API calls and axios configuration |

#### Utils (`src/utils/`)
| File | Purpose |
|------|---------|
| `helpers.js` | Utility functions (formatting, calculations) |
| `sampleData.js` | Sample data for development |

### Public Files

| File | Purpose |
|------|---------|
| `public/index.html` | HTML template for React app |

## 🔄 Data Flow

```
User Input (UI)
    ↓
React Component (client/src/components/)
    ↓
API Service (client/src/services/api.js)
    ↓
Express Route (server/routes/)
    ↓
Middleware (authentication, validation)
    ↓
Controller (business logic)
    ↓
Model (database operations)
    ↓
MongoDB Database
```

## 🔌 API Integration Flow

```
Frontend (React)
    ↓
axios (client/src/services/api.js)
    ↓
Express Routes
    ↓
Controllers & Business Logic
    ↓
Mongoose Models
    ↓
MongoDB
```

## 📝 Key Technologies Used

### Backend Stack
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Frontend Stack
- **React 18** - UI framework
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **Recharts** - Charts
- **Axios** - HTTP client

## 🗂️ Common Tasks & Files

| Task | Files Involved |
|------|----------------|
| Add new API endpoint | `server/routes/`, `server/controllers/` |
| Add database model | `server/models/` |
| Create UI component | `client/src/components/` |
| Add new page | `client/src/pages/` |
| Styling | `client/src/index.css`, `tailwind.config.js` |
| Authentication | `server/middleware/auth.js`, `client/services/api.js` |

## 🚀 Development Tips

### Backend Changes
1. Edit file in `server/` directory
2. Restart server (`npm start` or `npm run dev`)
3. Test API with curl or Postman

### Frontend Changes
1. Edit file in `client/src/` directory
2. Changes auto-reload (hot module replacement)
3. Check browser for updates

### Database Changes
1. Update schema in `server/models/`
2. Update controller logic in `server/controllers/`
3. Update frontend components as needed

## 📊 File Dependencies

### Critical Files (Cannot be deleted)
- `server.js` - Backend entry point
- `client/src/index.jsx` - Frontend entry point
- `server/models/User.js` - Required for authentication
- `server/middleware/auth.js` - Required for security

### Important Files (Functional core)
- All files in `controllers/` - Business logic
- All files in `routes/` - API endpoints
- All files in `models/` - Database schemas

### Optional Files (Enhancements)
- `seedData.js` - Testing data
- `utils/` - Helper functions
- Component files - UI components

## 📚 Configuration Files

| File | Configures |
|------|-----------|
| `.env` | Backend variables |
| `.env.local` | Frontend variables |
| `package.json` | Dependencies & scripts |
| `tailwind.config.js` | Tailwind CSS |
| `tsconfig.json` | TypeScript (if used) |

## 🔐 Security Files

| File | Purpose |
|------|---------|
| `server/middleware/auth.js` | JWT verification |
| `server/middleware/validation.js` | Input validation |
| `server/controllers/authController.js` | Password hashing |

## 📈 Analytics Files

| File | Purpose |
|------|---------|
| `server/controllers/analyticsController.js` | Data aggregation |
| `client/components/Dashboard.jsx` | Chart display |
| `client/components/BarChart.jsx` | Chart rendering |
| `client/components/PieChart.jsx` | Chart rendering |
| `client/components/LineChart.jsx` | Chart rendering |

---

This structure provides a clean separation of concerns and makes it easy to locate and modify specific functionality.
