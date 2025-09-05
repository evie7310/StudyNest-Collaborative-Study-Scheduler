const express = require("express");
const authenticate = require("../middleware/authenticate");
const User = require("../models/User");
const Preferences = require("../models/Preferences");

const router = express.Router();

// Save or auto-create onboarding preferences
router.post("/", authenticate, async (req, res) => {
  try {
    const { subjects, studyTimes, goals } = req.body;

    // Set defaults if needed
    const defaultSubjects = ["Math", "English"];
    const defaultTimes = ["Morning", "Evening"];
    const updatedSubjects = Array.isArray(subjects) && subjects.length ? subjects : defaultSubjects;
    const updatedTimes = Array.isArray(studyTimes) && studyTimes.length ? studyTimes : defaultTimes;

    // Update user info and mark onboarding complete
    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      { onboardingComplete: true },
      { new: true }
    );

    // Create or update Preferences
    const updatedPrefs = await Preferences.findOneAndUpdate(
      { userId: req.user.id },
      {
        subjects: updatedSubjects,
        studyTimes: updatedTimes,
        goals: goals || "",
      },
      { new: true, upsert: true }
    );

    console.log("Updated user after onboarding:", updatedUser);

    res.json({
      message: "Onboarding complete",
      user: updatedUser,
      preferences: updatedPrefs || {subjects: [], studyTimes: [], goals: ""},
    });
  } catch (err) {
    console.error("Onboarding error:", err);
    res.status(500).json({ message: "Error saving preferences" });
  }
});

module.exports = router;
