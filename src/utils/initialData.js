
export const initializeSampleData = () => {
  if (!localStorage.getItem('users')) {
    const sampleUsers = [
      {
        id: '1',
        name: 'Admin User',
        email: 'admin@hospital.com',
        password: 'admin123',
        role: 'admin',
        createdAt: new Date().toISOString()
      },
      {
        id: '2',
        name: 'John Doctor',
        email: 'doctor@hospital.com',
        password: 'doctor123',
        role: 'doctor',
        specialization: 'Cardiology',
        licenseNumber: 'DOC12345',
        createdAt: new Date().toISOString()
      },
      {
        id: '3',
        name: 'Alice Patient',
        email: 'patient@hospital.com',
        password: 'patient123',
        role: 'patient',
        phone: '+1234567890',
        createdAt: new Date().toISOString()
      }
    ];
    localStorage.setItem('users', JSON.stringify(sampleUsers));
  }

  if (!localStorage.getItem('doctors')) {
    const sampleDoctors = [
      {
        id: '2',
        name: 'John Doctor',
        email: 'doctor@hospital.com',
        specialization: 'Cardiology',
        licenseNumber: 'DOC12345',
        createdAt: new Date().toISOString()
      },
      {
        id: '4',
        name: 'Sarah Wilson',
        email: 'sarah@hospital.com',
        specialization: 'Pediatrics',
        licenseNumber: 'DOC12346',
        createdAt: new Date().toISOString()
      }
    ];
    localStorage.setItem('doctors', JSON.stringify(sampleDoctors));
  }
};