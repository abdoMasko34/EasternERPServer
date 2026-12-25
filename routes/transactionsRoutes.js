const express = require("express");
const router = express.Router();
const fs = require("fs");
const path = require("path");
const { loadAccounts, loadTransactions } = require("./constant.js/constant");
const cuid = require("cuid");

// // -1- recipts
router.get("/:id/transactions", (req, res) => {
  try {
    const { id } = req.params;
    let accounts = loadAccounts();
    let transactions = loadTransactions();
    // Find the account by ID
    //   find all transactions based on account id
    const transactionsById = transactions.filter(
      (trans) => trans?.accountId === id,
    );
    // console.log("transactions", id);

    // const account = accounts.find((acc) => acc.id === id);

    // if (!account) {
    //   return res.status(404).json({ message: "Account not found" });
    // }
    if (!transactions) {
      return res.status(404).json({ message: "Transactions not found" });
    }

    // const recipts = accounts.find((acc) => acc.id === id).transactions.recipts;
    res.json(transactionsById);
  } catch (error) {
    console.error("Error loading transactions:", error);
    res.status(500).send("Internal Server Error");
  }
});

// router.post("/:id/recipts", async (req, res) => {
//   const { id } = req.params;
//   const newRecipt = {
//     parentId: id,
//     id: cuid(),
//     ...req.body,
//   };

//   let accounts = loadAccounts();

//   // Find the account by ID
//   const account = accounts.find((acc) => acc.id === id);

//   if (!account) {
//     return res.status(404).json({ message: "Account not found" });
//   }

//   // Add the new payment to the payments array
//   account.transactions.recipts.unshift(newRecipt);

//   // Save the updated data back to the JSON file
//   writeAccounts(accounts);

//   res.status(201).json(account); // Return updated account
// });

// router.delete("/:accountId/recipts/:reciptId", async (req, res) => {
//   try {
//     const { accountId, reciptId } = req.params;

//     const accs = loadAccounts();

//     const account = accs.find((acc) => acc.id === accountId);

//     if (!account) {
//       return res.status(404).send("Account not found");
//     }

//     const initialLength = account.transactions.recipts.length;

//     account.transactions.recipts = account.transactions.recipts.filter(
//       (recipt) => recipt.id !== reciptId,
//     );

//     if (initialLength === account.transactions.recipts.length) {
//       return res.status(404).send("Payment not found");
//     }

//     writeAccounts(accs);

//     res.send("Payment deleted successfully");
//   } catch (error) {
//     res.status(500).send(error.message);
//   }
// });

// // -2- payments
// router.get("/:id/payments", (req, res) => {
//   try {
//     const { id } = req.params;
//     let accounts = loadAccounts();

//     // Find the account by ID
//     const account = accounts.find((acc) => acc.id === id);

//     if (!account) {
//       return res.status(404).json({ message: "Account not found" });
//     }

//     const payments = accounts.find((acc) => acc.id === id).transactions
//       .payments;
//     res.json(payments);
//   } catch (error) {
//     console.error("Error loading Accounts:", error);
//     res.status(500).send("Internal Server Error");
//   }
// });

// router.post("/:id/payments", async (req, res) => {
//   const { id } = req.params;
//   const newPayment = {
//     parentId: id,
//     id: cuid(),
//     ...req.body,
//   };

//   let accounts = loadAccounts();

//   // Find the account by ID
//   const account = accounts.find((acc) => acc.id === id);

//   if (!account) {
//     return res.status(404).json({ message: "Account not found" });
//   }

//   // Add the new payment to the payments array
//   account.transactions.payments.unshift(newPayment);

//   // Save the updated data back to the JSON file
//   writeAccounts(accounts);

//   res.status(201).json(account); // Return updated account
// });

module.exports = router;
