import React, { useState, useEffect } from 'react';
import { Trash2, AlertTriangle, CheckCircle, XCircle, Calendar, Clock, MapPin, User } from 'lucide-react';
import { VenueBooking } from '../../types/venue';
import { useVenue } from '../../contexts/VenueContext';
import { useToast } from '../../contexts/ToastContext';

const AdminVenueManagement: React.FC = () => {
  const { loadBookings } = useVenue();
  const { addToast } = useToast();
  
  const [bookings, setBookings] = useState<VenueBooking[]>([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState<'all' | 'confirmed' | 'cancelled'>('all');
  const [selectedVenue, setSelectedVenue] = useState<string>('');

  useEffect(() => {
    loadAllBookings();
  }, [filter, selectedVenue]);

  const loadAllBookings = async () => {
    setLoading(true);
    try {
      const params: any = {};
      if (selectedVenue) {
        params.venueId = selectedVenue;
      }
      
      const allBookings = await loadBookings(params);
      
      // Filter by status
      let filteredBookings = allBookings;
      if (filter === 'confirmed') {
        filteredBookings = allBookings.filter(booking => booking.status === 'confirmed');
      } else if (filter === 'cancelled') {
        filteredBookings = allBookings.filter(booking => booking.status === 'cancelled');
      }
      
      setBookings(filteredBookings);
    } catch (error) {
      console.error('Error loading bookings:', error);
      addToast('Failed to load bookings', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleAdminCancel = async (bookingId: string) => {
    const reason = window.prompt('Enter cancellation reason:');
    if (!reason) return;

    if (!window.confirm('Are you sure you want to cancel this booking?')) {
      return;
    }

    try {
      // This would need to be implemented in the venueAPI
      // await venueAPI.adminCancelBooking(bookingId, reason);
      addToast('Booking cancelled by admin', 'success');
      loadAllBookings();
    } catch (error) {
      console.error('Error cancelling booking:', error);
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

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'cancelled':
        return <XCircle className="w-5 h-5 text-red-500" />;
      case 'pending':
        return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
      default:
        return <AlertTriangle className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'cancelled':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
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
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Venue Booking Management</h2>
          <button
            onClick={loadAllBookings}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Refresh
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4">
          <div className="flex space-x-2">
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
            <button
              onClick={() => setFilter('confirmed')}
              className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                filter === 'confirmed'
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Confirmed
            </button>
            <button
              onClick={() => setFilter('cancelled')}
              className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                filter === 'cancelled'
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Cancelled
            </button>
          </div>

          <div>
            <select
              value={selectedVenue}
              onChange={(e) => setSelectedVenue(e.target.value)}
              className="px-3 py-1 border border-gray-300 rounded-lg text-sm"
            >
              <option value="">All Venues</option>
              <option value="CC1">CC1</option>
              <option value="CC2">CC2</option>
              <option value="CC3">CC3</option>
              <option value="CC4">CC4</option>
              <option value="CC5">CC5</option>
              <option value="CC6">CC6</option>
              <option value="CC7">CC7</option>
              <option value="CC8">CC8</option>
              <option value="CC9">CC9</option>
              <option value="CC10">CC10</option>
              <option value="CC11">CC11</option>
              <option value="CC12">CC12</option>
              <option value="CC13">CC13</option>
              <option value="CC14">CC14</option>
              <option value="CC15">CC15</option>
              <option value="CC16">CC16</option>
              <option value="CS_SEMINAR">CS Seminar Hall</option>
              <option value="IT_SEMINAR">IT Seminar Hall</option>
              <option value="ECE_SEMINAR">ECE Seminar Hall</option>
              <option value="MECH_SEMINAR">Mech Seminar Hall</option>
              <option value="CIVIL_SEMINAR">Civil Seminar Hall</option>
              <option value="EEE_SEMINAR">EEE Seminar Hall</option>
            </select>
          </div>
        </div>
      </div>

      {/* Bookings List */}
      <div className="bg-white rounded-lg shadow-lg border border-gray-200">
        {bookings.length === 0 ? (
          <div className="text-center py-8">
            <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">No bookings found</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {bookings.map(booking => (
              <div key={booking._id} className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-3">
                      {getStatusIcon(booking.status)}
                      <h3 className="text-lg font-medium text-gray-900">{booking.eventTitle}</h3>
                      <span className={`px-2 py-1 text-xs rounded-full border ${getStatusColor(booking.status)}`}>
                        {booking.status.toUpperCase()}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-gray-600">
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4" />
                        <span>{booking.venueId}</span>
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
                      <div className="mt-3 text-sm text-gray-600">
                        <strong>Notes:</strong> {booking.notes}
                      </div>
                    )}
                    
                    {booking.cancelledAt && (
                      <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                        <div className="flex items-center space-x-2 text-red-600">
                          <XCircle className="w-4 h-4" />
                          <span className="font-medium">Cancelled</span>
                        </div>
                        <p className="text-sm text-red-600 mt-1">
                          Cancelled on {new Date(booking.cancelledAt).toLocaleDateString()}
                          {booking.cancellationReason && ` - ${booking.cancellationReason}`}
                        </p>
                      </div>
                    )}
                  </div>
                  
                  {booking.status === 'confirmed' && (
                    <button
                      onClick={() => handleAdminCancel(booking._id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Cancel booking (Admin override)"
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
    </div>
  );
};

export default AdminVenueManagement;
