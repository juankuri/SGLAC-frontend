import React, { useState } from "react";
import Header from "./components/Header";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import Dashboard from "./pages/Dashboard";
import Patients from "./pages/Patients";
import Orders from "./pages/Orders";
import CaptureResults from "./pages/CaptureResults";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import OTPVerification from "./pages/OTPVerification";
import {
  mockOrders,
  mockOrderStudies,
  mockResults,
  mockPatients,
} from "./services/mockData";
import "./styles/main.css";

export default function App() {
  // ========== AUTH ==========
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authView, setAuthView] = useState("login"); // 'login', 'signup', 'otp'
  const [Email, setEmail] = useState("");
  const [currentUser, setCurrentUser] = useState(null);

  const [activeView, setActiveView] = useState("dashboard");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [ordenes] = useState(mockOrders);
  const [ordenesEstudio] = useState(mockOrderStudies);
  const [resultados, setResultados] = useState(mockResults);
  const [pacientes, setPacientes] = useState(mockPatients);

  const handleLoginSuccess = (email) => {
    setEmail(email);
    setAuthView("otp");
  };

  const handleSignupSuccess = (user) => {
    // Accept the created user object from the Signup flow and keep it available
    // so components like Header can receive the full user object.
    if (user) setCurrentUser(user);
    setAuthView("login");
  };

  const handleOTPSuccess = (user) => {
    setIsAuthenticated(true);
    setCurrentUser(user);
    setActiveView("dashboard");
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    setActiveView("dashboard");
    setEmail("");
    setAuthView("login");
  };

  if (!isAuthenticated) {
    return (
      <>
        {authView === "login" && (
          <Login
            onLoginSuccess={handleLoginSuccess}
            onNavigateToSignup={() => setAuthView("signup")}
          />
        )}

        {authView === "signup" && (
          <Signup
            onSignupSuccess={handleSignupSuccess}
            onNavigateToLogin={() => setAuthView("login")}
          />
        )}

        {authView === "otp" && (
          <OTPVerification
            email={Email}
            onOTPSuccess={handleOTPSuccess}
            onBack={() => setAuthView("login")}
          />
        )}
      </>
    );
  }

  return (
    <div className="app-container">
      <Header user={currentUser} />

      <Navigation activeView={activeView} setActiveView={setActiveView} />

      <main className="main-content">
        {activeView === "dashboard" && (
          <Dashboard
            ordenes={ordenes}
            resultados={resultados}
            setActiveView={setActiveView}
            setSelectedOrder={setSelectedOrder}
          />
        )}

        {activeView === "patients" && (
          <Patients pacientes={pacientes} setPacientes={setPacientes} />
        )}

        {activeView === "orders" && (
          <Orders
            ordenes={ordenes}
            setSelectedOrder={setSelectedOrder}
            setActiveView={setActiveView}
          />
        )}

        {activeView === "capture" && (
          <CaptureResults
            ordenes={ordenes}
            ordenesEstudio={ordenesEstudio}
            resultados={resultados}
            selectedOrder={selectedOrder}
            setSelectedOrder={setSelectedOrder}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}
