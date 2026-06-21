import { useEffect, useState } from 'react';
import api from '../utils/api';
import toast from 'react-hot-toast';
import Loader from '../components/Loader';
import { Package, User, Calendar, CreditCard, ChevronRight } from 'lucide-react';

const OrderManagementPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/orders');
      setOrders(data);
    } catch (err) {
      toast.error('Unable to load orders.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId, status) => {
    const loadingToast = toast.loading('Updating order status...');
    try {
      await api.put(`/orders/${orderId}`, { status });
      toast.success(`Order status updated to ${status}`, { id: loadingToast });
      fetchOrders();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Unable to update status.', { id: loadingToast });
    }
  };

  const getStatusBadge = (status) => {
    const s = status.toLowerCase();
    return `badge badge-${s}`;
  };

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Order Management</h1>
        <div className="badge badge-shipped">{orders.length} Total Orders</div>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <div className="orders-container" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {orders.map((order) => (
            <div className="card" key={order._id} style={{ padding: 0, overflow: 'hidden' }}>
              <div style={{ background: 'var(--bg-color)', padding: '1rem 1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <div style={{ display: 'flex', gap: '1.5rem' }}>
                  <div>
                    <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Order ID</p>
                    <p style={{ fontWeight: 700 }}>#{order._id.slice(-8).toUpperCase()}</p>
                  </div>
                  <div>
                    <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Placed On</p>
                    <p>{new Date(order.orderDate).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Customer</p>
                    <p style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <User size={14} /> {order.user?.name || 'Guest'}
                    </p>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span className={getStatusBadge(order.status)}>{order.status}</span>
                  <select 
                    value={order.status} 
                    onChange={(e) => handleStatusChange(order._id, e.target.value)}
                    style={{ width: 'auto', padding: '0.4rem 2rem 0.4rem 0.8rem' }}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Processing">Processing</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>
              </div>

              <div style={{ padding: '1.5rem', display: 'grid', gridTemplateColumns: '1fr 300px', gap: '2rem' }}>
                <div>
                  <h3 style={{ fontSize: '1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Package size={18} /> Order Items
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {order.orderItems.map((item) => (
                      <div key={item.product} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.5rem 0', borderBottom: '1px dashed var(--border-color)' }}>
                        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                          <div style={{ width: '40px', height: '40px', background: 'var(--bg-color)', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <ImageIcon size={20} style={{ opacity: 0.3 }} />
                          </div>
                          <div>
                            <p style={{ fontWeight: 600, fontSize: '0.875rem' }}>{item.name}</p>
                            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Qty: {item.quantity}</p>
                          </div>
                        </div>
                        <p style={{ fontWeight: 600 }}>${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="card" style={{ background: 'var(--bg-color)', border: 'none' }}>
                  <h3 style={{ fontSize: '1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CreditCard size={18} /> Summary
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Subtotal</span>
                      <span>${order.totalAmount.toFixed(2)}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Shipping</span>
                      <span style={{ color: 'var(--success)' }}>Free</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', paddingTop: '0.5rem', borderTop: '1px solid var(--border-color)', fontWeight: 700, fontSize: '1.125rem' }}>
                      <span>Total</span>
                      <span>${order.totalAmount.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
          {orders.length === 0 && (
            <div className="card text-center" style={{ padding: '4rem' }}>
              <Package size={48} style={{ marginBottom: '1rem', opacity: 0.1, margin: '0 auto' }} />
              <p style={{ color: 'var(--text-muted)' }}>No orders found in the system.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// Internal icon component for consistent display
const ImageIcon = ({ size, style }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    style={style}
  >
    <rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>
  </svg>
);

export default OrderManagementPage;
