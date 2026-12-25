const express = require("express");
const router = express.Router();
const fs = require("fs");
const path = require("path");
const Warehouse = require("../models/warehouse");
const filePath = path.join(__dirname, "../db/warehouses.json");
const cuid = require("cuid");

const loadWarehouses = () => {
  if (!fs.existsSync(filePath)) {
    return [];
  }
  const data = fs.readFileSync(filePath);
  return JSON.parse(data);
};

const writeWarehouse = (warehouse) => {
  fs.writeFileSync(filePath, JSON.stringify(warehouse, null, 2));
};

router.get("/", (req, res) => {
  try {
    const warehouses = loadWarehouses();
    res.json(warehouses);
  } catch (error) {
    console.error("Error loading warehouses:", error);
    res.status(500).send("Internal Server Error");
  }
});
router.post("/", async (req, res) => {
  try {
    const newWarehouse = {
      id: cuid(),
      ...req.body,
    };

    console.log(req.body);
    const warehouses = loadWarehouses();
    warehouses.unshift(newWarehouse);
    writeWarehouse(warehouses);

    res.status(201).json(newWarehouse);
  } catch (error) {
    res.status(400).send({ error: error.message });
  }
});

module.exports = router;
