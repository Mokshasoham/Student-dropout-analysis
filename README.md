# Student Dropout Analysis System

A comprehensive full-stack web application for analyzing university student dropout patterns and trends, built with React.js (frontend) and Node.js/Express (backend).

## 🎯 Project Overview

This system analyzes student dropout data to support government and institutional policy decisions related to the Right to Education. It provides interactive visualizations and analytics based on multiple dimensions:

- **University/College-wise** dropout analysis
- **Area-wise** (Urban/Rural/Region) analysis
- **Gender-wise** dropout patterns
- **Caste/Category-wise** analysis
- **Age/Year/Semester-wise** trends

## 🏗️ Project Structure

```
project/
├── server/                 # Node.js + Express backend
│   ├── config/            # Database configuration
│   ├── controllers/        # Business logic
│   ├── middleware/         # Authentication & validation
│   ├── models/            # MongoDB schemas
│   ├── routes/            # API endpoints
│   ├── server.js          # Main server file
│   └── package.json
│
├── client/                # React.js frontend
│   ├── public/            # Static files
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API service layer
│   │   ├── App.jsx        # Main App component
│   │   └── index.jsx      # Entry point
│   └── package.json
│
└── README.md              # This file
```

## 🚀 Features

### Frontend (React.js)
- **Responsive Dashboard** with real-time analytics
- **Interactive Charts** (Bar, Pie, Line) using Recharts
- **Advanced Filtering** by University, Year, Gender, Category, Area
- **High-Risk Group Identification** with alert system
- **Modern UI** built with Tailwind CSS
- **Authentication System** with JWT tokens
- **Mobile-friendly** responsive design

### Backend (Node.js + Express)
- **Secure REST APIs** with JWT authentication
- **CRUD Operations** for Students and Dropout records
- **Advanced Analytics** endpoints for data aggregation
- **MongoDB Integration** with Mongoose
- **Input Validation** using express-validator
- **Password Hashing** with bcryptjs
- **CORS-enabled** for cross-origin requests

### Database (MongoDB)
- **User Collection** - Authentication and role management
- **Student Collection** - Student enrollment data
- **Dropout Collection** - Dropout records with detailed reasons

## 📋 Prerequisites

- Node.js (v14+)
- npm or yarn
- MongoDB (local or cloud instance)
- Git

## 🔧 Installation

### 1. Clone or Extract the Project
```bash
cd project
```

### 2. Backend Setup

```bash
cd server

# Install dependencies
npm install

# Create .env file from .env.example
copy .env.example .env

# Update .env with your MongoDB URI and JWT secret
```

### 3. Frontend Setup

```bash
cd client

# Install dependencies
npm install

# The .env.local file is already configured
```

## 🚀 Running the Application

### Start MongoDB
Make sure MongoDB is running on your system or provide a cloud connection string.

### Start the Backend Server
```bash
cd server
npm start
# or for development with auto-reload
npm run dev
```
Backend will run on: `http://localhost:5000`

### Start the Frontend Development Server
```bash
cd client
npm start
```
Frontend will run on: `http://localhost:3000`

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Students
- `GET /api/students` - Get all students (with filters)
- `GET /api/students/:id` - Get student by ID
- `POST /api/students` - Create new student
- `PUT /api/students/:id` - Update student
- `DELETE /api/students/:id` - Delete student

### Dropouts
- `GET /api/dropouts` - Get all dropout records (with filters)
- `GET /api/dropouts/:id` - Get dropout by ID
- `POST /api/dropouts` - Create new dropout record
- `PUT /api/dropouts/:id` - Update dropout record
- `DELETE /api/dropouts/:id` - Delete dropout record

### Analytics
- `GET /api/analytics/stats` - Overall dropout statistics
- `GET /api/analytics/by-university` - Dropouts by university
- `GET /api/analytics/by-gender` - Dropouts by gender
- `GET /api/analytics/by-caste` - Dropouts by caste/category
- `GET /api/analytics/by-area` - Dropouts by area type
- `GET /api/analytics/by-year-semester` - Dropouts by year and semester
- `GET /api/analytics/trends` - Dropout trends over years
- `GET /api/analytics/high-risk-groups` - High-risk demographic groups

## 🔐 Authentication

The application uses JWT (JSON Web Tokens) for authentication. 

**Demo Credentials:**
- Email: `admin@example.com`
- Password: `password`

## 📈 Database Models

### User Schema
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String ('admin', 'analyst', 'viewer'),
  university: String,
  createdAt: Date
}
```

### Student Schema
```javascript
{
  enrollmentId: String (unique),
  name: String,
  gender: String ('Male', 'Female', 'Other'),
  age: Number,
  caste: String ('General', 'OBC', 'SC', 'ST'),
  university: String,
  college: String,
  course: String,
  area: String ('Urban', 'Rural', 'Semi-Urban'),
  region: String,
  enrollmentYear: Number,
  semester: Number,
  status: String ('Active', 'Inactive', 'Dropped', 'Graduated'),
  createdAt: Date,
  updatedAt: Date
}
```

### Dropout Schema
```javascript
{
  studentId: ObjectId (ref: Student),
  enrollmentId: String,
  dropoutDate: Date,
  dropoutSemester: Number,
  dropoutYear: Number,
  reason: String ('Financial', 'Academic', 'Personal', 'Health', 'Family'),
  university: String,
  college: String,
  gender: String,
  caste: String,
  area: String,
  region: String,
  createdAt: Date
}
```

## 🎨 UI Components

### Dashboard
- Overview statistics cards
- Multiple chart types (Bar, Pie, Line)
- Filter bar for data refinement
- High-risk groups table

### Filter Bar
- Filter by University
- Filter by Year
- Filter by Gender
- Filter by Category (Caste)
- Filter by Area Type
- Reset functionality

### Sidebar Navigation
- Dashboard
- Analytics
- Students Management
- Dropout Records

## 🛠️ Technologies Used

### Frontend
- React.js 18.2
- React Router v6
- Recharts for data visualization
- Tailwind CSS for styling
- Axios for API calls
- React Icons for UI icons

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing
- express-validator for input validation
- CORS for cross-origin requests

## 📝 Sample Data

To test the application, you can add sample students and dropout records through the UI or by seeding the database with sample data.

### Sample University Names
- Delhi University
- Mumbai University
- Bangalore University
- Chennai University
- Hyderabad University

## 🔄 Development Workflow

1. Backend changes require restart of the server
2. Frontend automatically reloads on file changes
3. API requests are logged in the terminal
4. Use browser DevTools for frontend debugging
5. Use MongoDB Compass to inspect database

## 📚 Future Enhancements

- [ ] Advanced data export (Excel, PDF)
- [ ] Predictive analytics for student at-risk
- [ ] Email notifications for alerts
- [ ] Role-based dashboard customization
- [ ] Data visualization improvements
- [ ] Mobile app version
- [ ] Multi-language support
- [ ] Integration with institutional systems

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💼 Support

For issues or questions, please reach out to the development team.

---

**Built with ❤️ for Better Education Policy**
