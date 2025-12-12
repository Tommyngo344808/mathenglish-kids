import { Request, Response, NextFunction } from 'express';
import { query } from '../database/connection';
import { AppError } from '../middleware/errorHandler';

export const getGrades = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await query(
      `SELECT id, level, title_en, title_vi, description, color
       FROM grades
       ORDER BY level ASC`
    );

    res.json({
      success: true,
      data: result.rows,
    });
  } catch (error) {
    next(error);
  }
};

export const getModulesByGrade = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { gradeId } = req.params;

    const result = await query(
      `SELECT id, title_en, title_vi, description_en, description_vi,
              order_num, type, theme_color, icon
       FROM modules
       WHERE grade_id = $1
       ORDER BY order_num ASC`,
      [gradeId]
    );

    res.json({
      success: true,
      data: result.rows,
    });
  } catch (error) {
    next(error);
  }
};

export const getLessonsByModule = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { moduleId } = req.params;

    const result = await query(
      `SELECT id, title_en, title_vi, description_en, description_vi,
              order_num, type, duration
       FROM lessons
       WHERE module_id = $1
       ORDER BY order_num ASC`,
      [moduleId]
    );

    res.json({
      success: true,
      data: result.rows,
    });
  } catch (error) {
    next(error);
  }
};

export const getLessonDetails = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { lessonId } = req.params;

    const lessonResult = await query(
      `SELECT l.id, l.title_en, l.title_vi, l.description_en, l.description_vi,
              l.order_num, l.type, l.duration, l.module_id,
              m.title_en as module_title_en, m.title_vi as module_title_vi
       FROM lessons l
       JOIN modules m ON l.module_id = m.id
       WHERE l.id = $1`,
      [lessonId]
    );

    if (lessonResult.rows.length === 0) {
      throw new AppError('Lesson not found', 404);
    }

    const exercisesResult = await query(
      `SELECT id, type, question_en, question_vi, answer, options,
              image, visual_model, xp, difficulty, order_num
       FROM exercises
       WHERE lesson_id = $1
       ORDER BY order_num ASC`,
      [lessonId]
    );

    res.json({
      success: true,
      data: {
        ...lessonResult.rows[0],
        exercises: exercisesResult.rows,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getExercises = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { lessonId } = req.params;

    const result = await query(
      `SELECT id, type, question_en, question_vi, answer, options,
              image, visual_model, xp, difficulty, order_num
       FROM exercises
       WHERE lesson_id = $1
       ORDER BY order_num ASC`,
      [lessonId]
    );

    res.json({
      success: true,
      data: result.rows,
    });
  } catch (error) {
    next(error);
  }
};
