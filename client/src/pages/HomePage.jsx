import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import Pagination from '../components/Pagination';
import Loader from '../components/Loader';
import { Search, Filter, AlertCircle } from 'lucide-react';
import './HomePage.css';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/products', {
        params: { search, category, page, limit: 8 },
      });
      setProducts(data.products || []);
      setPage(data.page || 1);
      setPages(data.pages || 1);
      setError('');
    } catch (err) {
      setError('Unable to load products. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [search, category, page]);

  useEffect(() => {
    setPage(1);
  }, [search, category]);

  const handleImageError = (e) => {
    e.target.src = 'https://via.placeholder.com/400x400?text=Product+Image';
  };

  const getImageUrl = (url) => {
    if (!url) return 'https://via.placeholder.com/400x400?text=No+Image';
    if (url.startsWith('http')) return url;
    return `${import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000'}${url}`;
  };

  return (
    <div className="container" style={{ paddingTop: '2rem' }}>
      {/* Hero Section */}
      <section style={{ 
        textAlign: 'center', 
        padding: '4rem 1rem', 
        background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
        borderRadius: 'var(--radius)',
        color: 'white',
        marginBottom: '3rem',
        boxShadow: 'var(--shadow-lg)'
      }}>
        <h1 style={{ fontSize: '3.5rem', color: 'white', marginBottom: '1rem', lineHeight: 1.1 }}>Elevate Your Lifestyle</h1>
        <p style={{ fontSize: '1.25rem', opacity: 0.9, maxWidth: '600px', margin: '0 auto 2.5rem' }}>
          Discover the intersection of quality and innovation with our latest premium collection.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
          <button className="btn" style={{ background: 'white', color: 'var(--primary-color)' }}>Shop New Arrivals</button>
          <button className="btn" style={{ border: '1px solid white', color: 'white' }}>Exclusive Offers</button>
        </div>
      </section>

      {/* Filters Section */}
      <div className="card" style={{ 
        marginBottom: '3rem', 
        padding: '1.5rem', 
        display: 'flex', 
        gap: '1.5rem', 
        alignItems: 'center',
        flexWrap: 'wrap',
        border: '1px solid var(--border-color)',
        boxShadow: 'var(--shadow-sm)'
      }}>
        <div style={{ flex: 1, position: 'relative' }}>
          <Search size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            type="text"
            placeholder="Search our catalog..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ paddingLeft: '3rem', fontSize: '1rem' }}
          />
        </div>
        <div style={{ minWidth: '220px', position: 'relative' }}>
          <Filter size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <select 
            value={category} 
            onChange={(e) => setCategory(e.target.value)}
            style={{ paddingLeft: '3rem', fontSize: '1rem' }}
          >
            <option value="">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Fashion">Fashion</option>
            <option value="Books">Books</option>
            <option value="Home">Home</option>
          </select>
        </div>
      </div>

      {loading ? (
        <Loader />
      ) : error ? (
        <div className="card" style={{ textAlign: 'center', padding: '4rem', color: 'var(--error)' }}>
          <AlertCircle size={48} style={{ marginBottom: '1rem' }} />
          <p style={{ fontSize: '1.25rem', fontWeight: 600 }}>{error}</p>
        </div>
      ) : (
        <>
          <div className="product-grid">
            {products.length > 0 ? (
              products.map((product) => (
                <article className="product-card" key={product._id}>
                  <div className="product-image-container">
                    <img
                      className="product-image"
                      src={getImageUrl(product.imageUrl)}
                      alt={product.name}
                      onError={handleImageError}
                    />
                  </div>
                  <div className="product-card-body">
                    <span className="product-category-badge">
                      {product.category}
                    </span>
                    <h3 className="product-name">{product.name}</h3>
                    <div className="product-price">
                      ${product.price.toFixed(2)}
                    </div>
                    <Link
                      className="btn btn-primary"
                      to={`/product/${product._id}`}
                      style={{ width: '100%', marginTop: 'auto' }}
                    >
                      View Details
                    </Link>
                  </div>
                </article>
              ))
            ) : (
              <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '5rem 0' }}>
                <Search size={64} style={{ marginBottom: '1.5rem', opacity: 0.1, margin: '0 auto' }} />
                <p style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-muted)' }}>No matches found</p>
                <p style={{ color: 'var(--text-muted)' }}>Try adjusting your search or category filters.</p>
              </div>
            )}
          </div>

          <Pagination page={page} pages={pages} onPageChange={(p) => setPage(p)} />
        </>
      )}
    </div>
  );
};

export default HomePage;