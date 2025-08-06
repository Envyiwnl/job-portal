const express = require("express");
const router = express.Router();
const Applicant = require("../models/Applicant");
const { authenticateToken, authorizeRoles } = require("../middleware/auth");

router.post("/", async (req, res) => {
  try {
    const applicant = new Applicant(req.body);
    await applicant.save();
    res.status(201).json(applicant);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.get("/", authenticateToken,
  authorizeRoles('admin'), async (req, res) => {
  try {
    const list = await Applicant.find().sort("appliedAt");
    res.status(200).json(list);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/me", authenticateToken, async (req, res) => {
  try {
    const app = await Applicant.findOne({ email: req.user.email });
    if (!app) return res.sendStatus(404);
    res.json(app);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
