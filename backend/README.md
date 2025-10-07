# Event Management Backend

A secure Node.js backend for the Event Management Portal with JWT authentication.

## Features

- Secure admin authentication with bcrypt password hashing
- JWT tokens stored in httpOnly cookies
- MongoDB integration
- CORS enabled for frontend communication
- Protected admin routes

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the backend directory:
```env
MONGODB_URI=mongodb://localhost:27017/event_management
JWT_SECRET=your_super_secret_jwt_key_here_change_in_production
ADMIN_EMAIL=admin@kec.edu
ADMIN_PASSWORD=Admin@12345
PORT=5000
NODE_ENV=development
```

3. Start MongoDB service

4. Seed the admin user:
```bash
node scripts/seedAdmin.js
```

5. Start the server:
```bash
# Development
npm run dev

# Production
npm start
```

## API Endpoints

### Admin Authentication
- `POST /api/admin/login` - Admin login
- `POST /api/admin/logout` - Admin logout
- `GET /api/admin/me` - Get current admin info
- `GET /api/admin/dashboard` - Protected dashboard route

### Health Check
- `GET /api/health` - Server health check

## Security Features

- Password hashing with bcrypt (12 rounds)
- JWT tokens with expiration
- HttpOnly cookies for token storage
- CORS configuration
- Input validation
- Error handling

## Environment Variables

- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT signing
- `ADMIN_EMAIL` - Admin email address
- `ADMIN_PASSWORD` - Admin password (will be hashed)
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (development/production)
