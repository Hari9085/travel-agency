const mongoose = require("mongoose");

const BookingSchema = new mongoose.Schema({
    userEmail: String,
    packageId: String,
    seatNumber: String,
    passengers: Number,
    paymentStatus: String,
    date: String
});

module.exports = mongoose.model("Booking", BookingSchema);