const mongoose = require("mongoose");
const Schema = mongoose.Schema;


const orderSchema = Schema({

    userName:{
        type: String,
        required: true,
    },

    hospitalPartnerId: {
        type: Number,
        required: true,
     },

     quantity: {
         type: Number,
         required: true,
     },

     date: {
         type: Date,
         default: () => new Date()
     },

     invoiceId: {
         type: Number
     }
});


module.exports = Order = mongoose.model("Order", orderSchema);