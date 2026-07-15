import { Router } from 'express';
import { getJobMatchAnalysis } from '../controllers/aiController';
import { protect, authorize } from '../middlewares/authMiddleware';

const router = Router();

router.get('/match/:jobId', protect, authorize('JOB_SEEKER'), getJobMatchAnalysis);

export default router;
