const mongoose = require("mongoose");
const Schema = mongoose.Schema;


const stockSchema = Schema({

     quantity: {
         type: Number,
         required: true,
     }
});


module.exports = Stock = mongoose.model("stock", stockSchema);