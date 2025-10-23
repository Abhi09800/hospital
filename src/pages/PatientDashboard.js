import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-toastify';
import { format, addDays } from 'date-fns';

const PatientDashboard = () => {
  const { user } = useAuth();
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [reason, setReason] = useState('');

  useEffect(() => {
    loadDoctors();
    loadAppointments();
  }, []);

  const loadDoctors = () => {
    const storedDoctors = JSON.parse(localStorage.getItem('doctors') || '[]');
    setDoctors(storedDoctors);
  };

  const loadAppointments = () => {
    const allAppointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    const patientAppointments = allAppointments.filter(
      apt => apt.patientId === user.id
    );
    setAppointments(patientAppointments);
  };

  const generateTimeSlots = () => {
    const slots = [];
    for (let hour = 9; hour <= 17; hour++) {
      slots.push(`${hour}:00`, `${hour}:30`);
    }
    return slots;
  };

  const bookAppointment = async (e) => {
    e.preventDefault();
    
    if (!selectedDoctor || !selectedDate || !selectedTime) {
      toast.error('Please fill all fields');
      return;
    }

    const appointmentData = {
      id: Date.now().toString(),
      patientId: user.id,
      patientName: user.name,
      doctorId: selectedDoctor,
      doctorName: doctors.find(d => d.id === selectedDoctor)?.name,
      date: selectedDate,
      time: selectedTime,
      reason,
      status: 'scheduled',
      createdAt: new Date().toISOString()
    };

    const allAppointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    allAppointments.push(appointmentData);
    localStorage.setItem('appointments', JSON.stringify(allAppointments));

    // Send reminder (mock)
    sendReminder(appointmentData);

    toast.success('Appointment booked successfully!');
    setSelectedDoctor('');
    setSelectedDate('');
    setSelectedTime('');
    setReason('');
    loadAppointments();
  };

  const sendReminder = (appointment) => {
    // Mock email/SMS reminder
    console.log(`Reminder sent for appointment with Dr. ${appointment.doctorName} on ${appointment.date} at ${appointment.time}`);
    
    const reminders = JSON.parse(localStorage.getItem('reminders') || '[]');
    reminders.push({
      id: Date.now().toString(),
      appointmentId: appointment.id,
      type: 'email',
      message: `Reminder: Your appointment with Dr. ${appointment.doctorName} is scheduled for ${appointment.date} at ${appointment.time}`,
      sentAt: new Date().toISOString()
    });
    localStorage.setItem('reminders', JSON.stringify(reminders));
  };

  const cancelAppointment = (appointmentId) => {
    const allAppointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    const updatedAppointments = allAppointments.map(apt =>
      apt.id === appointmentId ? { ...apt, status: 'cancelled' } : apt
    );
    localStorage.setItem('appointments', JSON.stringify(updatedAppointments));
    loadAppointments();
    toast.info('Appointment cancelled');
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Patient Dashboard</h1>
        <p>Welcome, {user.name}</p>
      </div>

      <div className="dashboard-content">
        <div className="booking-section">
          <h2>Book New Appointment</h2>
          <form onSubmit={bookAppointment} className="booking-form">
            <div className="form-group">
              <label>Select Doctor:</label>
              <select 
                value={selectedDoctor} 
                onChange={(e) => setSelectedDoctor(e.target.value)}
                required
              >
                <option value="">Choose a doctor</option>
                {doctors.map(doctor => (
                  <option key={doctor.id} value={doctor.id}>
                    Dr. {doctor.name} - {doctor.specialization}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Select Date:</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                min={format(new Date(), 'yyyy-MM-dd')}
                max={format(addDays(new Date(), 30), 'yyyy-MM-dd')}
                required
              />
            </div>

            <div className="form-group">
              <label>Select Time:</label>
              <select 
                value={selectedTime} 
                onChange={(e) => setSelectedTime(e.target.value)}
                required
              >
                <option value="">Choose a time</option>
                {generateTimeSlots().map(time => (
                  <option key={time} value={time}>{time}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Reason for visit:</label>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Briefly describe your symptoms or reason for appointment"
                rows="3"
              />
            </div>

            <button type="submit" className="btn-primary">
              Book Appointment
            </button>
          </form>
        </div>

        <div className="appointments-section">
          <h2>My Appointments</h2>
          {appointments.length === 0 ? (
            <p>No appointments scheduled</p>
          ) : (
            <div className="appointments-list">
              {appointments.map(appointment => (
                <div key={appointment.id} className={`appointment-card ${appointment.status}`}>
                  <div className="appointment-info">
                    <h3>Dr. {appointment.doctorName}</h3>
                    <p>Date: {appointment.date}</p>
                    <p>Time: {appointment.time}</p>
                    <p>Reason: {appointment.reason || 'Not specified'}</p>
                    <span className={`status-badge ${appointment.status}`}>
                      {appointment.status}
                    </span>
                  </div>
                  {appointment.status === 'scheduled' && (
                    <button 
                      onClick={() => cancelAppointment(appointment.id)}
                      className="btn-cancel"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;