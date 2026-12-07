const express = require("express");
const router = express.Router();
const User = require("../models/User");

// Register
router.post("/register", async (req, res) => {
    const user = new User(req.body);
    await user.save();
    res.send("Registered");
});

// Login
const jwt = require("jsonwebtoken");

router.post("/login", async (req, res) => {
    const user = await User.findOne(req.body);

    if (!user) return res.status(400).send("Invalid");

    const token = jwt.sign({ email: user.email }, "secret123");

    res.json({ token });
});
module.exports = router;