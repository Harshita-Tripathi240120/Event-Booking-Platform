import asyncHandler from 'express-async-handler';
import User from '../models/userModel.js';
import Event from '../models/eventModel.js';
import Booking from '../models/bookingModel.js';

// @desc    Get admin dashboard stats
// @route   GET /api/admin/stats
// @access  Private/Admin
const getDashboardStats = asyncHandler(async (req, res) => {
  // 1. Basic Counts
  const usersCount = await User.countDocuments({});
  const eventsCount = await Event.countDocuments({});
  const bookingsCount = await Booking.countDocuments({});

  // 2. Total Revenue
  const totalRevenueResult = await Booking.aggregate([
    { $group: { _id: null, total: { $sum: '$amountPaid' } } },
  ]);
  const totalRevenue = totalRevenueResult.length > 0 ? totalRevenueResult[0].total : 0;

  // 3. Chart Data: Bookings per Day (Last 7 Days)
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

  const bookingsPerDay = await Booking.aggregate([
    { 
      $match: { 
        createdAt: { $gte: sevenDaysAgo } 
      } 
    },
    {
      $group: {
        // Group by date (YYYY-MM-DD)
        _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
        bookings: { $sum: 1 },
        revenue: { $sum: "$amountPaid" }
      }
    },
    { $sort: { _id: 1 } } // Sort by date ascending
  ]);

  // 4. Chart Data: Revenue by Category
  // We need to look up the event details for each booking to get the category
  const revenueByCategory = await Booking.aggregate([
    {
      $lookup: {
        from: 'events', // The name of the Event collection in MongoDB
        localField: 'event',
        foreignField: '_id',
        as: 'eventDetails'
      }
    },
    { $unwind: '$eventDetails' },
    {
      $group: {
        _id: '$eventDetails.category',
        revenue: { $sum: '$amountPaid' }
      }
    }
  ]);

  res.json({
    users: usersCount,
    events: eventsCount,
    bookings: bookingsCount,
    totalRevenue,
    bookingsChart: bookingsPerDay,
    categoryChart: revenueByCategory
  });
});

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find({}).select('-password');
  res.json(users);
});

// @desc    Get all bookings
// @route   GET /api/admin/bookings
// @access  Private/Admin
const getAllBookings = asyncHandler(async (req, res) => {
    const bookings = await Booking.find({}).populate('user', 'name email').populate('event', 'title');
    res.json(bookings);
});

export { getDashboardStats, getAllUsers, getAllBookings };