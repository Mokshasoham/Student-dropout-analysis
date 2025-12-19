# Visual Architecture Guide

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    CLIENT LAYER (React.js)                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────┐  │
│  │   Login Page     │  │   Dashboard      │  │  Students    │  │
│  │                  │  │   - Charts       │  │  - Table     │  │
│  │  - Register      │  │   - Filters      │  │  - CRUD      │  │
│  │  - JWT Token     │  │   - Statistics   │  │  - Forms     │  │
│  └──────────────────┘  └──────────────────┘  └──────────────┘  │
│                                                                   │
│  ┌──────────────────┐  ┌──────────────────┐                     │
│  │   Dropouts       │  │   Analytics      │                     │
│  │   - Records      │  │   - Trends       │                     │
│  │   - Forms        │  │   - Analysis     │                     │
│  └──────────────────┘  └──────────────────┘                     │
│                                                                   │
│  Components: Header, Sidebar, Charts, FilterBar, StatCard       │
│  Services: API Layer (Axios), State Management                  │
│  Styling: Tailwind CSS, Responsive Design                       │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
                              ↓ HTTP/REST
                         (Axios)
┌─────────────────────────────────────────────────────────────────┐
│                    API LAYER (Express.js)                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐  ┌──────────┐  │
│  │ Auth       │  │ Students   │  │ Dropouts   │  │Analytics │  │
│  │ Routes     │  │ Routes     │  │ Routes     │  │ Routes   │  │
│  └────────────┘  └────────────┘  └────────────┘  └──────────┘  │
│         ↓              ↓               ↓              ↓           │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐  ┌──────────┐  │
│  │ Auth       │  │ Student    │  │ Dropout    │  │Analytics │  │
│  │ Controller │  │ Controller │  │ Controller │  │Controller│  │
│  └────────────┘  └────────────┘  └────────────┘  └──────────┘  │
│                                                                   │
│  Middleware: Authentication, Validation, Error Handling         │
│  Features: JWT Verification, Input Validation, CORS             │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
                              ↓ Mongoose
                         (ODM)
┌─────────────────────────────────────────────────────────────────┐
│                  DATABASE LAYER (MongoDB)                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐                │
│  │ Users      │  │ Students   │  │ Dropouts   │                │
│  │            │  │            │  │            │                │
│  │ - Email    │  │ - Name     │  │ - Date     │                │
│  │ - Password │  │ - Gender   │  │ - Reason   │                │
│  │ - Role     │  │ - Caste    │  │ - Gender   │                │
│  │ - Univ.    │  │ - Area     │  │ - Caste    │                │
│  └────────────┘  └────────────┘  └────────────┘                │
│                                                                   │
│  Features: Indexing, Relationships, Validation                  │
│  Collections: 3, Documents: Scalable                             │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

## 🔄 Data Flow Diagram

```
User Interaction
    │
    ↓
React Component (e.g., Dashboard.jsx)
    │
    ├─→ Handle User Input
    ├─→ Call API Service
    │
    ↓
API Service Layer (api.js)
    │
    ├─→ Add JWT Token to Header
    ├─→ Make Axios Request
    ├─→ Handle Response
    │
    ↓
Express Route Handler (e.g., routes/students.js)
    │
    ├─→ Verify JWT Token (auth middleware)
    ├─→ Validate Input (validation middleware)
    │
    ↓
Controller (e.g., studentController.js)
    │
    ├─→ Process Business Logic
    ├─→ Call Database Models
    │
    ↓
Mongoose Model (e.g., Student.js)
    │
    ├─→ Query MongoDB
    ├─→ Return Data
    │
    ↓
Controller Response
    │
    ├─→ Format Response
    ├─→ Send HTTP Response
    │
    ↓
API Service
    │
    ├─→ Parse Response
    ├─→ Update Component State
    │
    ↓
React Component Update
    │
    ↓
UI Re-render with New Data
```

## 🎯 Component Hierarchy

