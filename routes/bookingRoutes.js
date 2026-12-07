const express = require("express");
const router = express.Router();

// CREATE BOOKING
router.post("/", async (req, res) => {
    try {
        const { userEmail, packageId, seatNumber, passengers, date } = req.body;

        // Simple ticket object
        const ticket = {
            userEmail,
            packageId,
            seatNumber,
            passengers,
            paymentStatus: "Paid",
            date
        };

        res.json({ ticket });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Booking failed" });
    }
});

module.exports = router;