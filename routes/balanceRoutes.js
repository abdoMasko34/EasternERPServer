const express = require("express");
const router = express.Router();
const Balance = require("../models/balance");
const cuid = require("cuid");

const { loadTransactions } = require("./constant.js/constant");

// // -1- recipts
router.get("/totalBalance", (req, res) => {
  try {
    const { id } = req.params;
    let transactions = loadTransactions();
    let totalPayments = transactions
      .filter((el) => {
        return el.type === "payment";
      })
      .map((el) => el.amount)
      .reduce((a, b) => Number(a) + Number(b));
    let totalRevenues = transactions
      .filter((el) => {
        return el.type === "revenue";
      })
      .map((el) => el.amount)
      .reduce((a, b) => Number(a) + Number(b));
    let totalBalance = totalRevenues - totalPayments;
    let totalDebts = 3000;
    // console.log(totalPayments, totalRevenues);

    // if (!transactions) {
    //   return res.status(404).json({ message: "Transactions not found" });
    // }

    res.json({
      totalRevenues,
      totalPayments,
      totalBalance,
      totalDebts,
    });
  } catch (error) {
    console.error("Error loading transactions:", error);
    res.status(500).send("Internal Server Error");
  }
});

router.get("/transactions", (req, res) => {
  try {
    const { id } = req.params;
    let transactions = loadTransactions();

    if (!transactions) {
      return res.status(404).json({ message: "Transactions not found" });
    }

    res.json(transactions);
  } catch (error) {
    console.error("Error loading transactions:", error);
    res.status(500).send("Internal Server Error");
  }
});
module.exports = router;
