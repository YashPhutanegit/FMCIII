import { Router } from 'express';
import { createArticle, getArticles } from '../controllers/knowledgeController';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

router.post('/', authenticate, authorize(['Admin', 'Mentor']), createArticle);
router.get('/', authenticate, getArticles);

export default router;
