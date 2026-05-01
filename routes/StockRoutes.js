const express = require("express");
const router = express.Router();

const StockController = require("../controllers/StockController");

router.get("/", StockController.getStockQuantity);

//router.post("/", OrderController.insertOrder)

module.exports = router;