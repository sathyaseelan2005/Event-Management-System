import { User, Event, Registration, ClubProfile } from '../types';

const STORAGE_KEYS = {
  USERS: 'college_event_users',
  EVENTS: 'college_event_events',
  REGISTRATIONS: 'college_event_registrations',
  CURRENT_USER: 'college_event_current_user',
  CLUBS: 'college_event_clubs',
};

export const storage = {
  // Users
  getUsers: (): User[] => {
    const users = localStorage.getItem(STORAGE_KEYS.USERS);
    return users ? JSON.parse(users) : [];
  },

  saveUser: (user: User): void => {
    const users = storage.getUsers();
    const existingIndex = users.findIndex(u => u.id === user.id);
    
    if (existingIndex >= 0) {
      users[existingIndex] = user;
    } else {
      users.push(user);
    }
    
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  },

  // Events
  getEvents: (): Event[] => {
    const events = localStorage.getItem(STORAGE_KEYS.EVENTS);
    return events ? JSON.parse(events) : [];
  },

  saveEvent: (event: Event): void => {
    const events = storage.getEvents();
    const existingIndex = events.findIndex(e => e.id === event.id);
    
    if (existingIndex >= 0) {
      events[existingIndex] = event;
    } else {
      events.push(event);
    }
    
    localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(events));
  },

  deleteEvent: (eventId: string): void => {
    const events = storage.getEvents().filter(e => e.id !== eventId);
    localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(events));
    
    // Also remove related registrations
    const registrations = storage.getRegistrations().filter(r => r.eventId !== eventId);
    localStorage.setItem(STORAGE_KEYS.REGISTRATIONS, JSON.stringify(registrations));
  },

  // Registrations
  getRegistrations: (): Registration[] => {
    const registrations = localStorage.getItem(STORAGE_KEYS.REGISTRATIONS);
    return registrations ? JSON.parse(registrations) : [];
  },

  saveRegistration: (registration: Registration): void => {
    const registrations = storage.getRegistrations();
    registrations.push(registration);
    localStorage.setItem(STORAGE_KEYS.REGISTRATIONS, JSON.stringify(registrations));
  },

  // Current User
  getCurrentUser: (): User | null => {
    const user = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return user ? JSON.parse(user) : null;
  },

  setCurrentUser: (user: User | null): void => {
    if (user) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    }
  },
  
  // Clubs / Departments
  getClubs: (): ClubProfile[] => {
    const clubs = localStorage.getItem(STORAGE_KEYS.CLUBS);
    return clubs ? JSON.parse(clubs) : [];
  },

  saveClub: (club: ClubProfile): void => {
    const clubs = storage.getClubs();
    const index = clubs.findIndex(c => c.id === club.id);
    if (index >= 0) {
      clubs[index] = club;
    } else {
      clubs.push(club);
    }
    localStorage.setItem(STORAGE_KEYS.CLUBS, JSON.stringify(clubs));
  },

  deleteClub: (clubId: string): void => {
    const clubs = storage.getClubs().filter(c => c.id !== clubId);
    localStorage.setItem(STORAGE_KEYS.CLUBS, JSON.stringify(clubs));
  },
};

export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};