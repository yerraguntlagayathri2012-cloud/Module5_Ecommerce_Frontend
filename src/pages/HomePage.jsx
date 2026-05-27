// src/pages/HomePage.jsx
import { useNavigate } from 'react-router-dom';

const CATEGORIES = [
  { name: 'Electronics', icon: '💻' },
  { name: 'Clothing', icon: '👕' },
  { name: 'Books', icon: '📚' },
  { name: 'Home', icon: '🏠' },
  { name: 'Sports', icon: '⚽' },
  { name: 'Beauty', icon: '💄' },
];

const FEATURES = [
  { icon: '🚚', title: 'Fast Delivery', desc: 'Get orders delivered within 2–5 business days.' },
  { icon: '🔒', title: 'Secure Payments', desc: 'Your payment information is always safe.' },
  { icon: '↩️', title: 'Easy Returns', desc: '30-day hassle-free return policy.' },
  { icon: '🎯', title: 'Smart Recommendations', desc: 'AI suggests products tailored for you.' },
];

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div>
      {/* Hero */}
      <div className="bg-gradient-to-br from-slate-900 to-blue-700 text-white text-center py-24 px-4">
        <h1 className="text-4xl sm:text-5xl font-bold mb-4">Welcome to ShopMERN</h1>
        <p className="text-lg text-blue-100 max-w-md mx-auto mb-8 leading-relaxed">
          Your one-stop shop for everything you need. Browse thousands of products.
        </p>
        <button
          onClick={() => navigate('/products')}
          className="bg-white text-blue-700 font-bold px-8 py-3 rounded-xl text-lg hover:bg-blue-50 transition-colors"
        >
          Shop Now →
        </button>
      </div>

      {/* Categories */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-slate-800 text-center mb-8">Browse by Category</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.name}
              onClick={() => navigate(`/products?category=${cat.name}`)}
              className="bg-white border border-slate-200 rounded-xl p-5 text-center cursor-pointer card-hover hover:border-blue-300"
            >
              <div className="text-3xl mb-2">{cat.icon}</div>
              <p className="font-semibold text-slate-700 text-sm">{cat.name}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="bg-slate-100 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-800 text-center mb-8">Why Choose Us?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {FEATURES.map((feat) => (
              <div key={feat.title} className="bg-white rounded-xl border border-slate-200 p-6 text-center card-hover">
                <div className="text-3xl mb-3">{feat.icon}</div>
                <h3 className="font-bold text-slate-800 mb-2">{feat.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
