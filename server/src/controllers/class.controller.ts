import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth';
import { query } from '../database/connection';
import { AppError } from '../middleware/errorHandler';

export const getMyClasses = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await query(
      `SELECT c.id, c.name, c.grade, c.school_year, c.is_active, c.created_at,
              COUNT(cs.student_id) as student_count
       FROM classes c
       LEFT JOIN class_students cs ON c.id = cs.class_id
       WHERE c.teacher_id = $1
       GROUP BY c.id
       ORDER BY c.created_at DESC`,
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

export const createClass = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { name, grade, schoolYear } = req.body;

    const result = await query(
      `INSERT INTO classes (teacher_id, name, grade, school_year)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [req.user!.id, name, grade, schoolYear || null]
    );

    res.status(201).json({
      success: true,
      data: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
};

export const getClassDetails = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { classId } = req.params;

    const classResult = await query(
      `SELECT c.*, COUNT(cs.student_id) as student_count
       FROM classes c
       LEFT JOIN class_students cs ON c.id = cs.class_id
       WHERE c.id = $1 AND c.teacher_id = $2
       GROUP BY c.id`,
      [classId, req.user!.id]
    );

    if (classResult.rows.length === 0) {
      throw new AppError('Class not found', 404);
    }

    res.json({
      success: true,
      data: classResult.rows[0],
    });
  } catch (error) {
    next(error);
  }
};

export const updateClass = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { classId } = req.params;
    const { name, grade, schoolYear, isActive } = req.body;

    const updates: string[] = [];
    const values: any[] = [];
    let paramCount = 1;

    if (name) {
      updates.push(`name = $${paramCount++}`);
      values.push(name);
    }

    if (grade) {
      updates.push(`grade = $${paramCount++}`);
      values.push(grade);
    }

    if (schoolYear !== undefined) {
      updates.push(`school_year = $${paramCount++}`);
      values.push(schoolYear);
    }

    if (isActive !== undefined) {
      updates.push(`is_active = $${paramCount++}`);
      values.push(isActive);
    }

    if (updates.length === 0) {
      throw new AppError('No fields to update', 400);
    }

    values.push(classId, req.user!.id);

    const result = await query(
      `UPDATE classes 
       SET ${updates.join(', ')}, updated_at = CURRENT_TIMESTAMP
       WHERE id = $${paramCount} AND teacher_id = $${paramCount + 1}
       RETURNING *`,
      values
    );

    if (result.rows.length === 0) {
      throw new AppError('Class not found', 404);
    }

    res.json({
      success: true,
      data: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
};

export const deleteClass = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { classId } = req.params;

    const result = await query(
      `DELETE FROM classes WHERE id = $1 AND teacher_id = $2 RETURNING id`,
      [classId, req.user!.id]
    );

    if (result.rows.length === 0) {
      throw new AppError('Class not found', 404);
    }

    res.json({
      success: true,
      message: 'Class deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const addStudent = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { classId } = req.params;
    const { studentId } = req.body;

    // Verify class belongs to teacher
    const classCheck = await query(
      'SELECT id FROM classes WHERE id = $1 AND teacher_id = $2',
      [classId, req.user!.id]
    );

    if (classCheck.rows.length === 0) {
      throw new AppError('Class not found', 404);
    }

    // Verify student exists
    const studentCheck = await query(
      'SELECT id FROM students WHERE id = $1',
      [studentId]
    );

    if (studentCheck.rows.length === 0) {
      throw new AppError('Student not found', 404);
    }

    // Add student to class
    await query(
      `INSERT INTO class_students (class_id, student_id)
       VALUES ($1, $2)
       ON CONFLICT (class_id, student_id) DO NOTHING`,
      [classId, studentId]
    );

    res.json({
      success: true,
      message: 'Student added to class successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const removeStudent = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { classId, studentId } = req.params;

    // Verify class belongs to teacher
    const classCheck = await query(
      'SELECT id FROM classes WHERE id = $1 AND teacher_id = $2',
      [classId, req.user!.id]
    );

    if (classCheck.rows.length === 0) {
      throw new AppError('Class not found', 404);
    }

    await query(
      'DELETE FROM class_students WHERE class_id = $1 AND student_id = $2',
      [classId, studentId]
    );

    res.json({
      success: true,
      message: 'Student removed from class successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const getClassStudents = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { classId } = req.params;

    // Verify class belongs to teacher
    const classCheck = await query(
      'SELECT id FROM classes WHERE id = $1 AND teacher_id = $2',
      [classId, req.user!.id]
    );

    if (classCheck.rows.length === 0) {
      throw new AppError('Class not found', 404);
    }

    const result = await query(
      `SELECT s.id, s.name, s.username, s.grade, s.avatar, s.total_xp, s.level, s.streak,
              cs.enrolled_at
       FROM class_students cs
       JOIN students s ON cs.student_id = s.id
       WHERE cs.class_id = $1
       ORDER BY s.name ASC`,
      [classId]
    );

    res.json({
      success: true,
      data: result.rows,
    });
  } catch (error) {
    next(error);
  }
};

export const getClassProgress = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { classId } = req.params;

    // Verify class belongs to teacher
    const classCheck = await query(
      'SELECT id FROM classes WHERE id = $1 AND teacher_id = $2',
      [classId, req.user!.id]
    );

    if (classCheck.rows.length === 0) {
      throw new AppError('Class not found', 404);
    }

    const result = await query(
      `SELECT s.id, s.name, s.avatar,
              COUNT(sp.id) FILTER (WHERE sp.status = 'completed') as completed_lessons,
              COUNT(sp.id) FILTER (WHERE sp.status = 'in_progress') as in_progress_lessons,
              AVG(sp.score) FILTER (WHERE sp.status = 'completed') as avg_score,
              s.total_xp, s.level, s.streak
       FROM class_students cs
       JOIN students s ON cs.student_id = s.id
       LEFT JOIN student_progress sp ON s.id = sp.student_id
       WHERE cs.class_id = $1
       GROUP BY s.id
       ORDER BY s.name ASC`,
      [classId]
    );

    res.json({
      success: true,
      data: result.rows,
    });
  } catch (error) {
    next(error);
  }
};
