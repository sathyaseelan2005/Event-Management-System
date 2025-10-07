import React, { createContext, useContext, useEffect, useState } from 'react';
import { ClubProfile, Event } from '../types';
import { storage, generateId } from '../utils/localStorage';
import { useEvents } from './EventContext';

interface ClubContextValue {
  clubs: ClubProfile[];
  refresh: () => void;
  getClubById: (id: string) => ClubProfile | undefined;
  saveClub: (club: Omit<ClubProfile, 'id'> & { id?: string }) => string;
  deleteClub: (id: string) => void;
  getClubEvents: (clubName: string) => { upcoming: Event[]; past: Event[] };
}

const ClubContext = createContext<ClubContextValue | undefined>(undefined);

export const ClubProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [clubs, setClubs] = useState<ClubProfile[]>([]);
  const { events } = useEvents();

  const refresh = () => {
    setClubs(storage.getClubs());
  };

  useEffect(() => {
    refresh();
  }, []);

  const getClubById = (id: string) => clubs.find(c => c.id === id);

  const saveClub = (club: Omit<ClubProfile, 'id'> & { id?: string }): string => {
    const id = club.id || generateId();
    const toSave: ClubProfile = { ...club, id } as ClubProfile;
    storage.saveClub(toSave);
    refresh();
    return id;
  };

  const deleteClub = (id: string) => {
    storage.deleteClub(id);
    refresh();
  };

  const getClubEvents = (clubName: string) => {
    const upcoming: Event[] = [];
    const past: Event[] = [];
    const now = new Date();
    events
      .filter(e => e.category === 'club-event' && e.organizerName === clubName)
      .forEach(e => {
        const isPast = new Date(e.date) < now;
        if (isPast) past.push(e); else upcoming.push(e);
      });
    return { upcoming, past };
  };

  const value: ClubContextValue = {
    clubs,
    refresh,
    getClubById,
    saveClub,
    deleteClub,
    getClubEvents,
  };

  return <ClubContext.Provider value={value}>{children}</ClubContext.Provider>;
};

export const useClubs = (): ClubContextValue => {
  const ctx = useContext(ClubContext);
  if (!ctx) throw new Error('useClubs must be used within ClubProvider');
  return ctx;
};


