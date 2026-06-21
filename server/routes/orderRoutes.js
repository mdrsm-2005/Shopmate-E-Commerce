const express = require('express');
const {
  createOrder,
  getMyOrders,
  getOrders,
  updateOrder,
} = require('../controllers/orderController');
const { protect, admin } = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/', protect, createOrder);
router.get('/myorders', protect, getMyOrders);
router.get('/', protect, admin, getOrders);
router.put('/:id', protect, admin, updateOrder);

module.exports = router;
