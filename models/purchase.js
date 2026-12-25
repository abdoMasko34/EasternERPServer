const mongoose = require("mongoose");

// Define the Purchase schema
const purchaseSchema = new mongoose.Schema({
  price: {
    type: Number,
    required: true,
    min: 0,
  },
  date: {
    type: Date,
    default: Date.now,
  },
  itemType: {
    type: String,
    required: true,
  },
  amount: {
    type: Number,
    default: 0,
    min: 0,
  },
  note: {
    type: String,
    required: true,
  },
  expenses: {
    type: Number,
    required: false,
  },
  totalPrice: {
    type: Number,
    required: false,
  },
  paymentType: {
    type: String,
    required: true,
  },
  clientId: {
    type: String,
  },
});

// Create the Purchase model from the schema
const Purchase = mongoose.model("Purchase", purchaseSchema); // Correct usage

// Export the model
module.exports = Purchase;
