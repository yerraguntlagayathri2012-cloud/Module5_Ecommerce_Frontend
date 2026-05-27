// src/pages/AdminPage.jsx
// Admin dashboard: manage products and view all orders

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import axiosInstance from '../utils/axiosInstance';

const CATEGORIES = ['Electronics', 'Clothing', 'Books', 'Home', 'Sports', 'Beauty'];

const AdminPage = () => {
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const [tab, setTab] = useState('products'); // 'products' | 'orders'
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editProduct, setEditProduct] = useState(null);

  // Form state for add/edit product
  const [formData, setFormData] = useState({
    name: '', description: '', price: '', category: 'Electronics', stock: '', image: '',
  });

  // Redirect non-admins
  useEffect(() => {
    if (!user || user.role !== 'admin') {
      alert('Admin access only!');
      navigate('/');
    }
  }, [user]);

  useEffect(() => {
    if (tab === 'products') fetchProducts();
    else fetchOrders();
  }, [tab]);

  const fetchProducts = async () => {
    setLoading(true);
    const { data } = await axiosInstance.get('/products?limit=50');
    setProducts(data.products);
    setLoading(false);
  };

  const fetchOrders = async () => {
    setLoading(true);
    const { data } = await axiosInstance.get('/orders');
    setOrders(data);
    setLoading(false);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editProduct) {
        await axiosInstance.put(`/products/${editProduct._id}`, formData);
        alert('✅ Product updated!');
      } else {
        await axiosInstance.post('/products', formData);
        alert('✅ Product created!');
      }
      setShowForm(false);
      setEditProduct(null);
      setFormData({ name: '', description: '', price: '', category: 'Electronics', stock: '', image: '' });
      fetchProducts();
    } catch (err) {
      alert('❌ Error: ' + (err.response?.data?.message || 'Something went wrong'));
    }
  };

  const handleEdit = (product) => {
    setEditProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      stock: product.stock,
      image: product.image,
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    await axiosInstance.delete(`/products/${id}`);
    alert('🗑 Product deleted');
    fetchProducts();
  };

  const updateOrderStatus = async (orderId, status) => {
    await axiosInstance.put(`/orders/${orderId}/status`, { status });
    fetchOrders();
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Admin Dashboard</h1>

      {/* Tab Switcher */}
      <div style={styles.tabs}>
        <button onClick={() => setTab('products')} style={tab === 'products' ? styles.activeTab : styles.tab}>
          📦 Products
        </button>
        <button onClick={() => setTab('orders')} style={tab === 'orders' ? styles.activeTab : styles.tab}>
          🧾 Orders
        </button>
      </div>

      {/* ─── PRODUCTS TAB ───────────────────────────── */}
      {tab === 'products' && (
        <>
          <button onClick={() => { setShowForm(!showForm); setEditProduct(null); setFormData({ name: '', description: '', price: '', category: 'Electronics', stock: '', image: '' }); }}
            style={styles.addBtn}>
            {showForm ? '✕ Cancel' : '+ Add Product'}
          </button>

          {/* Add/Edit Product Form */}
          {showForm && (
            <form onSubmit={handleFormSubmit} style={styles.form}>
              <h3>{editProduct ? 'Edit Product' : 'Add New Product'}</h3>
              <div style={styles.formGrid}>
                {['name', 'price', 'stock', 'image'].map((field) => (
                  <div key={field} style={styles.field}>
                    <label style={styles.label}>{field.charAt(0).toUpperCase() + field.slice(1)}</label>
                    <input
                      type={field === 'price' || field === 'stock' ? 'number' : 'text'}
                      value={formData[field]}
                      onChange={(e) => setFormData({ ...formData, [field]: e.target.value })}
                      style={styles.input}
                      required={field !== 'image'}
                    />
                  </div>
                ))}
                <div style={styles.field}>
                  <label style={styles.label}>Category</label>
                  <select value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} style={styles.input}>
                    {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <div style={styles.field}>
                <label style={styles.label}>Description</label>
                <textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} style={{ ...styles.input, minHeight: '80px' }} required />
              </div>
              <button type="submit" style={styles.submitBtn}>{editProduct ? 'Update Product' : 'Create Product'}</button>
            </form>
          )}

          {/* Products Table */}
          {loading ? <p>Loading...</p> : (
            <div style={{ overflowX: 'auto' }}>
              <table style={styles.table}>
                <thead>
                  <tr style={{ background: '#f8fafc' }}>
                    {['Name', 'Category', 'Price', 'Stock', 'Actions'].map((h) => (
                      <th key={h} style={styles.th}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {products.map((p) => (
                    <tr key={p._id} style={styles.tr}>
                      <td style={styles.td}>{p.name}</td>
                      <td style={styles.td}>{p.category}</td>
                      <td style={styles.td}>${p.price}</td>
                      <td style={styles.td}>{p.stock}</td>
                      <td style={styles.td}>
                        <button onClick={() => handleEdit(p)} style={styles.editBtn}>Edit</button>
                        <button onClick={() => handleDelete(p._id)} style={styles.deleteBtn}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

      {/* ─── ORDERS TAB ─────────────────────────────── */}
      {tab === 'orders' && (
        loading ? <p>Loading...</p> : (
          <div style={{ overflowX: 'auto' }}>
            <table style={styles.table}>
              <thead>
                <tr style={{ background: '#f8fafc' }}>
                  {['Order ID', 'User', 'Total', 'Status', 'Date', 'Update Status'].map((h) => (
                    <th key={h} style={styles.th}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order._id} style={styles.tr}>
                    <td style={styles.td}>#{order._id.slice(-6).toUpperCase()}</td>
                    <td style={styles.td}>{order.user?.name || 'N/A'}</td>
                    <td style={styles.td}>${order.totalPrice}</td>
                    <td style={styles.td}>{order.status}</td>
                    <td style={styles.td}>{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td style={styles.td}>
                      <select
                        value={order.status}
                        onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                        style={{ padding: '4px 8px', borderRadius: '4px' }}
                      >
                        {['pending', 'processing', 'shipped', 'delivered', 'cancelled'].map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      )}
    </div>
  );
};

const styles = {
  container: { maxWidth: '1100px', margin: '0 auto', padding: '24px 16px' },
  title: { fontSize: '2rem', color: '#1e293b', marginBottom: '20px' },
  tabs: { display: 'flex', gap: '8px', marginBottom: '24px' },
  tab: { padding: '10px 20px', border: '1px solid #cbd5e1', borderRadius: '8px', background: 'white', cursor: 'pointer' },
  activeTab: { padding: '10px 20px', border: 'none', borderRadius: '8px', background: '#1e293b', color: 'white', cursor: 'pointer' },
  addBtn: { background: '#059669', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', marginBottom: '16px' },
  form: { background: '#f8fafc', padding: '20px', borderRadius: '12px', marginBottom: '24px', border: '1px solid #e2e8f0' },
  formGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '12px', marginBottom: '12px' },
  field: { marginBottom: '10px' },
  label: { display: 'block', fontWeight: '600', fontSize: '0.85rem', color: '#374151', marginBottom: '4px' },
  input: { width: '100%', padding: '8px 12px', border: '1px solid #cbd5e1', borderRadius: '6px', boxSizing: 'border-box', fontSize: '0.95rem' },
  submitBtn: { background: '#3b82f6', color: 'white', border: 'none', padding: '10px 24px', borderRadius: '6px', cursor: 'pointer' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { padding: '12px 16px', textAlign: 'left', fontWeight: '600', fontSize: '0.85rem', color: '#64748b', borderBottom: '2px solid #e2e8f0' },
  tr: { borderBottom: '1px solid #f1f5f9' },
  td: { padding: '12px 16px', fontSize: '0.9rem', verticalAlign: 'middle' },
  editBtn: { background: '#3b82f6', color: 'white', border: 'none', padding: '4px 10px', borderRadius: '4px', cursor: 'pointer', marginRight: '6px', fontSize: '0.8rem' },
  deleteBtn: { background: '#ef4444', color: 'white', border: 'none', padding: '4px 10px', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem' },
};

export default AdminPage;
