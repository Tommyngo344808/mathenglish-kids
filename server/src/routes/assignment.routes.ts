import { Router } from 'express';
import { body } from 'express-validator';
import { authenticate, authorize } from '../middleware/auth';
import { validate } from '../middleware/validator';
import * as assignmentController from '../controllers/assignment.controller';

const router = Router();

router.use(authenticate);

// Teacher routes
router.post(
  '/',
  authorize('TEACHER'),
  validate([
    body('classId').isUUID().withMessage('Invalid class ID'),
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('description').optional().trim(),
    body('lessonIds').isArray().withMessage('Lesson IDs must be an array'),
    body('dueDate').optional().isISO8601().withMessage('Invalid due date'),
    body('totalPoints').optional().isInt({ min: 0 }),
  ]),
  assignmentController.createAssignment
);

router.get('/teacher', authorize('TEACHER'), assignmentController.getTeacherAssignments);
router.get('/:assignmentId', assignmentController.getAssignmentDetails);
router.patch('/:assignmentId', authorize('TEACHER'), assignmentController.updateAssignment);
router.delete('/:assignmentId', authorize('TEACHER'), assignmentController.deleteAssignment);
router.get('/:assignmentId/submissions', authorize('TEACHER'), assignmentController.getSubmissions);

// Student routes
router.get('/student/my-assignments', authorize('STUDENT'), assignmentController.getMyAssignments);
router.post('/:assignmentId/submit', authorize('STUDENT'), assignmentController.submitAssignment);

export default router;
