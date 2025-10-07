import React from 'react';
import { Calendar, MapPin, Clock, BookOpen, Award, TrendingUp } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useEvents } from '../../contexts/EventContext';
import { formatDate, isUpcoming } from '../../utils/dateUtils';

const StudentDashboard: React.FC = () => {
  const { user } = useAuth();
  const { events, getUserRegistrations } = useEvents();

  const userRegistrations = getUserRegistrations(user?.id || '');
  const registeredEvents = events.filter(event => 
    userRegistrations.some(reg => reg.eventId === event.id)
  );

  const upcomingEvents = registeredEvents.filter(event => isUpcoming(event.date));
  const pastEvents = registeredEvents.filter(event => !isUpcoming(event.date));

  const stats = [
    {
      title: 'Total Registrations',
      value: registeredEvents.length,
      icon: BookOpen,
      color: 'bg-blue-500',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600',
    },
    {
      title: 'Upcoming Events',
      value: upcomingEvents.length,
      icon: Clock,
      color: 'bg-green-500',
      bgColor: 'bg-green-50',
      textColor: 'text-green-600',
    },
    {
      title: 'Completed Events',
      value: pastEvents.length,
      icon: Award,
      color: 'bg-purple-500',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-600',
    },
    {
      title: 'Success Rate',
      value: registeredEvents.length > 0 ? '100%' : '0%',
      icon: TrendingUp,
      color: 'bg-orange-500',
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-600',
    },
  ];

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
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-kecgold bg-opacity-90 rounded-full flex items-center justify-center">
            <BookOpen className="w-8 h-8 text-kecblue" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-kecgold">Welcome back, {user?.name}!</h1>
            <p className="text-kecgold/80 mt-1">
              {user?.department} • Roll No: {user?.rollNumber}
            </p>
          </div>
        </div>
      </div>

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

      {/* Upcoming Events */}
      {upcomingEvents.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <Clock className="w-6 h-6 text-indigo-600" />
              Upcoming Events
            </h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {upcomingEvents.map(event => {
                const registration = userRegistrations.find(reg => reg.eventId === event.id);
                return (
                  <div key={event.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-semibold text-gray-900">{event.title}</h3>
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getCategoryColor(event.category)}`}>
                            {event.category.replace('-', ' ').toUpperCase()}
                          </span>
                        </div>
                        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{event.description}</p>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {formatDate(event.date)}
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {event.venue}
                          </div>
                        </div>
                      </div>
                      <div className="text-right text-sm text-gray-500">
                        <p>Registered on</p>
                        <p className="font-medium">
                          {registration ? formatDate(registration.registeredAt) : 'N/A'}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      

      {/* Empty State */}
      {registeredEvents.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-kecblue/10 p-12 text-center">
          <Calendar className="w-16 h-16 text-kecblue mx-auto mb-4" />
          <h3 className="text-lg font-medium text-kecblue mb-2">No Registered Events</h3>
          <p className="text-kecblue/70 mb-4">
            You haven't registered for any events yet. Explore available events and register to get started!
          </p>
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;