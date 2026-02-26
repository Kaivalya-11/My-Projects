const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// Route to place a new order
router.post('/', async (req, res) => {
    try {
        const newOrder = new Order(req.body);
        const savedOrder = await newOrder.save(); // Saves to MongoDB!
        res.status(201).json(savedOrder);
    } catch (error) {
        res.status(500).json({ message: "Failed to place order", error });
    }
});

// Route to get all orders
router.get('/', async (req, res) => {
    try {
        const orders = await Order.find().sort({ createdAt: -1 }); // Get all orders, newest first
        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch orders", error });
    }
});

// Route to update order status
router.put('/:id/status', async (req, res) => {
    try {
        const { status } = req.body;
        const updatedOrder = await Order.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );
        res.status(200).json(updatedOrder);
    } catch (error) {
        res.status(500).json({ message: "Failed to update order status", error });
    }
});

module.exports = router;
