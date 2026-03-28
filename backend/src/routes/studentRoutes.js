import express from 'express';
import { getStudents, getStudentProfile, createStudent, deleteStudent } from '../controllers/studentController.js';
import { verifyToken, requireRole } from '../middleware/auth.js';

const router = express.Router();

router.use(verifyToken);
router.get('/', requireRole(['ADMIN', 'TEACHER']), getStudents);
router.get('/:id', getStudentProfile); // ID is userId
router.post('/', requireRole(['ADMIN']), createStudent);
router.delete('/:id', requireRole(['ADMIN']), deleteStudent);

export default router;
