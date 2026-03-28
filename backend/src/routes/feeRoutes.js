import express from 'express';
import { getFees, payFee } from '../controllers/feeController.js';
import { verifyToken, requireRole } from '../middleware/auth.js';

const router = express.Router();

router.use(verifyToken);
router.get('/', getFees);
router.post('/:id/pay', requireRole(['ADMIN', 'STUDENT']), payFee);

export default router;
