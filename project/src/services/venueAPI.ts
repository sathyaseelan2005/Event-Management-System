 import api from './api';

export const venueAPI = {
  // Get all venues
  getVenues: async () => {
    const response = await api.get('/venues');
    return response.data;
  },

  // Check venue availability
  checkAvailability: async (venueId: string, date: string, timeSlot: { start: string; end: string }) => {
    const response = await api.post('/venues/check-availability', {
      venueId,
      date,
      timeSlot
    });
    return response.data;
  },

  // Book venue
  bookVenue: async (bookingData: {
    venueId: string;
    date: string;
    timeSlot: { start: string; end: string };
    eventId: string;
    eventTitle: string;
    organizerId: string;
    organizerName: string;
    notes?: string;
  }) => {
    const response = await api.post('/venues/book', bookingData);
    return response.data;
  },

  // Get venue bookings
  getBookings: async (params?: {
    startDate?: string;
    endDate?: string;
    venueId?: string;
  }) => {
    const response = await api.get('/venues/bookings', { params });
    return response.data;
  },

  // Cancel booking
  cancelBooking: async (bookingId: string, organizerId: string) => {
    const response = await api.delete(`/venues/bookings/${bookingId}`, {
      data: { organizerId }
    });
    return response.data;
  },

  // Admin cancel booking
  adminCancelBooking: async (bookingId: string, reason?: string) => {
    const response = await api.delete(`/venues/admin/bookings/${bookingId}`, {
      data: { reason }
    });
    return response.data;
  }
};

export default venueAPI;
