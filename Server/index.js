// server.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcrypt");
const employeeModel = require("./models/Employee");

const app = express();
app.use(express.json());
app.use(cors());

// MongoDB connection
mongoose
  .connect("mongodb://127.0.0.1:27017/employee")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Register route
app.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const existingUser = await employeeModel.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "Email already registered" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await employeeModel.create({
      name,
      email,
      password: hashedPassword,
    });

    res.status(201).json({ message: "Registration successful", user: newUser });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Login route
app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await employeeModel.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    const match = await bcrypt.compare(password, user.password);
    if (match) res.status(200).json({ message: "Success" });
    else res.status(401).json({ message: "Password incorrect" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Start server
app.listen(3001, () => console.log("🚀 Server running on port 3001"));
