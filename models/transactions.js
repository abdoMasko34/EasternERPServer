const mongoose = require("mongoose");

// Define the Purchase schema
const transactionScheme = new mongoose.Schema({
  payments: {
    type: Array,
  },
  recipts: {
    type: Array,
  },
  debts: {
    type: Array,
  },
});

// Create the Transaction model from the schema
const Transactions = mongoose.model("Transaction", transactionScheme); // Correct usage

// Export the model
module.exports = Transactions;
