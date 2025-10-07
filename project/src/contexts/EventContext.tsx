import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Event, Registration } from '../types';
import { storage, generateId } from '../utils/localStorage';
import { useAuth } from './AuthContext';

interface EventContextType {
  events: Event[];
  registrations: Registration[];
  createEvent: (eventData: Omit<Event, 'id' | 'createdAt' | 'registrations' | 'organizerId' | 'organizerName'>) => void;
  registerForEvent: (eventId: string, registrationData: Omit<Registration, 'id' | 'eventId' | 'registeredAt'>) => boolean;
  getEventById: (id: string) => Event | undefined;
  getUserRegistrations: (userId: string) => Registration[];
  getEventRegistrations: (eventId: string) => Registration[];
  deleteEvent: (eventId: string) => void;
  refreshData: () => void;
}

const EventContext = createContext<EventContextType | undefined>(undefined);

export const useEvents = () => {
  const context = useContext(EventContext);
  if (!context) {
    throw new Error('useEvents must be used within an EventProvider');
  }
  return context;
};

interface EventProviderProps {
  children: ReactNode;
}

export const EventProvider: React.FC<EventProviderProps> = ({ children }) => {
  const [events, setEvents] = useState<Event[]>([]);
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const { user } = useAuth();

  const refreshData = () => {
    const storageEvents = storage.getEvents();
    const storageRegistrations = storage.getRegistrations();
    
    // Merge registrations with events
    const eventsWithRegistrations = storageEvents.map(event => ({
      ...event,
      registrations: storageRegistrations.filter(reg => reg.eventId === event.id),
    }));
    
    setEvents(eventsWithRegistrations);
    setRegistrations(storageRegistrations);
  };

  useEffect(() => {
    refreshData();
  }, []);

  const createEvent = (eventData: Omit<Event, 'id' | 'createdAt' | 'registrations' | 'organizerId' | 'organizerName'> & {
    eventForm?: string | null;
    eventFormName?: string;
    eventPoster?: string | null;
    eventPosterName?: string;
    fileLink?: string | null;
    fileLinkName?: string;
  }) => {
    if (!user || user.role !== 'organizer') return;

    const newEvent: Event = {
      ...eventData,
      id: generateId(),
      organizerId: user.id,
      organizerName: user.name,
      createdAt: new Date().toISOString(),
      registrations: [],
      eventForm: eventData.eventForm || null,
      eventFormName: eventData.eventFormName || '',
      eventPoster: eventData.eventPoster || null,
      eventPosterName: eventData.eventPosterName || '',
      fileLink: eventData.fileLink || null,
      fileLinkName: eventData.fileLinkName || '',
    };

    storage.saveEvent(newEvent);
    refreshData();
  };

  const registerForEvent = (eventId: string, registrationData: Omit<Registration, 'id' | 'eventId' | 'registeredAt'>): boolean => {
    const event = events.find(e => e.id === eventId);
    if (!event) return false;

    const existingRegistrations = registrations.filter(r => r.eventId === eventId);
    if (existingRegistrations.length >= event.registrationLimit) return false;

    const existingUserRegistration = existingRegistrations.find(r => r.studentId === registrationData.studentId);
    if (existingUserRegistration) return false;

    const newRegistration: Registration = {
      ...registrationData,
      id: generateId(),
      eventId,
      registeredAt: new Date().toISOString(),
    };

    storage.saveRegistration(newRegistration);
    refreshData();
    return true;
  };

  const getEventById = (id: string): Event | undefined => {
    return events.find(event => event.id === id);
  };

  const getUserRegistrations = (userId: string): Registration[] => {
    return registrations.filter(reg => reg.studentId === userId);
  };

  const getEventRegistrations = (eventId: string): Registration[] => {
    return registrations.filter(reg => reg.eventId === eventId);
  };

  const deleteEvent = (eventId: string) => {
    storage.deleteEvent(eventId);
    refreshData();
  };

  const value = {
    events,
    registrations,
    createEvent,
    registerForEvent,
    getEventById,
    getUserRegistrations,
    getEventRegistrations,
    deleteEvent,
    refreshData,
  };

  return (
    <EventContext.Provider value={value}>
      {children}
    </EventContext.Provider>
  );
};