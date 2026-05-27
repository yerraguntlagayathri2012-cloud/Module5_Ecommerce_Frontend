// src/App.jsx
// Main app with React Router setup

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './redux/store';

// Layout
import Navbar from './components/Navbar';

// Pages
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import LoginPage, { RegisterPage } from './pages/LoginPage';
import CartPage from './pages/CartPage';
import OrdersPage from './pages/OrdersPage';
import ContactPage from './pages/ContactPage';
import AdminPage from './pages/AdminPage';

function App() {
  return (
    // Wrap everything in Redux Provider so all components access the store
    <Provider store={store}>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:id" element={<ProductDetailPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin" element={<AdminPage />} />

          {/* 404 fallback */}
          <Route path="*" element={
            <div style={{ textAlign: 'center', padding: '80px', color: '#64748b' }}>
              <div style={{ fontSize: '4rem' }}>404</div>
              <h2>Page not found</h2>
            </div>
          } />
        </Routes>

        {/* Footer */}
        <footer style={styles.footer}>
          <p>© 2025 ShopMERN · Built with MongoDB, Express, React & Node.js</p>
        </footer>
      </Router>
    </Provider>
  );
}

const styles = {
  footer: { textAlign: 'center', padding: '24px', background: '#1e293b', color: '#94a3b8', marginTop: '60px', fontSize: '0.9rem' },
};

export default App;
