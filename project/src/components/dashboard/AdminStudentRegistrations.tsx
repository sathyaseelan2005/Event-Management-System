import React from 'react';
import { useEvents } from '../../contexts/EventContext';

const AdminStudentRegistrations: React.FC = () => {
  const { registrations, events } = useEvents();

  // Group registrations by student
  const students = registrations.reduce((acc: any, reg) => {
    if (!acc[reg.studentId]) {
      acc[reg.studentId] = {
        name: reg.studentName,
        email: reg.studentEmail,
        department: reg.department,
        rollNumber: reg.rollNumber,
        registrations: [],
      };
    }
    const event = events.find(e => e.id === reg.eventId);
    acc[reg.studentId].registrations.push({
      eventTitle: event?.title || 'Unknown',
      eventDate: event?.date || '',
      eventVenue: event?.venue || '',
      registeredAt: reg.registeredAt,
    });
    return acc;
  }, {});

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4 text-kecblue">Student Registration Details</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-kecblue/20 rounded-lg">
          <thead>
            <tr className="bg-kecblue text-white">
              <th className="px-4 py-2">Name</th>
              <th className="px-4 py-2">Email</th>
              <th className="px-4 py-2">Department</th>
              <th className="px-4 py-2">Roll No</th>
              <th className="px-4 py-2">Events Registered</th>
            </tr>
          </thead>
          <tbody>
            {Object.values(students).map((student: any, idx: number) => (
              <tr key={idx} className="border-b border-kecblue/10">
                <td className="px-4 py-2 font-medium text-kecblue">{student.name}</td>
                <td className="px-4 py-2">{student.email}</td>
                <td className="px-4 py-2">{student.department}</td>
                <td className="px-4 py-2">{student.rollNumber}</td>
                <td className="px-4 py-2">
                  <ul className="list-disc ml-4">
                    {student.registrations.map((reg: any, i: number) => (
                      <li key={i}>
                        <span className="font-semibold">{reg.eventTitle}</span> <span className="text-xs text-gray-500">({reg.eventDate}, {reg.eventVenue})</span>
                        <br />
                        <span className="text-xs text-gray-400">Registered: {new Date(reg.registeredAt).toLocaleString()}</span>
                      </li>
                    ))}
                  </ul>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminStudentRegistrations;
