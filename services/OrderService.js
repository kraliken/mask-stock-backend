const Order = require("../models/Order");

async function  getOrders () {
    try {
        const allOrders = await  Order.find()
        return allOrders;
    } catch (error) {
        console.error(`Could not fetch orders ${error}`)
    }
}

async function  insertOrder (order) {
    try {
        const newOrder = new Order(order)
        const res = await newOrder.save();
        return res
    } catch (error) {
        console.error(`Could not insert order ${error}`)
    }
}

exports.getOrders = getOrders;
exports.insertOrder = insertOrder;