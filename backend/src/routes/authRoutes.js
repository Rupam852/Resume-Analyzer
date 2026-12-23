import express from 'express';
import { login, register, getProfile, googleRedirect, googleCallback } from '../controllers/authController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';
import { registerLimiter, loginLimiter } from '../middleware/rateLimiter.js';

const router = express.Router();

router.post('/register', registerLimiter, register);
router.post('/login', loginLimiter, login);
router.get('/profile', authenticateToken, getProfile);

// Google OAuth routes
router.get('/google', googleRedirect);
router.get('/google/callback', googleCallback);

export default router;
