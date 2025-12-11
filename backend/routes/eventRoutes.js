import express from 'express';
const router = express.Router();
import {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
} from '../controllers/eventController.js';
import { protect } from '../middleware/authMiddleware.js';
import { admin } from '../middleware/adminMiddleware.js';

// Public routes
router.route('/').get(getEvents);
router.route('/:id').get(getEventById);

// Admin-only routes
router.route('/').post(protect, admin, createEvent);
router.route('/:id').put(protect, admin, updateEvent);
router.route('/:id').delete(protect, admin, deleteEvent);

export default router;

