const express = require("express");
const router = express.Router();
const items = require("../models/items");
const cuid = require("cuid");

const { loadItems, writeItems } = require("./constant/constant");

router.get("/", (req, res) => {
  try {
    const items = loadItems();
    res.json(items);
  } catch (error) {
    console.error("Error loading items:", error);
    res.status(500).send("Internal Server Error");
  }
});

module.exports = router;
