const User = require("../models/User");
const Preferences = require("../models/Preferences");

// Student matches
const findMatches = async (req, res) => {
  try {
    // Get current user's preferences
    const currentPrefs = await Preferences.findOne({ userId: req.user.id });
    if (!currentPrefs) return res.status(404).json({ message: "User preferences not found" });

    // Get other users and their preferences
    const others = await User.find({ _id: { $ne: req.user.id } }).select("name picture");
    const prefsList = await Preferences.find({ userId: { $in: others.map(u => u._id) } });

    const matches = others.map((other) => {
      const otherPrefs = prefsList.find(p => p.userId.toString() === other._id.toString());
      const sharedSubjects = (currentPrefs.subjects || []).filter(s =>
        (otherPrefs?.subjects || []).includes(s)
      );
      const sharedTimes = (currentPrefs.studyTimes || []).filter(t =>
        (otherPrefs?.studyTimes || []).includes(t)
      );
      const score = sharedSubjects.length * 2 + sharedTimes.length;

      return { user: other, sharedSubjects, sharedTimes, score };
    });

    matches.sort((a, b) => b.score - a.score);
    res.json(matches);
  } catch (err) {
    console.error("Matchmaking error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Group session matches
const findGroupSessionMatches = async (req, res) => {
  try {
    const currentPrefs = await Preferences.findOne({ userId: req.user.id });
    if (!currentPrefs) return res.status(404).json({ message: "User preferences not found" });

    const others = await User.find({ _id: { $ne: req.user.id } }).select("name picture");
    const prefsList = await Preferences.find({ userId: { $in: others.map(u => u._id) } });

    const matches = others
      .map(other => {
        const otherPrefs = prefsList.find(p => p.userId.toString() === other._id.toString());
        const sharedSubjects = (otherPrefs?.subjects || []).filter(s =>
          (currentPrefs.subjects || []).includes(s)
        );
        if (!sharedSubjects.length) return null;

        const sharedTimes = (otherPrefs?.studyTimes || []).filter(t =>
          (currentPrefs.studyTimes || []).includes(t)
        );
        return { user: other, sharedSubjects, sharedTimes };
      })
      .filter(Boolean);

    res.json(matches);
  } catch (err) {
    console.error("Group session matching error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { findMatches, findGroupSessionMatches };
