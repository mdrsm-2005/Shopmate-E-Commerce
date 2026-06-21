const asyncHandler = require('express-async-handler');
const User = require('../models/userModel');
const Product = require('../models/productModel');

// @desc    Get logged-in user's wishlist
// @route   GET /api/wishlist
// @access  Private
const getWishlist = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).populate('wishlist');
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  res.json(user.wishlist);
});

// @desc    Add a product to wishlist (prevents duplicates via $addToSet)
// @route   POST /api/wishlist/:productId
// @access  Private
const addToWishlist = asyncHandler(async (req, res) => {
  const { productId } = req.params;

  // Verify product exists
  const product = await Product.findById(productId);
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  const user = await User.findById(req.user._id);

  // Check for duplicate — $addToSet handles it atomically
  const alreadyAdded = user.wishlist.some(
    (id) => id.toString() === productId
  );
  if (alreadyAdded) {
    return res.status(400).json({ message: 'Product already in wishlist' });
  }

  await User.findByIdAndUpdate(
    req.user._id,
    { $addToSet: { wishlist: productId } },
    { new: true }
  );

  res.status(201).json({ message: 'Product added to wishlist' });
});

// @desc    Remove a product from wishlist
// @route   DELETE /api/wishlist/:productId
// @access  Private
const removeFromWishlist = asyncHandler(async (req, res) => {
  const { productId } = req.params;

  await User.findByIdAndUpdate(
    req.user._id,
    { $pull: { wishlist: productId } },
    { new: true }
  );

  res.json({ message: 'Product removed from wishlist' });
});

module.exports = { getWishlist, addToWishlist, removeFromWishlist };
