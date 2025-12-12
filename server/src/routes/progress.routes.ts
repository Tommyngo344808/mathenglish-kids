import { Router } from 'express';
import { body } from 'express-validator';
import { authenticate, authorize } from '../middleware/auth';
import { validate } from '../middleware/validator';
import * as progressController from '../controllers/progress.controller';

const router = Router();

router.use(authenticate);

// Get student progress for a lesson
router.get('/lesson/:lessonId', authorize('STUDENT'), progressController.getLessonProgress);

// Start a lesson
router.post(
  '/lesson/:lessonId/start',
  authorize('STUDENT'),
  progressController.startLesson
);

// Submit exercise attempt
router.post(
  '/exercise/:exerciseId/attempt',
  authorize('STUDENT'),
  validate([
    body('answer').notEmpty().withMessage('Answer is required'),
    body('isCorrect').isBoolean().withMessage('isCorrect must be boolean'),
    body('timeSpent').isInt({ min: 0 }).withMessage('timeSpent must be positive integer'),
  ]),
  progressController.submitExerciseAttempt
);

// Complete a lesson
router.post(
  '/lesson/:lessonId/complete',
  authorize('STUDENT'),
  validate([
    body('score').isInt({ min: 0 }).withMessage('Score must be positive integer'),
    body('timeSpent').isInt({ min: 0 }).withMessage('timeSpent must be positive integer'),
  ]),
  progressController.completeLesson
);

// Get all progress for student
router.get('/my-progress', authorize('STUDENT'), progressController.getMyProgress);

export default router;
