import { useState, useEffect } from 'react';
import { scheduleService } from '../services/firebase';

export const useSchedule = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [view, setView] = useState('day'); // 'day' or 'week'

  useEffect(() => {
    loadAppointments();
  }, [selectedDate, view]);

  const loadAppointments = async () => {
    setLoading(true);
    try {
      let appointmentsData;
      
      if (view === 'day') {
        appointmentsData = await scheduleService.getAppointments(selectedDate, selectedDate);
      } else {
        // For week view, get appointments for the entire week
        const startDate = selectedDate;
        const endDate = new Date(new Date(selectedDate).getTime() + 6 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
        appointmentsData = await scheduleService.getAppointments(startDate, endDate);
      }
      
      setAppointments(appointmentsData);
    } catch (error) {
      console.error('Error loading appointments:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateAppointmentStatus = async (appointmentId, status) => {
    try {
      await scheduleService.updateAppointmentStatus(appointmentId, status);
      await loadAppointments(); // Reload data
    } catch (error) {
      console.error('Error updating appointment status:', error);
    }
  };

  return {
    appointments,
    loading,
    selectedDate,
    setSelectedDate,
    view,
    setView,
    updateAppointmentStatus,
    refreshAppointments: loadAppointments,
  };
};