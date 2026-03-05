import { Router } from 'express';
import { getApplications, createApplication, updateApplicationStatus } from '../controllers/applicationController';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

router.get('/', authenticate, getApplications);
router.post('/', authenticate, authorize(['Admin', 'Founder']), createApplication);
router.put('/:id/status', authenticate, authorize(['Admin']), updateApplicationStatus);

export default router;
