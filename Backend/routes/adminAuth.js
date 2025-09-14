const express = require("express");
const jwt = require("jsonwebtoken");
const router = express.Router();

const ADMIN_ID = "admin123";
const ADMIN_PASSWORD = "secret123";
const SECRET_KEY = "supersecret"; // put in .env

// Admin Login
router.post("/login", (req, res) => {
  const { id, password } = req.body;

  if (id === ADMIN_ID && password === ADMIN_PASSWORD) {
    const token = jwt.sign({ role: "admin" }, SECRET_KEY, { expiresIn: "1h" });
    return res.json({ token });
  } else {
    return res.status(401).json({ error: "Invalid Admin Credentials" });
  }
});

module.exports = router;