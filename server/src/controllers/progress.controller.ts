import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth';
import { query, getClient } from '../database/connection';
import { AppError } from '../middleware/errorHandler';

export const getLessonProgress = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { lessonId } = req.params;

    const result = await query(
      `SELECT * FROM student_progress 
       WHERE student_id = $1 AND lesson_id = $2`,
      [req.user!.id, lessonId]
    );

    res.json({
      success: true,
      data: result.rows[0] || null,
    });
  } catch (error) {
    next(error);
  }
};

export const startLesson = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { lessonId } = req.params;

    // Check if lesson exists
    const lessonCheck = await query(
      'SELECT id FROM lessons WHERE id = $1',
      [lessonId]
    );

    if (lessonCheck.rows.length === 0) {
      throw new AppError('Lesson not found', 404);
    }

    // Upsert progress
    const result = await query(
      `INSERT INTO student_progress (student_id, lesson_id, status)
       VALUES ($1, $2, 'in_progress')
       ON CONFLICT (student_id, lesson_id)
       DO UPDATE SET status = 'in_progress', updated_at = CURRENT_TIMESTAMP
       RETURNING *`,
      [req.user!.id, lessonId]
    );

    res.json({
      success: true,
      data: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
};

export const submitExerciseAttempt = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { exerciseId } = req.params;
    const { answer, isCorrect, timeSpent } = req.body;

    // Check if exercise exists
    const exerciseCheck = await query(
      'SELECT id, xp FROM exercises WHERE id = $1',
      [exerciseId]
    );

    if (exerciseCheck.rows.length === 0) {
      throw new AppError('Exercise not found', 404);
    }

    const exercise = exerciseCheck.rows[0];

    const client = await getClient();

    try {
      await client.query('BEGIN');

      // Record attempt
      const attemptResult = await client.query(
        `INSERT INTO exercise_attempts (student_id, exercise_id, answer, is_correct, time_spent)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING *`,
        [req.user!.id, exerciseId, JSON.stringify(answer), isCorrect, timeSpent]
      );

      // Update student XP if correct
      if (isCorrect) {
        await client.query(
          `UPDATE students 
           SET total_xp = total_xp + $1,
               level = FLOOR((total_xp + $1) / 100) + 1,
               updated_at = CURRENT_TIMESTAMP
           WHERE id = $2`,
          [exercise.xp, req.user!.id]
        );
      }

      await client.query('COMMIT');

      res.json({
        success: true,
        data: {
          attempt: attemptResult.rows[0],
          xpEarned: isCorrect ? exercise.xp : 0,
        },
      });
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  } catch (error) {
    next(error);
  }
};

export const completeLesson = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { lessonId } = req.params;
    const { score, timeSpent } = req.body;

    // Get lesson max score
    const lessonResult = await query(
      `SELECT SUM(xp) as max_score FROM exercises WHERE lesson_id = $1`,
      [lessonId]
    );

    const maxScore = parseInt(lessonResult.rows[0].max_score || '0');

    const client = await getClient();

    try {
      await client.query('BEGIN');

      // Update progress
      const progressResult = await client.query(
        `INSERT INTO student_progress (student_id, lesson_id, status, score, max_score, time_spent, completed_at)
         VALUES ($1, $2, 'completed', $3, $4, $5, CURRENT_TIMESTAMP)
         ON CONFLICT (student_id, lesson_id)
         DO UPDATE SET 
           status = 'completed',
           score = GREATEST(student_progress.score, $3),
           max_score = $4,
           time_spent = student_progress.time_spent + $5,
           attempts = student_progress.attempts + 1,
           completed_at = CURRENT_TIMESTAMP,
           updated_at = CURRENT_TIMESTAMP
         RETURNING *`,
        [req.user!.id, lessonId, score, maxScore, timeSpent]
      );

      // Update streak
      await client.query(
        `UPDATE students 
         SET last_activity_date = CURRENT_DATE,
             streak = CASE 
               WHEN last_activity_date = CURRENT_DATE - INTERVAL '1 day' THEN streak + 1
               WHEN last_activity_date = CURRENT_DATE THEN streak
               ELSE 1
             END,
             updated_at = CURRENT_TIMESTAMP
         WHERE id = $1`,
        [req.user!.id]
      );

      await client.query('COMMIT');

      res.json({
        success: true,
        data: progressResult.rows[0],
      });
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  } catch (error) {
    next(error);
  }
};

export const getMyProgress = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await query(
      `SELECT sp.*, l.title_en, l.title_vi, l.type, m.title_en as module_title_en
       FROM student_progress sp
       JOIN lessons l ON sp.lesson_id = l.id
       JOIN modules m ON l.module_id = m.id
       WHERE sp.student_id = $1
       ORDER BY sp.updated_at DESC`,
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
