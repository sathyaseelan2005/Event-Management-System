import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  date: { type: String, required: true },
  startTime: { type: String, required: true }, // Store as string (e.g., '14:00')
  endTime: { type: String, required: true },   // Store as string (e.g., '16:00')
  venue: { type: String, required: true },
  category: { type: String, required: true },
  registrationLimit: { type: Number, required: true },
  organizerId: { type: String, required: true },
  organizerName: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  registrations: [{
    id: String,
    eventId: String,
    studentId: String,
    studentName: String,
    studentEmail: String,
    department: String,
    rollNumber: String,
    registeredAt: String,
  }],
  eventForm: { type: String, default: null },
  eventFormName: { type: String, default: '' },
  eventPoster: { type: String, default: null },
  eventPosterName: { type: String, default: '' },
  fileLink: { type: String, default: null },
  fileLinkName: { type: String, default: '' },
});

const Event = mongoose.model('Event', eventSchema);
export default Event;
