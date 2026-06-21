import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import api from '../utils/api';
import { useAuth } from './AuthContext';

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const { user } = useAuth();
  const [wishlist, setWishlist] = useState([]);
  const [wishlistLoading, setWishlistLoading] = useState(false);

  // Fetch wishlist from backend whenever the logged-in user changes
  const fetchWishlist = useCallback(async () => {
    if (!user) {
      setWishlist([]);
      return;
    }
    try {
      setWishlistLoading(true);
      const { data } = await api.get('/wishlist');
      setWishlist(data);
    } catch (err) {
      console.error('Failed to fetch wishlist:', err);
    } finally {
      setWishlistLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchWishlist();
  }, [fetchWishlist]);

  // Returns true if a productId is already in the wishlist
  const isInWishlist = (productId) =>
    wishlist.some((item) => item._id === productId);

  // Add product to wishlist — no-op if already present
  const addToWishlist = async (productId) => {
    if (isInWishlist(productId)) return;
    try {
      await api.post(`/wishlist/${productId}`);
      await fetchWishlist();
    } catch (err) {
      console.error('Failed to add to wishlist:', err);
    }
  };

  // Remove product from wishlist
  const removeFromWishlist = async (productId) => {
    try {
      await api.delete(`/wishlist/${productId}`);
      setWishlist((prev) => prev.filter((item) => item._id !== productId));
    } catch (err) {
      console.error('Failed to remove from wishlist:', err);
    }
  };

  return (
    <WishlistContext.Provider
      value={{ wishlist, wishlistLoading, isInWishlist, addToWishlist, removeFromWishlist, fetchWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);
