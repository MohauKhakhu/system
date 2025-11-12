import { useState } from 'react';
import { FaCalendarAlt, FaList, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { useSchedule } from '../../hooks/useSchedule';
import DaySchedule from './DaySchedule';

const ScheduleView = () => {
  const {
    appointments,
    loading,
    selectedDate,
    setSelectedDate,
    view,
    setView,
    updateAppointmentStatus,
    refreshAppointments,
  } = useSchedule();

  const navigateDate = (direction) => {
    const current = new Date(selectedDate);
    if (view === 'day') {
      current.setDate(current.getDate() + direction);
    } else {
      current.setDate(current.getDate() + (direction * 7));
    }
    setSelectedDate(current.toISOString().split('T')[0]);
  };

  const handleAddAppointment = () => {
    // TODO: Implement add appointment modal
    alert('Add appointment functionality would open a modal here');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* View Controls */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div className="flex items-center gap-4">
          <h2 className="text-2xl font-bold text-dark">My Schedule</h2>
          
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setView('day')}
              className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
                view === 'day' 
                  ? 'bg-white text-accent shadow-sm' 
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <FaCalendarAlt />
              Day
            </button>
            <button
              onClick={() => setView('week')}
              className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
                view === 'week' 
                  ? 'bg-white text-accent shadow-sm' 
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <FaList />
              Week
            </button>
          </div>
        </div>

        {/* Date Navigation */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigateDate(-1)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <FaChevronLeft className="text-gray-600" />
          </button>
          
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
          />
          
          <button
            onClick={() => navigateDate(1)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <FaChevronRight className="text-gray-600" />
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
          <div className="text-2xl font-bold text-accent">{appointments.length}</div>
          <div className="text-sm text-gray-600">Total Appointments</div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
          <div className="text-2xl font-bold text-green-600">
            {appointments.filter(a => a.status === 'confirmed').length}
          </div>
          <div className="text-sm text-gray-600">Confirmed</div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
          <div className="text-2xl font-bold text-yellow-600">
            {appointments.filter(a => a.status === 'pending').length}
          </div>
          <div className="text-sm text-gray-600">Pending</div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
          <div className="text-2xl font-bold text-blue-600">
            {appointments.filter(a => a.status === 'completed').length}
          </div>
          <div className="text-sm text-gray-600">Completed</div>
        </div>
      </div>

      {/* Schedule Content */}
      {view === 'day' ? (
        <DaySchedule
          appointments={appointments}
          selectedDate={selectedDate}
          onStatusUpdate={updateAppointmentStatus}
          onAddAppointment={handleAddAppointment}
        />
      ) : (
        <div className="text-center py-8 text-gray-500">
          Week view implementation would go here
        </div>
      )}
    </div>
  );
};

export default ScheduleView;