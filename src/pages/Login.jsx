import React, { useState } from 'react';
import { Mail, Lock } from 'lucide-react';
import AuthContainer from '../components/auth/AuthContainer';
import AuthHeader from '../components/auth/AuthHeader';
import AuthInput from '../components/auth/AuthInput';
import AuthButton from '../components/auth/AuthButton';
import AuthLink from '../components/auth/AuthLink';
import AuthError from '../components/auth/AuthError';
import { loginUser } from '../services/authService';
import '../styles/login.css';

const Login = ({ onLoginSuccess, onNavigateToSignup }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      setError('Por favor completa todos los campos');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Por favor ingresa un correo electrónico válido');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await loginUser(email, password);
      
      if (response.success) {
        onLoginSuccess(email);
      } else {
        setError(response.message || 'Error al iniciar sesión');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('Error del servidor. Por favor intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleLogin();
    }
  };

  return (
    <AuthContainer>
      <AuthHeader 
        title="Iniciar sesión"
        subtitle="Ingresa tus credenciales"
      />

      <div className="auth-form">
        <AuthInput
          label="Correo electrónico"
          type="email"
          placeholder="christian@ejemplo.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyPress={handleKeyPress}
          icon={<Mail />}
          required
          disabled={loading}
        />

        <AuthInput
          label="Contraseña"
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyPress={handleKeyPress}
          icon={<Lock />}
          required
          disabled={loading}
        />

        <AuthError message={error} />

        <div className="auth-button-container">
          <AuthButton onClick={handleLogin} disabled={loading}>
            {loading ? 'Iniciando sesión...' : 'Iniciar sesión'}
          </AuthButton>
        </div>

        <div className="auth-links">
          <AuthLink onClick={onNavigateToSignup}>
            ¿Aún no tienes cuenta? <span className="auth-link-highlight">¡Regístrate!</span>
          </AuthLink>
        </div>
      </div>
    </AuthContainer>
  );
};

export default Login;