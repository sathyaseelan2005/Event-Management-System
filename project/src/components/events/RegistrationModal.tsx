import React, { useState } from 'react';
import { X, Calendar, MapPin, Users, User, Mail, BookOpen, Hash } from 'lucide-react';
import { Event } from '../../types';
import { useAuth } from '../../contexts/AuthContext';
import { useEvents } from '../../contexts/EventContext';
import { useToast } from '../../contexts/ToastContext';
import { formatDate } from '../../utils/dateUtils';

interface RegistrationModalProps {
  event: Event;
  onClose: () => void;
}

const RegistrationModal: React.FC<RegistrationModalProps> = ({ event, onClose }) => {
  const { user } = useAuth();
  const { registerForEvent, getEventRegistrations } = useEvents();
  const { addToast } = useToast();

  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    department: user?.department || '',
    rollNumber: user?.rollNumber || '',
  });

  const registrations = getEventRegistrations(event.id);
  const registrationCount = registrations.length;
  const spotsLeft = event.registrationLimit - registrationCount;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!user) {
      addToast('Please log in to register for events', 'error');
      return;
    }

    const success = registerForEvent(event.id, {
      studentId: user.id,
      studentName: formData.name,
      studentEmail: formData.email,
      department: formData.department,
      rollNumber: formData.rollNumber,
    });

    if (success) {
      addToast(`Successfully registered for ${event.title}!`, 'success');
      onClose();
    } else {
      addToast('Registration failed. Event might be full or you may already be registered.', 'error');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">Register for Event</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Event Details */}
        <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-indigo-50 to-purple-50">
          <h3 className="text-xl font-bold text-gray-900 mb-3">{event.title}</h3>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-center text-gray-600">
              <Calendar className="w-5 h-5 mr-2 text-indigo-600" />
              <span>{formatDate(event.date)}</span>
            </div>
            <div className="flex items-center text-gray-600">
              <MapPin className="w-5 h-5 mr-2 text-indigo-600" />
              <span>{event.venue}</span>
            </div>
            <div className="flex items-center text-gray-600">
              <Users className="w-5 h-5 mr-2 text-indigo-600" />
              <span>{registrationCount}/{event.registrationLimit} registered</span>
            </div>
            <div className="flex items-center">
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                spotsLeft > 0 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-red-100 text-red-800'
              }`}>
                {spotsLeft > 0 ? `${spotsLeft} spots left` : 'Event Full'}
              </span>
            </div>
          </div>

          <p className="text-gray-600 mt-4 leading-relaxed">{event.description}</p>
        </div>

        {/* Registration Form */}
        <form onSubmit={handleSubmit} className="p-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  id="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  placeholder="Enter your full name"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div>
              <label htmlFor="department" className="block text-sm font-medium text-gray-700 mb-2">
                Department
              </label>
              <div className="relative">
                <BookOpen className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <select
                  id="department"
                  required
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all appearance-none bg-white"
                >
                  <option value="">Select Department</option>
                  <option value="Computer Science">Computer Science</option>
                  <option value="Information Technology">Information Technology</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Mechanical">Mechanical</option>
                  <option value="Civil">Civil</option>
                  <option value="Electrical">Electrical</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="rollNumber" className="block text-sm font-medium text-gray-700 mb-2">
                Roll Number
              </label>
              <div className="relative">
                <Hash className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  id="rollNumber"
                  type="text"
                  required
                  value={formData.rollNumber}
                  onChange={(e) => setFormData({ ...formData, rollNumber: e.target.value })}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  placeholder="Enter your roll number"
                />
              </div>
            </div>
          </div>

          {/* Terms */}
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600">
              By registering for this event, you agree to attend and follow all event guidelines. 
              Registration is subject to availability and organizer approval.
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-4 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={spotsLeft <= 0}
              className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all ${
                spotsLeft > 0
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700 transform hover:scale-105 shadow-lg'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              {spotsLeft > 0 ? 'Register Now' : 'Event Full'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegistrationModal;