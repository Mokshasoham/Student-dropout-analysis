# Backend - Student Dropout Analysis System

Express.js server with MongoDB for the Student Dropout Analysis System.

## 📋 Prerequisites

- Node.js (v14+)
- MongoDB (local or cloud)
- npm or yarn

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Create Environment File
```bash
cp .env.example .env
```

### 3. Configure .env
Update the following variables in `.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/student-dropout-db
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

### 4. Start Server
```bash
# Production mode
npm start

# Development mode (with auto-reload)
npm run dev
```

Server will be available at `http://localhost:5000`

## 📁 Project Structure

```
server/
├── config/
│   └── db.js              # MongoDB connection
├── controllers/
│   ├── authController.js  # Auth logic
│   ├── studentController.js
│   ├── dropoutController.js
│   └── analyticsController.js
├── middleware/
│   └── auth.js            # JWT verification
├── models/
│   ├── User.js
│   ├── Student.js
│   └── Dropout.js
├── routes/
│   ├── auth.js
│   ├── students.js
│   ├── dropouts.js
│   └── analytics.js
├── server.js              # Main entry point
├── package.json
└── .env.example
```

## 🔑 API Routes

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user

### Protected Routes (Require JWT Token)
All the following endpoints require `Authorization: Bearer <token>` header

#### Students
- `GET /api/students?university=X&gender=Y` - List students
- `GET /api/students/:id` - Get student details
- `POST /api/students` - Create student
- `PUT /api/students/:id` - Update student
- `DELETE /api/students/:id` - Delete student

#### Dropouts
- `GET /api/dropouts?university=X&year=Y` - List dropouts
- `GET /api/dropouts/:id` - Get dropout details
- `POST /api/dropouts` - Create dropout record
- `PUT /api/dropouts/:id` - Update dropout record
- `DELETE /api/dropouts/:id` - Delete dropout record

#### Analytics
- `GET /api/analytics/stats` - Dropout statistics
- `GET /api/analytics/by-university` - By university
- `GET /api/analytics/by-gender` - By gender
- `GET /api/analytics/by-caste` - By caste
- `GET /api/analytics/by-area` - By area
- `GET /api/analytics/by-year-semester` - By year & semester
- `GET /api/analytics/trends` - Historical trends
- `GET /api/analytics/high-risk-groups` - High-risk groups

## 🔐 Authentication

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "analyst"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

Response includes JWT token to use in Authorization header.

## 🗄️ Database Collections

### Users
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  password: String (hashed),
  role: String,
  university: String,
  createdAt: Date
}
```

### Students
```javascript
{
  _id: ObjectId,
  enrollmentId: String,
  name: String,
  email: String,
  gender: String,
  age: Number,
  caste: String,
  university: String,
  college: String,
  course: String,
  area: String,
  enrollmentYear: Number,
  semester: Number,
  status: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Dropouts
```javascript
{
  _id: ObjectId,
  studentId: ObjectId,
  enrollmentId: String,
  dropoutDate: Date,
  dropoutSemester: Number,
  dropoutYear: Number,
  reason: String,
  university: String,
  gender: String,
  caste: String,
  area: String,
  createdAt: Date
}
```

## 📊 Query Examples

### Get all students from Delhi University
```bash
curl -X GET "http://localhost:5000/api/students?university=Delhi%20University" \
  -H "Authorization: Bearer <token>"
```

### Get dropouts by gender
```bash
curl -X GET http://localhost:5000/api/analytics/by-gender \
  -H "Authorization: Bearer <token>"
```

### Create new dropout record
```bash
curl -X POST http://localhost:5000/api/dropouts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "enrollmentId": "EID123",
    "dropoutDate": "2024-01-15",
    "dropoutSemester": 2,
    "dropoutYear": 2024,
    "reason": "Financial",
    "university": "Delhi University",
    "college": "St. Stephens",
    "gender": "Female",
    "caste": "General",
    "area": "Urban"
  }'
```

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check MONGODB_URI in .env file
- Verify network connection

### JWT Token Error
- Token may be expired (valid for 7 days)
- Re-login to get new token
- Include "Bearer " prefix in Authorization header

### CORS Error
- Server allows requests from any origin by default
- To restrict, modify CORS settings in server.js

## 📦 Dependencies

- **express** - Web framework
- **mongoose** - MongoDB ODM
- **jsonwebtoken** - JWT authentication
- **bcryptjs** - Password hashing
- **cors** - Cross-origin support
- **dotenv** - Environment variables
- **express-validator** - Input validation
- **nodemon** - Development auto-reload

## 📝 Notes

- All timestamps are in UTC
- Passwords are hashed with bcryptjs (10 salt rounds)
- JWT tokens expire after 7 days
- All API errors return appropriate HTTP status codes
- Input validation is performed on all requests

---

**Built with Express.js & MongoDB**
