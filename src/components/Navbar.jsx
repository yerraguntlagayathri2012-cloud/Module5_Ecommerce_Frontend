// src/components/Navbar.jsx
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../redux/authSlice';

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { items } = useSelector((state) => state.cart);
  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <nav className="bg-slate-900 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between flex-wrap gap-3">

        {/* Brand */}
        <Link to="/" className="text-xl font-bold text-white hover:text-blue-400 transition-colors">
          🛒 ShopMERN
        </Link>

        {/* Nav Links */}
        <div className="flex items-center gap-2 sm:gap-4 flex-wrap">
          <Link to="/products" className="text-slate-300 hover:text-white text-sm transition-colors">
            Products
          </Link>

          <Link to="/cart" className="relative text-slate-300 hover:text-white text-sm transition-colors">
            Cart
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </Link>

          <Link to="/contact" className="text-slate-300 hover:text-white text-sm transition-colors">
            Contact
          </Link>

          {user ? (
            <>
              <Link to="/orders" className="text-slate-300 hover:text-white text-sm transition-colors">
                My Orders
              </Link>
              {user.role === 'admin' && (
                <Link to="/admin" className="text-yellow-400 hover:text-yellow-300 text-sm font-semibold transition-colors">
                  Admin
                </Link>
              )}
              <span className="text-slate-400 text-sm hidden sm:inline">
                Hi, {user.name.split(' ')[0]}
              </span>
              <button
                onClick={handleLogout}
                className="border border-slate-600 text-slate-300 hover:text-white hover:border-slate-400 px-3 py-1.5 rounded-lg text-sm transition-colors"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-slate-300 hover:text-white text-sm transition-colors">
                Login
              </Link>
              <Link
                to="/register"
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded-lg text-sm font-medium transition-colors"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
