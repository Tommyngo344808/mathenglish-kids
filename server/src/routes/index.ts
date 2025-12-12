import { Router } from 'express';
import authRoutes from './auth.routes';
import studentRoutes from './student.routes';
import teacherRoutes from './teacher.routes';
import lessonRoutes from './lesson.routes';
import progressRoutes from './progress.routes';
import classRoutes from './class.routes';
import assignmentRoutes from './assignment.routes';

const router = Router();

// Mount routes
router.use('/auth', authRoutes);
router.use('/students', studentRoutes);
router.use('/teachers', teacherRoutes);
router.use('/lessons', lessonRoutes);
router.use('/progress', progressRoutes);
router.use('/classes', classRoutes);
router.use('/assignments', assignmentRoutes);

export default router;
