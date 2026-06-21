import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import api from '../utils/api';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { cartItems, cartTotal, clearCart } = useCart();
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    if (!address || !city || !postalCode || !country) {
      setError('Please fill in all shipping fields.');
      setLoading(false);
      return;
    }

    const orderItems = cartItems.map((item) => ({
      product: item._id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
    }));

    try {
      await api.post('/orders', {
        orderItems,
        shippingAddress: { address, city, postalCode, country },
        totalAmount: cartTotal,
      });
      setSuccess('Order placed successfully.');
      clearCart();
      setTimeout(() => navigate('/orders'), 1200);
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to place order.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>Checkout</h1>
      {error && <div className="message error-text">{error}</div>}
      {success && <div className="message success-text">{success}</div>}
      <div className="checkout-grid">
        <form className="form-grid" onSubmit={handlePlaceOrder}>
          <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Address" required />
          <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="City" required />
          <input value={postalCode} onChange={(e) => setPostalCode(e.target.value)} placeholder="Postal Code" required />
          <input value={country} onChange={(e) => setCountry(e.target.value)} placeholder="Country" required />
          <button className="btn" type="submit" disabled={loading || cartItems.length === 0}>
            {loading ? 'Placing order...' : 'Place Order'}
          </button>
        </form>
        <aside className="order-summary">
          <h2>Order Summary</h2>
          {cartItems.map((item) => (
            <div key={item._id} className="summary-item">
              <span>{item.name} x {item.quantity}</span>
              <strong>${(item.price * item.quantity).toFixed(2)}</strong>
            </div>
          ))}
          <div className="summary-total">
            <strong>Total:</strong> <strong>${cartTotal.toFixed(2)}</strong>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default CheckoutPage;
