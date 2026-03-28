import express from 'express';
import { getDashboardStats } from '../controllers/dashboardController.js';
import { verifyToken, requireRole } from '../middleware/auth.js';

const router = express.Router();

router.use(verifyToken);
router.get('/stats', requireRole(['ADMIN']), getDashboardStats);

export default router;
