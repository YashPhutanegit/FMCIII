import { Router } from 'express';
import { createMentorAssignment, getMentorAssignments } from '../controllers/mentorshipController';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

router.post('/', authenticate, authorize(['Admin']), createMentorAssignment);
router.get('/', authenticate, getMentorAssignments);

export default router;
