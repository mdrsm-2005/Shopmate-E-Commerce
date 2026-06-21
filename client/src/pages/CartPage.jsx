import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const CartPage = () => {
  const navigate = useNavigate();
  const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();

  const handleCheckout = () => {
    navigate('/checkout');
  };

  return (
    <div className="container">
      <h1>Your Cart</h1>
      {cartItems.length === 0 ? (
        <p>
          Your cart is empty. <Link to="/">Browse products</Link>
        </p>
      ) : (
        <div className="cart-grid">
          <div className="cart-items">
            {cartItems.map((item) => (
              <div className="cart-item" key={item._id}>
                <img src={item.imageUrl} alt={item.name} />
                <div className="cart-item-content">
                  <h3>{item.name}</h3>
                  <p>${item.price.toFixed(2)}</p>
                  <label>
                    Qty:
                    <input
                      type="number"
                      min="1"
                      max={item.stock}
                      value={item.quantity}
                      onChange={(e) => updateQuantity(item._id, Number(e.target.value))}
                    />
                  </label>
                  <button className="btn" onClick={() => removeFromCart(item._id)}>
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
          <aside className="cart-summary">
            <h2>Order Summary</h2>
            <p>Total: <strong>${cartTotal.toFixed(2)}</strong></p>
            <button className="btn" onClick={handleCheckout}>
              Proceed to Checkout
            </button>
          </aside>
        </div>
      )}
    </div>
  );
};

export default CartPage;
