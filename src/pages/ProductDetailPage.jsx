// src/pages/ProductDetailPage.jsx
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import axiosInstance from '../utils/axiosInstance';
import { addToCart } from '../redux/cartSlice';
import ProductCard from '../components/ProductCard';

const ProductDetailPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [product, setProduct] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => { loadProductData(); }, [id]);

  const loadProductData = async () => {
    setLoading(true);
    setError('');
    try {
      const [productRes, recRes] = await Promise.all([
        axiosInstance.get(`/products/${id}`),
        axiosInstance.get(`/products/${id}/recommendations`),
      ]);
      setProduct(productRes.data);
      setRecommendations(recRes.data);
    } catch {
      setError('Product not found or failed to load.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    dispatch(addToCart({ product: product._id, name: product.name, price: product.price, image: product.image }));
    alert(`✅ ${product.name} added to cart!`);
  };

  if (loading) return <div className="text-center py-24 text-slate-500 text-lg">⏳ Loading...</div>;
  if (error) return <div className="text-center py-24 text-red-500">{error}</div>;
  if (!product) return null;

  const stars = '★'.repeat(Math.round(product.rating)) + '☆'.repeat(5 - Math.round(product.rating));

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">

      {/* Product Detail */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-14">
        <img
          src={product.image}
          alt={product.name}
          className="w-full rounded-2xl object-cover shadow-md"
          onError={(e) => (e.target.src = 'https://via.placeholder.com/400x300?text=No+Image')}
        />

        <div className="flex flex-col gap-3">
          <span className="self-start bg-blue-50 text-blue-600 text-xs font-bold px-3 py-1 rounded-full">
            {product.category}
          </span>
          <h1 className="text-3xl font-bold text-slate-800">{product.name}</h1>

          <div className="flex items-center gap-2">
            <span className="text-amber-400 text-lg">{stars}</span>
            <span className="text-slate-400 text-sm">({product.numReviews} reviews)</span>
          </div>

          <p className="text-4xl font-bold text-green-600">${product.price.toFixed(2)}</p>
          <p className="text-slate-600 leading-relaxed">{product.description}</p>

          <p className={`text-sm font-medium ${product.stock > 0 ? 'text-green-600' : 'text-red-500'}`}>
            {product.stock > 0 ? `✅ In Stock (${product.stock} available)` : '❌ Out of Stock'}
          </p>

          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className={`mt-2 py-3 px-8 rounded-xl font-semibold text-base transition-colors ${
              product.stock === 0
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
          >
            🛒 Add to Cart
          </button>
        </div>
      </div>

      {/* Recommendations */}
      {recommendations.length > 0 && (
        <div className="border-t-2 border-slate-100 pt-10">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">You Might Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {recommendations.map((rec) => (
              <ProductCard key={rec._id} product={rec} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetailPage;
