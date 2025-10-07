import express from 'express';
import Venue from '../models/Venue.js';
import VenueBooking from '../models/VenueBooking.js';
import { authenticateAdmin } from '../middleware/auth.js';

const router = express.Router();

// Get all venues
router.get('/', async (req, res) => {
  try {
    const venues = await Venue.find({ isActive: true }).sort({ name: 1 });
    res.status(200).json({
      success: true,
      venues
    });
  } catch (error) {
    console.error('Get venues error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch venues'
    });
  }
});

// Check venue availability
router.post('/check-availability', async (req, res) => {
  try {
    const { venueId, date, timeSlot } = req.body;

    // Validate input
    if (!venueId || !date || !timeSlot) {
      return res.status(400).json({
        success: false,
        message: 'Venue ID, date, and time slot are required'
      });
    }

    // Check if venue exists
    const venue = await Venue.findOne({ id: venueId, isActive: true });
    if (!venue) {
      return res.status(404).json({
        success: false,
        message: 'Venue not found'
      });
    }

    // Convert date to start and end of day for querying
    const queryDate = new Date(date);
    const startOfDay = new Date(queryDate.setHours(0, 0, 0, 0));
    const endOfDay = new Date(queryDate.setHours(23, 59, 59, 999));

    // Check for existing bookings
    const existingBookings = await VenueBooking.find({
      venueId,
      date: {
        $gte: startOfDay,
        $lte: endOfDay
      },
      status: 'confirmed'
    });

    // Check for time conflicts
    let hasConflict = false;
    for (const booking of existingBookings) {
      if (booking.hasTimeOverlap({ timeSlot })) {
        hasConflict = true;
        break;
      }
    }

    res.status(200).json({
      success: true,
      available: !hasConflict,
      conflictingBookings: hasConflict ? existingBookings : []
    });

  } catch (error) {
    console.error('Check availability error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to check availability'
    });
  }
});

// Book venue
router.post('/book', async (req, res) => {
  try {
    const { venueId, date, timeSlot, eventId, eventTitle, organizerId, organizerName, notes } = req.body;

    // Validate input
    if (!venueId || !date || !timeSlot || !eventId || !eventTitle || !organizerId || !organizerName) {
      return res.status(400).json({
        success: false,
        message: 'All required fields must be provided'
      });
    }

    // Check if venue exists
    const venue = await Venue.findOne({ id: venueId, isActive: true });
    if (!venue) {
      return res.status(404).json({
        success: false,
        message: 'Venue not found'
      });
    }

    // Check availability again (double-check)
    const queryDate = new Date(date);
    const startOfDay = new Date(queryDate.setHours(0, 0, 0, 0));
    const endOfDay = new Date(queryDate.setHours(23, 59, 59, 999));

    const existingBookings = await VenueBooking.find({
      venueId,
      date: {
        $gte: startOfDay,
        $lte: endOfDay
      },
      status: 'confirmed'
    });

    // Check for time conflicts
    let hasConflict = false;
    for (const booking of existingBookings) {
      if (booking.hasTimeOverlap({ timeSlot })) {
        hasConflict = true;
        break;
      }
    }

    if (hasConflict) {
      return res.status(409).json({
        success: false,
        message: 'Venue is not available for the selected time slot'
      });
    }

    // Create booking
    const booking = new VenueBooking({
      venueId,
      eventId,
      eventTitle,
      organizerId,
      organizerName,
      date: new Date(date),
      timeSlot,
      notes
    });

    await booking.save();

    res.status(201).json({
      success: true,
      message: 'Venue booked successfully',
      booking: {
        id: booking._id,
        venueId: booking.venueId,
        eventTitle: booking.eventTitle,
        date: booking.date,
        timeSlot: booking.timeSlot,
        status: booking.status
      }
    });

  } catch (error) {
    console.error('Book venue error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to book venue'
    });
  }
});

// Get venue bookings for a date range
router.get('/bookings', async (req, res) => {
  try {
    const { startDate, endDate, venueId } = req.query;

    let query = { status: 'confirmed' };
    
    if (venueId) {
      query.venueId = venueId;
    }

    if (startDate && endDate) {
      query.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const bookings = await VenueBooking.find(query)
      .populate('venueId', 'name type capacity location')
      .sort({ date: 1, 'timeSlot.start': 1 });

    res.status(200).json({
      success: true,
      bookings
    });

  } catch (error) {
    console.error('Get bookings error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch bookings'
    });
  }
});

// Cancel booking (organizer)
router.delete('/bookings/:bookingId', async (req, res) => {
  try {
    const { bookingId } = req.params;
    const { organizerId } = req.body;

    const booking = await VenueBooking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    if (booking.organizerId !== organizerId) {
      return res.status(403).json({
        success: false,
        message: 'You can only cancel your own bookings'
      });
    }

    booking.status = 'cancelled';
    booking.cancelledAt = new Date();
    booking.cancelledBy = 'organizer';
    booking.cancellationReason = 'Cancelled by organizer';

    await booking.save();

    res.status(200).json({
      success: true,
      message: 'Booking cancelled successfully'
    });

  } catch (error) {
    console.error('Cancel booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to cancel booking'
    });
  }
});

// Admin override - cancel any booking
router.delete('/admin/bookings/:bookingId', authenticateAdmin, async (req, res) => {
  try {
    const { bookingId } = req.params;
    const { reason } = req.body;

    const booking = await VenueBooking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    booking.status = 'cancelled';
    booking.cancelledAt = new Date();
    booking.cancelledBy = 'admin';
    booking.cancellationReason = reason || 'Cancelled by admin';

    await booking.save();

    res.status(200).json({
      success: true,
      message: 'Booking cancelled by admin'
    });

  } catch (error) {
    console.error('Admin cancel booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to cancel booking'
    });
  }
});

export default router;
