# Frontend - Student Dropout Analysis System

React.js frontend application for analyzing university student dropout patterns.

## 📋 Prerequisites

- Node.js (v14+)
- npm or yarn
- Backend running on http://localhost:5000

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm start
```

Application will open at `http://localhost:3000`

## 📁 Project Structure

```
client/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── BarChart.jsx
│   │   ├── PieChart.jsx
│   │   ├── LineChart.jsx
│   │   ├── Dashboard.jsx
│   │   ├── FilterBar.jsx
│   │   ├── StatCard.jsx
│   │   ├── Header.jsx
│   │   └── Sidebar.jsx
│   ├── pages/
│   │   ├── LoginPage.jsx
│   │   ├── StudentsPage.jsx
│   │   ├── DroppoutsPage.jsx
│   │   └── AnalyticsPage.jsx
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   ├── index.jsx
│   ├── index.css
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── tsconfig.json
```

## 📊 Pages

### Login Page
- User authentication (login/signup)
- Role-based access (admin, analyst, viewer)
- JWT token management

### Dashboard
- Overview statistics
- Multiple interactive charts
- High-risk groups identification
- Filter options

### Students Page
- View all students
- Add new students
- Edit student information
- Delete students
- Search and filter

### Dropouts Page
- View all dropout records
- Add new dropout records
- Search and filter by multiple criteria

### Analytics Page
- Comprehensive dropout analytics
- Multi-dimensional analysis
- Trend visualization

## 🎨 Components

### BarChart
Displays data in horizontal or vertical bar format.
```jsx
<BarChart 
  data={data} 
  dataKey="count" 
  xAxisKey="university"
  title="Dropouts by University"
/>
```

### PieChart
Shows data distribution in pie chart format.
```jsx
<PieChart 
  data={data} 
  dataKey="count" 
  nameKey="gender"
  title="Dropouts by Gender"
/>
```

### LineChart
Displays trends over time.
```jsx
<LineChart 
  data={data} 
  dataKey="count" 
  xAxisKey="year"
  title="Dropout Trends"
/>
```

### FilterBar
Advanced filtering interface for data refinement.

### StatCard
Displays key statistics in cards.

### Header
Top navigation with user info and logout.

### Sidebar
Side navigation menu.

### Dashboard
Main dashboard component with all analytics.

## 🔐 Authentication

### Login
```javascript
import { authService } from './services/api';

const response = await authService.login({
  email: 'user@example.com',
  password: 'password'
});

// Token is automatically saved to localStorage
```

### Register
```javascript
const response = await authService.register({
  name: 'John Doe',
  email: 'john@example.com',
  password: 'password'
});
```

## 📡 API Integration

All API calls are made through the `api.js` service layer:

```javascript
import { analyticsService } from './services/api';

const data = await analyticsService.getByUniversity();
const genderData = await analyticsService.getByGender();
const trends = await analyticsService.getTrends();
```

### Token Management
Tokens are automatically included in all requests:
```javascript
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

## 🎯 Features

- ✅ Responsive design (Mobile, Tablet, Desktop)
- ✅ Real-time data visualization
- ✅ Advanced filtering
- ✅ JWT authentication
- ✅ Role-based access control
- ✅ Data export ready
- ✅ Modern UI with Tailwind CSS
- ✅ Interactive charts
- ✅ User session management
- ✅ Error handling

## 📦 Dependencies

### Main
- **react** - UI framework
- **react-dom** - React DOM rendering
- **react-router-dom** - Routing
- **axios** - HTTP client
- **recharts** - Data visualization
- **react-icons** - UI icons

### Styling
- **tailwindcss** - CSS framework
- **postcss** - CSS processing
- **autoprefixer** - Browser compatibility

## 🚀 Build for Production

```bash
npm run build
```

Builds the app for production to the `build` folder.

## 🧪 Testing

```bash
npm test
```

## 🔄 Environment Variables

Create `.env.local` file:
```
REACT_APP_API_URL=http://localhost:5000/api
```

## 📋 Data Filters

### Available Filters
- **University** - Select specific university
- **Year** - Filter by year
- **Gender** - Male/Female/Other
- **Category** - General/OBC/SC/ST
- **Area** - Urban/Rural/Semi-Urban

## 🎨 Styling

### Tailwind CSS Classes Used
- Responsive grid layouts
- Shadow and border utilities
- Color schemes for data visualization
- Animation and transition effects

### Custom Styles
- See `src/index.css` for custom animations
- Component-specific styles are inline

## 🐛 Troubleshooting

### Backend Not Responding
- Ensure backend is running on port 5000
- Check REACT_APP_API_URL in .env.local
- Check browser console for CORS errors

### Charts Not Displaying
- Verify data is being fetched correctly
- Check browser DevTools > Console
- Ensure data format matches expected structure

### Authentication Issues
- Clear localStorage and reload
- Check token expiry (7 days)
- Verify JWT_SECRET matches between frontend and backend

## 📚 Demo Credentials

```
Email: admin@example.com
Password: password
```

## 🎯 Future Enhancements

- [ ] Export data to Excel/PDF
- [ ] Advanced filtering UI
- [ ] Real-time notifications
- [ ] Dashboard customization
- [ ] Dark mode support
- [ ] Performance monitoring
- [ ] Advanced search
- [ ] Data comparison tools

## 🤝 Contributing

Feel free to submit pull requests and issues!

---

**Built with React & Tailwind CSS**
