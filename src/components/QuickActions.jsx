import React from 'react';
import { Plus, Edit, Search } from 'lucide-react';
import '../styles/quickActions.css';

const QuickActions = ({ setActiveView }) => {
  const actions = [
    { icon: Plus, label: 'Crear Orden', variant: 'create', view: 'orders' },
    // { icon: Edit, label: 'Capturar Resultado', variant: 'capture', view: 'capture' },
    { icon: Search, label: 'Buscar Paciente', variant: 'search', view: 'orders' }
  ];

  return (
    <div className="quick-actions-cardd">
      {/* <h3 className="card-title">Accesos Rápidos</h3> */}
      <div className="quick-actions-grid">
        {actions.map(action => (
          <button
            key={action.label}
            onClick={() => setActiveView(action.view)}
            className={`quick-action-btn quick-action-${action.variant}`}
          >
            <action.icon className="quick-action-icon" />
            <span className="quick-action-label">{action.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;