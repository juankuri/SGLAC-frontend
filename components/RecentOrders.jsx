import React from 'react';
import OrderCard from './OrderCard';
import '../styles/recentOrders.css';

const RecentOrders = ({ orders, setActiveView, setSelectedOrder }) => {
  return (
    <div className="card">
      <div className="recent-orders-header">
        <h3 className="card-title">Órdenes Recientes</h3>
        <button
          onClick={() => setActiveView('orders')}
          className="recent-orders-view-all"
        >
          Ver todas →
        </button>
      </div>
      <div className="recent-orders-list">
        {orders.slice(0, 5).map(order => (
          <OrderCard
            key={order.id}
            order={order}
            onClick={() => {
              setSelectedOrder(order);
              setActiveView('orders');
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default RecentOrders;