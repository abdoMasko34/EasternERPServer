const mongoose = require("mongoose");

// Define the Purchase schema
const DebtShema = new mongoose.Schema({
  amount: {
    type: Number,
    required: true,
  },
  date: {
    type: String,
    required: true,
  },
  paymentDate: {
    type: String,
    required: true,
  },
  sponsor: {
    type: String,
  },
});

// Create the Balance model from the schema
const Debts = mongoose.model("debts", DebtShema); // Correct usage

// Export the model
module.exports = Debts;
