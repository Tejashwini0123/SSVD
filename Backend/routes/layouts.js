const express = require("express");
const multer = require("multer");
const Layout = require("../models/Layout");

const router = express.Router();

// ✅ Storage engine
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // save in uploads/ folder
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

// ✅ Upload layout image + save to DB
router.post("/upload", upload.single("image"), async (req, res) => {
  try {
    const { name, booked, onHold } = req.body;
    if (!req.file) return res.status(400).json({ error: "No image uploaded" });

    const newLayout = new Layout({
      name,
      image: `/uploads/${req.file.filename}`,
      booked: booked ? booked.split(",").map(n => parseInt(n.trim())) : [],
      onHold: onHold ? onHold.split(",").map(n => parseInt(n.trim())) : []
    });

    await newLayout.save();
    res.json({ message: "✅ Layout uploaded successfully", layout: newLayout });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Get all layouts
router.get("/", async (req, res) => {
  try {
    const layouts = await Layout.find();
    res.json(layouts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Get layout by id
router.get("layout/:id", async (req, res) => {
  try {
    const layout = await Layout.findById(req.params.id);
    if (!layout) return res.status(404).json({ error: "Layout not found" });
    res.json(layout);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Update existing layout
router.put("/:id", upload.single("image"), async (req, res) => {
  try {
    const { name, booked, onHold } = req.body;

    // Find layout
    let layout = await Layout.findById(req.params.id);
    if (!layout) return res.status(404).json({ error: "Layout not found" });

    // Update fields if provided
    if (name) layout.name = name;

    if (booked) {
      if (Array.isArray(booked)) {
        layout.booked = booked.map(n => parseInt(n));
      } else {
        layout.booked = booked.split(",").map(n => parseInt(n.trim()));
      }
    }

    if (onHold) {
      if (Array.isArray(onHold)) {
        layout.onHold = onHold.map(n => parseInt(n));
      } else {
        layout.onHold = onHold.split(",").map(n => parseInt(n.trim()));
      }
    }

    // If new image uploaded
    if (req.file) {
      layout.image = `/uploads/${req.file.filename}`;
    }

    await layout.save();
    res.json({ message: "✅ Layout updated successfully", layout });
  } catch (err) {
    console.error("PUT /layouts/:id error:", err);
    res.status(500).json({ error: err.message });
  }
});


module.exports = router;
