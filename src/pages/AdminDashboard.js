import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-toastify';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [newDoctor, setNewDoctor] = useState({
    name: '',
    email: '',
    specialization: '',
    licenseNumber: ''
  });

  useEffect(() => {
    loadUsers();
    loadAppointments();
    loadDoctors();
  }, []);

  const loadUsers = () => {
    const allUsers = JSON.parse(localStorage.getItem('users') || '[]');
    setUsers(allUsers);
  };

  const loadAppointments = () => {
    const allAppointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    setAppointments(allAppointments);
  };

  const loadDoctors = () => {
    const storedDoctors = JSON.parse(localStorage.getItem('doctors') || '[]');
    setDoctors(storedDoctors);
  };

  const addDoctor = (e) => {
    e.preventDefault();
    
    const doctorData = {
      id: Date.now().toString(),
      ...newDoctor,
      createdAt: new Date().toISOString()
    };

    const allDoctors = JSON.parse(localStorage.getItem('doctors') || '[]');
    allDoctors.push(doctorData);
    localStorage.setItem('doctors', JSON.stringify(allDoctors));

    // Also create user account for doctor
    const doctorUser = {
      id: doctorData.id,
      name: doctorData.name,
      email: doctorData.email,
      password: 'doctor123', // Default password
      role: 'doctor',
      specialization: doctorData.specialization,
      licenseNumber: doctorData.licenseNumber
    };

    const allUsers = JSON.parse(localStorage.getItem('users') || '[]');
    allUsers.push(doctorUser);
    localStorage.setItem('users', JSON.stringify(allUsers));

    toast.success('Doctor added successfully');
    setNewDoctor({ name: '', email: '', specialization: '', licenseNumber: '' });
    loadDoctors();
    loadUsers();
  };

  const getStats = () => {
    const totalPatients = users.filter(u => u.role === 'patient').length;
    const totalDoctors = doctors.length;
    const totalAppointments = appointments.length;
    const pendingAppointments = appointments.filter(a => a.status === 'scheduled').length;

    return { totalPatients, totalDoctors, totalAppointments, pendingAppointments };
  };

  const stats = getStats();

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <p>Welcome, {user.name}</p>
      </div>

      <div className="admin-tabs">
        <button 
          className={activeTab === 'overview' ? 'active' : ''}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button 
          className={activeTab === 'doctors' ? 'active' : ''}
          onClick={() => setActiveTab('doctors')}
        >
          Manage Doctors
        </button>
        <button 
          className={activeTab === 'patients' ? 'active' : ''}
          onClick={() => setActiveTab('patients')}
        >
          Patients
        </button>
        <button 
          className={activeTab === 'appointments' ? 'active' : ''}
          onClick={() => setActiveTab('appointments')}
        >
          All Appointments
        </button>
      </div>

      <div className="dashboard-content">
        {activeTab === 'overview' && (
          <div className="stats-grid">
            <div className="stat-card">
              <h3>Total Patients</h3>
              <p className="stat-number">{stats.totalPatients}</p>
            </div>
            <div className="stat-card">
              <h3>Total Doctors</h3>
              <p className="stat-number">{stats.totalDoctors}</p>
            </div>
            <div className="stat-card">
              <h3>Total Appointments</h3>
              <p className="stat-number">{stats.totalAppointments}</p>
            </div>
            <div className="stat-card">
              <h3>Pending Appointments</h3>
              <p className="stat-number">{stats.pendingAppointments}</p>
            </div>
          </div>
        )}

        {activeTab === 'doctors' && (
          <div className="manage-doctors">
            <h2>Add New Doctor</h2>
            <form onSubmit={addDoctor} className="doctor-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Name:</label>
                  <input
                    type="text"
                    value={newDoctor.name}
                    onChange={(e) => setNewDoctor({...newDoctor, name: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Email:</label>
                  <input
                    type="email"
                    value={newDoctor.email}
                    onChange={(e) => setNewDoctor({...newDoctor, email: e.target.value})}
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Specialization:</label>
                  <input
                    type="text"
                    value={newDoctor.specialization}
                    onChange={(e) => setNewDoctor({...newDoctor, specialization: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>License Number:</label>
                  <input
                    type="text"
                    value={newDoctor.licenseNumber}
                    onChange={(e) => setNewDoctor({...newDoctor, licenseNumber: e.target.value})}
                    required
                  />
                </div>
              </div>
              <button type="submit" className="btn-primary">
                Add Doctor
              </button>
            </form>

            <h2>All Doctors</h2>
            <div className="doctors-list">
              {doctors.map(doctor => (
                <div key={doctor.id} className="doctor-card">
                  <h3>Dr. {doctor.name}</h3>
                  <p>Email: {doctor.email}</p>
                  <p>Specialization: {doctor.specialization}</p>
                  <p>License: {doctor.licenseNumber}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'patients' && (
          <div className="patients-list">
            <h2>All Patients</h2>
            {users.filter(u => u.role === 'patient').map(patient => (
              <div key={patient.id} className="patient-card">
                <h3>{patient.name}</h3>
                <p>Email: {patient.email}</p>
                <p>Phone: {patient.phone || 'Not provided'}</p>
                <p>Registered: {new Date(patient.createdAt).toLocaleDateString()}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'appointments' && (
          <div className="all-appointments">
            <h2>All Appointments</h2>
            <div className="appointments-list">
              {appointments.map(appointment => (
                <div key={appointment.id} className="appointment-card">
                  <div className="appointment-info">
                    <h3>Dr. {appointment.doctorName} - {appointment.patientName}</h3>
                    <p>Date: {appointment.date} at {appointment.time}</p>
                    <p>Reason: {appointment.reason}</p>
                    <span className={`status-badge ${appointment.status}`}>
                      {appointment.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;