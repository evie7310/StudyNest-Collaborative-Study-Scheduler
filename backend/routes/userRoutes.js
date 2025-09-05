const express = require("express");
const path = require("path");
const multer = require("multer");
const { getProfile, updateProfile } = require("../controllers/userController");
const authenticate = require("../middleware/authenticate");

const router = express.Router();

// Allowed subjects and study times

// Multer setup for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => {
    cb(null, req.user.id + "-" + Date.now() + path.extname(file.originalname));
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif/;
  const extName = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimeType = allowedTypes.test(file.mimetype);
  if (extName && mimeType) cb(null, true);
  else cb(new Error("Only images are allowed"));
};

const upload = multer({ storage, fileFilter });

// GET logged-in user's profile
router.get("/me", authenticate, getProfile);


// PUT update profile with optional picture upload
router.put("/me", authenticate, upload.single("picture"), async (req, res) => {
  try {
    
   await updateProfile(req, res, false); 
  } catch (err) {
    console.error("Profile update error:", err);
    res.status(500).json({ message: "Failed to update profile", error: err.message });
  }
});

module.exports = router;
