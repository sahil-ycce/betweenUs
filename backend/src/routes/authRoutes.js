import { Router } from 'express';
import { logout, me, spotifyCallback, spotifyLogin } from '../controllers/authController.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.get('/spotify/login', spotifyLogin);
router.get('/spotify/callback', spotifyCallback);
router.get('/me', requireAuth, me);
router.post('/logout', logout);

export default router;
