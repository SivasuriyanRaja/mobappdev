import { Router } from 'express';
import { setupCompany, postJob, getDashboardData } from '../controllers/hrController';
import { protect, authorize } from '../middlewares/authMiddleware';

const router = Router();

router.post('/company', protect, authorize('HR', 'ADMIN'), setupCompany);
router.post('/jobs', protect, authorize('HR', 'ADMIN'), postJob);
router.get('/dashboard', protect, authorize('HR', 'ADMIN'), getDashboardData);

export default router;
