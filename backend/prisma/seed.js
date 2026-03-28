import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding Database...');

  // 1. Clear existing data (in correct order to prevent foreign key issues)
  await prisma.fee.deleteMany();
  await prisma.attendance.deleteMany();
  await prisma.subject.deleteMany();
  await prisma.student.deleteMany();
  await prisma.faculty.deleteMany();
  await prisma.course.deleteMany();
  await prisma.user.deleteMany();

  // 2. Create Admin User
  const adminPassword = await bcrypt.hash('admin123', 10);
  await prisma.user.create({
    data: { email: 'admin@college.edu', password: adminPassword, role: 'ADMIN' }
  });

  // 3. Create a Course
  const course = await prisma.course.create({
    data: { name: 'Computer Science', description: 'B.Tech in CS', duration: 4 }
  });

  // 4. Create Users for Faculty and Student
  const facPassword = await bcrypt.hash('faculty123', 10);
  const stuPassword = await bcrypt.hash('student123', 10);

  const teacherUser = await prisma.user.create({
    data: { email: 'teacher@college.edu', password: facPassword, role: 'TEACHER' }
  });
  
  const studentUser = await prisma.user.create({
    data: { email: 'student@college.edu', password: stuPassword, role: 'STUDENT' }
  });

  // 5. Create Faculty Profile
  const faculty = await prisma.faculty.create({
    data: {
      userId: teacherUser.id,
      firstName: 'Ravi',
      lastName: 'Kumar',
      employeeId: 'EMP1001',
      department: 'Computer Science'
    }
  });

  // 6. Create Subject
  await prisma.subject.create({
    data: {
      name: 'Data Structures',
      code: 'CS201',
      courseId: course.id,
      facultyId: faculty.id
    }
  });

  // 7. Create Student Profile
  const student = await prisma.student.create({
    data: {
      userId: studentUser.id,
      firstName: 'Priya',
      lastName: 'Sharma',
      enrollmentNo: 'ENR2001',
      department: 'Computer Science',
      courseId: course.id,
      dateOfBirth: new Date('2000-01-01')
    }
  });

  // 8. Create Student Fees
  await prisma.fee.create({
    data: {
      studentId: student.id,
      amountTotal: 50000,
      amountPaid: 20000,
      dueDate: new Date('2024-12-01'),
      status: 'PARTIAL'
    }
  });

  // 9. Create Attendance Mock Data
  await prisma.attendance.create({
    data: {
      date: new Date(),
      status: 'PRESENT',
      studentId: student.id
    }
  });

  console.log('Seeding Complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
