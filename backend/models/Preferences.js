const mongoose = require("mongoose");

const preferenceSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    subjects: [{ type: String, default: [] }],
    studyTimes: [{ type: String, default: [] }],
    goals: { type: String, default: "" }, // added goals for onboarding
  },
  { timestamps: true }
);

module.exports = mongoose.model("Preferences", preferenceSchema);
