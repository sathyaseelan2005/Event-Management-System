# Event Management Portal - Secure Admin Login Setup

This guide will help you set up the complete MERN stack application with secure admin authentication.

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud)
- Git

### Backend Setup

1. **Navigate to backend directory:**
```bash
cd backend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Create environment file:**
Create a `.env` file in the `backend` directory:
```env
MONGODB_URI=mongodb://localhost:27017/event_management
JWT_SECRET=your_super_secret_jwt_key_here_change_in_production
ADMIN_EMAIL=admin@kec.edu
ADMIN_PASSWORD=Admin@12345
PORT=5000
NODE_ENV=development
```

4. **Start MongoDB service**

5. **Seed the admin user:**
```bash
node scripts/seedAdmin.js
```

6. **Start the backend server:**
```bash
# Development mode
npm run dev

# Production mode
npm start
```

The backend will be running on `http://localhost:5000`

### Frontend Setup

1. **Navigate to project directory:**
```bash
cd project
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start the development server:**
```bash
npm run dev
```

The frontend will be running on `http://localhost:5173`

## 🔐 Admin Login

### Default Admin Credentials
- **Email:** admin@kec.edu
- **Password:** Admin@12345

### How to Login as Admin

1. Open the application in your browser
2. Click on "Admin Login" button on the login page
3. Enter the admin credentials
4. You'll be redirected to the admin dashboard

## 🛡️ Security Features

### Backend Security
- ✅ Password hashing with bcrypt (12 rounds)
- ✅ JWT tokens with expiration (24 hours)
- ✅ HttpOnly cookies for token storage
- ✅ CORS configuration
- ✅ Input validation
- ✅ Error handling
- ✅ Protected admin routes

### Frontend Security
- ✅ Secure API communication
- ✅ Token-based authentication
- ✅ Automatic logout on token expiration
- ✅ Protected admin routes

## 📁 Project Structure

```
project-bolt-sb1-uhttcdhx/
├── backend/                 # Node.js/Express backend
│   ├── config/             # Database configuration
│   ├── middleware/          # Authentication middleware
│   ├── models/             # MongoDB models
│   ├── routes/             # API routes
│   ├── scripts/             # Database seeding scripts
│   └── server.js           # Main server file
├── project/                # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── contexts/       # React contexts
│   │   ├── services/       # API services
│   │   └── config/         # Configuration
│   └── package.json
└── SETUP_GUIDE.md          # This file
```

## 🔧 API Endpoints

### Admin Authentication
- `POST /api/admin/login` - Admin login
- `POST /api/admin/logout` - Admin logout
- `GET /api/admin/me` - Get current admin info
- `GET /api/admin/dashboard` - Protected dashboard route

### Health Check
- `GET /api/health` - Server health check

## 🚨 Important Security Notes

1. **Change Default Credentials:** Update the admin email and password in the `.env` file
2. **Use Strong JWT Secret:** Generate a strong, random JWT secret for production
3. **Enable HTTPS:** Use HTTPS in production for secure cookie transmission
4. **Database Security:** Use MongoDB authentication in production
5. **Environment Variables:** Never commit `.env` files to version control

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error:**
   - Ensure MongoDB is running
   - Check the connection string in `.env`

2. **CORS Errors:**
   - Verify the frontend URL in backend CORS configuration
   - Ensure `withCredentials: true` in frontend API calls

3. **Admin Login Fails:**
   - Check if admin user was seeded successfully
   - Verify credentials in `.env` file
   - Check backend server logs

4. **Token Expiration:**
   - Tokens expire after 24 hours
   - User will be automatically logged out
   - Re-login required

## 📝 Development Notes

- The admin authentication is completely separate from student/organizer authentication
- Admin credentials are stored securely in MongoDB with bcrypt hashing
- JWT tokens are stored in httpOnly cookies for security
- The frontend automatically handles token expiration and logout

## 🚀 Production Deployment

1. Set `NODE_ENV=production` in backend `.env`
2. Use a production MongoDB instance
3. Configure proper CORS origins
4. Use HTTPS for secure cookie transmission
5. Set up proper logging and monitoring

## 📞 Support

If you encounter any issues, check the console logs for both frontend and backend, and ensure all dependencies are properly installed.
