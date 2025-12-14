import React, { useState } from 'react';
import { User, Mail, Lock, Phone } from 'lucide-react';
import AuthContainer from '../components/auth/AuthContainer';
import AuthHeader from '../components/auth/AuthHeader';
import AuthInput from '../components/auth/AuthInput';
import AuthButton from '../components/auth/AuthButton';
import AuthLink from '../components/auth/AuthLink';
import AuthError from '../components/auth/AuthError';
import { registerUser } from '../services/authService';
import '../styles/signup.css';

const Signup = ({ onSignupSuccess, onNavigateToLogin }) => {
  const [formData, setFormData] = useState({
    name: '',
    lastName1: '',
    lastName2: '',
    phone: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setError('');
  };

  const handleSignup = async () => {
    // Validaciones
    if (!formData.name || !formData.lastName1 || !formData.email || !formData.password) {
      setError('Por favor completa los campos obligatorios');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Las contraseñas no coinciden');
      return;
    }

    if (formData.password.length < 8) {
      setError('La contraseña debe tener al menos 8 caracteres');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await registerUser({
        name: formData.name,
        lastname: `${formData.lastName1} ${formData.lastName2}`.trim(),
        phone: formData.phone,
        email: formData.email,
        password: formData.password
      });

      if (response.success) {
        onSignupSuccess();
      } else {
        setError(response.message || 'Error al registrar usuario');
      }
    } catch (err) {
      setError('Error del servidor. Intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContainer>
      <AuthHeader 
        title="Registrar Empleado"
        subtitle="Ingresa los datos necesarios"
      />

      <div className="auth-form signup-form">
        <AuthInput
          label="Nombre(s)"
          type="text"
          placeholder="Valeria"
          value={formData.name}
          onChange={(e) => handleChange('name', e.target.value)}
          icon={<User />}
          required
        />

        <AuthInput
          label="Primer apellido"
          type="text"
          placeholder="Tenorio"
          value={formData.lastName1}
          onChange={(e) => handleChange('lastName1', e.target.value)}
          icon={<User />}
          required
        />

        <AuthInput
          label="Segundo apellido"
          type="text"
          placeholder="Sandoval"
          value={formData.lastName2}
          onChange={(e) => handleChange('lastName2', e.target.value)}
          icon={<User />}
        />

        <AuthInput
          label="Teléfono"
          type="tel"
          placeholder="2721737521"
          value={formData.phone}
          onChange={(e) => handleChange('phone', e.target.value)}
          icon={<Phone />}
        />

        <AuthInput
          label="Correo electrónico"
          type="email"
          placeholder="valeria@gmail.com"
          value={formData.email}
          onChange={(e) => handleChange('email', e.target.value)}
          icon={<Mail />}
          required
        />

        <AuthInput
          label="Contraseña"
          type="password"
          placeholder="Mínimo 8 caracteres"
          value={formData.password}
          onChange={(e) => handleChange('password', e.target.value)}
          icon={<Lock />}
          required
        />

        <AuthInput
          label="Confirmar contraseña"
          type="password"
          placeholder="Repite tu contraseña"
          value={formData.confirmPassword}
          onChange={(e) => handleChange('confirmPassword', e.target.value)}
          icon={<Lock />}
          required
        />

        <AuthError message={error} />

        <div className="auth-button-container">
          <AuthButton onClick={handleSignup} disabled={loading}>
            {loading ? 'Registrando...' : 'Registrarse'}
          </AuthButton>
        </div>

        <div className="auth-links">
          <AuthLink onClick={onNavigateToLogin}>
            ¿Ya tienes una cuenta? <span className="auth-link-highlight">¡Inicia sesión!</span>
          </AuthLink>
        </div>
      </div>
    </AuthContainer>
  );
};

export default Signup;
