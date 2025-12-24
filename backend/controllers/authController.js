const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

let userIdCounter = 1; // Simple ID counter for in-memory storage

exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const exists = User.find(u => u.email === email);
    if (exists) return res.status(400).json({ msg: "User already exists" });

    const hash = await bcrypt.hash(password, 10);
    const user = { id: userIdCounter++, name, email, password: hash, role: role || "patient" };
    User.push(user);

    res.status(201).json(user);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = User.find(u => u.email === email);
    if (!user) return res.status(404).json({ msg: "User not found" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ msg: "Invalid credentials" });

    const token = jwt.sign(
      { id: user.id, role: user.role },
      "your_jwt_secret", // Hardcoded for simplicity
      { expiresIn: "1d" }
    );

    res.json({ token, user });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
