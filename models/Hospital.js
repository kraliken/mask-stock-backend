const mongoose = require("mongoose");
const Schema = mongoose.Schema;


const hospitalSchema = Schema({

    name: {
        type: String,
        required: true,
    },

    address: {
        country_code: {
            "type": "String",
            "required": true
        },
        address: {
            "type": "String",
            "required": true
        },
        city: {
            "type": "String",
            "required": true
        },
        post_code: {
            "type": "String",
            "required": true
        }
    },

    partner_id: Number
});


module.exports = Hospital = mongoose.model("Hospital", hospitalSchema);