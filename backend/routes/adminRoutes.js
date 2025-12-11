import express from 'express';
const router = express.Router();
import {
  getDashboardStats,
  getAllUsers,
  getAllBookings,
} from '../controllers/adminController.js';
import { protect } from '../middleware/authMiddleware.js';
import { admin } from '../middleware/adminMiddleware.js';

// Apply the 'protect' and 'admin' middleware to all routes in this file.
// This ensures only logged-in admins can access these endpoints.
router.use(protect, admin);

// Define the specific routes for admin actions
router.route('/stats').get(getDashboardStats);
router.route('/users').get(getAllUsers);
router.route('/bookings').get(getAllBookings);

export default router;

