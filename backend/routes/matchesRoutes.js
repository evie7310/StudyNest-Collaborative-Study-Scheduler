const express = require("express");
const authenticate = require("../middleware/authenticate");
const { findMatches, findGroupSessionMatches } = require("../controllers/matchController");

const router = express.Router();

// Protected matchmaking route
router.get("/students", authenticate, findMatches);
router.get("/group-sessions", authenticate, findGroupSessionMatches);

module.exports = router;
