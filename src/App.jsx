import React, { useState } from 'react';
import Header from './components/Header';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Dashboard from './pages/Dashboard';
import Patients from './pages/Patients';
import Orders from './pages/Orders';
import CaptureResults from './pages/CaptureResults';
import { mockOrders, mockOrderStudies, mockResults, mockPatients } from './services/mockData';
import './styles/main.css';

export default function App() {
  const [activeView, setActiveView] = useState('dashboard');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [ordenes] = useState(mockOrders);
  const [ordenesEstudio] = useState(mockOrderStudies);
  const [resultados, setResultados] = useState(mockResults);
  const [pacientes, setPacientes] = useState(mockPatients);

  return (
    <div className="app-container">
      <Header />
      <Navigation 
        activeView={activeView}
        setActiveView={setActiveView}
      />
      
      <main className="main-content">
        {activeView === 'dashboard' && (
          <Dashboard 
            ordenes={ordenes}
            resultados={resultados}
            setActiveView={setActiveView}
            setSelectedOrder={setSelectedOrder}
          />
        )}

        {activeView === 'patients' && (
          <Patients 
            pacientes={pacientes}
            setPacientes={setPacientes}
          />
        )}

        {activeView === 'orders' && (
          <Orders 
            ordenes={ordenes}
            setSelectedOrder={setSelectedOrder}
            setActiveView={setActiveView}
          />
        )}

        {activeView === 'capture' && (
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