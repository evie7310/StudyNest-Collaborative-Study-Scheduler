const express = require("express");
const router = express.Router();
const Session = require("../models/Session");
const authenticate = require("../middleware/authenticate");

// Create a personal session (requires authentication)
router.post("/", authenticate, async (req, res) => {
  try {
    const { title, subject, start, end, description, tags } = req.body;

    if (!title || !subject || !start || !end) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const session = await Session.create({
      userId: req.user.id,
      title,
      subject,
      start,
      end,
      description,
      tags: tags || [],
    });

    res.status(201).json(session);
  } catch (err) {
    console.error("Error creating session:", err);
    res.status(500).json({ message: "Server error while creating session." });
  }
});

// Get all sessions for the authenticated user
router.get("/", authenticate, async (req, res, next) => {
  try {
    const sessions = await Session.find({ userId: req.user.id });
    res.json(sessions);
  } catch (err) {
    next(err);
  }
});

// Get a single session by ID (if owned by user)
router.get("/:id", authenticate, async (req, res) => {
  try {
    const session = await Session.findOne({ _id: req.params.id, userId: req.user.id });
    if (!session) return res.status(404).json({ message: "Session not found" });
    res.json(session);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update a session (only if owned by user)
router.put("/:id", authenticate, async (req, res) => {
  try {
    const session = await Session.findOne({ _id: req.params.id, userId: req.user.id });
    if (!session) return res.status(404).json({ message: "Session not found" });

    Object.assign(session, req.body);
    await session.save();
    res.json(session);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete a session (only if owned by user)
router.delete("/:id", authenticate, async (req, res) => {
  try {
    const session = await Session.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    if (!session) return res.status(404).json({ message: "Session not found" });

    res.json({ message: "Session deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Mark session as completed
router.put("/:id/complete", authenticate, async (req, res) => {
  try {
    const session = await Session.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { completed: true },
      { new: true }
    );

    if (!session) return res.status(404).json({ message: "Session not found" });
    res.json(session);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
