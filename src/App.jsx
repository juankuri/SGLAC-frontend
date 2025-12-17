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
import patientApi from "./services/patientApi";
import orderApi from "./services/orderApi";
import studyApi from "./services/studyApi";
import "./styles/main.css";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authView, setAuthView] = useState("login");
  const [pendingEmail, setPendingEmail] = useState("");
  const [currentUser, setCurrentUser] = useState(null);

  const [activeView, setActiveView] = useState("dashboard");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [ordenes, setOrdenes] = useState(mockOrders);
  const [ordenesEstudio] = useState(mockOrderStudies);
  const [resultados, setResultados] = useState(mockResults);
  const [pacientes, setPacientes] = useState(mockPatients);
  const [availableStudies, setAvailableStudies] = useState([]);

  // Load patients
  React.useEffect(() => {
    const loadPatients = async () => {
      try {
        const data = await patientApi.get();
        if (Array.isArray(data) && data.length > 0) {
          setPacientes(data);
        }
      } catch (err) {
        console.warn(
          "Could not load patients from API, using mock data:",
          err.message
        );
      }
    };

    if (isAuthenticated) {
      loadPatients();
    }
  }, [isAuthenticated]);

  // Load orders
  React.useEffect(() => {
    const loadOrders = async () => {
      try {
        const data = await orderApi.getAll();
        if (Array.isArray(data) && data.length > 0) {
          setOrdenes(data);
        }
      } catch (err) {
        console.warn(
          "Could not load orders from API, using mock data:",
          err.message
        );
      }
    };

    if (isAuthenticated) {
      loadOrders();
    }
  }, [isAuthenticated]);

  // Load available studies
  React.useEffect(() => {
    const loadStudies = async () => {
      try {
        const data = await studyApi.fetchStudies();
        if (Array.isArray(data) && data.length > 0) {
          setAvailableStudies(data);
        }
      } catch (err) {
        console.warn("Could not load studies from API:", err.message);
        // Fallback to mock data if needed
        setAvailableStudies([
          { id: 1, nombre: "Glucosa", name: "Glucosa" },
          { id: 2, nombre: "Hemoglobina", name: "Hemoglobina" },
          { id: 3, nombre: "Colesterol", name: "Colesterol" },
        ]);
      }
    };

    if (isAuthenticated) {
      loadStudies();
    }
  }, [isAuthenticated]);

  const handleLoginSuccess = (email) => {
    setPendingEmail(email);
    setAuthView("otp");
  };

  const handleSignupSuccess = (user) => {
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
    setPendingEmail("");
    setAuthView("login");
  };

  const refreshOrders = async () => {
    try {
      const data = await orderApi.getAll();
      if (Array.isArray(data)) {
        setOrdenes(data);
      }
    } catch (err) {
      console.error("Error refreshing orders:", err);
    }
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
            email={pendingEmail}
            onOTPSuccess={handleOTPSuccess}
            onBack={() => setAuthView("login")}
          />
        )}
      </>
    );
  }

  return (
    <div className="app-container">
      <Header user={currentUser} onLogout={handleLogout} />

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
            setOrdenes={setOrdenes}
            pacientes={pacientes}
            availableStudies={availableStudies}
            setSelectedOrder={setSelectedOrder}
            setActiveView={setActiveView}
            onRefresh={refreshOrders}
          />
        )}

        {activeView === "capture" && (
          <CaptureResults
            ordenes={ordenes}
            ordenesEstudio={ordenesEstudio}
            resultados={resultados}
            selectedOrder={selectedOrder}
            setSelectedOrder={setSelectedOrder}
            setActiveView={setActiveView}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}