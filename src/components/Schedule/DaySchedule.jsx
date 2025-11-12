import { FaPlus, FaSearch, FaFilter } from 'react-icons/fa';
import AppointmentCard from './AppointmentCard';

const timeSlots = [
  '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', 
  '14:00', '15:00', '16:00', '17:00', '18:00'
];

const DaySchedule = ({ appointments, selectedDate, onStatusUpdate, onAddAppointment }) => {
  const getAppointmentsForTimeSlot = (timeSlot) => {
    return appointments.filter(apt => {
      const aptStart = parseInt(apt.startTime.split(':')[0]);
      const slotHour = parseInt(timeSlot.split(':')[0]);
      return aptStart === slotHour;
    });
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      month: 'long', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-dark">Daily Schedule</h2>
          <p className="text-gray-600">{formatDate(selectedDate)}</p>
        </div>
        
        <div className="flex flex-wrap gap-3">
          <div className="relative">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search appointments..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
            />
          </div>
          
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <FaFilter className="text-gray-600" />
            Filter
          </button>
          
          <button 
            onClick={onAddAppointment}
            className="flex items-center gap-2 px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors"
          >
            <FaPlus />
            New Appointment
          </button>
        </div>
      </div>

      {/* Schedule Grid */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-96">
          {/* Time Slots */}
          <div className="lg:col-span-2 border-r border-gray-200">
            {timeSlots.map(time => (
              <div key={time} className="h-20 border-b border-gray-100 flex items-center justify-center">
                <span className="text-sm font-medium text-gray-600">{time}</span>
              </div>
            ))}
          </div>

          {/* Appointments */}
          <div className="lg:col-span-10">
            {timeSlots.map(time => {
              const slotAppointments = getAppointmentsForTimeSlot(time);
              
              return (
                <div key={time} className="h-20 border-b border-gray-100 relative">
                  {slotAppointments.map(appointment => (
                    <div 
                      key={appointment.id}
                      className="absolute top-1 left-1 right-1 bottom-1"
                    >
                      <AppointmentCard 
                        appointment={appointment} 
                        onStatusUpdate={onStatusUpdate}
                        compact
                      />
                    </div>
                  ))}
                  
                  {slotAppointments.length === 0 && (
                    <div className="h-full flex items-center justify-center">
                      <span className="text-sm text-gray-400">No appointments</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Appointment List View for Mobile */}
      <div className="lg:hidden space-y-4">
        <h3 className="text-lg font-semibold text-dark">All Appointments</h3>
        {appointments.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No appointments scheduled for this day
          </div>
        ) : (
          appointments.map(appointment => (
            <AppointmentCard 
              key={appointment.id}
              appointment={appointment}
              onStatusUpdate={onStatusUpdate}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default DaySchedule;