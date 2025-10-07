import React, { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, Users, CheckCircle, XCircle, Loader } from 'lucide-react';
import { useVenue } from '../../contexts/VenueContext';
import { useToast } from '../../contexts/ToastContext';
import { TimeSlot } from '../../types/venue';

interface VenueBookingFormProps {
  eventId: string;
  eventTitle: string;
  onBookingSuccess?: () => void;
}

const VenueBookingForm: React.FC<VenueBookingFormProps> = ({ 
  eventId, 
  eventTitle, 
  onBookingSuccess 
}) => {
  const {
    venues,
    selectedVenue,
    selectedDate,
    selectedTimeSlot,
    availability,
    isLoading,
    isBooking,
    error,
    selectVenue,
    selectDate,
    selectTimeSlot,
    checkAvailability,
    bookVenue,
    clearSelection
  } = useVenue();

  const { addToast } = useToast();
  const [notes, setNotes] = useState('');
  const [customTimeSlot, setCustomTimeSlot] = useState<TimeSlot>({ start: '', end: '' });
  const [useCustomTime, setUseCustomTime] = useState(false);

  // Predefined time slots
  const predefinedTimeSlots: { label: string; value: TimeSlot }[] = [
    { label: 'Morning (9:00 AM - 12:00 PM)', value: { start: '09:00', end: '12:00' } },
    { label: 'Afternoon (1:00 PM - 4:00 PM)', value: { start: '13:00', end: '16:00' } },
    { label: 'Evening (5:00 PM - 8:00 PM)', value: { start: '17:00', end: '20:00' } },
    { label: 'Full Day (9:00 AM - 5:00 PM)', value: { start: '09:00', end: '17:00' } }
  ];

  // Check availability when all required fields are selected
  useEffect(() => {
    if (selectedVenue && selectedDate && selectedTimeSlot) {
      checkAvailability();
    }
  }, [selectedVenue, selectedDate, selectedTimeSlot, checkAvailability]);

  const handleTimeSlotChange = (timeSlot: TimeSlot) => {
    selectTimeSlot(timeSlot);
  };

  const handleCustomTimeChange = (field: 'start' | 'end', value: string) => {
    setCustomTimeSlot(prev => ({ ...prev, [field]: value }));
  };

  const handleUseCustomTime = () => {
    setUseCustomTime(!useCustomTime);
    if (!useCustomTime && customTimeSlot.start && customTimeSlot.end) {
      selectTimeSlot(customTimeSlot);
    }
  };

  const handleBookVenue = async () => {
    if (!selectedVenue || !selectedDate || !selectedTimeSlot) {
      addToast('Please select venue, date, and time slot', 'error');
      return;
    }

    if (!availability?.available) {
      addToast('Venue is not available for the selected time', 'error');
      return;
    }

    const success = await bookVenue({
      eventId,
      eventTitle,
      notes: notes.trim() || undefined
    });

    if (success) {
      addToast('Venue booked successfully!', 'success');
      clearSelection();
      setNotes('');
      setCustomTimeSlot({ start: '', end: '' });
      setUseCustomTime(false);
      onBookingSuccess?.();
    } else {
      addToast(error || 'Failed to book venue', 'error');
    }
  };

  const isFormValid = selectedVenue && selectedDate && selectedTimeSlot && availability?.available;

  return (
    <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Book Venue</h2>
        <p className="text-gray-600">Select a venue, date, and time slot for your event</p>
      </div>

      <div className="space-y-6">
        {/* Venue Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <MapPin className="w-4 h-4 inline mr-1" />
            Select Venue
          </label>
          <select
            value={selectedVenue?.id || ''}
            onChange={(e) => {
              const venue = venues.find(v => v.id === e.target.value);
              if (venue) selectVenue(venue);
            }}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Choose a venue...</option>
            {venues.map(venue => (
              <option key={venue.id} value={venue.id}>
                {venue.name} - {venue.type} (Capacity: {venue.capacity})
              </option>
            ))}
          </select>
        </div>

        {/* Date Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Calendar className="w-4 h-4 inline mr-1" />
            Event Date
          </label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => selectDate(e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Time Slot Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Clock className="w-4 h-4 inline mr-1" />
            Time Slot
          </label>
          
          <div className="space-y-3">
            {/* Predefined time slots */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {predefinedTimeSlots.map((slot, index) => (
                <button
                  key={index}
                  onClick={() => handleTimeSlotChange(slot.value)}
                  className={`p-3 text-left border rounded-lg transition-colors ${
                    selectedTimeSlot?.start === slot.value.start && selectedTimeSlot?.end === slot.value.end
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  {slot.label}
                </button>
              ))}
            </div>

            {/* Custom time slot option */}
            <div className="border-t pt-3">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={useCustomTime}
                  onChange={handleUseCustomTime}
                  className="rounded"
                />
                <span className="text-sm font-medium text-gray-700">Custom Time Slot</span>
              </label>

              {useCustomTime && (
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-gray-600 mb-1">Start Time</label>
                    <input
                      type="time"
                      value={customTimeSlot.start}
                      onChange={(e) => handleCustomTimeChange('start', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-600 mb-1">End Time</label>
                    <input
                      type="time"
                      value={customTimeSlot.end}
                      onChange={(e) => handleCustomTimeChange('end', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Additional Notes (Optional)
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Any special requirements or notes..."
          />
        </div>

        {/* Availability Status */}
        {selectedVenue && selectedDate && selectedTimeSlot && (
          <div className="p-4 rounded-lg border">
            {isLoading ? (
              <div className="flex items-center space-x-2">
                <Loader className="w-4 h-4 animate-spin" />
                <span className="text-gray-600">Checking availability...</span>
              </div>
            ) : availability ? (
              <div className={`flex items-center space-x-2 ${
                availability.available ? 'text-green-600' : 'text-red-600'
              }`}>
                {availability.available ? (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    <span className="font-medium">Venue is available for the selected time</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-5 h-5" />
                    <span className="font-medium">Venue is not available for the selected time</span>
                  </>
                )}
              </div>
            ) : null}
          </div>
        )}

        {/* Error Display */}
        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-600 text-sm">{error}</p>
          </div>
        )}

        {/* Book Button */}
        <div className="flex justify-end space-x-3">
          <button
            onClick={clearSelection}
            className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Clear Selection
          </button>
          <button
            onClick={handleBookVenue}
            disabled={!isFormValid || isBooking}
            className={`px-6 py-2 rounded-lg font-medium transition-colors ${
              isFormValid && !isBooking
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {isBooking ? (
              <>
                <Loader className="w-4 h-4 inline mr-2 animate-spin" />
                Booking...
              </>
            ) : (
              'Book Venue'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default VenueBookingForm;
