import asyncHandler from 'express-async-handler';
import Event from '../models/eventModel.js';

// @desc    Fetch all events
// @route   GET /api/events
// @access  Public
const getEvents = asyncHandler(async (req, res) => {
  const events = await Event.find({});
  res.json(events);
});

// @desc    Fetch single event
// @route   GET /api/events/:id
// @access  Public
const getEventById = asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id);

  if (event) {
    res.json(event);
  } else {
    res.status(404);
    throw new Error('Event not found');
  }
});

// @desc    Create an event
// @route   POST /api/events
// @access  Private/Admin
const createEvent = asyncHandler(async (req, res) => {
  // Destructure all fields from the request body, including the new image field
  const { title, description, category, image, venue, date, time, price, totalSeats } = req.body;

  const event = new Event({
    title,
    description,
    category,
    image, // Add the image URL to the new event object
    venue,
    date,
    time,
    price,
    totalSeats,
    createdBy: req.user._id, // Link the event to the logged-in admin
  });

  const createdEvent = await event.save();
  res.status(201).json(createdEvent);
});

// @desc    Update an event
// @route   PUT /api/events/:id
// @access  Private/Admin
const updateEvent = asyncHandler(async (req, res) => {
  const { title, description, category, image, venue, date, time, price, totalSeats } = req.body;

  const event = await Event.findById(req.params.id);

  if (event) {
    event.title = title;
    event.description = description;
    event.category = category;
    event.image = image; // Update the image field
    event.venue = venue;
    event.date = date;
    event.time = time;
    event.price = price;
    event.totalSeats = totalSeats;

    const updatedEvent = await event.save();
    res.json(updatedEvent);
  } else {
    res.status(404);
    throw new Error('Event not found');
  }
});

// @desc    Delete an event
// @route   DELETE /api/events/:id
// @access  Private/Admin
const deleteEvent = asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id);

  if (event) {
    await event.deleteOne();
    res.json({ message: 'Event removed' });
  } else {
    res.status(404);
    throw new Error('Event not found');
  }
});


export {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
};

