import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import * as lessonController from '../controllers/lesson.controller';

const router = Router();

router.use(authenticate);

// Get all grades
router.get('/grades', lessonController.getGrades);

// Get modules by grade
router.get('/grades/:gradeId/modules', lessonController.getModulesByGrade);

// Get lessons by module
router.get('/modules/:moduleId/lessons', lessonController.getLessonsByModule);

// Get lesson details with exercises
router.get('/:lessonId', lessonController.getLessonDetails);

// Get exercises for a lesson
router.get('/:lessonId/exercises', lessonController.getExercises);

export default router;
