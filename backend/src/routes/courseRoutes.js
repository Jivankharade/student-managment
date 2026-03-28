import express from 'express';
import { getCourses, createCourse, addSubject } from '../controllers/courseController.js';
import { verifyToken, requireRole } from '../middleware/auth.js';

const router = express.Router();

router.use(verifyToken);
router.get('/', getCourses);
router.post('/', requireRole(['ADMIN']), createCourse);
router.post('/:courseId/subjects', requireRole(['ADMIN']), addSubject);

export default router;
