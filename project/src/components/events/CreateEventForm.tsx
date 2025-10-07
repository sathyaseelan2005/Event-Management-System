import React, { useState } from 'react';
import { Calendar, MapPin, Users, Type, FileText, Tag, ArrowLeft, Clock, Link, ExternalLink } from 'lucide-react';
import { useEvents } from '../../contexts/EventContext';
import { useToast } from '../../contexts/ToastContext';
import { isValidUrl, getFileTypeFromUrl } from '../../utils/dateUtils';
import { storage } from '../../utils/localStorage';

interface CreateEventFormProps {
  onBack: () => void;
}

const CreateEventForm: React.FC<CreateEventFormProps> = ({ onBack }) => {
  const { createEvent } = useEvents();
  const { addToast } = useToast();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    startTime: '',
    endTime: '',
    venue: '',
    category: 'hackathon' as const,
    registrationLimit: 50,
    eventForm: null as string | null, // Base64 string
    eventFormName: '',
    eventPoster: null as string | null, // Base64 string
    eventPosterName: '',
    fileLink: '',
    fileLinkName: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const categories = [
    { value: 'hackathon', label: 'Hackathon' },
    { value: 'symposium', label: 'Symposium' },
    { value: 'club-event', label: 'Club Event' },
    { value: 'workshop', label: 'Workshop' },
    { value: 'seminar', label: 'Seminar' },
  ];

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Event title is required';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Event description is required';
    } else if (formData.description.length < 20) {
      newErrors.description = 'Description should be at least 20 characters';
    }

    if (!formData.date) {
      newErrors.date = 'Event date is required';
    } else {
      const eventDate = new Date(formData.date);
      const now = new Date();
      if (eventDate <= now) {
        newErrors.date = 'Event date must be in the future';
      }
    }

    if (!formData.venue.trim()) {
      newErrors.venue = 'Event venue is required';
    }
    if (!formData.startTime) {
      newErrors.startTime = 'Start time is required';
    }
    if (!formData.endTime) {
      newErrors.endTime = 'End time is required';
    }
    if (formData.startTime && formData.endTime && formData.startTime >= formData.endTime) {
      newErrors.endTime = 'End time must be after start time';
    }

    if (formData.registrationLimit < 1) {
      newErrors.registrationLimit = 'Registration limit must be at least 1';
    } else     if (formData.registrationLimit > 1000) {
      newErrors.registrationLimit = 'Registration limit cannot exceed 1000';
    }

    // Validate file link if provided
    if (formData.fileLink.trim() && !isValidUrl(formData.fileLink)) {
      newErrors.fileLink = 'Please enter a valid URL (must start with http:// or https://)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: 'eventForm' | 'eventPoster'
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    // Basic client-side guard to reduce localStorage quota errors
    const MAX_BYTES = 5 * 1024 * 1024; // ~5MB
    if (file.size > MAX_BYTES) {
      addToast('Selected file is too large. Please keep under 5MB.', 'error');
      (e.target as HTMLInputElement).value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setFormData((prev) => ({
        ...prev,
        [type]: reader.result as string,
        [`${type}Name`]: file.name,
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleFileLinkChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const url = e.target.value;
    setFormData((prev) => ({
      ...prev,
      fileLink: url,
      fileLinkName: url ? getFileTypeFromUrl(url) : '',
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      addToast('Please fix the errors in the form', 'error');
      return;
    }

    // Venue conflict validation (use shared storage util)
    const events = storage.getEvents();
    // Time overlap validation (local, for demo; real logic should be in backend)
    const conflict = events.find((ev: any) => {
      if (ev.venue !== formData.venue || ev.date !== formData.date) return false;
      // Check for time overlap
      const startA = formData.startTime;
      const endA = formData.endTime;
      const startB = ev.startTime || ev.time; // fallback for legacy events
      const endB = ev.endTime || ev.time; // fallback for legacy events
      return (
        startA < endB && endA > startB
      );
    });
    if (conflict) {
      addToast('⚠️ Venue already booked for this time slot. Please select another time.', 'error');
      return;
    }

    // Persist via context/storage only (avoid duplicate raw localStorage writes)
    try {
      createEvent(formData);
    } catch (err) {
      addToast('Failed to save event. Try reducing poster size or clearing old data.', 'error');
      return;
    }
    addToast('Event created successfully!', 'success');
    onBack();
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
        {/* Header */}
        <div className="bg-kecblue p-6 text-white border-b-4 border-kecgold">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="text-kecgold hover:text-white transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-kecgold">Create New Event</h1>
              <p className="text-kecgold/80 mt-1">Fill in the details to create your event</p>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Left Column */}
            <div className="space-y-6">
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                  Event Title *
                </label>
                <div className="relative">
                  <Type className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    id="title"
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className={`w-full pl-10 pr-3 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all ${
                      errors.title ? 'border-red-300 bg-red-50' : 'border-gray-300'
                    }`}
                    placeholder="Enter event title"
                  />
                </div>
                {errors.title && (
                  <p className="mt-1 text-sm text-red-600">{errors.title}</p>
                )}
              </div>

              <div>
                <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                  Category *
                </label>
                <div className="relative">
                  <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <select
                    id="category"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                    className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all appearance-none bg-white"
                  >
                    {categories.map(category => (
                      <option key={category.value} value={category.value}>
                        {category.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
                  Event Date *
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    id="date"
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className={`w-full pl-10 pr-3 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all ${
                      errors.date ? 'border-red-300 bg-red-50' : 'border-gray-300'
                    }`}
                  />
                </div>
                {errors.date && (
                  <p className="mt-1 text-sm text-red-600">{errors.date}</p>
                )}
              </div>

              <div>
                <label htmlFor="startTime" className="block text-sm font-medium text-gray-700 mb-2">
                  Start Time *
                </label>
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    id="startTime"
                    type="time"
                    required
                    value={formData.startTime}
                    onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                    className={`w-full pl-10 pr-3 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all ${
                      errors.startTime ? 'border-red-300 bg-red-50' : 'border-gray-300'
                    }`}
                  />
                </div>
                {errors.startTime && (
                  <p className="mt-1 text-sm text-red-600">{errors.startTime}</p>
                )}
              </div>

              <div>
                <label htmlFor="endTime" className="block text-sm font-medium text-gray-700 mb-2">
                  End Time *
                </label>
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    id="endTime"
                    type="time"
                    required
                    value={formData.endTime}
                    onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                    className={`w-full pl-10 pr-3 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all ${
                      errors.endTime ? 'border-red-300 bg-red-50' : 'border-gray-300'
                    }`}
                  />
                </div>
                {errors.endTime && (
                  <p className="mt-1 text-sm text-red-600">{errors.endTime}</p>
                )}
              </div>

              <div>
                <label htmlFor="venue" className="block text-sm font-medium text-gray-700 mb-2">
                  Venue *
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <select
                    id="venue"
                    required
                    value={formData.venue}
                    onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                    className={`w-full pl-10 pr-3 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all ${
                      errors.venue ? 'border-red-300 bg-red-50' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Select Venue</option>
                    <option value="CC10">CC10</option>
                    <option value="CC11">CC11</option>
                    <option value="CC12">CC12</option>
                    <option value="CC13">CC13</option>
                    <option value="CC14">CC14</option>
                    <option value="CC15">CC15</option>
                    <option value="CC16">CC16</option>
                    <option value="CS Seminar Hall">CS Seminar Hall</option>
                    <option value="IT Seminar Hall">IT Seminar Hall</option>
                    <option value="ECE Seminar Hall">ECE Seminar Hall</option>
                    <option value="EEE Seminar Hall">EEE Seminar Hall</option>
                    <option value="Mech Seminar Hall">Mech Seminar Hall</option>
                    <option value="Civil Seminar Hall">Civil Seminar Hall</option>
                    <option value="IT Block Auditorium">IT Block Auditorium</option>
                    <option value="Conference Hall A">Conference Hall A</option>
                    <option value="Conference Hall B">Conference Hall B</option>
                  </select>
                </div>
                {errors.venue && (
                  <p className="mt-1 text-sm text-red-600">{errors.venue}</p>
                )}
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                  Event Description *
                </label>
                <div className="relative">
                  <FileText className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <textarea
                    id="description"
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={8}
                    className={`w-full pl-10 pr-3 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none ${
                      errors.description ? 'border-red-300 bg-red-50' : 'border-gray-300'
                    }`}
                    placeholder="Provide a detailed description of your event, including objectives, agenda, and what participants can expect..."
                  />
                </div>
                <div className="flex justify-between items-center mt-1">
                  {errors.description ? (
                    <p className="text-sm text-red-600">{errors.description}</p>
                  ) : (
                    <p className="text-sm text-gray-500">Minimum 20 characters required</p>
                  )}
                  <p className="text-sm text-gray-400">{formData.description.length} characters</p>
                </div>
              </div>

              <div>
                <label htmlFor="registrationLimit" className="block text-sm font-medium text-gray-700 mb-2">
                  Registration Limit *
                </label>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    id="registrationLimit"
                    type="number"
                    required
                    min="1"
                    max="1000"
                    value={formData.registrationLimit}
                    onChange={(e) => setFormData({ ...formData, registrationLimit: parseInt(e.target.value) || 0 })}
                    className={`w-full pl-10 pr-3 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all ${
                      errors.registrationLimit ? 'border-red-300 bg-red-50' : 'border-gray-300'
                    }`}
                    placeholder="Maximum number of participants"
                  />
                </div>
                {errors.registrationLimit && (
                  <p className="mt-1 text-sm text-red-600">{errors.registrationLimit}</p>
                )}
                <p className="mt-1 text-sm text-gray-500">Set the maximum number of participants (1-1000)</p>
              </div>

              {/* Preview Card */}
              <div className="bg-kecgold/10 p-4 rounded-lg border border-kecgold/30">
                <h3 className="text-sm font-medium text-gray-700 mb-2">Event Preview</h3>
                <div className="space-y-2 text-sm">
                  <p><span className="font-medium">Title:</span> {formData.title || 'Event title...'}</p>
                  <p><span className="font-medium">Category:</span> {categories.find(c => c.value === formData.category)?.label}</p>
                  <p><span className="font-medium">Date:</span> {formData.date ? new Date(formData.date).toLocaleString() : 'Date not set...'}</p>
                  <p><span className="font-medium">Venue:</span> {formData.venue || 'Venue not set...'}</p>
                  <p><span className="font-medium">Capacity:</span> {formData.registrationLimit} participants</p>
                </div>
              </div>
            </div>
          </div>

          {/* File Uploads */}
          <div className="grid md:grid-cols-2 gap-8 mt-8">
            {/* Removed Event Form (PDF/DOCX) upload field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Event Poster (Image) *</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleFileChange(e, 'eventPoster')}
                className="w-full border rounded px-3 py-2 mt-1"
                required
              />
              {formData.eventPoster && (
                <img src={formData.eventPoster} alt="Poster Preview" className="mt-2 h-32 object-contain" />
              )}
            </div>
          </div>

          {/* File Link Upload */}
          <div className="mt-8">
            <label htmlFor="fileLink" className="block text-sm font-medium text-gray-700 mb-2">
              File Link (Optional)
            </label>
            <div className="relative">
              <Link className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                id="fileLink"
                type="url"
                value={formData.fileLink}
                onChange={handleFileLinkChange}
                className={`w-full pl-10 pr-3 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all ${
                  errors.fileLink ? 'border-red-300 bg-red-50' : 'border-gray-300'
                }`}
                placeholder="https://forms.gle/... or https://drive.google.com/..."
              />
            </div>
            {errors.fileLink && (
              <p className="mt-1 text-sm text-red-600">{errors.fileLink}</p>
            )}
            {formData.fileLink && formData.fileLinkName && (
              <div className="mt-2 flex items-center gap-2 text-sm text-gray-600">
                <ExternalLink className="w-4 h-4" />
                <span>Detected: {formData.fileLinkName}</span>
              </div>
            )}
            <p className="mt-1 text-sm text-gray-500">
              Add a link to Google Forms, PDFs, Excel files, or any public file for students to access
            </p>
          </div>

          {/* Form Actions */}
          <div className="flex gap-4 mt-8 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={onBack}
              className="flex-1 md:flex-none px-6 py-3 border border-kecblue text-kecblue rounded-lg hover:bg-kecblue/10 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 md:flex-none px-8 py-3 bg-kecgold text-kecblue rounded-lg font-bold hover:bg-kecgold/90 transform hover:scale-105 transition-all duration-200 shadow-lg border-2 border-kecgold"
            >
              Create Event
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateEventForm;