import { Router } from 'express';
import { getStartups, createStartup, getStartupById, updateStartup } from '../controllers/startupController';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

router.get('/', authenticate, getStartups);
router.post('/', authenticate, authorize(['Admin', 'Founder']), createStartup);
router.get('/:id', authenticate, getStartupById);
router.put('/:id', authenticate, authorize(['Admin', 'Founder']), updateStartup);

export default router;
