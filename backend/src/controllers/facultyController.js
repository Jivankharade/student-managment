import prisma from '../utils/prisma.js';
import bcrypt from 'bcryptjs';

export const getFaculty = async (req, res, next) => {
  try {
    const faculty = await prisma.faculty.findMany({ include: { user: true, subjects: true } });
    res.json(faculty);
  } catch (error) {
    next(error);
  }
};

export const createFaculty = async (req, res, next) => {
  try {
    const { email, password, firstName, lastName, employeeId, department } = req.body;
    
    // First create user
    const hashedPassword = await bcrypt.hash(password || 'password123', 10);
    const user = await prisma.user.create({
      data: { email, password: hashedPassword, role: 'TEACHER' }
    });

    const faculty = await prisma.faculty.create({
      data: {
        userId: user.id,
        firstName,
        lastName,
        employeeId,
        department
      }
    });
    
    res.status(201).json(faculty);
  } catch (error) {
    next(error);
  }
};

export const deleteFaculty = async (req, res, next) => {
  try {
    const { id } = req.params;
    const faculty = await prisma.faculty.findUnique({ where: { id: Number(id) } });
    if (!faculty) return res.status(404).json({ error: 'Faculty not found' });
    
    await prisma.user.delete({ where: { id: faculty.userId } });
    res.json({ message: 'Faculty deleted successfully' });
  } catch (error) {
    next(error);
  }
};
