import React, { useState } from 'react';
import AdminStudentRegistrations from './AdminStudentRegistrations';
import AdminVenueManagement from '../venue/AdminVenueManagement';
import { useEvents } from '../../contexts/EventContext';

const AdminDashboard: React.FC = () => {
  const { events, getEventRegistrations } = useEvents();
  const [tab, setTab] = useState<'events' | 'students' | 'venues'>('events');

  // Helper to get event status
  const getEventStatus = (date: string) => {
    const now = new Date();
    const eventDate = new Date(date);
    if (eventDate > now) return 'Upcoming';
    if (eventDate.toDateString() === now.toDateString()) return 'Ongoing';
    return 'Completed';
  };

  return (
    <div className="min-h-screen bg-kecblue/5 p-6">
      <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between">
        <h1 className="text-3xl font-bold text-kecblue mb-4 md:mb-0">KEC Admin Panel</h1>
        <div className="flex gap-2">
          <button
            className={`px-4 py-2 rounded-t-md font-semibold border-b-4 transition-colors ${tab === 'events' ? 'border-kecgold text-kecblue bg-white' : 'border-transparent text-kecblue/60 bg-kecgold/10'}`}
            onClick={() => setTab('events')}
          >
            Events
          </button>
          <button
            className={`px-4 py-2 rounded-t-md font-semibold border-b-4 transition-colors ${tab === 'students' ? 'border-kecgold text-kecblue bg-white' : 'border-transparent text-kecblue/60 bg-kecgold/10'}`}
            onClick={() => setTab('students')}
          >
            Student Registrations
          </button>
          <button
            className={`px-4 py-2 rounded-t-md font-semibold border-b-4 transition-colors ${tab === 'venues' ? 'border-kecgold text-kecblue bg-white' : 'border-transparent text-kecblue/60 bg-kecgold/10'}`}
            onClick={() => setTab('venues')}
          >
            Venue Management
          </button>
        </div>
      </div>

      {tab === 'events' && (
        <div className="overflow-x-auto bg-white rounded-lg shadow border border-kecblue/10">
          <table className="min-w-full">
            <thead className="bg-kecblue text-white">
              <tr>
                <th className="px-4 py-2">Title</th>
                <th className="px-4 py-2">Date</th>
                <th className="px-4 py-2">Time</th>
                <th className="px-4 py-2">Venue</th>
                <th className="px-4 py-2">Organizer</th>
                <th className="px-4 py-2">Status</th>
                <th className="px-4 py-2">Registered Students</th>
              </tr>
            </thead>
            <tbody>
              {events.map(event => (
                <tr key={event.id} className="border-b border-kecblue/10">
                  <td className="px-4 py-2 font-medium text-kecblue">{event.title}</td>
                  <td className="px-4 py-2">{event.date}</td>
                  <td className="px-4 py-2">{event.time || '-'}</td>
                  <td className="px-4 py-2">{event.venue}</td>
                  <td className="px-4 py-2">{event.organizerName}</td>
                  <td className="px-4 py-2">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${getEventStatus(event.date) === 'Upcoming' ? 'bg-green-100 text-green-800' : getEventStatus(event.date) === 'Ongoing' ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-200 text-gray-700'}`}>
                      {getEventStatus(event.date)}
                    </span>
                  </td>
                  <td className="px-4 py-2">
                    <span className="font-semibold text-kecblue">{getEventRegistrations(event.id).length}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'students' && <AdminStudentRegistrations />}
      
      {tab === 'venues' && <AdminVenueManagement />}
    </div>
  );
};

export default AdminDashboard;
