import prisma from '../utils/prisma.js';

export const getCourses = async (req, res, next) => {
  try {
    const courses = await prisma.course.findMany({
      include: { subjects: true, _count: { select: { students: true } } }
    });
    res.json(courses);
  } catch (error) {
    next(error);
  }
};

export const createCourse = async (req, res, next) => {
  try {
    const { name, description, duration } = req.body;
    const course = await prisma.course.create({
      data: { name, description, duration }
    });
    res.status(201).json(course);
  } catch (error) {
    next(error);
  }
};

export const addSubject = async (req, res, next) => {
  try {
    const { courseId } = req.params;
    const { name, code, facultyId } = req.body;
    
    const subject = await prisma.subject.create({
      data: {
        name,
        code,
        courseId: Number(courseId),
        facultyId: facultyId ? Number(facultyId) : null
      }
    });
    res.status(201).json(subject);
  } catch (error) {
    next(error);
  }
};
