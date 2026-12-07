const express = require("express");
const router = express.Router();
const Package = require("../models/Package");

// Search packages
router.get("/search", async (req, res) => {
    const { mode, source, destination } = req.query;

    try {
        const data = await Package.find({
            mode: mode.toLowerCase(),
            source: { $regex: new RegExp("^" + source, "i") },
            destination: { $regex: new RegExp("^" + destination, "i") }
        });

        res.json(data);
    } catch (err) {
        res.status(500).send(err.message);
    }
});

// Add package
router.post("/", async (req, res) => {
    const pack = new Package(req.body);
    await pack.save();
    res.send("Added");
});

module.exports = router;