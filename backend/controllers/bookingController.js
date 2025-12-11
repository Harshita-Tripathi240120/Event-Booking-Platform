import asyncHandler from 'express-async-handler';
import Booking from '../models/bookingModel.js';
import Event from '../models/eventModel.js';
import qrcode from 'qrcode';
import mongoose from 'mongoose';

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private
const addBookingItems = asyncHandler(async (req, res) => {
  const { eventId, seatsBooked, amountPaid } = req.body;

  const event = await Event.findById(eventId);

  if (!event) {
    res.status(404);
    throw new Error('Event not found');
  }

  if (event.bookedSeats + seatsBooked > event.totalSeats) {
    res.status(400);
    throw new Error('Not enough seats available');
  }

  // Generate a unique string for the QR code
  // This string contains essential info for verification
  const qrData = JSON.stringify({
    bookingId: new mongoose.Types.ObjectId(), // Pre-generate ID or use createdBooking._id later (simplified here)
    userId: req.user._id,
    eventId: event._id,
    seats: seatsBooked,
    timestamp: new Date().toISOString()
  });

  // Generate QR Code as Data URL (base64 image)
  const ticketQR = await qrcode.toDataURL(qrData);

  const booking = await Booking.create({
    user: req.user._id,
    event: eventId,
    seatsBooked,
    amountPaid,
    ticketQR, // Save the base64 string
  });

  // Update event seats
  event.bookedSeats += seatsBooked;
  await event.save();

  res.status(201).json(booking);
});

// @desc    Get logged in user's bookings
// @route   GET /api/bookings/mybookings
// @access  Private
const getMyBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find({ user: req.user._id }).populate(
    'event',
    'title venue date image'
  );
  res.json(bookings);
});

export { addBookingItems, getMyBookings };