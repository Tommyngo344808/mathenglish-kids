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
      `SELECT t.id, t.name, t.qualifications, u.email
       FROM teachers t
       JOIN users u ON t.id = u.id
       WHERE t.id = $1`,
      [req.user!.id]
    );

    if (result.rows.length === 0) {
      throw new AppError('Teacher not found', 404);
    }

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
    // Get total classes
    const classesResult = await query(
      `SELECT COUNT(*) as total_classes FROM classes WHERE teacher_id = $1 AND is_active = true`,
      [req.user!.id]
    );

    // Get total students across all classes
    const studentsResult = await query(
      `SELECT COUNT(DISTINCT cs.student_id) as total_students
       FROM class_students cs
       JOIN classes c ON cs.class_id = c.id
       WHERE c.teacher_id = $1 AND c.is_active = true`,
      [req.user!.id]
    );

    // Get active assignments
    const assignmentsResult = await query(
      `SELECT COUNT(*) as active_assignments 
       FROM assignments 
       WHERE teacher_id = $1 AND is_published = true AND due_date > CURRENT_TIMESTAMP`,
      [req.user!.id]
    );

    // Get recent classes
    const recentClassesResult = await query(
      `SELECT c.id, c.name, c.grade, COUNT(cs.student_id) as student_count
       FROM classes c
       LEFT JOIN class_students cs ON c.id = cs.class_id
       WHERE c.teacher_id = $1 AND c.is_active = true
       GROUP BY c.id
       ORDER BY c.created_at DESC
       LIMIT 5`,
      [req.user!.id]
    );

    res.json({
      success: true,
      data: {
        stats: {
          totalClasses: parseInt(classesResult.rows[0].total_classes),
          totalStudents: parseInt(studentsResult.rows[0].total_students),
          activeAssignments: parseInt(assignmentsResult.rows[0].active_assignments),
        },
        recentClasses: recentClassesResult.rows,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getAllStudents = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { grade, search } = req.query;
    let queryText = `
      SELECT s.id, s.name, s.username, s.grade, s.avatar, s.total_xp, s.level
      FROM students s
      JOIN users u ON s.id = u.id
      WHERE u.is_active = true
    `;
    const params: any[] = [];

    if (grade) {
      params.push(grade);
      queryText += ` AND s.grade = $${params.length}`;
    }

    if (search) {
      params.push(`%${search}%`);
      queryText += ` AND (s.name ILIKE $${params.length} OR s.username ILIKE $${params.length})`;
    }

    queryText += ' ORDER BY s.name ASC LIMIT 50';

    const result = await query(queryText, params);

    res.json({
      success: true,
      data: result.rows,
    });
  } catch (error) {
    next(error);
  }
};

export const getStudentDetails = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { studentId } = req.params;

    // Get student info
    const studentResult = await query(
      `SELECT s.id, s.name, s.username, s.grade, s.avatar, s.total_xp, s.level, s.streak
       FROM students s
       WHERE s.id = $1`,
      [studentId]
    );

    if (studentResult.rows.length === 0) {
      throw new AppError('Student not found', 404);
    }

    // Get progress stats
    const progressResult = await query(
      `SELECT 
         COUNT(*) FILTER (WHERE status = 'completed') as completed_lessons,
         COUNT(*) FILTER (WHERE status = 'in_progress') as in_progress_lessons,
         AVG(score) FILTER (WHERE status = 'completed') as avg_score
       FROM student_progress
       WHERE student_id = $1`,
      [studentId]
    );

    // Get recent activity
    const activityResult = await query(
      `SELECT sp.lesson_id, sp.score, sp.completed_at, l.title_en, l.title_vi
       FROM student_progress sp
       JOIN lessons l ON sp.lesson_id = l.id
       WHERE sp.student_id = $1 AND sp.status = 'completed'
       ORDER BY sp.completed_at DESC
       LIMIT 10`,
      [studentId]
    );

    res.json({
      success: true,
      data: {
        student: studentResult.rows[0],
        progress: progressResult.rows[0],
        recentActivity: activityResult.rows,
      },
    });
  } catch (error) {
    next(error);
  }
};
