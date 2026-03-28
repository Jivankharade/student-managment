import prisma from '../utils/prisma.js';

export const getDashboardStats = async (req, res, next) => {
  try {
    const totalStudents = await prisma.student.count();
    const totalFaculty = await prisma.faculty.count();
    const totalCourses = await prisma.course.count();
    
    // Calculate total fees and collected fees
    const fees = await prisma.fee.findMany();
    const totalRevenue = fees.reduce((acc, fee) => acc + fee.amountTotal, 0);
    const collectedRevenue = fees.reduce((acc, fee) => acc + fee.amountPaid, 0);

    // Attendance stats (last 7 days present vs absent mock calculation)
    // We would normally group by date, but let's do a simple count for the chart
    const presentCount = await prisma.attendance.count({ where: { status: 'PRESENT' } });
    const absentCount = await prisma.attendance.count({ where: { status: 'ABSENT' } });

    res.json({
      totalStudents,
      totalFaculty,
      totalCourses,
      financials: {
        totalRevenue,
        collectedRevenue,
        pendingRevenue: totalRevenue - collectedRevenue
      },
      attendanceStats: {
        present: presentCount,
        absent: absentCount
      }
    });

  } catch (error) {
    next(error);
  }
};
