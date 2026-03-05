import { Router } from 'express';
import { createScorecard, getScorecardById } from '../controllers/evaluationController';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

router.post('/', authenticate, authorize(['Admin', 'Judge']), createScorecard);
router.get('/:id', authenticate, getScorecardById);

export default router;
