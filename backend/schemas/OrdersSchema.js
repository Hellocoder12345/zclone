const mongoose = require('mongoose');
const { Schema } = mongoose;

const OrdersSchema = new Schema({
    // Define your order fields here, example:
    symbol: String,
    quantity: Number,
    price: Number,
    status: String,
    createdAt: { type: Date, default: Date.now }
});

module.exports = { OrdersSchema };