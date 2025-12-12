import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth';
import * as studentController from '../controllers/student.controller';

const router = Router();

// All routes require authentication
router.use(authenticate);

// Get student profile
router.get('/profile', authorize('STUDENT'), studentController.getProfile);

// Update student profile
router.patch('/profile', authorize('STUDENT'), studentController.updateProfile);

// Get student dashboard stats
router.get('/dashboard', authorize('STUDENT'), studentController.getDashboard);

// Get student achievements
router.get('/achievements', authorize('STUDENT'), studentController.getAchievements);

// Get leaderboard
router.get('/leaderboard', studentController.getLeaderboard);

export default router;
