const express = require("express");
const router = express.Router();
const Member = require("../models/Member");

// Login API
router.post("/login", async (req, res) => {
  try {
    const { Id, password } = req.body;

    // check user exists
    const member = await Member.findOne({ Id });
    if (!member) {
      return res.status(404).json({ error: "Member not found" });
    }

    // check password
    if (member.password !== password) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    res.status(200).json({
      message: "Login successful",
      member: {
        id: member._id,
        name: member.name,
        mobileNo: member.mobileNo,
        referenceNo: member.referenceNo,
        cader: member.cader
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// Change Password API
router.post("/change-password", async (req, res) => {
  try {
    const { Id, oldPassword, newPassword } = req.body;

    // find user
    const member = await Member.findOne({ Id });
    if (!member) {
      return res.status(404).json({ error: "Member not found" });
    }

    // verify old password
    if (member.password !== oldPassword) {
      return res.status(401).json({ error: "Old password is incorrect" });
    }

    // update password
    member.password = newPassword;
    await member.save();

    res.status(200).json({ message: "✅ Password updated successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


module.exports = router;
