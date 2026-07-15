import { Router } from 'express';
import { getJobs, applyToJob, getMyApplications } from '../controllers/jobController';
import { protect, authorize } from '../middlewares/authMiddleware';

const router = Router();

// Job Seeker Routes
router.get('/', protect, getJobs);
router.post('/:id/apply', protect, authorize('JOB_SEEKER'), applyToJob);
router.get('/applications/my', protect, authorize('JOB_SEEKER'), getMyApplications);

export default router;
