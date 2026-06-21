import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';

const WishlistPage = () => {
  const { wishlist, wishlistLoading, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  // Move to Cart: add to cart AND remove from wishlist
  const handleMoveToCart = async (product) => {
    addToCart(product, 1);
    await removeFromWishlist(product._id);
  };

  // Add to Cart: add to cart but KEEP in wishlist
  const handleAddToCart = (product) => {
    addToCart(product, 1);
  };

  if (wishlistLoading) {
    return (
      <div className="container loading-container">
        <div className="spinner"></div>
        <p>Loading your wishlist…</p>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="wishlist-header">
        <h1>My Wishlist</h1>
        {wishlist.length > 0 && (
          <span className="wishlist-count-badge">{wishlist.length} {wishlist.length === 1 ? 'item' : 'items'}</span>
        )}
      </div>

      {wishlist.length === 0 ? (
        <div className="wishlist-empty">
          <div className="wishlist-empty-icon">♡</div>
          <h2>Your wishlist is empty</h2>
          <p>Save products you love and come back to them anytime.</p>
          <Link to="/" className="btn">Browse Products</Link>
        </div>
      ) : (
        <div className="wishlist-grid">
          {wishlist.map((product) => (
            <div key={product._id} className="wishlist-card">
              <Link to={`/product/${product._id}`} className="wishlist-card-image-link">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="wishlist-card-image"
                />
              </Link>

              <div className="wishlist-card-body">
                <Link to={`/product/${product._id}`} className="wishlist-card-name">
                  {product.name}
                </Link>
                <p className="wishlist-card-category">{product.category}</p>
                <p className="wishlist-card-price">${product.price.toFixed(2)}</p>

                {product.stock === 0 && (
                  <span className="wishlist-out-of-stock">Out of Stock</span>
                )}
              </div>

              <div className="wishlist-card-actions">
                <button
                  id={`move-to-cart-${product._id}`}
                  className="btn wishlist-btn-move"
                  onClick={() => handleMoveToCart(product)}
                  disabled={product.stock === 0}
                  title="Add to cart and remove from wishlist"
                >
                  🛒 Move to Cart
                </button>
                <button
                  id={`add-to-cart-${product._id}`}
                  className="btn wishlist-btn-add"
                  onClick={() => handleAddToCart(product)}
                  disabled={product.stock === 0}
                  title="Add to cart but keep in wishlist"
                >
                  + Add to Cart
                </button>
                <button
                  id={`remove-wishlist-${product._id}`}
                  className="btn wishlist-btn-remove"
                  onClick={() => removeFromWishlist(product._id)}
                  title="Remove from wishlist"
                >
                  ✕ Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WishlistPage;
