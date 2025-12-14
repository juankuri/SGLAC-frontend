/**
 * Authentication Service
 * Handles all authentication-related API calls to the backend
 */

// Backend API base URL
const API_BASE_URL = 'http://localhost:8080/api/auth';

/**
 * Login user and send OTP
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {Promise<{success: boolean, message: string}>}
 */
export const loginUser = async (email, password) => {
  try {
    const formData = new URLSearchParams();
    formData.append('email', email);
    formData.append('password', password);

    // DEBUG: Log what we're sending
    console.log('LOGIN REQUEST:');
    console.log('URL:', `${API_BASE_URL}/login`);
    console.log('Email:', email);
    console.log('Password:', password);
    console.log('Body:', formData.toString());

    const response = await fetch(`${API_BASE_URL}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formData.toString(),
    });

    if (response.ok) {
      const message = await response.text();
      console.log('LOGIN SUCCESS:', message);
      return {
        success: true,
        message: message || 'OTP enviado a tu correo electrónico'
      };
    } else {
      const errorMessage = await response.text();
      console.error('LOGIN FAILED:', response.status, errorMessage);
      return {
        success: false,
        message: errorMessage || 'Error al iniciar sesión'
      };
    }
  } catch (error) {
    console.error('Login error:', error);
    return {
      success: false,
      message: 'Error de conexión con servidor'
    };
  }
};

/**
 * Verify OTP code
 * @param {string} email - User email
 * @param {string} code - OTP code (6 digits)
 * @returns {Promise<{success: boolean, message: string}>}
 */
export const verifyOTP = async (email, code) => {
  const response = await fetch(`${API_BASE_URL}/validate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({ email, code }).toString(),
  });

  if (response.ok) {
    const user = await response.json();
    return {
      success: true,
      user,
    };
  } else {
    const message = await response.text();
    return {
      success: false,
      message,
    };
  }
};

/**
 * Register new user (placeholder for future implementation)
 * @param {Object} userData - User registration data
 * @returns {Promise<{success: boolean, message: string}>}
 */
export const registerUser = async (userData) => {
  // TODO: Implement when backend has signup endpoint
  console.log('Register user:', userData);
  
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: 'Usuario registrado exitosamente. Por favor inicia sesión.'
      });
    }, 1000);
  });
};

/**
 * Resend OTP code (placeholder for future implementation)
 * @param {string} email - User email
 * @returns {Promise<{success: boolean, message: string}>}
 */
export const resendOTP = async (email) => {
  // TODO: Implement when backend has resend OTP endpoint
  console.log('Resending OTP to:', email);
  
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: 'Nuevo código enviado a tu correo electrónico'
      });
    }, 1000);
  });
};