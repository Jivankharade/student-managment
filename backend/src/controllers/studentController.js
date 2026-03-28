import prisma from '../utils/prisma.js';
import bcrypt from 'bcryptjs';

export const getStudents = async (req, res, next) => {
  try {
    const students = await prisma.student.findMany({ include: { user: true, course: true } });
    res.json(students);
  } catch (error) {
    next(error);
  }
};

export const getStudentProfile = async (req, res, next) => {
  try {
    const { id } = req.params;
    const student = await prisma.student.findUnique({
      where: { userId: Number(id) },
      include: { user: true, course: true, attendance: true, fees: true }
    });
    if (!student) return res.status(404).json({ error: 'Student not found' });
    res.json(student);
  } catch (error) {
    next(error);
  }
};

export const createStudent = async (req, res, next) => {
  try {
    const { email, password, firstName, lastName, enrollmentNo, department, courseId } = req.body;
    
    // First create user
    const hashedPassword = await bcrypt.hash(password || 'password123', 10);
    const user = await prisma.user.create({
      data: { email, password: hashedPassword, role: 'STUDENT' }
    });

    const student = await prisma.student.create({
      data: {
        userId: user.id,
        firstName,
        lastName,
        enrollmentNo,
        department,
        courseId: courseId ? Number(courseId) : null
      }
    });
    
    res.status(201).json(student);
  } catch (error) {
    next(error);
  }
};

export const deleteStudent = async (req, res, next) => {
  try {
    const { id } = req.params;
    const student = await prisma.student.findUnique({ where: { id: Number(id) } });
    if (!student) return res.status(404).json({ error: 'Student not found' });
    
    // Deleting the user will cascade and delete the student profile due to onDelete: Cascade
    await prisma.user.delete({ where: { id: student.userId } });
    res.json({ message: 'Student deleted successfully' });
  } catch (error) {
    next(error);
  }
};
