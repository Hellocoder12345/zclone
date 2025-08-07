const {Schema} = require("mongoose");
const { OrdersSchema } = require("../model/OrdersModel");

const PositionsSchema = new Schema({
    name:String,
    qty:Number,
    price:Number,
    mode:String,
});

module.exports = { OrdersSchema };