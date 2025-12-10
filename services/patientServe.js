/**
 * Patient Service
 * Handles all patient-related business logic
 */

// Calculate patient age from birth date
export const calculateAge = (birthDate) => {
  const today = new Date();
  const birth = new Date(birthDate);
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  
  return age;
};

// Generate automatic patient record number
export const generateRecordNumber = (existingPatients) => {
  const year = new Date().getFullYear();
  const nextNumber = existingPatients.length + 1;
  return `EXP-${year}-${nextNumber.toString().padStart(3, '0')}`;
};

// Filter patients by search term and sex
export const filterPatients = (patients, searchTerm, sexFilter) => {
  return patients.filter(patient => {
    const matchesSearch = 
      patient.nombres.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.primerApellido.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.segundoApellido.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.numeroExpediente.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesSex = sexFilter === 'ALL' || patient.sexo === sexFilter;
    
    return matchesSearch && matchesSex;
  });
};

// Get patient statistics
export const getPatientStats = (patients) => {
  return {
    total: patients.length,
    active: patients.filter(p => p.activo).length,
    male: patients.filter(p => p.sexo === 'MASCULINO').length,
    female: patients.filter(p => p.sexo === 'FEMENINO').length
  };
};

// Format date to Spanish locale
export const formatDate = (dateString) => {
  if (!dateString) return 'Sin visitas';
  
  const date = new Date(dateString);
  return date.toLocaleDateString('es-MX', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });
};

// Format time to Spanish locale
export const formatTime = (dateString) => {
  if (!dateString) return '';
  
  const date = new Date(dateString);
  return date.toLocaleTimeString('es-MX', {
    hour: '2-digit',
    minute: '2-digit'
  });
};

// Validate patient form data
export const validatePatientData = (patientData) => {
  const errors = {};
  
  if (!patientData.nombres.trim()) {
    errors.nombres = 'El nombre es requerido';
  }
  
  if (!patientData.primerApellido.trim()) {
    errors.primerApellido = 'El primer apellido es requerido';
  }
  
  if (!patientData.fechaNacimiento) {
    errors.fechaNacimiento = 'La fecha de nacimiento es requerida';
  }
  
  if (!patientData.sexo) {
    errors.sexo = 'El sexo es requerido';
  }
  
  if (!patientData.email.trim()) {
    errors.email = 'El email es requerido';
  } else if (!/\S+@\S+\.\S+/.test(patientData.email)) {
    errors.email = 'El email no es válido';
  }
  
  if (!patientData.phoneNumber.trim()) {
    errors.phoneNumber = 'El teléfono es requerido';
  }
  
  if (!patientData.direccion.trim()) {
    errors.direccion = 'La dirección es requerida';
  }
  
  if (!patientData.ciudad.trim()) {
    errors.ciudad = 'La ciudad es requerida';
  }
  
  if (!patientData.estado.trim()) {
    errors.estado = 'El estado es requerido';
  }
  
  if (!patientData.codigoPostal.trim()) {
    errors.codigoPostal = 'El código postal es requerido';
  } else if (!/^\d{5}$/.test(patientData.codigoPostal)) {
    errors.codigoPostal = 'El código postal debe tener 5 dígitos';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

// Get empty patient form data
export const getEmptyPatientForm = () => ({
  nombres: '',
  primerApellido: '',
  segundoApellido: '',
  email: '',
  phoneNumber: '',
  fechaNacimiento: '',
  sexo: '',
  direccion: '',
  codigoPostal: '',
  ciudad: '',
  estado: ''
});