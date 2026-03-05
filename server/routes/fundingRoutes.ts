import { Router } from 'express';
import { createFunding, getFunding } from '../controllers/fundingController';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

router.post('/', authenticate, authorize(['Admin', 'Investor']), createFunding);
router.get('/', authenticate, getFunding);

export default router;
