const User = require("../models/User");
const Preferences = require("../models/Preferences");

// Get logged-in user's profile
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    const preferences = await Preferences.findOne({ userId: req.user.id });

    res.json({
      user,
      preferences: preferences || { subjects: [], studyTimes: [], goals: "" },
    });
  } catch (err) {
    console.error("Get profile error:", err);
    res.status(500).json({ message: "Failed to fetch profile" });
  }
};


const updateProfile = async (req, res, returnOnly = false) => {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: "User not authenticated" });
    }

    let bio = "";
    let subjects = [];
    let studyTimes = [];
    let goals = "";
    let picture = "";

    // Parse multipart/form-data payload
    if (req.body.payload) {
      const payload = JSON.parse(req.body.payload || "{}");
      bio = payload.bio || "";
      subjects = payload.preferences?.subjects || [];
      studyTimes = payload.preferences?.studyTimes || [];
      goals = payload.preferences?.goals || "";
    }

    // Assign uploaded picture if present
    if (req.file) {
      picture = `/uploads/${req.file.filename}`;
    }

    // --- VALIDATION ---
    // const allowedSubjects = ["Math", "Computer", "History", "English", "Biology"];
    // const allowedStudyTimes = ["🌅 Morning", "☀️ Afternoon", "🌙 Evening"];

    // if (bio.length > 300) {
    //   return res.status(400).json({ message: "Bio must be under 300 characters." });
    // }
    // if (subjects.length && !subjects.every((s) => allowedSubjects.includes(s))) {
    //   return res.status(400).json({
    //     message: `Subjects must be one of: ${allowedSubjects.join(", ")}`,
    //   });
    // }
    // if (studyTimes.length && !studyTimes.every((t) => allowedStudyTimes.includes(t))) {
    //   return res.status(400).json({
    //     message: `Study times must be one of: ${allowedStudyTimes.join(", ")}`,
    //   });
    // }
    // --- END VALIDATION ---

    // Fetch user
    const user = await User.findById(req.user.id);
    if (!user) {
      if (returnOnly) return null;
      return res.status(404).json({ message: "User not found" });
    }

    // Update User document
    user.bio = bio;
    if (picture) user.picture = picture;
    

    await user.save();

    // Update Preferences document
    const prefs = await Preferences.findOneAndUpdate(
      { userId: req.user.id },
      { subjects, studyTimes, goals },
      { upsert: true, new: true }
    );

    const updatedUser = await User.findById(req.user.id).select("-password");
    if (returnOnly) return {user: updatedUser, preferences: prefs};

    return res.json({ message: "Profile updated successfully", user: updatedUser});
  } catch (err) {
    console.error("Update profile error:", err);
    return res.status(400).json({ message: "Failed to update profile", error: err.message });
  }
};




// Handle onboarding submission
const saveOnboarding = async (req, res) => {
  try {
    const { subjects, studyTimes, goals } = req.body;

    // Update preferences
    await Preferences.findOneAndUpdate(
      { userId: req.user.id },
      { subjects, studyTimes, goals },
      { upsert: true, new: true }
    );

    // Update user onboarding status
    await User.findByIdAndUpdate(req.user.id, {
      onboardingComplete: true,
    
  });

    res.json({ message: "Onboarding complete" });
  } catch (err) {
    console.error("Onboarding error:", err);
    res.status(500).json({ message: "Failed to save onboarding" });
  }
};

module.exports = { getProfile, updateProfile, saveOnboarding };
