import prisma from '../utils/prisma.js';

export const markAttendance = async (req, res, next) => {
  try {
    const { date, records } = req.body; 
    // records: [{ studentId: 1, status: 'PRESENT' }, ...]
    
    // Convert date string to Date object
    const attendanceDate = new Date(date);

    const results = [];
    for (const record of records) {
      const att = await prisma.attendance.upsert({
        where: {
          date_studentId: {
            date: attendanceDate,
            studentId: record.studentId
          }
        },
        update: { status: record.status },
        create: {
          date: attendanceDate,
          studentId: record.studentId,
          status: record.status
        }
      });
      results.push(att);
    }
    res.json(results);
  } catch (error) {
    next(error);
  }
};

export const getAttendance = async (req, res, next) => {
  try {
    const { date, studentId } = req.query;
    
    const where = {};
    if (date) where.date = new Date(date);
    if (studentId) where.studentId = Number(studentId);

    const attendance = await prisma.attendance.findMany({
      where,
      include: { student: true }
    });
    res.json(attendance);
  } catch (error) {
    next(error);
  }
};
