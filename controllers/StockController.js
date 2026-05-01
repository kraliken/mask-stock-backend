const StockService = require("../services/StockService");



async function getStockQuantity (req, res) {
    try {
        const stock = await StockService.getStockQuantity();
        if(!stock){
           res.status(404).json("There are no orders")
        }
        res.send(stock);
      } catch (error) {
         res.status(500).json({error: error})
      }
}

exports.getStockQuantity = getStockQuantity;