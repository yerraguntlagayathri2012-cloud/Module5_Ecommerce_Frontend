// src/pages/CartPage.jsx
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { increaseQty, decreaseQty, removeFromCart, clearCart } from '../redux/cartSlice';
import axiosInstance from '../utils/axiosInstance';

const CartPage = () => {
  const { items } = useSelector((s) => s.cart);
  const { user } = useSelector((s) => s.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = async () => {
    if (!user) { alert('Please login to checkout'); return navigate('/login'); }
    try {
      await axiosInstance.post('/orders', {
        orderItems: items.map((i) => ({ product: i.product, name: i.name, price: i.price, image: i.image, quantity: i.quantity })),
        shippingAddress: { address: '123 Main Street', city: 'Sample City', postalCode: '12345', country: 'India' },
        totalPrice: totalPrice.toFixed(2),
      });
      alert('✅ Order placed successfully!');
      dispatch(clearCart());
      navigate('/orders');
    } catch {
      alert('❌ Failed to place order. Please try again.');
    }
  };

  if (items.length === 0) {
    return (
      <div className="text-center py-24 px-4">
        <div className="text-6xl mb-4">🛒</div>
        <h2 className="text-2xl font-bold text-slate-700 mb-2">Your cart is empty</h2>
        <p className="text-slate-500 mb-6">Add some products to get started!</p>
        <button onClick={() => navigate('/products')}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl font-medium transition-colors">
          Browse Products
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-slate-800 mb-8">Shopping Cart ({items.length} items)</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">

        {/* Items */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          {items.map((item) => (
            <div key={item.product} className="bg-white border border-slate-200 rounded-xl p-4 flex items-center gap-4">
              <img src={item.image} alt={item.name}
                className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                onError={(e) => (e.target.src = 'https://via.placeholder.com/80x80')} />

              <div className="flex-1 min-w-0">
                <p className="font-semibold text-slate-800 truncate">{item.name}</p>
                <p className="text-slate-400 text-sm">${item.price.toFixed(2)} each</p>
              </div>

              {/* Qty controls */}
              <div className="flex items-center gap-2">
                <button onClick={() => dispatch(decreaseQty(item.product))}
                  className="w-7 h-7 bg-slate-100 border border-slate-300 rounded-md text-lg hover:bg-slate-200 transition-colors flex items-center justify-center">
                  −
                </button>
                <span className="w-6 text-center font-semibold">{item.quantity}</span>
                <button onClick={() => dispatch(increaseQty(item.product))}
                  className="w-7 h-7 bg-slate-100 border border-slate-300 rounded-md text-lg hover:bg-slate-200 transition-colors flex items-center justify-center">
                  +
                </button>
              </div>

              <p className="font-bold text-slate-800 w-20 text-right">${(item.price * item.quantity).toFixed(2)}</p>

              <button onClick={() => dispatch(removeFromCart(item.product))}
                className="text-red-400 hover:text-red-600 text-xl transition-colors ml-1">
                🗑
              </button>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 sticky top-24">
          <h3 className="font-bold text-slate-800 text-lg mb-4">Order Summary</h3>
          <div className="space-y-2 mb-4">
            {items.map((item) => (
              <div key={item.product} className="flex justify-between text-sm text-slate-600">
                <span className="truncate mr-2">{item.name} × {item.quantity}</span>
                <span className="flex-shrink-0">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-slate-200 pt-3 flex justify-between font-bold text-lg">
            <span>Total</span>
            <span className="text-green-600">${totalPrice.toFixed(2)}</span>
          </div>
          <button onClick={handleCheckout}
            className="mt-4 w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl transition-colors">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
