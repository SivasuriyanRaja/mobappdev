import { Router } from 'express';
import { generateAssessment, submitAssessment } from '../controllers/assessmentController';
import { protect, authorize } from '../middlewares/authMiddleware';

const router = Router();

router.post('/generate', generateAssessment);
router.post('/submit', protect, authorize('JOB_SEEKER'), submitAssessment);

export default router;

