const mongoose = require("mongoose");

// Define the Purchase schema
const WarehouseSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  place: {
    type: String,
    required: true,
  },
});

// Create the Purchase model from the schema
const Warehouses = mongoose.model("Warehouses", WarehouseSchema); // Correct usage

// Export the model
module.exports = Warehouses;
