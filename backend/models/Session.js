const mongoose = require("mongoose");

const sessionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true },
  subject: { type: String, required: true },
  description: String,
  start: { type: Date, required: true },
  end: { type: Date, required: true },
  tags: [String],
  completed: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model("Session", sessionSchema);
