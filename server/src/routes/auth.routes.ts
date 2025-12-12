import { Router } from 'express';
import { body } from 'express-validator';
import { validate } from '../middleware/validator';
import { authLimiter } from '../middleware/rateLimiter';
import * as authController from '../controllers/auth.controller';

const router = Router();

// Student Registration
router.post(
  '/register/student',
  authLimiter,
  validate([
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('username')
      .trim()
      .isLength({ min: 3 })
      .withMessage('Username must be at least 3 characters'),
    body('pin')
      .isLength({ min: 4 })
      .withMessage('PIN must be at least 4 characters'),
    body('grade')
      .isInt({ min: 1, max: 5 })
      .withMessage('Grade must be between 1 and 5'),
    body('parentEmail').optional().isEmail().withMessage('Invalid email'),
  ]),
  authController.registerStudent
);

// Teacher Registration
router.post(
  '/register/teacher',
  authLimiter,
  validate([
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Invalid email'),
    body('password')
      .isLength({ min: 8 })
      .withMessage('Password must be at least 8 characters'),
    body('qualifications').optional().trim(),
  ]),
  authController.registerTeacher
);

// Login
router.post(
  '/login',
  authLimiter,
  validate([
    body('username').optional().trim(),
    body('email').optional().isEmail(),
    body('password').optional(),
    body('pin').optional(),
  ]),
  authController.login
);

// Refresh Token
router.post('/refresh', authController.refreshToken);

// Logout
router.post('/logout', authController.logout);

export default router;
