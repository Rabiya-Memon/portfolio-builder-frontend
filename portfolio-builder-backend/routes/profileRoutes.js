// routes/profileRoutes.js
const express = require('express');
const UserProfile = require('../models/UserProfile'); // Your profile model
const authMiddleware = require('../middleware/auth'); // JWT authentication middleware

const router = express.Router();

/**
 * @route   GET /profile
 * @desc    Get profile of the logged-in user
 * @access  Private
 */
router.get('/', authMiddleware, async (req, res) => {
  try {
    const profile = await UserProfile.findOne({ userId: req.user.id }).lean();

    if (!profile) {
      return res.status(404).json({ msg: 'Profile not found' });
    }

    res.json(profile);
  } catch (err) {
    console.error('Error fetching profile:', err);
    res.status(500).json({ msg: 'Server error' });
  }
});

/**
 * @route   POST /profile
 * @desc    Create or update user profile
 * @access  Private
 */
router.post('/', authMiddleware, async (req, res) => {
  const { name, email, skills, projects, github } = req.body;

  try {
    const profileFields = {
      userId: req.user.id,
      name,
      email,
      skills,
      projects,
      github,
    };

    let profile = await UserProfile.findOne({ userId: req.user.id });

    if (profile) {
      // Update existing profile
      profile = await UserProfile.findOneAndUpdate(
        { userId: req.user.id },
        { $set: profileFields },
        { new: true }
      );
      return res.json(profile);
    }

    // Create new profile
    profile = new UserProfile(profileFields);
    await profile.save();

    res.status(201).json(profile);
  } catch (err) {
    console.error('Error saving profile:', err);
    res.status(500).json({ msg: 'Server error' });
  }
});

/**
 * @route   DELETE /profile
 * @desc    Delete profile
 * @access  Private
 */
router.delete('/', authMiddleware, async (req, res) => {
  try {
    const deletedProfile = await UserProfile.findOneAndDelete({ userId: req.user.id });

    if (!deletedProfile) {
      return res.status(404).json({ msg: 'Profile not found' });
    }

    res.json({ msg: 'Profile deleted' });
  } catch (err) {
    console.error('Error deleting profile:', err);
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;