```
App.jsx (Main Component)
│
├── Header (Top Navigation)
│   ├── User Name
│   ├── Logout Button
│   └── Menu Toggle
│
├── Sidebar (Left Navigation)
│   ├── Dashboard Link
│   ├── Analytics Link
│   ├── Students Link
│   └── Dropouts Link
│
└── Routes
    │
    ├── Route: / (Dashboard Page)
    │   │
    │   └── Dashboard Component
    │       ├── FilterBar
    │       ├── StatCard (Multiple)
    │       │   ├── Total Dropouts
    │       │   ├── Universities Count
    │       │   ├── High Risk Groups
    │       │   └── Dropout Rate
    │       │
    │       ├── BarChart
    │       │   └── Dropouts by University
    │       │
    │       ├── PieChart (Multiple)
    │       │   ├── By Gender
    │       │   ├── By Caste
    │       │   └── By Area
    │       │
    │       ├── LineChart
    │       │   └── Trends Over Years
    │       │
    │       └── High Risk Groups Table
    │
    ├── Route: /analytics
    │   └── AnalyticsPage → Dashboard Component
    │
    ├── Route: /students
    │   │
    │   └── StudentsPage
    │       ├── FilterBar
    │       ├── Add Student Form
    │       └── Students Table
    │           ├── Edit Button
    │           └── Delete Button
    │
    ├── Route: /dropouts
    │   │
    │   └── DroppoutsPage
    │       ├── FilterBar
    │       ├── Add Dropout Form
    │       └── Dropouts Table
    │           └── Delete Button
    │
    └── Route: /login
        └── LoginPage
            ├── Login Form
            └── Register Form
```

## 📊 Data Structure Diagram

```
DATABASE: student-dropout-db

┌─────────────────────┐
│   Users Collection  │
├─────────────────────┤
│ _id: ObjectId       │
│ name: String        │
│ email: String ★     │ ★ Unique
│ password: String    │ (Hashed)
│ role: String        │ (admin/analyst/viewer)
│ university: String  │
│ createdAt: Date     │
└─────────────────────┘

┌──────────────────────────┐
│  Students Collection     │
├──────────────────────────┤
│ _id: ObjectId            │
│ enrollmentId: String ★   │ ★ Unique
│ name: String             │
│ email: String            │
│ phone: String            │
│ gender: String           │ (Male/Female/Other)
│ age: Number              │
│ caste: String            │ (General/OBC/SC/ST)
│ university: String       │
│ college: String          │
│ course: String           │
│ area: String             │ (Urban/Rural/Semi-Urban)
│ region: String           │
│ enrollmentYear: Number   │
│ semester: Number         │
│ status: String           │ (Active/Inactive/Dropped/Grad)
│ createdAt: Date          │
│ updatedAt: Date          │
└──────────────────────────┘

┌──────────────────────────┐
│  Dropouts Collection     │
├──────────────────────────┤
│ _id: ObjectId            │
│ studentId: ObjectId      │ → References Student
│ enrollmentId: String     │
│ dropoutDate: Date        │
│ dropoutSemester: Number  │
│ dropoutYear: Number      │
│ reason: String           │ (Financial/Academic/Personal/...)
│ description: String      │
│ university: String       │
│ college: String          │
│ gender: String           │
│ caste: String            │
│ area: String             │
│ region: String           │
│ createdAt: Date          │
└──────────────────────────┘
```

## 🔐 Authentication Flow

```
User Opens App
    │
    ↓
Check localStorage for token
    │
    ├─→ Token exists → Go to Dashboard
    │
    └─→ No token → Show Login Page
            │
            ↓
        User Enters Credentials
            │
            ↓
        POST /api/auth/login
            │
            ↓
        Backend:
        1. Find User by Email
        2. Compare Password (bcrypt)
        3. If Match → Generate JWT Token
            │
            ↓
        Return Token + User Data
            │
            ↓
        Frontend:
        1. Save Token to localStorage
        2. Save User Data to localStorage
        3. Update Auth State
        4. Redirect to Dashboard
            │
            ↓
        For All API Calls:
        1. Get Token from localStorage
        2. Add to Authorization Header
        3. Send Request
            │
            ↓
        Backend Middleware:
        1. Extract Token from Header
        2. Verify Token (JWT)
        3. If Valid → Continue
        4. If Invalid → Return 401
```

## 📈 Analytics Pipeline

