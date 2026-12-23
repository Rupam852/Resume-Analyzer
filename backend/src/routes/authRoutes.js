import express from 'express';
import { getProfile, googleRedirect, googleCallback } from '../controllers/authController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';
import { oauthLimiter } from '../middleware/rateLimiter.js';

const router = express.Router();

router.get('/profile', authenticateToken, getProfile);

// Google OAuth routes (Google-only authentication)
router.get('/google', oauthLimiter, googleRedirect);
router.get('/google/callback', googleCallback);

export default router;
