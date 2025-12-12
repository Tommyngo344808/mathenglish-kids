import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth';
import * as teacherController from '../controllers/teacher.controller';

const router = Router();

router.use(authenticate, authorize('TEACHER'));

// Get teacher profile
router.get('/profile', teacherController.getProfile);

// Get teacher dashboard stats
router.get('/dashboard', teacherController.getDashboard);

// Get all students (for adding to class)
router.get('/students', teacherController.getAllStudents);

// Get student details
router.get('/students/:studentId', teacherController.getStudentDetails);

export default router;
