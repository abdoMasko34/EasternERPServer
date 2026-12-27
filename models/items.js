const mongoose = require("mongoose");

// Define the Purchase schema
const itemsSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  required: {
    type: Boolean,
    required: true,
  },
  type: {
    type: String,
    required: true,
  },
  label: {
    type: String,
    required: true,
  },
  options: {
    type: Object,
    required,
  },
});

// Create the Purchase model from the schema
const Items = mongoose.model("Items", itemsSchema); // Correct usage

// Export the model
module.exports = Items;
