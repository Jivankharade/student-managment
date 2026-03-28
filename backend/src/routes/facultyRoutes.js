import express from 'express';
import { getFaculty, createFaculty, deleteFaculty } from '../controllers/facultyController.js';
import { verifyToken, requireRole } from '../middleware/auth.js';

const router = express.Router();

router.use(verifyToken);
router.get('/', getFaculty);
router.post('/', requireRole(['ADMIN']), createFaculty);
router.delete('/:id', requireRole(['ADMIN']), deleteFaculty);

export default router;
