export interface User {
  id: string;
  email: string;
  name: string;
  role: 'organizer' | 'student' | 'admin';
  department?: string;
  rollNumber?: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time?: string; // ...existing code...
  startTime: string; // ISO string or time, required for conflict validation
  endTime: string;   // ISO string or time, required for conflict validation
  venue: string;
  category: 'hackathon' | 'symposium' | 'club-event' | 'workshop' | 'seminar';
  registrationLimit: number;
  organizerId: string;
  organizerName: string;
  createdAt: string;
  registrations: Registration[];
  eventForm?: string | null;
  eventFormName?: string;
  eventPoster?: string | null;
  eventPosterName?: string;
  fileLink?: string | null;
  fileLinkName?: string;
}

export interface Registration {
  id: string;
  eventId: string;
  studentId: string;
  studentName: string;
  studentEmail: string;
  department: string;
  rollNumber: string;
  registeredAt: string;
}

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
  duration?: number;
}

// Clubs / Departments
export interface ClubContact {
  name: string;
  role: string;
  email?: string;
  phone?: string;
}

export interface ClubMediaItem {
  id: string;
  type: 'image' | 'video';
  url: string;
  title?: string;
}

export interface ClubProfile {
  id: string;
  name: string;
  department?: string;
  description: string;
  logo?: string | null;
  bannerImage?: string | null;
  gallery?: ClubMediaItem[];
  contacts?: ClubContact[];
}