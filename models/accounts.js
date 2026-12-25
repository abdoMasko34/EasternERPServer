const mongoose = require("mongoose");

// Define the Purchase schema
const accountSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  PhoneNumber: {
    type: String,
    // min: 0,
  },
  transactions: {
    type: Object,
    payments: [
      {
        amount: {
          type: Number,
          required: true,
        },
        date: {
          type: Date,
          default: Date.now,
        },
        note: String,
        handedBy: String,
        handedTo: String,
      },
    ],
    revenue: [
      {
        amount: {
          type: Number,
          required: true,
        },
        date: {
          type: Date,
          default: Date.now,
        },
        note: String,
        handedBy: String,
        handedTo: String,
      },
    ],
    debts: [
      {
        amount: {
          type: Number,
          required: true,
        },
        date: {
          type: Date,
          default: Date.now,
        },
        note: String,
        handedBy: String,
        handedTo: String,
      },
    ],
  },
});

// Create the Purchase model from the schema
const Accounts = mongoose.model("Accounts", accountSchema); // Correct usage

// Export the model
module.exports = Accounts;
