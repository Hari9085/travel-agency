const mongoose = require("mongoose");

const PackageSchema = new mongoose.Schema({
    mode: String,
    source: String,
    destination: String,
    date: String,
    time: String,
    price: Number,
    seatsAvailable: Number
});

module.exports = mongoose.model("Package", PackageSchema);