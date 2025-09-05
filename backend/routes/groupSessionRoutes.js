const express = require('express');
const router = express.Router();
const GroupSession = require('../models/GroupSession');
const User = require('../models/User');
const authenticate = require('../middleware/authenticate');
const Notification = require("../models/Notification");

// ✅ Create group session with RSVP object structure
router.post('/', async (req, res) => {
  try {
    const { title, subject, start, end, createdBy, participants = [] } = req.body;

    if (!title || !start || !end || !createdBy) {
      return res.status(400).json({ message: 'Missing required fields for group session' }); 
    }

    console.log("📥 Incoming participants from frontend:", participants);

    // Case-insensitive exact match on user names
    const users = await User.find({
      name: { $in: participants.map(name => new RegExp(`^${name.trim()}$`, 'i')) }
    });

    console.log("✅ Matched users from DB:", users.map(u => u.name));

    const participantData = users.map((user) => ({
      userId: user._id,
      status: 'pending',
    }));

    // Ensure creator is added as accepted participant
    if (!participantData.find(p => p.userId.toString() === createdBy)) {
      participantData.push({
        userId: createdBy,
        status: 'accepted',
      });
    }

    const session = new GroupSession({
      title,
      subject,
      start,
      end,
      createdBy,
      participants: participantData,
    });

    const saved = await session.save();

    for (const user of users) {
      if (user._id.toString() !== createdBy) { // don’t notify the host
        await Notification.create({
          userId: user._id,
          type: "invite",
          message: `📅 You’ve been invited to the group session "${title}"`,
        });
      }
    }


    res.status(201).json(saved);
  } catch (err) {
    console.error('Error creating group session:', err);
    res.status(500).json({ message: 'Could not create group session', error: err.message });
  }
});

// ✅ Get sessions where user is creator or participant
router.get('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    const sessions = await GroupSession.find({
      $or: [
        { createdBy: userId },
        { 'participants.userId': userId },
      ],
    })
      .populate('createdBy', 'name email')
      .populate('participants.userId', 'name email');

    res.json(sessions);
  } catch (err) {
    res.status(500).json({ message: 'Could not fetch group sessions', error: err.message });
  }
});

// ✅ RSVP to group session - updated with validation
router.patch('/rsvp/:sessionId', authenticate, async (req, res) => {
  const { sessionId } = req.params;
  const { status } = req.body;  // expected "accepted" or "declined"
  const userId = req.user.id;

  const validStatuses = ['accepted', 'declined'];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ 
      message: `Invalid RSVP status. Expected 'accepted' or 'declined', but got '${status}'`, 
    });
  }

  try {
    const session = await GroupSession.findById(sessionId);
    if (!session) return res.status(404).json({ message: 'Session not found' });

    const participant = session.participants.find((p) => {
      if (!p.userId) return false; // skip if no userId
      const id = typeof p.userId === 'string' ? p.userId : p.userId.toString();
      return id === userId;
    });

    if (!participant) {
      return res.status(403).json({ message: 'You are not a participant of this session' });
    }

    participant.status = status;
    await session.save();

    if (session.createdBy._id.toString() !== userId) {
      await Notification.create({
        userId: session.createdBy._id,
        type: "rsvp",
        message: `✅ ${req.user.name} has ${status} your session "${session.title}"`,
      });
    }

    res.json({ message: `RSVP ${status}`, session });
  } catch (err) {
    res.status(500).json({ message: 'Error updating RSVP', error: err.message });
  }
});

// ✅ Update session status (optional utility)
router.patch('/status/:sessionId', async (req, res) => {
  try {
    const { status } = req.body;
    const allowedStatuses = ['scheduled', 'completed', 'cancelled'];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status value' });
    }

    const session = await GroupSession.findByIdAndUpdate(
      req.params.sessionId,
      { status },
      { new: true }
    );

    if (!session) return res.status(404).json({ message: 'Group session not found' });

    // ✅ Check for completed course
    if (status === 'completed' && session.courseId) {
      const courseSessions = await GroupSession.find({ courseId: session.courseId });
      const allCompleted = courseSessions.every(s => s.status === 'completed');

      if (allCompleted) {
        const user = await User.findById(session.createdBy);
        if (user) {
          user.completedCourses = (user.completedCourses || 0) + 1;
          await user.save();
        }
      }
    }

    res.json(session);
  } catch (err) {
    res.status(500).json({ message: 'Could not update status', error: err.message });
  }
});


// ✅ Update group session (e.g., for drag-and-drop changes)
router.put('/:sessionId', async (req, res) => {
  try {
    const { sessionId } = req.params;

    // Apply only the fields you want to allow updates for
    const updated = await GroupSession.findByIdAndUpdate(
      sessionId,
      req.body,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: 'Group session not found' });
    }

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Could not update group session', error: err.message });
  }
});

// ✅ Delete group session
router.delete('/:sessionId', async (req, res) => {
  try {
    const deleted = await GroupSession.findByIdAndDelete(req.params.sessionId)
      .populate('participants.userId', 'name email')  // populate participant info
      .populate('createdBy', 'name');                // populate creator info

    if (!deleted) return res.status(404).json({ message: 'Session not found' });

    // Notify participants (except the host)
    if (deleted.participants && deleted.participants.length > 0) {
      const notifications = deleted.participants
        .filter(p => p.userId && p.userId._id.toString() !== deleted.createdBy._id.toString())
        .map(p => ({
          userId: p.userId._id,
          type: 'cancellation',
          message: `❌ The group session "${deleted.title}" was cancelled by ${deleted.createdBy.name}`,
        }));

      if (notifications.length > 0) {
        await Notification.insertMany(notifications);
      }
    }

    res.json({ message: 'Group session deleted and participants notified' });
  } catch (err) {
    res.status(500).json({ message: 'Could not delete session', error: err.message });
  }
});



module.exports = router;
