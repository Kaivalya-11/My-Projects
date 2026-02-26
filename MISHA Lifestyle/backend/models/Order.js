const mongoose = require('mongoose');
const OrderSchema = new mongoose.Schema({
    userPhone: { type: String, required: true },
    items: Array,
    totalAmount: Number,
    paymentMethod: String, // e.g., 'COD', 'Card'
    status: { type: String, default: 'Pending' }
}, { timestamps: true });
module.exports = mongoose.model('Order', OrderSchema);
