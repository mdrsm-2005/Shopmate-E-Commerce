import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import Loader from '../components/Loader';
import { Users, Package, ShoppingCart, DollarSign, LayoutDashboard, Settings, ListOrdered, PlusCircle } from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        setLoading(true);
        const { data } = await api.get('/admin/analytics');
        setStats(data);
        setError('');
      } catch (err) {
        setError(err?.response?.data?.message || 'Failed to fetch dashboard analytics.');
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  const statCards = [
    { title: 'Total Users', value: stats.totalUsers, icon: <Users size={24} />, color: '#6366f1', bg: '#e0e7ff' },
    { title: 'Total Products', value: stats.totalProducts, icon: <Package size={24} />, color: '#10b981', bg: '#d1fae5' },
    { title: 'Total Orders', value: stats.totalOrders, icon: <ShoppingCart size={24} />, color: '#f59e0b', bg: '#fef3c7' },
    { title: 'Total Revenue', value: `$${stats.totalRevenue.toFixed(2)}`, icon: <DollarSign size={24} />, color: '#ec4899', bg: '#fce7f3' },
  ];

  return (
    <div className="container">
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '2rem' }}>
        <div style={{ background: 'var(--primary-color)', p: '8px', borderRadius: '8px', color: 'white', display: 'flex', padding: '8px' }}>
          <LayoutDashboard size={24} />
        </div>
        <h1 style={{ marginBottom: 0 }}>Admin Dashboard</h1>
      </div>

      {loading ? (
        <Loader />
      ) : error ? (
        <div className="card text-center" style={{ padding: '2rem' }}>
          <p className="error-text">{error}</p>
          <button className="btn btn-secondary mt-4" onClick={() => window.location.reload()}>Retry</button>
        </div>
      ) : (
        <>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
            {statCards.map((card, index) => (
              <div className="card" key={index} style={{ border: 'none', boxShadow: 'var(--shadow-md)', transition: 'transform 0.2s', cursor: 'default' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '0.5rem' }}>{card.title}</p>
                    <h2 style={{ fontSize: '1.875rem', marginBottom: 0 }}>{card.value}</h2>
                  </div>
                  <div style={{ background: card.bg, color: card.color, padding: '12px', borderRadius: '12px' }}>
                    {card.icon}
                  </div>
                </div>
                <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', color: 'var(--success)', fontWeight: 600 }}>
                  <span>+12% from last month</span>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '3rem' }}>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Settings size={20} /> Quick Actions
            </h2>
            <div className="grid">
              <Link className="card btn" to="/admin/products" style={{ textAlign: 'left', display: 'block', textDecoration: 'none', color: 'inherit' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ background: 'var(--bg-color)', padding: '10px', borderRadius: '8px' }}>
                    <PlusCircle size={24} color="var(--primary-color)" />
                  </div>
                  <div>
                    <p style={{ fontWeight: 700 }}>Manage Products</p>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Add, edit, or delete inventory</p>
                  </div>
                </div>
              </Link>

              <Link className="card btn" to="/admin/orders" style={{ textAlign: 'left', display: 'block', textDecoration: 'none', color: 'inherit' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ background: 'var(--bg-color)', padding: '10px', borderRadius: '8px' }}>
                    <ListOrdered size={24} color="var(--primary-color)" />
                  </div>
                  <div>
                    <p style={{ fontWeight: 700 }}>Manage Orders</p>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Track and update order status</p>
                  </div>
                </div>
              </Link>

              <div className="card" style={{ opacity: 0.6, cursor: 'not-allowed' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ background: 'var(--bg-color)', padding: '10px', borderRadius: '8px' }}>
                    <Users size={24} color="var(--text-muted)" />
                  </div>
                  <div>
                    <p style={{ fontWeight: 700 }}>Manage Users</p>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Coming soon in next update</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default AdminDashboard;
