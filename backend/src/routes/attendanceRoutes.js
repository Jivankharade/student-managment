import express from 'express';
import { markAttendance, getAttendance } from '../controllers/attendanceController.js';
import { verifyToken, requireRole } from '../middleware/auth.js';

const router = express.Router();

router.use(verifyToken);
router.post('/', requireRole(['ADMIN', 'TEACHER']), markAttendance);
router.get('/', getAttendance);

export default router;
