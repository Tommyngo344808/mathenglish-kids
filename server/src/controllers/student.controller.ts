import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth';
import { query } from '../database/connection';
import { AppError } from '../middleware/errorHandler';

export const getProfile = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await query(
      `SELECT s.id, s.name, s.username, s.grade, s.avatar, s.total_xp, 
              s.level, s.streak, s.last_activity_date, u.email
       FROM students s
       JOIN users u ON s.id = u.id
       WHERE s.id = $1`,
      [req.user!.id]
    );

    if (result.rows.length === 0) {
      throw new AppError('Student not found', 404);
    }

    res.json({
      success: true,
      data: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
};

export const updateProfile = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { name, avatar } = req.body;
    const updates: string[] = [];
    const values: any[] = [];
    let paramCount = 1;

    if (name) {
      updates.push(`name = $${paramCount++}`);
      values.push(name);
    }

    if (avatar) {
      updates.push(`avatar = $${paramCount++}`);
      values.push(avatar);
    }

    if (updates.length === 0) {
      throw new AppError('No fields to update', 400);
    }

    values.push(req.user!.id);

    const result = await query(
      `UPDATE students SET ${updates.join(', ')}, updated_at = CURRENT_TIMESTAMP
       WHERE id = $${paramCount}
       RETURNING id, name, username, grade, avatar, total_xp, level, streak`,
      values
    );

    res.json({
      success: true,
      data: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
};

export const getDashboard = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    // Get student stats
    const studentResult = await query(
      `SELECT total_xp, level, streak FROM students WHERE id = $1`,
      [req.user!.id]
    );

    // Get completed lessons count
    const completedResult = await query(
      `SELECT COUNT(*) as completed_lessons FROM student_progress 
       WHERE student_id = $1 AND status = 'completed'`,
      [req.user!.id]
    );

    // Get recent activity
    const recentResult = await query(
      `SELECT sp.lesson_id, sp.score, sp.completed_at, l.title_en, l.title_vi
       FROM student_progress sp
       JOIN lessons l ON sp.lesson_id = l.id
       WHERE sp.student_id = $1 AND sp.status = 'completed'
       ORDER BY sp.completed_at DESC
       LIMIT 5`,
      [req.user!.id]
    );

    res.json({
      success: true,
      data: {
        stats: {
          ...studentResult.rows[0],
          completedLessons: parseInt(completedResult.rows[0].completed_lessons),
        },
        recentActivity: recentResult.rows,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getAchievements = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await query(
      `SELECT a.id, a.name_en, a.name_vi, a.description_en, a.description_vi,
              a.icon, a.xp_reward, sa.earned_at
       FROM student_achievements sa
       JOIN achievements a ON sa.achievement_id = a.id
       WHERE sa.student_id = $1
       ORDER BY sa.earned_at DESC`,
      [req.user!.id]
    );

    res.json({
      success: true,
      data: result.rows,
    });
  } catch (error) {
    next(error);
  }
};

export const getLeaderboard = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { period = 'all_time', limit = 10 } = req.query;

    const result = await query(
      `SELECT s.id, s.name, s.avatar, s.grade, l.rank, l.total_xp
       FROM leaderboard_entries l
       JOIN students s ON l.student_id = s.id
       WHERE l.period = $1
       ORDER BY l.rank ASC
       LIMIT $2`,
      [period, limit]
    );

    res.json({
      success: true,
      data: result.rows,
    });
  } catch (error) {
    next(error);
  }
};
