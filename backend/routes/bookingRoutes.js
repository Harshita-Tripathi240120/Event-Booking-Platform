import express from 'express';
const router = express.Router();
import {
  addBookingItems,
  getMyBookings,
} from '../controllers/bookingController.js';
import { protect } from '../middleware/authMiddleware.js';

// This line applies the 'protect' middleware to ALL routes in this file,
// ensuring a user must be logged in to access them.
router.use(protect);

// This route handles POST requests to /api/bookings/
// It is used to create a new booking.
router.route('/').post(addBookingItems);

// This is the key fix: This route handles GET requests to /api/bookings/mybookings
// It correctly points to the getMyBookings function.
router.route('/mybookings').get(getMyBookings);

export default router;

