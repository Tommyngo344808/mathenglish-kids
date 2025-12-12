import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth';
import { query } from '../database/connection';
import { AppError } from '../middleware/errorHandler';

export const createAssignment = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { classId, title, description, lessonIds, dueDate, totalPoints } = req.body;

    // Verify class belongs to teacher
    const classCheck = await query(
      'SELECT id FROM classes WHERE id = $1 AND teacher_id = $2',
      [classId, req.user!.id]
    );

    if (classCheck.rows.length === 0) {
      throw new AppError('Class not found', 404);
    }

    const result = await query(
      `INSERT INTO assignments (class_id, teacher_id, title, description, lesson_ids, due_date, total_points)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [classId, req.user!.id, title, description || null, lessonIds, dueDate || null, totalPoints || 100]
    );

    res.status(201).json({
      success: true,
      data: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
};

export const getTeacherAssignments = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await query(
      `SELECT a.*, c.name as class_name, c.grade,
              COUNT(asub.id) as total_submissions,
              COUNT(asub.id) FILTER (WHERE asub.status = 'submitted') as submitted_count
       FROM assignments a
       JOIN classes c ON a.class_id = c.id
       LEFT JOIN assignment_submissions asub ON a.id = asub.assignment_id
       WHERE a.teacher_id = $1
       GROUP BY a.id, c.name, c.grade
       ORDER BY a.created_at DESC`,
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

export const getAssignmentDetails = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { assignmentId } = req.params;

    const result = await query(
      `SELECT a.*, c.name as class_name, c.grade, t.name as teacher_name
       FROM assignments a
       JOIN classes c ON a.class_id = c.id
       JOIN teachers t ON a.teacher_id = t.id
       WHERE a.id = $1`,
      [assignmentId]
    );

    if (result.rows.length === 0) {
      throw new AppError('Assignment not found', 404);
    }

    res.json({
      success: true,
      data: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
};

export const updateAssignment = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { assignmentId } = req.params;
    const { title, description, dueDate, isPublished } = req.body;

    const updates: string[] = [];
    const values: any[] = [];
    let paramCount = 1;

    if (title) {
      updates.push(`title = $${paramCount++}`);
      values.push(title);
    }

    if (description !== undefined) {
      updates.push(`description = $${paramCount++}`);
      values.push(description);
    }

    if (dueDate !== undefined) {
      updates.push(`due_date = $${paramCount++}`);
      values.push(dueDate);
    }

    if (isPublished !== undefined) {
      updates.push(`is_published = $${paramCount++}`);
      values.push(isPublished);
    }

    if (updates.length === 0) {
      throw new AppError('No fields to update', 400);
    }

    values.push(assignmentId, req.user!.id);

    const result = await query(
      `UPDATE assignments 
       SET ${updates.join(', ')}, updated_at = CURRENT_TIMESTAMP
       WHERE id = $${paramCount} AND teacher_id = $${paramCount + 1}
       RETURNING *`,
      values
    );

    if (result.rows.length === 0) {
      throw new AppError('Assignment not found', 404);
    }

    res.json({
      success: true,
      data: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
};

export const deleteAssignment = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { assignmentId } = req.params;

    const result = await query(
      `DELETE FROM assignments WHERE id = $1 AND teacher_id = $2 RETURNING id`,
      [assignmentId, req.user!.id]
    );

    if (result.rows.length === 0) {
      throw new AppError('Assignment not found', 404);
    }

    res.json({
      success: true,
      message: 'Assignment deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const getSubmissions = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { assignmentId } = req.params;

    // Verify assignment belongs to teacher
    const assignmentCheck = await query(
      'SELECT id FROM assignments WHERE id = $1 AND teacher_id = $2',
      [assignmentId, req.user!.id]
    );

    if (assignmentCheck.rows.length === 0) {
      throw new AppError('Assignment not found', 404);
    }

    const result = await query(
      `SELECT asub.*, s.name as student_name, s.avatar
       FROM assignment_submissions asub
       JOIN students s ON asub.student_id = s.id
       WHERE asub.assignment_id = $1
       ORDER BY asub.submitted_at DESC`,
      [assignmentId]
    );

    res.json({
      success: true,
      data: result.rows,
    });
  } catch (error) {
    next(error);
  }
};

export const getMyAssignments = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await query(
      `SELECT a.*, c.name as class_name, t.name as teacher_name,
              asub.status as submission_status, asub.score, asub.submitted_at
       FROM assignments a
       JOIN classes c ON a.class_id = c.id
       JOIN teachers t ON a.teacher_id = t.id
       JOIN class_students cs ON c.id = cs.class_id
       LEFT JOIN assignment_submissions asub ON a.id = asub.assignment_id AND asub.student_id = $1
       WHERE cs.student_id = $1 AND a.is_published = true
       ORDER BY a.due_date ASC`,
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

export const submitAssignment = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { assignmentId } = req.params;

    // Verify student is in the class
    const classCheck = await query(
      `SELECT cs.class_id FROM class_students cs
       JOIN assignments a ON cs.class_id = a.class_id
       WHERE a.id = $1 AND cs.student_id = $2`,
      [assignmentId, req.user!.id]
    );

    if (classCheck.rows.length === 0) {
      throw new AppError('Assignment not found or not accessible', 404);
    }

    const result = await query(
      `INSERT INTO assignment_submissions (assignment_id, student_id, status, submitted_at)
       VALUES ($1, $2, 'submitted', CURRENT_TIMESTAMP)
       ON CONFLICT (assignment_id, student_id)
       DO UPDATE SET status = 'submitted', submitted_at = CURRENT_TIMESTAMP, updated_at = CURRENT_TIMESTAMP
       RETURNING *`,
      [assignmentId, req.user!.id]
    );

    res.json({
      success: true,
      data: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
};
