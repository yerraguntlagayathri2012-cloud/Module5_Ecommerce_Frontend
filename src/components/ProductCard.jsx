// src/components/ProductCard.jsx
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart({
      product: product._id,
      name: product.name,
      price: product.price,
      image: product.image,
    }));
    alert(`✅ ${product.name} added to cart!`);
  };

  const stars = '★'.repeat(Math.round(product.rating)) + '☆'.repeat(5 - Math.round(product.rating));

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden card-hover flex flex-col">

      {/* Image */}
      <Link to={`/products/${product._id}`}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover hover:opacity-90 transition-opacity"
          onError={(e) => (e.target.src = 'https://via.placeholder.com/300x200?text=No+Image')}
        />
      </Link>

      <div className="p-4 flex flex-col flex-1">
        {/* Category badge */}
        <span className="self-start bg-blue-50 text-blue-600 text-xs font-semibold px-2 py-0.5 rounded mb-2">
          {product.category}
        </span>

        {/* Name */}
        <Link to={`/products/${product._id}`} className="text-slate-800 hover:text-blue-600 transition-colors">
          <h3 className="font-semibold text-sm leading-snug mb-1">{product.name}</h3>
        </Link>

        {/* Rating */}
        <div className="text-sm mb-3">
          <span className="text-amber-400">{stars}</span>
          <span className="text-slate-400 text-xs ml-1">({product.numReviews})</span>
        </div>

        {/* Price + Button */}
        <div className="flex items-center justify-between mt-auto">
          <span className="text-green-600 font-bold text-lg">${product.price.toFixed(2)}</span>
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className={`text-sm px-3 py-1.5 rounded-lg font-medium transition-colors ${
              product.stock === 0
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
          >
            {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
