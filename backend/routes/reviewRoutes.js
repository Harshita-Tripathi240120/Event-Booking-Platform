import express from 'express';
const router = express.Router();
import { createReview, getEventReviews } from '../controllers/reviewController.js';
import { protect } from '../middleware/authMiddleware.js';

router.route('/').post(protect, createReview);
router.route('/:eventId').get(getEventReviews);

export default router;