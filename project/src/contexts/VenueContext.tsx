import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Venue, VenueBooking, TimeSlot, AvailabilityCheck, VenueBookingState } from '../types/venue';
import { venueAPI } from '../services/venueAPI';
import { useAuth } from './AuthContext';

interface VenueContextType extends VenueBookingState {
  // Actions
  loadVenues: () => Promise<void>;
  selectVenue: (venue: Venue) => void;
  selectDate: (date: string) => void;
  selectTimeSlot: (timeSlot: TimeSlot) => void;
  checkAvailability: () => Promise<void>;
  bookVenue: (bookingData: {
    eventId: string;
    eventTitle: string;
    notes?: string;
  }) => Promise<boolean>;
  loadBookings: (params?: {
    startDate?: string;
    endDate?: string;
    venueId?: string;
  }) => Promise<VenueBooking[]>;
  cancelBooking: (bookingId: string) => Promise<boolean>;
  clearSelection: () => void;
}

const VenueContext = createContext<VenueContextType | undefined>(undefined);

export const useVenue = () => {
  const context = useContext(VenueContext);
  if (!context) {
    throw new Error('useVenue must be used within a VenueProvider');
  }
  return context;
};

interface VenueProviderProps {
  children: ReactNode;
}

export const VenueProvider: React.FC<VenueProviderProps> = ({ children }) => {
  const { user } = useAuth();
  
  const [state, setState] = useState<VenueBookingState>({
    venues: [],
    selectedVenue: null,
    selectedDate: '',
    selectedTimeSlot: null,
    availability: null,
    isLoading: false,
    isBooking: false,
    error: null
  });

  // Load venues on mount
  useEffect(() => {
    loadVenues();
  }, []);

  const loadVenues = async () => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));
    try {
      const response = await venueAPI.getVenues();
      setState(prev => ({ 
        ...prev, 
        venues: response.venues,
        isLoading: false 
      }));
    } catch (error) {
      console.error('Error loading venues:', error);
      setState(prev => ({ 
        ...prev, 
        error: 'Failed to load venues',
        isLoading: false 
      }));
    }
  };

  const selectVenue = (venue: Venue) => {
    setState(prev => ({ 
      ...prev, 
      selectedVenue: venue,
      availability: null // Clear previous availability check
    }));
  };

  const selectDate = (date: string) => {
    setState(prev => ({ 
      ...prev, 
      selectedDate: date,
      availability: null // Clear previous availability check
    }));
  };

  const selectTimeSlot = (timeSlot: TimeSlot) => {
    setState(prev => ({ 
      ...prev, 
      selectedTimeSlot: timeSlot,
      availability: null // Clear previous availability check
    }));
  };

  const checkAvailability = async () => {
    if (!state.selectedVenue || !state.selectedDate || !state.selectedTimeSlot) {
      setState(prev => ({ 
        ...prev, 
        error: 'Please select venue, date, and time slot' 
      }));
      return;
    }

    setState(prev => ({ ...prev, isLoading: true, error: null }));
    try {
      const response = await venueAPI.checkAvailability(
        state.selectedVenue.id,
        state.selectedDate,
        state.selectedTimeSlot
      );
      setState(prev => ({ 
        ...prev, 
        availability: response,
        isLoading: false 
      }));
    } catch (error) {
      console.error('Error checking availability:', error);
      setState(prev => ({ 
        ...prev, 
        error: 'Failed to check availability',
        isLoading: false 
      }));
    }
  };

  const bookVenue = async (bookingData: {
    eventId: string;
    eventTitle: string;
    notes?: string;
  }): Promise<boolean> => {
    if (!state.selectedVenue || !state.selectedDate || !state.selectedTimeSlot || !user) {
      setState(prev => ({ 
        ...prev, 
        error: 'Missing required information for booking' 
      }));
      return false;
    }

    setState(prev => ({ ...prev, isBooking: true, error: null }));
    try {
      const response = await venueAPI.bookVenue({
        venueId: state.selectedVenue.id,
        date: state.selectedDate,
        timeSlot: state.selectedTimeSlot,
        eventId: bookingData.eventId,
        eventTitle: bookingData.eventTitle,
        organizerId: user.id,
        organizerName: user.name,
        notes: bookingData.notes
      });

      setState(prev => ({ 
        ...prev, 
        isBooking: false,
        availability: null // Clear availability after booking
      }));
      return true;
    } catch (error: any) {
      console.error('Error booking venue:', error);
      setState(prev => ({ 
        ...prev, 
        error: error.response?.data?.message || 'Failed to book venue',
        isBooking: false 
      }));
      return false;
    }
  };

  const loadBookings = async (params?: {
    startDate?: string;
    endDate?: string;
    venueId?: string;
  }): Promise<VenueBooking[]> => {
    try {
      const response = await venueAPI.getBookings(params);
      return response.bookings;
    } catch (error) {
      console.error('Error loading bookings:', error);
      return [];
    }
  };

  const cancelBooking = async (bookingId: string): Promise<boolean> => {
    if (!user) return false;

    try {
      await venueAPI.cancelBooking(bookingId, user.id);
      return true;
    } catch (error) {
      console.error('Error cancelling booking:', error);
      return false;
    }
  };

  const clearSelection = () => {
    setState(prev => ({
      ...prev,
      selectedVenue: null,
      selectedDate: '',
      selectedTimeSlot: null,
      availability: null,
      error: null
    }));
  };

  const value: VenueContextType = {
    ...state,
    loadVenues,
    selectVenue,
    selectDate,
    selectTimeSlot,
    checkAvailability,
    bookVenue,
    loadBookings,
    cancelBooking,
    clearSelection
  };

  return (
    <VenueContext.Provider value={value}>
      {children}
    </VenueContext.Provider>
  );
};
