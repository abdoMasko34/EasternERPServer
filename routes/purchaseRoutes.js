const express = require("express");
const router = express.Router();
const {
  loadAccounts,
  loadTransactions,
  loadPurchases,
} = require("./constant.js/constant");
const cuid = require("cuid");

// Route to get all purchases
router.get("/", (req, res) => {
  try {
    const { price, itemType, date } = req.query;

    const purchases = loadPurchases();
    let filterdPurchases = [];
    if (price) {
      if (Number(price) === 0) {
        return res.json(purchases);
      }
      filterdPurchases = purchases.filter((pur) => pur.price === Number(price));
      res.json(filterdPurchases);
    } else if (date) {
      filterdAccounts = purchases.filter((pur) => pur.date.includes(date));
      res.json(filterdAccounts);
    } else {
      res.json(purchases);
    }
  } catch (error) {
    console.error("Error loading purchases:", error);
    res.status(500).send("Internal Server Error");
  }
});
router.post("/", async (req, res) => {
  try {
    let accounts = loadAccounts();
    let purchases = loadPurchases();
    let transactions = loadTransactions();
    const newPurchase = {
      id: cuid(),
      ...req.body,
    };

    const { clientId } = newPurchase;

    // if client id exist means if assing to already exist account
    if (clientId) {
      const account = accounts.find((acc) => acc.id == clientId);

      if (!account) {
        return res.status(404).json({ message: "Client not found" });
      }
      // if client exist and payment type == cash
      if (req.body.paymentType === "cash") {
        if (transactions) {
          transactions.unshift({
            id: cuid(),
            accountId: clientId,
            type: "payment",
            date: req.body.date,
            paymentAmount:
              Number(req.body.price) * (Number(req.body.amount) / 1000),
          });
        }
      } else {
        account.debts.unshift({
          id: cuid(),
          date: req.body.date,
          amount: Number(req.body.price) * (Number(req.body.amount) / 1000),
        });
      }
    } else {
      accounts.unshift({
        id: cuid(),
        name: req.body.client,
        givedPayments: [],
        recivedPayments: [{}],
        debts: [],
      });
      writeAccounts(accounts);
      const account = accounts.find((acc) => acc.name === req.body.client);
      console.log("acc", account);

      // if (req.body.paymentType === "cash") {
      //   account.recivedPayments.unshift({
      //     id: cuid(),
      //     date: req.body.date,
      //     paymentAmount:
      //       Number(req.body.price) * (Number(req.body.amount) / 1000),
      //   });
      // } else {
      //   account.debts.unshift({
      //     id: cuid(),
      //     date: req.body.date,
      //     amount: Number(req.body.price) * (Number(req.body.amount) / 1000),
      //   });
      // }
    }
    writeAccounts(accounts);

    purchases.unshift({
      ...newPurchase,
      clientId: clientId
        ? clientId
        : accounts.find((acc) => acc.name == req.body.client).id,
    });

    writePurchases(purchases);
    res.status(201).json(newPurchase);
  } catch (error) {
    res.status(400).send({ error: error.message });
  }
});

// UPDATE a purchase by ID
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const updatedData = req.body;

    const purchases = loadPurchases();
    const index = purchases.findIndex((purchase) => purchase.id === id); // Assuming you have an `id` field

    if (index === -1) {
      return res.status(404).send("Purchase not found");
    }

    purchases[index] = { ...purchases[index], ...updatedData }; // Update with new data
    writePurchases(purchases);
    res.json(purchases[index]);
  } catch (error) {
    res.status(400).send({ error: error.message });
  }
});

// DELETE a purchase by ID
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    let purchases = loadPurchases();
    const initialLength = purchases.length;

    purchases = purchases.filter((purchase) => purchase.id !== id); // Filter out the purchase to delete

    if (initialLength === purchases.length) {
      return res.status(404).send("Purchase not found");
    }

    writePurchases(purchases);
    res.send("Purchase deleted successfully");
  } catch (error) {
    res.status(500).send(error);
  }
});

// return purchase by id
router.get("/:id", (req, res) => {
  try {
    const { id } = req.params;
    let Purchase = loadPurchases();
    PurById = Purchase.find((pur) => pur.id === id);

    res.json(PurById);
  } catch (error) {
    console.error("Error loading Purchases:", error);
    res.status(500).send("Internal Server Error");
  }
});

module.exports = router;
