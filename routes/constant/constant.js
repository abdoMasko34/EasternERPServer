const express = require("express");
const router = express.Router();
const fs = require("fs");
const path = require("path");
const Accounts = require("../../models/accounts");
const cuid = require("cuid");
const accountsFilePath = path.join(__dirname, "../../db/accounts.json");
const transactionFilePath = path.join(__dirname, "../../db/transactions.json");
const debtsFilePath = path.join(__dirname, "../../db/debts.json");
const purchasesFilePath = path.join(__dirname, "../../db/purchases.json");
const warehouseFilePath = path.join(__dirname, "../../warehouses.json");
const ItemsFilePath = path.join(__dirname, "../../db/items.json");
const loadTransactions = () => {
  if (!fs.existsSync(transactionFilePath)) {
    return [];
  }
  const data = fs.readFileSync(transactionFilePath, "utf8");
  return JSON.parse(data);
};

const writeTransactions = (transaction) => {
  fs.writeFileSync(transactionFilePath, JSON.stringify(transaction, null, 2));
};

const loadAccounts = () => {
  if (!fs.existsSync(accountsFilePath)) {
    return [];
  }
  const data = fs.readFileSync(accountsFilePath, "utf8");
  return JSON.parse(data);
};

const writeAccounts = (accounts) => {
  fs.writeFileSync(accountsFilePath, JSON.stringify(accounts, null, 2));
};

const loadDebts = () => {
  if (!fs.existsSync(debtsFilePath)) {
    return [];
  }
  const data = fs.readFileSync(debtsFilePath, "utf8");
  return JSON.parse(data);
};

const writeDebts = (debts) => {
  fs.writeFileSync(debtsFilePath, JSON.stringify(debts, null, 2));
};

const loadPurchases = () => {
  if (!fs.existsSync(purchasesFilePath)) {
    return [];
  }
  const data = fs.readFileSync(purchasesFilePath, "utf8");
  return JSON.parse(data);
};

const writePurchases = (purchases) => {
  fs.writeFileSync(purchasesFilePath, JSON.stringify(purchases, null, 2));
};

const loadWarehouses = () => {
  if (!fs.existsSync(warehouseFilePath)) {
    return [];
  }
  const data = fs.readFileSync(warehouseFilePath);
  return JSON.parse(data);
};

const writeWarehouse = (warehouse) => {
  fs.writeFileSync(warehouseFilePath, JSON.stringify(warehouse, null, 2));
};

const loadItems = () => {
  if (!fs.existsSync(ItemsFilePath)) {
    return [];
  }
  const data = fs.readFileSync(ItemsFilePath);
  return JSON.parse(data);
};

const writeItems = (items) => {
  fs.writeFileSync(ItemsFilePath, JSON.stringify(items, null, 2));
};

module.exports = {
  loadAccounts,
  loadTransactions,
  writeAccounts,
  writeTransactions,
  loadDebts,
  writeDebts,
  loadPurchases,
  writePurchases,
  loadWarehouses,
  writeWarehouse,
  loadItems,
  writeItems,
};
