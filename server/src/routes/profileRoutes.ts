import { Router } from 'express';
import { getProfile } from '../controllers/profileController';
import { protect } from '../middlewares/authMiddleware';

const router = Router();

router.get('/', protect, getProfile);

export default router;
