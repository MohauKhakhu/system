import { FaUser, FaClock, FaCalendarCheck, FaEllipsisV } from 'react-icons/fa';
import { useState } from 'react';

const AppointmentCard = ({ appointment, onStatusUpdate }) => {
  const [showMenu, setShowMenu] = useState(false);

  const statusColors = {
    confirmed: 'bg-green-100 text-green-800 border-green-200',
    pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    cancelled: 'bg-red-100 text-red-800 border-red-200',
    completed: 'bg-blue-100 text-blue-800 border-blue-200',
  };

  const statusOptions = [
    { value: 'confirmed', label: 'Confirm', color: 'text-green-600' },
    { value: 'pending', label: 'Mark Pending', color: 'text-yellow-600' },
    { value: 'cancelled', label: 'Cancel', color: 'text-red-600' },
    { value: 'completed', label: 'Complete', color: 'text-blue-600' },
  ];

  const handleStatusChange = async (newStatus) => {
    await onStatusUpdate(appointment.id, newStatus);
    setShowMenu(false);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 hover:shadow-md transition-all duration-200 animate-fade-in">
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h3 className="font-semibold text-dark text-lg mb-1">{appointment.clientName}</h3>
          <p className="text-accent font-medium">{appointment.service}</p>
        </div>
        
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-2 hover:bg-gray-50 rounded-lg transition-colors"
          >
            <FaEllipsisV className="text-gray-400" />
          </button>
          
          {showMenu && (
            <div className="absolute right-0 top-10 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-10 min-w-40">
              {statusOptions.map(option => (
                <button
                  key={option.value}
                  onClick={() => handleStatusChange(option.value)}
                  className={`w-full text-left px-4 py-2 hover:bg-gray-50 transition-colors ${option.color}`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="space-y-2 mb-3">
        <div className="flex items-center text-sm text-gray-600">
          <FaUser className="mr-2 text-accent" />
          <span>{appointment.specialist}</span>
        </div>
        <div className="flex items-center text-sm text-gray-600">
          <FaClock className="mr-2 text-accent" />
          <span>{appointment.startTime} - {appointment.endTime}</span>
        </div>
        <div className="flex items-center text-sm text-gray-600">
          <FaCalendarCheck className="mr-2 text-accent" />
          <span>R{appointment.price}</span>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${statusColors[appointment.status]}`}>
          {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
        </span>
        <span className="text-sm text-gray-500">
          {appointment.duration}min
        </span>
      </div>
    </div>
  );
};

export default AppointmentCard;