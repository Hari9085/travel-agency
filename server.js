const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const path = require("path");

const app = express();
app.use(express.json());
app.use(cors());

// ================= DB CONNECT =================
mongoose.connect("mongodb://127.0.0.1:27017/travelDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// ================= MODELS =================

// USER
const User = mongoose.model("User", {
    username: String,
    email: String,
    password: String
});

// PACKAGE (NEW)
const Package = mongoose.model("Package", {
    mode: String,
    source: String,
    destination: String,
    time: String,
    price: Number,
    company: String
});

// BOOKING (NEW)
const Booking = mongoose.model("Booking", {
    userId: String,
    packageId: String,
    seats: [String],
    date: String,
    passengers: Number
});


// ================= FRONTEND SERVE =================
app.use(express.static(path.join(__dirname, "../frontend")));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/index.html"));
});


// ================= SIGNUP =================
app.post("/signup", async (req, res) => {
    try {
        const { username, email, password } = req.body;

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new User({
            username,
            email,
            password: hashedPassword
        });

        await user.save();

        res.json({ message: "Signup Successful ✅" });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// ================= LOGIN =================
app.post("/login", async (req, res) => {
    try {
        const { username, password } = req.body;

        const user = await User.findOne({ username });

        if (!user) {
            return res.json({ message: "User not found ❌" });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.json({ message: "Wrong password ❌" });
        }

        res.json({ message: "Login Successful ✅", user });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// ================= SEARCH PACKAGES (REAL DB) =================
app.get("/packages/search", async (req, res) => {
    try {
        let { mode, source, destination } = req.query;

        mode = mode?.toLowerCase();
        source = source?.toLowerCase();
        destination = destination?.toLowerCase();

        const data = await Package.find({
            mode,
            source,
            destination
        });

        res.json(data);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// ================= SAVE BOOKING =================
app.post("/booking", async (req, res) => {
    try {
        const { userId, packageId, seats, date, passengers } = req.body;

        const booking = new Booking({
            userId,
            packageId,
            seats,
            date,
            passengers
        });

        await booking.save();

        res.json({ message: "Booking Successful ✅" });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// ================= GET USER BOOKINGS =================
app.get("/my-bookings/:userId", async (req, res) => {
    try {
        const bookings = await Booking.find({ userId: req.params.userId });
        res.json(bookings);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// ================= SERVER =================
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});