import asyncHandler from 'express-async-handler';
import User from '../models/userModel.js';
import generateToken from '../utils/generateToken.js';

// @desc    Auth user & get token
// @route   POST /api/users/login
// @access  Public
const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });

  if (user && (await user.matchPassword(password))) {
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      // Pass the token to the client
      token: generateToken(user._id),
    });
  } else {
    res.status(401);
    throw new Error('Invalid email or password');
  }
});

// @desc    Register a new user
// @route   POST /api/users
// @access  Public
const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  const userExists = await User.findOne({ email });

  if (userExists) {
    res.status(400);
    throw new Error('User already exists');
  }

  const user = await User.create({ name, email, password });

  if (user) {
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      token: generateToken(user._id),
    });
  } else {
    res.status(400);
    throw new Error('Invalid user data');
  }
});

// @desc    Logout user
// @route   POST /api/users/logout
// @access  Private
const logoutUser = (req, res) => {
  res.status(200).json({ message: 'Logged out successfully' });
};

// @desc    Toggle Favorite (Add/Remove from Wishlist)
// @route   PUT /api/users/favorites/:eventId
// @access  Private
const toggleFavorite = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  const eventId = req.params.eventId;

  // Initialize favorites array if it doesn't exist
  if (!user.favorites) {
      user.favorites = [];
  }

  // Check if event is already in favorites
  if (user.favorites.includes(eventId)) {
    // Remove it
    user.favorites = user.favorites.filter((id) => id.toString() !== eventId);
  } else {
    // Add it
    user.favorites.push(eventId);
  }

  await user.save();
  res.json(user.favorites);
});

// @desc    Get User Favorites
// @route   GET /api/users/favorites
// @access  Private
const getFavorites = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).populate('favorites');
  // Return the populated favorites array, or empty array if none
  res.json(user.favorites || []);
});

export { loginUser, registerUser, logoutUser, toggleFavorite, getFavorites };