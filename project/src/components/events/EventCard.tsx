import React from 'react';
import { Calendar, MapPin, Users, User, Clock, ExternalLink, FileText } from 'lucide-react';
import { Event } from '../../types';
import { formatDate, isUpcoming } from '../../utils/dateUtils';
import { useAuth } from '../../contexts/AuthContext';
import { useEvents } from '../../contexts/EventContext';

interface EventCardProps {
  event: Event;
  onRegister?: (event: Event) => void;
  showActions?: boolean;
  isRegistered?: boolean;
}

const EventCard: React.FC<EventCardProps> = ({ 
  event, 
  onRegister, 
  showActions = true,
  isRegistered = false 
}) => {
  const { user } = useAuth();
  const { getEventRegistrations } = useEvents();

  const registrations = getEventRegistrations(event.id);
  const registrationCount = registrations.length;
  const isCapacityFull = registrationCount >= event.registrationLimit;
  const canRegister = user?.role === 'student' && isUpcoming(event.date) && !isCapacityFull && !isRegistered;



  const getStatusBadge = () => {
    if (isRegistered) {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
          <User className="w-3 h-3 mr-1" />
          Registered
        </span>
      );
    }
    
    // Hide past event badge
    if (!isUpcoming(event.date)) {
      return null;
    }
    
    if (isCapacityFull) {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
          <Users className="w-3 h-3 mr-1" />
          Full
        </span>
      );
    }
    
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
        <Users className="w-3 h-3 mr-1" />
        Available
      </span>
    );
  };

  return (
  <div className="bg-white rounded-xl shadow-lg border border-kecblue/10 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border border-kecgold bg-kecgold/10 text-kecblue">
            {event.category.replace('-', ' ').toUpperCase()}
          </span>
          {getStatusBadge()}
        </div>

        {/* Event Poster Preview */}
        {event.eventPoster && (
          <div className="mb-3">
            <img src={event.eventPoster} alt="Event Poster" className="h-32 object-contain rounded shadow border mb-2 mx-auto" />
          </div>
        )}

        <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight">
          {event.title}
        </h3>

        <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">
          {event.description}
        </p>

        <div className="space-y-2 mb-4">
          <div className="flex items-center text-gray-500">
            <Calendar className="w-4 h-4 mr-2 flex-shrink-0" />
            <span className="text-sm">{formatDate(event.date)}</span>
          </div>
          <div className="flex items-center text-gray-500">
            <MapPin className="w-4 h-4 mr-2 flex-shrink-0" />
            <span className="text-sm">{event.venue}</span>
          </div>
          <div className="flex items-center text-gray-500">
            <Users className="w-4 h-4 mr-2 flex-shrink-0" />
            <span className="text-sm">
              {registrationCount}/{event.registrationLimit} registered
            </span>
          </div>
        </div>

        {/* Download Event Form Button */}
        {event.eventForm && event.eventFormName && (
          <div className="mb-3">
            <a
              href={event.eventForm}
              download={event.eventFormName}
              className="inline-block bg-kecblue text-kecgold px-3 py-1 rounded hover:bg-kecblue/90 font-bold text-sm transition border-2 border-kecgold"
            >
              Download Event Form
            </a>
          </div>
        )}

        {/* File Link Access Button */}
        {event.fileLink ? (
          <div className="mb-3">
            <a
              href={event.fileLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-kecgold/20 text-kecblue px-3 py-2 rounded-lg hover:bg-kecgold/40 font-bold text-sm transition-all duration-200 shadow-sm hover:shadow-md border border-kecgold"
            >
              <ExternalLink className="w-4 h-4" />
              {event.fileLinkName || 'View File'}
            </a>
          </div>
        ) : (
          <div className="mb-3">
            <div className="inline-flex items-center gap-2 bg-kecblue/10 text-kecblue px-3 py-2 rounded-lg text-sm border border-kecblue">
              <FileText className="w-4 h-4" />
              No file uploaded yet
            </div>
          </div>
        )}

        <div className="flex items-center justify-between">
          <div className="text-xs text-gray-400">
            by {event.organizerName}
          </div>
          
          {showActions && canRegister && onRegister && (
            <button
              onClick={() => onRegister(event)}
              className="bg-kecgold text-kecblue px-4 py-2 rounded-lg text-sm font-bold hover:bg-kecgold/90 transform hover:scale-105 transition-all duration-200 shadow-md border-2 border-kecgold"
            >
              Register Now
            </button>
          )}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="px-6 pb-4">
        <div className="w-full bg-kecblue/10 rounded-full h-2">
          <div 
            className="bg-kecgold h-2 rounded-full transition-all duration-300"
            style={{ width: `${Math.min((registrationCount / event.registrationLimit) * 100, 100)}%` }}
          ></div>
        </div>
        <div className="text-xs text-kecblue mt-1">
          {((registrationCount / event.registrationLimit) * 100).toFixed(0)}% capacity
        </div>
      </div>
    </div>
  );
};

export default EventCard;