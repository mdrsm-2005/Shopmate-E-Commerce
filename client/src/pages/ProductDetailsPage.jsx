import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../utils/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';

const ProductDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { user } = useAuth();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();

  const [wishlistLoading, setWishlistLoading] = useState(false);

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Review states
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewError, setReviewError] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState('');

  const fetchProduct = async () => {
    try {
      const { data } = await api.get(`/products/${id}`);
      setProduct(data);
    } catch (err) {
      setError('Product not found.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    navigate('/cart');
  };

  const handleWishlistToggle = async () => {
    if (!user) return;
    setWishlistLoading(true);
    try {
      if (isInWishlist(product._id)) {
        await removeFromWishlist(product._id);
      } else {
        await addToWishlist(product._id);
      }
    } finally {
      setWishlistLoading(false);
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setReviewError('');
    setReviewSuccess('');

    try {
      await api.post(`/products/${id}/reviews`, {
        rating,
        comment,
      });
      setReviewSuccess('Review submitted successfully.');
      setRating(5);
      setComment('');
      fetchProduct();
    } catch (err) {
      setReviewError(err?.response?.data?.message || 'Failed to submit review.');
    }
  };

  const renderStars = (rating) => {
    const starCount = Math.round(rating);
    return (
      <span className="rating-stars" style={{ color: '#eab308', fontSize: '1.2rem' }}>
        {'★'.repeat(starCount) + '☆'.repeat(5 - starCount)}
      </span>
    );
  };

  if (loading) return <div className="container">Loading...</div>;
  if (error) return <div className="container message error-text">{error}</div>;

  return (
    <div className="container">
      <div className="product-detail-grid">
        <img src={product.imageUrl} alt={product.name} />
        <div className="product-detail-info">
          <h1>{product.name}</h1>
          <p className="product-category" style={{ color: '#64748b', fontSize: '0.95rem', fontWeight: '500' }}>{product.category}</p>
          <div className="product-rating-summary" style={{ display: 'flex', alignItems: 'center', margin: '0.5rem 0 1rem 0' }}>
            {renderStars(product.rating || 0)}
            <span style={{ marginLeft: '0.5rem', color: '#475569', fontSize: '0.9rem' }}>
              {(product.rating || 0).toFixed(1)} ({product.numReviews || 0} reviews)
            </span>
          </div>
          <p>{product.description}</p>
          <p className="product-price">${product.price.toFixed(2)}</p>
          <div className="product-detail-actions">
            <label>
              Quantity:
              <input
                type="number"
                min="1"
                max={product.stock}
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
              />
            </label>
            <button className="btn" onClick={handleAddToCart} disabled={product.stock === 0}>
              {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>
            {user && (
              <button
                id="wishlist-toggle-btn"
                className={`btn btn-wishlist ${isInWishlist(product._id) ? 'btn-wishlist--active' : ''}`}
                onClick={handleWishlistToggle}
                disabled={wishlistLoading}
              >
                {isInWishlist(product._id) ? '♥ In Wishlist' : '♡ Add to Wishlist'}
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="reviews-section" style={{ marginTop: '3rem', borderTop: '1px solid #e2e8f0', paddingTop: '2rem' }}>
        <h2>Customer Reviews</h2>
        {product.reviews && product.reviews.length === 0 ? (
          <div className="no-reviews" style={{ margin: '1.5rem 0', color: '#64748b' }}>No reviews yet. Be the first to write one!</div>
        ) : (
          <div className="reviews-list-container" style={{ display: 'grid', gap: '1.5rem', marginTop: '1.5rem' }}>
            {product.reviews.map((rev) => (
              <div key={rev._id} className="review-card" style={{ background: '#f8fafc', padding: '1.25rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                <div className="review-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <strong>{rev.name}</strong>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {renderStars(rev.rating)}
                    <span style={{ fontSize: '0.8rem', color: '#64748b' }}>
                      {new Date(rev.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <p className="review-comment" style={{ marginTop: '0.5rem', color: '#334155' }}>{rev.comment}</p>
              </div>
            ))}
          </div>
        )}

        <div className="write-review-container" style={{ marginTop: '3rem', borderTop: '1px solid #e2e8f0', paddingTop: '2rem' }}>
          <h3>Write a Customer Review</h3>
          {reviewSuccess && <div className="message success-text" style={{ marginTop: '1rem' }}>{reviewSuccess}</div>}
          {reviewError && <div className="message error-text" style={{ marginTop: '1rem' }}>{reviewError}</div>}

          {user ? (
            product.reviews && product.reviews.some((r) => r.user === user._id) ? (
              <div className="message info-text" style={{ marginTop: '1rem', background: '#eff6ff', color: '#1e40af', padding: '0.9rem 1rem', borderRadius: '8px' }}>
                You have already reviewed this product.
              </div>
            ) : (
              <form onSubmit={handleReviewSubmit} className="form-grid" style={{ marginTop: '1.5rem', maxWidth: '600px' }}>
                <div>
                  <label htmlFor="rating-select" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Rating:</label>
                  <select
                    id="rating-select"
                    value={rating}
                    onChange={(e) => setRating(Number(e.target.value))}
                    required
                  >
                    <option value="5">5 - Excellent</option>
                    <option value="4">4 - Very Good</option>
                    <option value="3">3 - Good</option>
                    <option value="2">2 - Fair</option>
                    <option value="1">1 - Poor</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="review-comment" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Comment:</label>
                  <textarea
                    id="review-comment"
                    rows="4"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Write your review here..."
                    required
                  ></textarea>
                </div>
                <button type="submit" className="btn" style={{ alignSelf: 'start' }}>
                  Submit Review
                </button>
              </form>
            )
          ) : (
            <div className="message info-text" style={{ marginTop: '1rem', background: '#f8fafc', color: '#475569', padding: '0.9rem 1rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
              Please <Link to="/login" style={{ color: '#2563eb', fontWeight: '600', textDecoration: 'underline' }}>login</Link> to write a review.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;
