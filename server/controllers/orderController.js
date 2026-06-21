const asyncHandler = require('express-async-handler');
const Order = require('../models/orderModel');

const createOrder = asyncHandler(async (req, res) => {
  const { orderItems, shippingAddress, totalAmount } = req.body;

  if (!orderItems || orderItems.length === 0) {
    return res.status(400).json({ message: 'No order items' });
  }

  const order = new Order({
    user: req.user._id,
    orderItems,
    shippingAddress,
    totalAmount,
  });

  const createdOrder = await order.save();
  res.status(201).json(createdOrder);
});

const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).populate('user', 'name email');
  res.json(orders);
});

const getOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find().populate('user', 'name email');
  res.json(orders);
});

const updateOrder = asyncHandler(async (req, res) => {
  const { status } = req.body;

  if (status && !['Pending', 'Processing', 'Shipped', 'Delivered'].includes(status)) {
    res.status(400);
    throw new Error('Invalid status. Allowed values: Pending, Processing, Shipped, Delivered');
  }

  const order = await Order.findById(req.params.id);

  if (order) {
    order.status = status || order.status;
    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } else {
    res.status(404).json({ message: 'Order not found' });
  }
});

module.exports = { createOrder, getMyOrders, getOrders, updateOrder };
