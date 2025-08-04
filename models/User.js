const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
    name: {
        type: String,
    },

    email: {
        type: String,
    },
    phone: {
        type: Number,

    },
    password: {
        type: String,

    },
    education:{
        type:String,
    },
    country:{
        type:String,
    },
    age:{
        type:Number,
    }



});

module.exports = mongoose.model("user", userSchema);


