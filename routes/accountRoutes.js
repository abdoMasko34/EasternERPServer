const express = require("express");
const router = express.Router();
const fs = require("fs");
const path = require("path");
const {
  loadAccounts,
  writeAccounts,
  loadTransactions,
  writeTransactions,
} = require("./constant.js/constant");
const cuid = require("cuid");

// Route to get all accounts
router.get("/", (req, res) => {
  try {
    const { name, phoneNumber } = req.query;
    let accounts = loadAccounts();

    let filteredAccounts = accounts.filter((acc) => {
      if (name && !acc.name?.toLowerCase().includes(name.toLowerCase()))
        return false;

      if (phoneNumber && !acc.phoneNumber?.includes(phoneNumber)) return false;

      return true;
    });
    res.json(filteredAccounts);
  } catch (error) {
    console.error("Error loading Accounts:", error);
    res.status(500).send("Internal Server Error");
  }
});

router.get("/:id", (req, res) => {
  try {
    const { id } = req.params;
    let Accounts = loadAccounts();
    accById = Accounts.find((acc) => acc.id === id);

    res.json(accById);
  } catch (error) {
    console.error("Error loading Accounts:", error);
    res.status(500).send("Internal Server Error");
  }
});

router.put("/:id", (req, res) => {
  try {
    const { id } = req.params;
    const updatedData = req.body;

    const accounts = loadAccounts();
    const index = accounts.findIndex((acc) => acc.id === id);

    if (index === -1) {
      return res.status(404).send("Accounts not found");
    }

    accounts[index] = { ...accounts[index], ...updatedData }; // Update with new data
    writeAccounts(accounts);
    res.json(accounts[index]);
  } catch (error) {
    res.status(400).send({ error: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const newAccount = {
      id: cuid(),
      ...req.body,
      transactions: {
        revenue: [],
        payments: [],
        debts: [],
      },
    };

    const accounts = loadAccounts();
    accounts.unshift(newAccount);
    writeAccounts(accounts);

    res.status(201).json(newAccount);
  } catch (error) {
    res.status(400).send({ error: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    let accs = loadAccounts();
    const initialLength = accs.length;

    accs = accs.filter((acc) => acc.id !== id);

    if (initialLength === accs.length) {
      return res.status(404).send("Accounts not found");
    }

    writeAccounts(accs);
    res.send("Account deleted successfully");
  } catch (error) {
    res.status(500).send(error);
  }
});
// transactions

// -1- revenue
router.get("/:id/revenue", (req, res) => {
  try {
    const { id } = req.params;
    let accounts = loadAccounts();
    let transactions = loadTransactions();

    // Find the account by ID
    const account = accounts.find((acc) => acc.id === id);
    const revenueById = transactions
      .filter((trans) => trans?.accountId === id)
      .filter((trans) => trans?.type === "revenue");

    if (!revenueById) {
      return res.status(404).json({ message: "Revenue items not found" });
    }

    res.json(revenueById);
  } catch (error) {
    console.error("Error loading Revenue items:", error);
    res.status(500).send("Internal Server Error");
  }
});

router.post("/:id/revenue", async (req, res) => {
  const { id } = req.params;
  const newRevenue = {
    accountId: id,
    id: cuid(),
    ...req.body,
  };

  let accounts = loadAccounts();
  let transactions = loadTransactions();
  // Find the account by ID
  const account = accounts.find((acc) => acc.id === id);

  if (!account) {
    return res.status(404).json({ message: "Account not found" });
  }
  // Add the new payment to the payments array
  account.transactions.revenue.unshift(newRevenue);

  transactions.unshift({
    type: "revenue",
    ...newRevenue,
  });

  // Save the updated data back to the JSON file
  writeAccounts(accounts);

  writeTransactions(transactions);

  res.status(201).json(account); // Return updated account
});

router.delete("/:accountId/revenue/:revenueId", async (req, res) => {
  try {
    const { accountId, reciptId } = req.params;

    const accs = loadAccounts();

    const account = accs.find((acc) => acc.id === accountId);

    if (!account) {
      return res.status(404).send("Account not found");
    }

    const initialLength = account.transactions.recipts.length;

    account.transactions.recipts = account.transactions.recipts.filter(
      (recipt) => recipt.id !== reciptId,
    );

    if (initialLength === account.transactions.recipts.length) {
      return res.status(404).send("Payment not found");
    }

    writeAccounts(accs);

    res.send("Payment deleted successfully");
  } catch (error) {
    res.status(500).send(error.message);
  }
});

// -2- payments
router.get("/:id/payments", (req, res) => {
  try {
    const { id } = req.params;
    let accounts = loadAccounts();
    let transactions = loadTransactions();
    // Find the account by ID
    const account = accounts.find((acc) => acc.id === id);

    if (!account) {
      return res.status(404).json({ message: "Account not found" });
    }

    const payments = transactions
      .filter((trans) => trans?.accountId === id)
      .filter((trans) => trans?.type === "payment");
    res.json(payments);
  } catch (error) {
    console.error("Error loading Payments:", error);
    res.status(500).send("Internal Server Error");
  }
});

router.post("/:id/payments", async (req, res) => {
  const { id } = req.params;
  const newPayment = {
    accountId: id,
    id: cuid(),
    ...req.body,
  };

  let accounts = loadAccounts();
  let transactions = loadTransactions();
  // Find the account by ID
  const account = accounts.find((acc) => acc.id === id);

  if (!account) {
    return res.status(404).json({ message: "Account not found" });
  }

  // Add the new payment to the payments array
  account.transactions.payments.unshift(newPayment);
  transactions.unshift({
    type: "payment",
    ...newPayment,
  });

  // Save the updated data back to the JSON file
  writeAccounts(accounts);

  writeTransactions(transactions);

  res.status(201).json(account); // Return updated account
});

router.delete("/:accountId/payments/:paymentId", async (req, res) => {
  try {
    const { accountId, paymentId } = req.params;

    const accs = loadAccounts();

    const account = accs.find((acc) => acc.id === accountId);

    if (!account) {
      return res.status(404).send("Account not found");
    }

    const initialLength = account.transactions.payments.length;

    account.transactions.payments = account.transactions.payments.filter(
      (payment) => payment.id !== paymentId,
    );

    if (initialLength === account.transactions.payments.length) {
      return res.status(404).send("Payment not found");
    }

    writeAccounts(accs);

    res.send("Payment deleted successfully");
  } catch (error) {
    res.status(500).send(error.message);
  }
});

module.exports = router;
