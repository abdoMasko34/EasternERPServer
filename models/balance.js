const mongoose = require("mongoose");

// Define the Purchase schema
const balanceSchema = new mongoose.Schema({
  totalBalance: {
    type: Number,
    required: true,
  },
  totalDebts: {
    type: Number,
    required: true,
  },
  totalPayments: {
    type: Number,
    required: true,
  },
  totalRevenues: {
    type: Number,
    required: true,
  },
});

// Create the Balance model from the schema
const Balance = mongoose.model("balance", balanceSchema); // Correct usage

// Export the model
module.exports = Balance;
