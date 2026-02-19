import express from 'express';
import Team from '../models/Team.js';

const router = express.Router();

// @desc    Get all team members
// @route   GET /api/team
// @access  Public
router.get('/', async (req, res) => {
  try {
    const team = await Team.find({}).sort({ order: 1 });
    res.json(team);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

export default router;
