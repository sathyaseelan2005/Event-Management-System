import React, { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, User, Trash2, AlertCircle } from 'lucide-react';
import { VenueBooking } from '../../types/venue';
import { useVenue } from '../../contexts/VenueContext';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';

interface VenueBookingListProps {
  organizerId?: string;
  showAll?: boolean;
}

const VenueBookingList: React.FC<VenueBookingListProps> = ({ 
  organizerId, 
  showAll = false 
}) => {
  const { loadBookings, cancelBooking } = useVenue();
  const { user } = useAuth();
  const { addToast } = useToast();
  
  const [bookings, setBookings] = useState<VenueBooking[]>([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'past'>('upcoming');

  useEffect(() => {
    loadBookingsList();
  }, [filter, organizerId]);

  const loadBookingsList = async () => {
    setLoading(true);
    try {
      const params: any = {};
      
      if (organizerId) {
        // This would need to be implemented in the backend
        // For now, we'll filter on the frontend
      }
      
      const allBookings = await loadBookings(params);
      
      // Filter bookings based on current filter
      const now = new Date();
      let filteredBookings = allBookings;
      
      if (filter === 'upcoming') {
        filteredBookings = allBookings.filter(booking => 
          new Date(booking.date) >= now && booking.status === 'confirmed'
        );
      } else if (filter === 'past') {
        filteredBookings = allBookings.filter(booking => 
          new Date(booking.date) < now || booking.status === 'cancelled'
        );
      }
      
      // If organizerId is specified, filter by organizer
      if (organizerId) {
        filteredBookings = filteredBookings.filter(booking => 
          booking.organizerId === organizerId
        );
      }
      
      setBookings(filteredBookings);
    } catch (error) {
      console.error('Error loading bookings:', error);
      addToast('Failed to load bookings', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId: string) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) {
      return;
    }

    const success = await cancelBooking(bookingId);
    if (success) {
      addToast('Booking cancelled successfully', 'success');
      loadBookingsList(); // Reload the list
    } else {
      addToast('Failed to cancel booking', 'error');
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (timeSlot: { start: string; end: string }) => {
    return `${timeSlot.start} - ${timeSlot.end}`;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const canCancelBooking = (booking: VenueBooking) => {
    if (booking.status !== 'confirmed') return false;
    if (booking.organizerId !== user?.id) return false;
    
    const bookingDate = new Date(booking.date);
    const now = new Date();
    const hoursUntilBooking = (bookingDate.getTime() - now.getTime()) / (1000 * 60 * 60);
    
    return hoursUntilBooking > 24; // Can cancel if more than 24 hours in advance
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-6">
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Venue Bookings</h3>
        <div className="flex space-x-2">
          <button
            onClick={() => setFilter('upcoming')}
            className={`px-3 py-1 text-sm rounded-lg transition-colors ${
              filter === 'upcoming'
                ? 'bg-blue-100 text-blue-700'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            Upcoming
          </button>
          <button
            onClick={() => setFilter('past')}
            className={`px-3 py-1 text-sm rounded-lg transition-colors ${
              filter === 'past'
                ? 'bg-blue-100 text-blue-700'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            Past
          </button>
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1 text-sm rounded-lg transition-colors ${
              filter === 'all'
                ? 'bg-blue-100 text-blue-700'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            All
          </button>
        </div>
      </div>

      {bookings.length === 0 ? (
        <div className="text-center py-8">
          <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500">No bookings found</p>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map(booking => (
            <div
              key={booking._id}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h4 className="font-medium text-gray-900">{booking.eventTitle}</h4>
                    <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(booking.status)}`}>
                      {booking.status}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4" />
                      <span>Venue: {booking.venueId}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4" />
                      <span>{formatDate(booking.date)}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4" />
                      <span>{formatTime(booking.timeSlot)}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <User className="w-4 h-4" />
                      <span>{booking.organizerName}</span>
                    </div>
                  </div>
                  
                  {booking.notes && (
                    <div className="mt-2 text-sm text-gray-600">
                      <strong>Notes:</strong> {booking.notes}
                    </div>
                  )}
                  
                  {booking.cancelledAt && (
                    <div className="mt-2 text-sm text-red-600">
                      <AlertCircle className="w-4 h-4 inline mr-1" />
                      Cancelled on {new Date(booking.cancelledAt).toLocaleDateString()}
                      {booking.cancellationReason && ` - ${booking.cancellationReason}`}
                    </div>
                  )}
                </div>
                
                {canCancelBooking(booking) && (
                  <button
                    onClick={() => handleCancelBooking(booking._id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Cancel booking"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default VenueBookingList;
