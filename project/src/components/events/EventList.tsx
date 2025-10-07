import React, { useState, useMemo } from 'react';
import { Search, Filter, Calendar, Users } from 'lucide-react';
import EventCard from './EventCard';
import RegistrationModal from './RegistrationModal';
import { Event } from '../../types';
import { useAuth } from '../../contexts/AuthContext';
import { useEvents } from '../../contexts/EventContext';
import { isUpcoming } from '../../utils/dateUtils';

interface EventListProps {
  events: Event[];
}

const EventList: React.FC<EventListProps> = ({ events }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('upcoming');
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  
  const { user } = useAuth();
  const { getUserRegistrations } = useEvents();

  const userRegistrations = user ? getUserRegistrations(user.id) : [];
  const registeredEventIds = userRegistrations.map(reg => reg.eventId);

  const filteredEvents = useMemo(() => {
    return events.filter(event => {
      const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           event.venue.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = categoryFilter === 'all' || event.category === categoryFilter;
      
      const matchesStatus = statusFilter === 'all' || 
                           (statusFilter === 'upcoming' && isUpcoming(event.date));
      
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [events, searchTerm, categoryFilter, statusFilter]);

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'hackathon', label: 'Hackathon' },
    { value: 'symposium', label: 'Symposium' },
    { value: 'club-event', label: 'Club Event' },
    { value: 'workshop', label: 'Workshop' },
    { value: 'seminar', label: 'Seminar' },
  ];

  const statusOptions = [
    { value: 'upcoming', label: 'Upcoming' },
  ];

  const handleRegister = (event: Event) => {
    setSelectedEvent(event);
  };

  if (events.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-xl border border-kecblue/10">
        <Calendar className="w-16 h-16 text-kecblue mx-auto mb-4" />
        <h3 className="text-lg font-medium text-kecblue mb-2">No Events Yet</h3>
        <p className="text-kecblue/70">Check back later for upcoming events!</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
  <div className="bg-white p-6 rounded-xl shadow-sm border border-kecblue/10">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search events..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              />
            </div>
          </div>

          {/* Category Filter */}
          <div className="md:w-48">
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all appearance-none bg-white"
              >
                {categories.map(category => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Status Filter */}
          <div className="md:w-40">
            <div className="relative">
              <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all appearance-none bg-white"
              >
                {statusOptions.map(status => (
                  <option key={status.value} value={status.value}>
                    {status.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="mt-4 text-sm text-kecblue">
          Showing {filteredEvents.length} of {events.length} events
        </div>
      </div>

      {/* Events Grid */}
      {filteredEvents.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredEvents.map(event => (
            <EventCard
              key={event.id}
              event={event}
              onRegister={handleRegister}
              isRegistered={registeredEventIds.includes(event.id)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-xl border border-kecblue/10">
          <Search className="w-16 h-16 text-kecblue mx-auto mb-4" />
          <h3 className="text-lg font-medium text-kecblue mb-2">No Events Found</h3>
          <p className="text-kecblue/70">Try adjusting your search or filter criteria.</p>
        </div>
      )}

      {/* Registration Modal */}
      {selectedEvent && (
        <RegistrationModal
          event={selectedEvent}
          onClose={() => setSelectedEvent(null)}
        />
      )}
    </div>
  );
};

export default EventList;