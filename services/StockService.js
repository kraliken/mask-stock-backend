const Stock = require("../models/Stock");

async function  getStockQuantity () {
    try {
        const quantity = await Stock.find()
        return quantity;
    } catch (error) {
        console.error(`Could not fetch stock ${error}`)
    }
}

async function  setStockQuantity (quantity) {

    try {
        const filter = { _id : "60ca721235421806f030da97"}
        const update = {quantity: quantity}
        const newQuantity = await Stock.updateOne(filter, update);
        return newQuantity;
    } catch (error) {
        console.error(`Could not fetch stock ${error}`)
    }
}

exports.getStockQuantity = getStockQuantity;
exports.setStockQuantity = setStockQuantity;