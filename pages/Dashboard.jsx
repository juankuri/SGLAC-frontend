import React from 'react';
import { Clock, TestTube, CheckCircle, Send, AlertCircle } from 'lucide-react';
import StatCard from '../components/StatCard';
import QuickActions from '../components/QuickActions';
import RecentOrders from '../components/RecentOrders';
import { getOrderStats } from '../services/orderService';
import '../styles/dashboard.css';

const Dashboard = ({ ordenes, resultados, setActiveView, setSelectedOrder }) => {
  const stats = getOrderStats(ordenes, resultados);

  const statCards = [
    { title: 'Por Validar', value: stats.pendingValidation, icon: AlertCircle, variant: 'validation' },
    { title: 'En Proceso', value: stats.inProgress, icon: TestTube, variant: 'progress' },
    { title: 'Pendientes', value: stats.pending, icon: Clock, variant: 'pending' },
    // { title: 'Completadas', value: stats.completed, icon: CheckCircle, variant: 'completed' },
    // { title: 'Enviadas', value: stats.sent, icon: Send, variant: 'sent' },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {statCards.map(stat => (
          <StatCard
            key={stat.title}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            variant={stat.variant}
          />
        ))}
      </div>

      {/* Quick Actions */}
      <QuickActions setActiveView={setActiveView} />

      {/* Recent Orders */}
      <RecentOrders
        orders={ordenes}
        setActiveView={setActiveView}
        setSelectedOrder={setSelectedOrder}
      />
    </div>
  );
};

export default Dashboard;

