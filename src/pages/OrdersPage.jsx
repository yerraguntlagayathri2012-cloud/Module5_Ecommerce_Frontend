// src/pages/OrdersPage.jsx
// Shows logged-in user's order history

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import axiosInstance from '../utils/axiosInstance';

const STATUS_COLORS = {
  pending: '#f59e0b',
  processing: '#3b82f6',
  shipped: '#8b5cf6',
  delivered: '#059669',
  cancelled: '#ef4444',
};

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) return navigate('/login');
    fetchOrders();
  }, [user]);

  const fetchOrders = async () => {
    try {
      const { data } = await axiosInstance.get('/orders/myorders');
      setOrders(data);
    } catch (err) {
      setError('Failed to load orders.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p style={styles.center}>⏳ Loading orders...</p>;
  if (error) return <p style={{ ...styles.center, color: '#ef4444' }}>{error}</p>;

  if (orders.length === 0) {
    return (
      <div style={styles.center}>
        <div style={{ fontSize: '3rem' }}>📦</div>
        <h2>No orders yet</h2>
        <p>Place your first order to see it here!</p>
        <button onClick={() => navigate('/products')} style={styles.shopBtn}>Shop Now</button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>My Orders</h1>

      {orders.map((order) => (
        <div key={order._id} style={styles.orderCard}>
          {/* Order Header */}
          <div style={styles.orderHeader}>
            <div>
              <p style={styles.orderId}>Order ID: {order._id.slice(-8).toUpperCase()}</p>
              <p style={styles.orderDate}>{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
            </div>
            <div style={styles.rightHeader}>
              <span style={{ ...styles.statusBadge, background: STATUS_COLORS[order.status] || '#64748b' }}>
                {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
              </span>
              <p style={styles.total}>₹{order.totalPrice}</p>
            </div>
          </div>

          {/* Order Items */}
          <div style={styles.items}>
            {order.orderItems.map((item, i) => (
              <div key={i} style={styles.item}>
                <span>{item.name}</span>
                <span style={{ color: '#64748b' }}>× {item.quantity}</span>
                <span style={{ fontWeight: '600' }}>${item.price}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

const styles = {
  container: { maxWidth: '800px', margin: '0 auto', padding: '24px 16px' },
  title: { fontSize: '1.8rem', color: '#1e293b', marginBottom: '24px' },
  orderCard: { background: 'white', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '20px', marginBottom: '16px' },
  orderHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' },
  orderId: { fontWeight: '700', color: '#1e293b', margin: 0 },
  orderDate: { color: '#64748b', fontSize: '0.85rem', margin: '4px 0 0' },
  rightHeader: { textAlign: 'right' },
  statusBadge: { color: 'white', padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '600' },
  total: { fontWeight: '700', color: '#059669', margin: '4px 0 0' },
  items: { borderTop: '1px solid #f1f5f9', paddingTop: '12px', display: 'flex', flexDirection: 'column', gap: '8px' },
  item: { display: 'flex', gap: '16px', fontSize: '0.9rem' },
  center: { textAlign: 'center', padding: '60px', color: '#64748b' },
  shopBtn: { marginTop: '16px', background: '#3b82f6', color: 'white', border: 'none', padding: '10px 24px', borderRadius: '8px', cursor: 'pointer' },
};

export default OrdersPage;
