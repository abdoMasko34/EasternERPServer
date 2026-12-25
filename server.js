const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// const User = require("./models/user"); // Assuming you have a user model
const purchaseRoutes = require("./routes/purchaseRoutes.js");
const accountRoutes = require("./routes/accountRoutes.js");
const warehousesRoutes = require("./routes/warehousesRoutes.js");
const transactionsRoutes = require("./routes/transactionsRoutes.js");
const balanceRoutes = require("./routes/balanceRoutes.js");
const debtsRoutes = require("./routes/debtsRoutes.js");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/purchases", purchaseRoutes);
app.use("/api/accounts", accountRoutes);
app.use("/api/warehouses", warehousesRoutes);
app.use("/api/transactions", transactionsRoutes);
app.use("/api/balance", balanceRoutes);
app.use("/api/debts", debtsRoutes);

mongoose
  .connect("mongodb://localhost:27017/mydatabase")
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}  `);
    });
  })
  .catch((err) => console.error("MongoDB connection error:", err));
