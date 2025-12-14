import React, { useState, useRef, useEffect } from "react";
import AuthContainer from "../components/auth/AuthContainer";
import AuthHeader from "../components/auth/AuthHeader";
import AuthButton from "../components/auth/AuthButton";
import AuthError from "../components/auth/AuthError";
import AuthSuccess from "../components/auth/AuthSuccess";
import { verifyOTP } from "../services/authService";
import "../styles/otp.css";

const OTPVerification = ({ email, onOTPSuccess, onBack }) => {
  const [code, setCode] = useState(Array(6).fill(""));
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const inputRefs = useRef([]);

  useEffect(() => {
    // Focus first input on mount
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  const handleChange = (index, value) => {
    // Only allow digits
    if (!/^\d*$/.test(value)) return;

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);
    setError("");

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    // Handle backspace
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 6);

    if (!/^\d+$/.test(pastedData)) return;

    const newCode = [...code];
    pastedData.split("").forEach((char, index) => {
      if (index < 6) {
        newCode[index] = char;
      }
    });
    setCode(newCode);

    // Focus last filled input or last input
    const lastIndex = Math.min(pastedData.length, 5);
    inputRefs.current[lastIndex]?.focus();
  };

  const handleVerify = async () => {
    const otpCode = code.join("");

    if (otpCode.length !== 6) {
      setError("Por favor ingresa los 6 dígitos");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await verifyOTP(email, otpCode);

      if (response.success) {
        setSuccess("Código verificado correctamente");

        setTimeout(() => {
          onOTPSuccess(response.user);
        }, 1500);
      } else {
        setError(response.message || "Código inválido");
      }
    } catch (err) {
      setError("Error del servidor. Intenta nuevamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContainer>
      <AuthHeader
        title="Verificación del código"
        subtitle="Ingresa el código de 6 dígitos enviado a tu correo"
        showBackButton
        onBack={onBack}
      />

      <div className="otp-form">
        <div className="otp-info">
          <p className="otp-email">
            Código enviado a: <strong>{email}</strong>
          </p>
        </div>

        <div className="otp-inputs">
          {code.map((digit, index) => (
            <input
              key={index}
              ref={(el) => (inputRefs.current[index] = el)}
              type="text"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onPaste={handlePaste}
              className="otp-input"
            />
          ))}
        </div>

        <AuthError message={error} />
        <AuthSuccess message={success} />

        <div className="auth-button-container">
          <AuthButton onClick={handleVerify} disabled={loading}>
            {loading ? "Verificando..." : "Verificar código"}
          </AuthButton>
        </div>

        <div className="otp-resend">
          <button className="otp-resend-button">
            ¿No recibiste el código?{" "}
            <span className="auth-link-highlight">Reenviar</span>
          </button>
        </div>
      </div>
    </AuthContainer>
  );
};

export default OTPVerification;
