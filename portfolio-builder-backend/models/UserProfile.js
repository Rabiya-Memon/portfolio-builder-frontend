// models/UserProfile.js
const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  link: { type: String, required: true },
});

const UserProfileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  skills: { type: [String], default: [] },
  projects: { type: [ProjectSchema], default: [] },
  github: { type: String, required: true },
});

module.exports = mongoose.model('UserProfile', UserProfileSchema);
