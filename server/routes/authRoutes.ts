import { Router } from 'express';
import { googleAuth, getProfile } from '../controllers/authController';
import { authenticate } from '../middleware/auth';

const router = Router();

router.post('/google', googleAuth);
router.get('/profile', authenticate, getProfile);

export default router;
