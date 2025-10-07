import React from 'react';
import { useClubs } from '../../contexts/ClubContext';

interface ClubListProps {
  onSelect: (clubId: string) => void;
}

const ClubList: React.FC<ClubListProps> = ({ onSelect }) => {
  const { clubs } = useClubs();

  if (clubs.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-kecblue/10 p-8 text-center">
        <p className="text-kecblue">No clubs added yet.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {clubs.map((club) => (
        <button key={club.id} onClick={() => onSelect(club.id)} className="bg-white rounded-xl shadow-sm border border-kecblue/10 p-6 text-left hover:shadow-md transition">
          <div className="flex items-center gap-4">
            {club.logo ? (
              <img src={club.logo} alt={club.name} className="w-12 h-12 rounded object-cover border" />
            ) : (
              <div className="w-12 h-12 rounded bg-kecgold/20 border" />
            )}
            <div>
              <h3 className="text-lg font-semibold text-kecblue">{club.name}</h3>
              {club.department && <p className="text-sm text-kecblue/70">{club.department}</p>}
            </div>
          </div>
        </button>
      ))}
    </div>
  );
};

export default ClubList;


