import { Router } from 'express';
import { body } from 'express-validator';
import { authenticate, authorize } from '../middleware/auth';
import { validate } from '../middleware/validator';
import * as classController from '../controllers/class.controller';

const router = Router();

router.use(authenticate, authorize('TEACHER'));

// Get all classes for teacher
router.get('/', classController.getMyClasses);

// Create new class
router.post(
  '/',
  validate([
    body('name').trim().notEmpty().withMessage('Class name is required'),
    body('grade').isInt({ min: 1, max: 5 }).withMessage('Grade must be between 1 and 5'),
    body('schoolYear').optional().trim(),
  ]),
  classController.createClass
);

// Get class details
router.get('/:classId', classController.getClassDetails);

// Update class
router.patch(
  '/:classId',
  validate([
    body('name').optional().trim().notEmpty(),
    body('grade').optional().isInt({ min: 1, max: 5 }),
    body('schoolYear').optional().trim(),
  ]),
  classController.updateClass
);

// Delete class
router.delete('/:classId', classController.deleteClass);

// Add student to class
router.post(
  '/:classId/students',
  validate([
    body('studentId').isUUID().withMessage('Invalid student ID'),
  ]),
  classController.addStudent
);

// Remove student from class
router.delete('/:classId/students/:studentId', classController.removeStudent);

// Get class students
router.get('/:classId/students', classController.getClassStudents);

// Get class progress
router.get('/:classId/progress', classController.getClassProgress);

export default router;
