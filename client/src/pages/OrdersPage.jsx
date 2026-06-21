import { useEffect, useState } from 'react';
import api from '../utils/api';

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await api.get('/orders/myorders');
        setOrders(data);
      } catch (err) {
        setError('Unable to load your orders.');
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  return (
    <div className="container">
      <h1>My Orders</h1>
      {loading && <div className="message">Loading orders...</div>}
      {error && <div className="message error-text">{error}</div>}
      <div className="orders-list">
        {orders.map((order) => (
          <div className="order-card" key={order._id}>
            <h3>Order #{order._id.slice(-6)}</h3>
            <p>Status: {order.status}</p>
            <p>Total: ${order.totalAmount.toFixed(2)}</p>
            <p>Placed: {new Date(order.orderDate).toLocaleDateString()}</p>
            <div className="order-items">
              {order.orderItems.map((item) => (
                <div key={item.product}>
                  {item.name} x{item.quantity}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrdersPage;