```
Database Queries
    │
    ├─→ Find all Dropout records
    ├─→ Filter by criteria (university, year, gender, etc.)
    ├─→ Group by dimension (university, gender, etc.)
    │
    ↓
MongoDB Aggregation Pipeline
    │
    ├─→ $match → Filter documents
    ├─→ $group → Group and count
    ├─→ $sort → Sort results
    ├─→ $limit → Limit results
    │
    ↓
Controller Processes Results
    │
    ├─→ Format for frontend
    ├─→ Calculate percentages
    ├─→ Identify high-risk groups
    │
    ↓
API Response
    │
    ├─→ Send JSON to Frontend
    │
    ↓
Frontend Charts
    │
    ├─→ Display Bar Chart
    ├─→ Display Pie Chart
    ├─→ Display Line Chart
    ├─→ Display Statistics
    │
    ↓
User Views Analytics
```

## 🎨 UI Layout Structure

```
┌─────────────────────────────────────────────────────┐
│                     HEADER                          │
│  Logo │ Title │ ........................... │ User │ Logout
└─────────────────────────────────────────────────────┘
┌────────┐ ┌──────────────────────────────────────────┐
│        │ │                                          │
│        │ │  ┌──────────────────────────────────┐   │
│        │ │  │      Dashboard / Analytics       │   │
│ SIDEBAR│ │  ├──────────────────────────────────┤   │
│        │ │  │  Filter Bar (University, etc.)   │   │
│  Links │ │  ├──────────────────────────────────┤   │
│        │ │  │ ┌────┐ ┌────┐ ┌────┐ ┌────┐     │   │
│        │ │  │ │Stat│ │Stat│ │Stat│ │Stat│ ... │   │
│        │ │  │ └────┘ └────┘ └────┘ └────┘     │   │
│        │ │  ├──────────────────────────────────┤   │
│        │ │  │ ┌────────────────────────────┐   │   │
│        │ │  │ │  Bar Chart: By University  │   │   │
│        │ │  │ └────────────────────────────┘   │   │
│        │ │  ├──────────────────────────────────┤   │
│        │ │  │ ┌──────────┐  ┌──────────┐     │   │
│        │ │  │ │Pie Chart │  │Pie Chart │ ... │   │
│        │ │  │ └──────────┘  └──────────┘     │   │
│        │ │  └──────────────────────────────────┘   │
│        │ │                                          │
└────────┘ └──────────────────────────────────────────┘
```

## 🔌 API Integration Points

```
Frontend                Backend
├── Login               /api/auth/login
├── Register            /api/auth/register
│
├── Get Students        /api/students?filters
├── Create Student      /api/students (POST)
├── Update Student      /api/students/:id (PUT)
├── Delete Student      /api/students/:id (DELETE)
│
├── Get Dropouts        /api/dropouts?filters
├── Create Dropout      /api/dropouts (POST)
├── Update Dropout      /api/dropouts/:id (PUT)
├── Delete Dropout      /api/dropouts/:id (DELETE)
│
├── Get Stats           /api/analytics/stats
├── By University       /api/analytics/by-university
├── By Gender           /api/analytics/by-gender
├── By Caste            /api/analytics/by-caste
├── By Area             /api/analytics/by-area
├── By Year/Semester    /api/analytics/by-year-semester
├── Trends              /api/analytics/trends
└── High Risk Groups    /api/analytics/high-risk-groups
```

## 📁 File Dependency Graph

```
App.jsx (Root)
│
├── LoginPage
│   └── api.authService
│
├── Header
│   └── React Router
│
├── Sidebar
│   └── React Router
│
├── Dashboard
│   ├── FilterBar
│   ├── StatCard (x4)
│   ├── BarChart
│   │   └── Recharts
│   ├── PieChart (x3)
│   │   └── Recharts
│   ├── LineChart
│   │   └── Recharts
│   └── api.analyticsService
│
├── StudentsPage
│   ├── FilterBar
│   └── api.studentService
│
├── DroppoutsPage
│   ├── FilterBar
│   └── api.dropoutService
│
└── AnalyticsPage
    └── Dashboard
```

---

This visual guide helps understand the complete system architecture and how components interact!
