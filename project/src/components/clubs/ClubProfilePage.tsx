import React from 'react';
import { useClubs } from '../../contexts/ClubContext';
import { useEvents } from '../../contexts/EventContext';
import { Calendar, Users, Mail, Phone } from 'lucide-react';
import { formatDate, isUpcoming } from '../../utils/dateUtils';

interface Props {
  clubId: string;
  onBack: () => void;
}

const ClubProfilePage: React.FC<Props> = ({ clubId, onBack }) => {
  const { getClubById } = useClubs();
  const { events } = useEvents();

  const club = getClubById(clubId);
  if (!club) return null;

  const clubEvents = events.filter(e => e.category === 'club-event' && e.organizerName === club.name);
  const upcoming = clubEvents.filter(e => isUpcoming(e.date));
  const past = clubEvents.filter(e => !isUpcoming(e.date));

  return (
    <div className="space-y-6">
      <button onClick={onBack} className="text-kecblue underline">Back to clubs</button>

      <div className="bg-white rounded-xl shadow-sm border border-kecblue/10 overflow-hidden">
        {club.bannerImage && (
          <img src={club.bannerImage} alt={club.name} className="w-full h-40 object-cover" />
        )}
        <div className="p-6">
          <div className="flex items-center gap-4">
            {club.logo && <img src={club.logo} className="w-16 h-16 rounded object-cover border" />}
            <div>
              <h1 className="text-2xl font-bold text-kecblue">{club.name}</h1>
              {club.department && <p className="text-kecblue/70">{club.department}</p>}
            </div>
          </div>
          <p className="mt-4 text-kecblue/80">{club.description}</p>
        </div>
      </div>

      {club.gallery && club.gallery.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-kecblue/10 p-6">
          <h2 className="text-xl font-semibold text-kecblue mb-4">Gallery</h2>
          <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {club.gallery.map(item => (
              <div key={item.id} className="rounded overflow-hidden border">
                {item.type === 'image' ? (
                  <img src={item.url} className="w-full h-32 object-cover" />
                ) : (
                  <video src={item.url} controls className="w-full h-32 object-cover" />
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        {/* Upcoming */}
        <div className="bg-white rounded-xl shadow-sm border border-kecblue/10 p-6">
          <h2 className="text-xl font-semibold text-kecblue mb-4">Upcoming Events</h2>
          {upcoming.length === 0 ? (
            <p className="text-kecblue/70">No upcoming events.</p>
          ) : (
            <div className="space-y-3">
              {upcoming.map(e => (
                <div key={e.id} className="border rounded p-3 flex items-center justify-between">
                  <div className="flex items-center gap-3 text-kecblue">
                    <Calendar className="w-4 h-4" /> {e.title}
                  </div>
                  <div className="text-sm text-kecblue/70">{formatDate(e.date)}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Past */}
        <div className="bg-white rounded-xl shadow-sm border border-kecblue/10 p-6">
          <h2 className="text-xl font-semibold text-kecblue mb-4">Past Events</h2>
          {past.length === 0 ? (
            <p className="text-kecblue/70">No past events.</p>
          ) : (
            <div className="space-y-3 opacity-80">
              {past.map(e => (
                <div key={e.id} className="border rounded p-3 flex items-center justify-between">
                  <div className="flex items-center gap-3 text-kecblue">
                    <Calendar className="w-4 h-4" /> {e.title}
                  </div>
                  <div className="text-sm text-kecblue/70">{formatDate(e.date)}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {club.contacts && club.contacts.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-kecblue/10 p-6">
          <h2 className="text-xl font-semibold text-kecblue mb-4">Contact Organizers</h2>
          <div className="space-y-3">
            {club.contacts.map((c, idx) => (
              <div key={idx} className="flex items-center justify-between border rounded p-3">
                <div>
                  <p className="font-medium text-kecblue">{c.name}</p>
                  <p className="text-sm text-kecblue/70">{c.role}</p>
                </div>
                <div className="flex items-center gap-4 text-kecblue/80">
                  {c.email && <a href={`mailto:${c.email}`} className="inline-flex items-center gap-1 underline"><Mail className="w-4 h-4" /> Email</a>}
                  {c.phone && <a href={`tel:${c.phone}`} className="inline-flex items-center gap-1 underline"><Phone className="w-4 h-4" /> Call</a>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ClubProfilePage;


