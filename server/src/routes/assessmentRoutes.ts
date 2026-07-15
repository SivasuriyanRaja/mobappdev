import { Router } from 'express';
import { submitAssessment } from '../controllers/assessmentController';
import { protect, authorize } from '../middlewares/authMiddleware';

const router = Router();

router.post('/submit', protect, authorize('JOB_SEEKER'), submitAssessment);

export default router;
