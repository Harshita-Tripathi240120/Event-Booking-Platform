import asyncHandler from 'express-async-handler';
import Review from '../models/reviewModel.js';
import Booking from '../models/bookingModel.js';

// @desc    Create a new review
// @route   POST /api/reviews
// @access  Private
const createReview = asyncHandler(async (req, res) => {
  const { rating, comment, eventId } = req.body;

  // 1. Check if user actually booked this event (Verified Reviews)
  const booking = await Booking.findOne({ user: req.user._id, event: eventId });
  if (!booking) {
    res.status(400);
    throw new Error('You must book and attend the event to review it.');
  }

  // 2. Check if user already reviewed
  const alreadyReviewed = await Review.findOne({ user: req.user._id, event: eventId });
  if (alreadyReviewed) {
    res.status(400);
    throw new Error('You have already reviewed this event');
  }

  const review = await Review.create({
    user: req.user._id,
    event: eventId,
    rating,
    comment,
  });

  res.status(201).json(review);
});

// @desc    Get reviews for an event
// @route   GET /api/reviews/:eventId
// @access  Public
const getEventReviews = asyncHandler(async (req, res) => {
  const reviews = await Review.find({ event: req.params.eventId }).populate('user', 'name');
  res.json(reviews);
});

export { createReview, getEventReviews };