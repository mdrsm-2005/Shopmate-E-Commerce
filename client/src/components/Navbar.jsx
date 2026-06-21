import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { ShoppingCart, Heart, User, LogOut, LayoutDashboard, ShoppingBag, LogIn } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cartItems } = useCart();
  const { wishlist } = useWishlist();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '100%', padding: '0 1.5rem' }}>
        <div className="navbar-brand">
          <Link to="/" style={{ 
            fontSize: '1.75rem', 
            fontWeight: 900, 
            color: 'var(--primary-color)', 
            textDecoration: 'none', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.75rem',
            letterSpacing: '-0.05em'
          }}>
            <ShoppingBag size={32} strokeWidth={2.5} />
            <span>ShopMate</span>
          </Link>
        </div>

        <div className="navbar-links" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <Link 
            to="/" 
            className="nav-link" 
            style={{ 
              color: isActive('/') ? 'var(--primary-color)' : 'var(--text-main)',
              background: isActive('/') ? 'var(--bg-color)' : 'transparent'
            }}
          >
            Home
          </Link>
          
          <div style={{ width: '1px', height: '24px', background: 'var(--border-color)', margin: '0 0.5rem' }} className="hide-mobile"></div>

          <Link to="/cart" className="nav-link" style={{ 
            position: 'relative', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.5rem',
            color: isActive('/cart') ? 'var(--primary-color)' : 'var(--text-main)'
          }}>
            <div style={{ position: 'relative' }}>
              <ShoppingCart size={22} />
              {cartItems.length > 0 && (
                <span style={{ 
                  position: 'absolute', 
                  top: '-10px', 
                  right: '-10px', 
                  background: 'var(--primary-color)', 
                  color: 'white', 
                  fontSize: '11px', 
                  borderRadius: '50%', 
                  width: '20px', 
                  height: '20px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  fontWeight: '800',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                  border: '2px solid white'
                }}>
                  {cartItems.length}
                </span>
              )}
            </div>
            <span className="hide-mobile">Cart</span>
          </Link>

          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
              <Link to="/wishlist" className="nav-link" style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.5rem',
                color: isActive('/wishlist') ? 'var(--primary-color)' : 'var(--text-main)'
              }}>
                <div style={{ position: 'relative' }}>
                  <Heart size={22} color={isActive('/wishlist') ? 'var(--primary-color)' : 'var(--text-main)'} />
                  {wishlist.length > 0 && (
                    <span style={{ 
                      position: 'absolute', 
                      top: '-10px', 
                      right: '-10px', 
                      background: 'var(--error)', 
                      color: 'white', 
                      fontSize: '11px', 
                      borderRadius: '50%', 
                      width: '20px', 
                      height: '20px', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center', 
                      fontWeight: '800',
                      border: '2px solid white'
                    }}>
                      {wishlist.length}
                    </span>
                  )}
                </div>
                <span className="hide-mobile">Wishlist</span>
              </Link>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderLeft: '2px solid var(--border-color)', paddingLeft: '1.25rem' }}>
                <Link to="/orders" className="nav-link" style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.5rem',
                  color: isActive('/orders') ? 'var(--primary-color)' : 'var(--text-main)'
                }}>
                  <User size={22} />
                  <span style={{ fontWeight: 800 }}>{user.name.split(' ')[0]}</span>
                </Link>

                {user.role === 'admin' && (
                  <Link to="/admin" className="btn btn-primary" style={{ padding: '0.5rem 1rem', borderRadius: 'var(--radius-sm)' }}>
                    <LayoutDashboard size={18} />
                    <span className="hide-mobile">Admin Panel</span>
                  </Link>
                )}
                
                <button 
                  className="btn btn-secondary" 
                  onClick={handleLogout}
                  style={{ padding: '0.5rem', borderRadius: 'var(--radius-sm)' }}
                  title="Logout"
                >
                  <LogOut size={20} />
                </button>
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/register" className="btn btn-primary">Sign Up</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
