import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-toastify';

const DoctorDashboard = () => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [schedule, setSchedule] = useState([]);
  const [newSlot, setNewSlot] = useState({ date: '', startTime: '', endTime: '' });

  useEffect(() => {
    loadAppointments();
    loadSchedule();
  }, []);

  const loadAppointments = () => {
    const allAppointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    const doctorAppointments = allAppointments.filter(
      apt => apt.doctorId === user.id
    );
    setAppointments(doctorAppointments);
  };

  const loadSchedule = () => {
    const allSchedules = JSON.parse(localStorage.getItem('schedules') || '[]');
    const doctorSchedule = allSchedules.filter(s => s.doctorId === user.id);
    setSchedule(doctorSchedule);
  };

  const addTimeSlot = (e) => {
    e.preventDefault();
    
    const slotData = {
      id: Date.now().toString(),
      doctorId: user.id,
      ...newSlot,
      isAvailable: true
    };

    const allSchedules = JSON.parse(localStorage.getItem('schedules') || '[]');
    allSchedules.push(slotData);
    localStorage.setItem('schedules', JSON.stringify(allSchedules));

    toast.success('Time slot added successfully');
    setNewSlot({ date: '', startTime: '', endTime: '' });
    loadSchedule();
  };

  const updateAppointmentStatus = (appointmentId, status) => {
    const allAppointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    const updatedAppointments = allAppointments.map(apt =>
      apt.id === appointmentId ? { ...apt, status } : apt
    );
    localStorage.setItem('appointments', JSON.stringify(updatedAppointments));
    loadAppointments();
    toast.info(`Appointment ${status}`);
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Doctor Dashboard</h1>
        <p>Welcome, Dr. {user.name}</p>
        <p>Specialization: {user.specialization}</p>
      </div>

      <div className="dashboard-content">
        <div className="schedule-section">
          <h2>Manage Schedule</h2>
          <form onSubmit={addTimeSlot} className="schedule-form">
            <div className="form-row">
              <div className="form-group">
                <label>Date:</label>
                <input
                  type="date"
                  value={newSlot.date}
                  onChange={(e) => setNewSlot({...newSlot, date: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Start Time:</label>
                <input
                  type="time"
                  value={newSlot.startTime}
                  onChange={(e) => setNewSlot({...newSlot, startTime: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>End Time:</label>
                <input
                  type="time"
                  value={newSlot.endTime}
                  onChange={(e) => setNewSlot({...newSlot, endTime: e.target.value})}
                  required
                />
              </div>
            </div>
            <button type="submit" className="btn-primary">
              Add Time Slot
            </button>
          </form>

          <div className="schedule-list">
            <h3>Available Time Slots</h3>
            {schedule.map(slot => (
              <div key={slot.id} className="schedule-item">
                <span>{slot.date} - {slot.startTime} to {slot.endTime}</span>
                <span className={`status-badge ${slot.isAvailable ? 'available' : 'booked'}`}>
                  {slot.isAvailable ? 'Available' : 'Booked'}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="appointments-section">
          <h2>Today's Appointments</h2>
          {appointments.length === 0 ? (
            <p>No appointments scheduled</p>
          ) : (
            <div className="appointments-list">
              {appointments.map(appointment => (
                <div key={appointment.id} className="appointment-card">
                  <div className="appointment-info">
                    <h3>Patient: {appointment.patientName}</h3>
                    <p>Date: {appointment.date}</p>
                    <p>Time: {appointment.time}</p>
                    <p>Reason: {appointment.reason}</p>
                    <span className={`status-badge ${appointment.status}`}>
                      {appointment.status}
                    </span>
                  </div>
                  <div className="appointment-actions">
                    {appointment.status === 'scheduled' && (
                      <>
                        <button 
                          onClick={() => updateAppointmentStatus(appointment.id, 'confirmed')}
                          className="btn-confirm"
                        >
                          Confirm
                        </button>
                        <button 
                          onClick={() => updateAppointmentStatus(appointment.id, 'cancelled')}
                          className="btn-cancel"
                        >
                          Cancel
                        </button>
                      </>
                    )}
                    {appointment.status === 'confirmed' && (
                      <button 
                        onClick={() => updateAppointmentStatus(appointment.id, 'completed')}
                        className="btn-complete"
                      >
                        Mark Complete
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;