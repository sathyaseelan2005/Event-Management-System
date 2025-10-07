export interface Venue {
  _id: string;
  id: string;
  name: string;
  type: 'Conference Center' | 'Seminar Hall';
  capacity: number;
  location: string;
  amenities: string[];
  isActive: boolean;
  createdAt: string;
}

export interface TimeSlot {
  start: string;
  end: string;
}

export interface VenueBooking {
  _id: string;
  venueId: string;
  eventId: string;
  eventTitle: string;
  organizerId: string;
  organizerName: string;
  date: string;
  timeSlot: TimeSlot;
  status: 'confirmed' | 'cancelled' | 'pending';
  notes?: string;
  bookedAt: string;
  cancelledAt?: string;
  cancelledBy?: 'organizer' | 'admin';
  cancellationReason?: string;
}

export interface AvailabilityCheck {
  available: boolean;
  conflictingBookings?: VenueBooking[];
}

export interface BookingFormData {
  venueId: string;
  date: string;
  timeSlot: TimeSlot;
  eventId: string;
  eventTitle: string;
  notes?: string;
}

export interface VenueBookingState {
  venues: Venue[];
  selectedVenue: Venue | null;
  selectedDate: string;
  selectedTimeSlot: TimeSlot | null;
  availability: AvailabilityCheck | null;
  isLoading: boolean;
  isBooking: boolean;
  error: string | null;
}
