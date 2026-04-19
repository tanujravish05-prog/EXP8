const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");

const app = express();

// ✅ Middleware
app.use(cors()); // allow all (no CORS error)
app.use(express.json());

// ✅ Test route
app.get("/", (req, res) => {
  res.send("Backend working 🚀");
});

// ✅ MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/authDB")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ Mongo Error:", err));

// ✅ User Schema
const userSchema = new mongoose.Schema({
  email: String,
  password: String
});

const User = mongoose.model("User", userSchema);

// =======================
// ✅ REGISTER ROUTE
// =======================
app.post("/register", async (req, res) => {
  try {
    const { email, password } = req.body;

    // check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // save user
    const newUser = new User({
      email,
      password: hashedPassword
    });

    await newUser.save();

    res.json({ message: "✅ Registered successfully" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

// =======================
// ✅ LOGIN ROUTE
// =======================
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log("Login request:", email);

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "❌ User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "❌ Wrong password" });
    }

    res.json({ message: "✅ Login successful" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

// =======================
// ✅ SERVER START
// =======================
app.listen(8000, () => {
  console.log("🚀 Server running on port 8000");
});