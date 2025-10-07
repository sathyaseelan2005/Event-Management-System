import mongoose from 'mongoose';

const venueBookingSchema = new mongoose.Schema({
  venueId: {
    type: String,
    required: true,
    ref: 'Venue'
  },
  eventId: {
    type: String,
    required: true
  },
  eventTitle: {
    type: String,
    required: true,
    trim: true
  },
  organizerId: {
    type: String,
    required: true
  },
  organizerName: {
    type: String,
    required: true,
    trim: true
  },
  date: {
    type: Date,
    required: true
  },
  timeSlot: {
    start: {
      type: String,
      required: true
    },
    end: {
      type: String,
      required: true
    }
  },
  status: {
    type: String,
    enum: ['confirmed', 'cancelled', 'pending'],
    default: 'confirmed'
  },
  notes: {
    type: String,
    trim: true
  },
  bookedAt: {
    type: Date,
    default: Date.now
  },
  cancelledAt: {
    type: Date
  },
  cancelledBy: {
    type: String,
    enum: ['organizer', 'admin']
  },
  cancellationReason: {
    type: String,
    trim: true
  }
});

// Index for efficient querying
venueBookingSchema.index({ venueId: 1, date: 1, 'timeSlot.start': 1, 'timeSlot.end': 1 });
venueBookingSchema.index({ eventId: 1 });
venueBookingSchema.index({ organizerId: 1 });

// Virtual for checking if booking is active
venueBookingSchema.virtual('isActive').get(function() {
  return this.status === 'confirmed';
});

// Method to check time overlap
venueBookingSchema.methods.hasTimeOverlap = function(otherBooking) {
  const thisStart = this.timeSlot.start;
  const thisEnd = this.timeSlot.end;
  const otherStart = otherBooking.timeSlot.start;
  const otherEnd = otherBooking.timeSlot.end;
  
  return (thisStart < otherEnd && thisEnd > otherStart);
};

const VenueBooking = mongoose.model('VenueBooking', venueBookingSchema);

export default VenueBooking;
