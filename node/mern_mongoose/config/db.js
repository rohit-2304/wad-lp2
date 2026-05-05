const mongoose = require("mongoose");

function connectDB() {
    mongoose.connect("mongodb://127.0.0.1:27017/student")
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));
}

module.exports = connectDB;