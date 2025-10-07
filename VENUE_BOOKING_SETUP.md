# 🏢 Advanced Venue Booking System - Setup Guide

This guide will help you set up the complete venue booking system for your Event Management Portal.

## 🚀 Quick Start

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

5. **Seed the database:**
```bash
# Seed admin user
npm run seed:admin

# Seed venues (CC1-CC16 + Department Seminar Halls)
npm run seed:venues

# Or seed everything at once
npm run seed:all
```

6. **Start the backend server:**
```bash
npm run dev
```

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

## 🏢 Venue Booking Features

### ✅ **Backend Features**

1. **Venue Management:**
   - 16 Conference Centers (CC1-CC16)
   - 8 Department Seminar Halls
   - Venue capacity and amenities tracking
   - Active/inactive venue status

2. **Booking System:**
   - Real-time availability checking
   - Conflict prevention for overlapping time slots
   - Time slot validation
   - Booking status management (confirmed/cancelled/pending)

3. **API Endpoints:**
   - `GET /api/venues` - Get all venues
   - `POST /api/venues/check-availability` - Check venue availability
   - `POST /api/venues/book` - Book a venue
   - `GET /api/venues/bookings` - Get venue bookings
   - `DELETE /api/venues/bookings/:id` - Cancel booking (organizer)
   - `DELETE /api/venues/admin/bookings/:id` - Admin cancel booking

### ✅ **Frontend Features**

1. **Venue Booking Form:**
   - Venue dropdown with all available venues
   - Date picker with validation
   - Time slot selection (predefined + custom)
   - Real-time availability checking
   - Notes field for special requirements

2. **Venue Calendar:**
   - Monthly calendar view
   - Visual booking indicators
   - Date selection for booking
   - Color-coded availability status

3. **Booking Management:**
   - List of all bookings
   - Filter by status (upcoming/past/all)
   - Cancel bookings (with time restrictions)
   - Booking details and notes

4. **Admin Features:**
   - View all venue bookings
   - Filter by venue and status
   - Admin override for cancellations
   - Booking management dashboard

## 🎯 **How to Use**

### For Organizers

1. **Login as Organizer:**
   - Use existing organizer account or create new one
   - Navigate to Organizer Dashboard

2. **Book a Venue:**
   - Click on "Book Venue" tab
   - Select venue from dropdown (CC1-CC16 or Seminar Halls)
   - Choose event date
   - Select time slot (Morning/Afternoon/Evening or custom)
   - Add notes if needed
   - Click "Book Venue" if available

3. **View Bookings:**
   - Click on "My Bookings" tab
   - View all your venue bookings
   - Cancel bookings (if more than 24 hours in advance)

4. **Calendar View:**
   - Click on "Venue Calendar" tab
   - See monthly view of venue availability
   - Click on dates to see booking details

### For Admins

1. **Login as Admin:**
   - Use admin credentials: `admin@kec.edu` / `Admin@12345`
   - Navigate to Admin Dashboard

2. **Manage Venue Bookings:**
   - Click on "Venue Management" tab
   - View all venue bookings across the system
   - Filter by venue, status, or date range
   - Cancel any booking with admin override

## 🔧 **Technical Details**

### Database Schema

**Venues Collection:**
```javascript
{
  id: "CC1", // Unique venue identifier
  name: "Conference Center 1",
  type: "Conference Center" | "Seminar Hall",
  capacity: 100,
  location: "Main Campus - Building A",
  amenities: ["Projector", "Sound System", "WiFi"],
  isActive: true
}
```

**VenueBookings Collection:**
```javascript
{
  venueId: "CC1",
  eventId: "event-123",
  eventTitle: "Tech Symposium",
  organizerId: "organizer-123",
  organizerName: "John Doe",
  date: "2024-01-15",
  timeSlot: { start: "09:00", end: "12:00" },
  status: "confirmed" | "cancelled" | "pending",
  notes: "Special requirements",
  bookedAt: "2024-01-10T10:00:00Z"
}
```

### API Integration

The frontend uses the `venueAPI` service for all backend communication:

```typescript
// Check availability
const availability = await venueAPI.checkAvailability(venueId, date, timeSlot);

// Book venue
const booking = await venueAPI.bookVenue({
  venueId, date, timeSlot, eventId, eventTitle, organizerId, organizerName
});

// Get bookings
const bookings = await venueAPI.getBookings({ startDate, endDate, venueId });
```

## 🛡️ **Security Features**

1. **Authentication:**
   - JWT-based authentication for all API calls
   - Role-based access control (organizer/admin)
   - HttpOnly cookies for secure token storage

2. **Validation:**
   - Input validation for all booking data
   - Time slot conflict detection
   - Date validation (no past dates)
   - Venue availability verification

3. **Authorization:**
   - Organizers can only book/cancel their own bookings
   - Admins can override any booking
   - Time-based cancellation restrictions

## 📱 **Responsive Design**

- Mobile-friendly venue booking form
- Responsive calendar view
- Touch-friendly interface
- Optimized for all screen sizes

## 🚨 **Error Handling**

- Real-time availability feedback
- Clear error messages for conflicts
- Validation messages for form fields
- Toast notifications for success/error states

## 🔄 **State Management**

- React Context for venue state management
- Real-time availability updates
- Optimistic UI updates
- Error state handling

## 📊 **Admin Analytics**

- Total bookings by venue
- Booking status distribution
- Popular time slots
- Venue utilization metrics

## 🎨 **UI/UX Features**

- Intuitive venue selection
- Visual availability indicators
- Color-coded calendar
- Smooth animations and transitions
- Loading states and feedback

## 🚀 **Production Deployment**

1. **Environment Variables:**
   - Set production MongoDB URI
   - Use strong JWT secret
   - Configure CORS for production domain

2. **Database:**
   - Use MongoDB Atlas or production MongoDB
   - Set up proper indexes for performance
   - Configure backup and monitoring

3. **Security:**
   - Enable HTTPS for secure cookie transmission
   - Use environment variables for secrets
   - Implement rate limiting
   - Add logging and monitoring

## 🐛 **Troubleshooting**

### Common Issues

1. **Venue Not Available:**
   - Check if venue is active in database
   - Verify time slot doesn't conflict
   - Check date is not in the past

2. **Booking Failed:**
   - Verify all required fields are provided
   - Check organizer authentication
   - Ensure venue exists and is active

3. **Calendar Not Loading:**
   - Check MongoDB connection
   - Verify venue data is seeded
   - Check API endpoint responses

## 📞 **Support**

If you encounter any issues:
1. Check browser console for errors
2. Verify backend server is running
3. Check MongoDB connection
4. Ensure all dependencies are installed
5. Verify environment variables are set correctly

The venue booking system is now fully integrated and ready for production use! 🎉
