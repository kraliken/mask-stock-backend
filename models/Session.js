const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const sessionSchema = Schema({

    sessionId: {
        type: String,
        required: true,
    },

    userId: {
        type: String,
        required: true,
    },

});

module.exports = Session = mongoose.model("Session", sessionSchema);