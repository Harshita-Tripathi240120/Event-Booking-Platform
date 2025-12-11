import express from 'express';
const router = express.Router();
import {
  loginUser,
  registerUser,
  logoutUser,
  toggleFavorite, 
  getFavorites, 
} from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';

router.post('/login', loginUser);
router.post('/register', registerUser);
router.post('/logout', logoutUser);
router.route('/favorites').get(protect, getFavorites);
router.route('/favorites/:eventId').put(protect, toggleFavorite);


export default router;

