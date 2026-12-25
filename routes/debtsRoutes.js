const express = require("express");
const router = express.Router();
const { loadDebts } = require("./constant.js/constant");

// debts
router.get("/", (req, res) => {
  try {
    const { id } = req.params;
    let debts = loadDebts();

    if (!debts) {
      return res.status(404).json({ message: "debts  not found" });
    }
    // console.log(debts);

    res.json(debts);
  } catch (error) {
    console.error("Error loading transactions:", error);
    res.status(500).send("Internal Server Error");
  }
});

module.exports = router;
