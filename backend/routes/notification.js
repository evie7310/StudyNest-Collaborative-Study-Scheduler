// routes/notifications.js
const express = require("express");
const router = express.Router();
const Notification = require("../models/Notification");
const authenticate = require("../middleware/authenticate"); // import middleware

// Get all notifications for the logged-in user
router.get("/", authenticate, async (req, res) => {
  try {
    console.log("Fetching notifications for user:", req.user); // debug
    const notifications = await Notification.find({ userId: req.user._id })
      .sort({ createdAt: -1 });
    res.json(notifications);
  } catch (err) {
    console.error("Notification fetch error:", err);
    res.status(500).json({ error: "Failed to fetch notifications" });
  }
});

// Mark notification as read
router.put("/:id/read", authenticate, async (req, res) => {
  try {
    const notification = await Notification.findById(req.params.id);
    if (!notification) return res.status(404).json({ error: "Not found" });

    if (notification.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: "Not your notification" });
    }

    notification.read = true;
    await notification.save();
    res.json(notification);
  } catch (err) {
    console.error("Notification update error:", err);
    res.status(500).json({ error: "Failed to update notification" });
  }
});

module.exports = router;
