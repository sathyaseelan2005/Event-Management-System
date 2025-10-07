import React, { useState } from 'react';
import { Plus, Calendar, Users, BarChart3, MapPin, Edit3, Trash2, Eye, ExternalLink, FileText, Building } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useEvents } from '../../contexts/EventContext';
import { useToast } from '../../contexts/ToastContext';
import { formatDate, isUpcoming } from '../../utils/dateUtils';
import VenueBookingForm from '../venue/VenueBookingForm';
import VenueCalendar from '../venue/VenueCalendar';
import VenueBookingList from '../venue/VenueBookingList';

interface OrganizerDashboardProps {
  onCreateEvent: () => void;
}

const OrganizerDashboard: React.FC<OrganizerDashboardProps> = ({ onCreateEvent }) => {
  const { user } = useAuth();
  const { events, getEventRegistrations, deleteEvent } = useEvents();
  const { addToast } = useToast();
  const [selectedEvent, setSelectedEvent] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'events' | 'venue-booking' | 'venue-calendar' | 'my-bookings'>('events');

  const organizerEvents = events.filter(event => event.organizerId === user?.id);
  const upcomingEvents = organizerEvents.filter(event => isUpcoming(event.date));
  const pastEvents = organizerEvents.filter(event => !isUpcoming(event.date));

  const totalRegistrations = organizerEvents.reduce((sum, event) => 
    sum + getEventRegistrations(event.id).length, 0
  );

  const stats = [
    {
      title: 'Total Events',
      value: organizerEvents.length,
      icon: Calendar,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Upcoming Events',
      value: upcomingEvents.length,
      icon: Calendar,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: 'Total Registrations',
      value: totalRegistrations,
      icon: Users,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      title: 'Average per Event',
      value: organizerEvents.length > 0 ? Math.round(totalRegistrations / organizerEvents.length) : 0,
      icon: BarChart3,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
  ];

  const handleDeleteEvent = (eventId: string) => {
    if (window.confirm('Are you sure you want to delete this event? This action cannot be undone.')) {
      deleteEvent(eventId);
      addToast('Event deleted successfully', 'success');
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'hackathon':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'symposium':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'club-event':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'workshop':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'seminar':
        return 'bg-pink-100 text-pink-800 border-pink-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-kecblue rounded-xl text-white p-6 border-b-4 border-kecgold">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-kecgold bg-opacity-90 rounded-full flex items-center justify-center">
              <BarChart3 className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-kecgold">Event Dashboard</h1>
              <p className="text-kecgold/80 mt-1">Manage your events, {user?.name}</p>
            </div>
          </div>
          <button
            onClick={onCreateEvent}
            className="bg-kecgold text-kecblue px-6 py-3 rounded-lg font-bold hover:bg-kecgold/90 transition-colors flex items-center gap-2 border-2 border-kecgold shadow-md"
          >
            <Plus className="w-5 h-5" />
            Create Event
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab('events')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'events'
                  ? 'border-kecgold text-kecgold'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <Calendar className="w-4 h-4 inline mr-2" />
              My Events
            </button>
            <button
              onClick={() => setActiveTab('venue-booking')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'venue-booking'
                  ? 'border-kecgold text-kecgold'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <Building className="w-4 h-4 inline mr-2" />
              Book Venue
            </button>
            <button
              onClick={() => setActiveTab('venue-calendar')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'venue-calendar'
                  ? 'border-kecgold text-kecgold'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <Calendar className="w-4 h-4 inline mr-2" />
              Venue Calendar
            </button>
            <button
              onClick={() => setActiveTab('my-bookings')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'my-bookings'
                  ? 'border-kecgold text-kecgold'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <MapPin className="w-4 h-4 inline mr-2" />
              My Bookings
            </button>
          </nav>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'events' && (
        <>
          {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm border border-kecblue/10 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-kecblue">{stat.title}</p>
                <p className="text-2xl font-bold text-kecblue mt-1">{stat.value}</p>
              </div>
              <div className={`w-12 h-12 bg-kecgold/20 rounded-lg flex items-center justify-center`}>
                <stat.icon className={`w-6 h-6 text-kecgold`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Events List */}
      {organizerEvents.length > 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-xl font-bold text-gray-900">Your Events</h2>
          </div>
          <div className="divide-y divide-gray-100">
            {organizerEvents.map(event => {
              const registrations = getEventRegistrations(event.id);
              const registrationCount = registrations.length;
              const isExpanded = selectedEvent === event.id;

              return (
                <div key={event.id} className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">{event.title}</h3>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getCategoryColor(event.category)}`}>
                          {event.category.replace('-', ' ').toUpperCase()}
                        </span>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          isUpcoming(event.date)
                            ? 'bg-green-100 text-green-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          {isUpcoming(event.date) ? 'Upcoming' : 'Past'}
                        </span>
                      </div>

                      {/* Event Poster Preview */}
                      {event.eventPoster && (
                        <div className="mb-3">
                          <img src={event.eventPoster} alt="Event Poster" className="h-32 object-contain rounded shadow border mb-2" />
                        </div>
                      )}

                      <p className="text-gray-600 mb-3 line-clamp-2">{event.description}</p>

                      <div className="flex items-center gap-6 text-sm text-gray-500 mb-3">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {formatDate(event.date)}
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {event.venue}
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          {registrationCount}/{event.registrationLimit}
                        </div>
                      </div>

                      {/* Download Event Form Button */}
                      {event.eventForm && event.eventFormName && (
                        <div className="mb-3">
                          <a
                            href={event.eventForm}
                            download={event.eventFormName}
                            className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded hover:bg-blue-200 font-medium text-sm transition"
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
                            className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-3 py-2 rounded-lg hover:bg-green-200 font-medium text-sm transition-all duration-200 shadow-sm hover:shadow-md"
                          >
                            <ExternalLink className="w-4 h-4" />
                            {event.fileLinkName || 'View File'}
                          </a>
                        </div>
                      ) : (
                        <div className="mb-3">
                          <div className="inline-flex items-center gap-2 bg-gray-100 text-gray-500 px-3 py-2 rounded-lg text-sm">
                            <FileText className="w-4 h-4" />
                            No file uploaded yet
                          </div>
                        </div>
                      )}

                      {/* Progress Bar */}
                      <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
                        <div 
                          className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${Math.min((registrationCount / event.registrationLimit) * 100, 100)}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 ml-4">
                      <button
                        onClick={() => setSelectedEvent(isExpanded ? null : event.id)}
                        className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                        title="View registrations"
                      >
                        <Eye className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleDeleteEvent(event.id)}
                        className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete event"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  {/* Expanded Registrations */}
                  {isExpanded && (
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <h4 className="font-medium text-gray-900 mb-3">Registered Students ({registrationCount})</h4>
                      {registrations.length > 0 ? (
                        <div className="space-y-2 max-h-64 overflow-y-auto">
                          {registrations.map(registration => (
                            <div key={registration.id} className="bg-gray-50 rounded-lg p-3 flex items-center justify-between">
                              <div>
                                <p className="font-medium text-gray-900">{registration.studentName}</p>
                                <p className="text-sm text-gray-600">{registration.studentEmail}</p>
                              </div>
                              <div className="text-right text-sm text-gray-500">
                                <p>{registration.department}</p>
                                <p>{registration.rollNumber}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-gray-500 italic">No registrations yet.</p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-kecblue/10 p-12 text-center">
          <Calendar className="w-16 h-16 text-kecblue mx-auto mb-4" />
          <h3 className="text-lg font-medium text-kecblue mb-2">No Events Created</h3>
          <p className="text-kecblue/70 mb-6">
            Start by creating your first event to engage students and manage registrations.
          </p>
          <button
            onClick={onCreateEvent}
            className="bg-kecgold text-kecblue px-6 py-3 rounded-lg font-bold hover:bg-kecgold/90 transition-colors inline-flex items-center gap-2 border-2 border-kecgold shadow-md"
          >
            <Plus className="w-5 h-5" />
            Create Your First Event
          </button>
        </div>
      )}
        </>
      )}

      {/* Venue Booking Tab */}
      {activeTab === 'venue-booking' && (
        <div className="space-y-6">
          <VenueBookingForm
            eventId="temp-event-id"
            eventTitle="Sample Event"
            onBookingSuccess={() => {
              addToast('Venue booked successfully!', 'success');
              setActiveTab('my-bookings');
            }}
          />
        </div>
      )}

      {/* Venue Calendar Tab */}
      {activeTab === 'venue-calendar' && (
        <div className="space-y-6">
          <VenueCalendar />
        </div>
      )}

      {/* My Bookings Tab */}
      {activeTab === 'my-bookings' && (
        <div className="space-y-6">
          <VenueBookingList organizerId={user?.id} />
        </div>
      )}
    </div>
  );
};

export default OrganizerDashboard;