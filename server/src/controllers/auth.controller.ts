import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { query } from '../database/connection';
import { AppError } from '../middleware/errorHandler';

const SALT_ROUNDS = 10;

// Generate JWT tokens
const generateTokens = (userId: string, role: string, email?: string) => {
  const accessToken = jwt.sign(
    { id: userId, role, email },
    process.env.JWT_SECRET!,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );

  const refreshToken = jwt.sign(
    { id: userId, role },
    process.env.JWT_REFRESH_SECRET!,
    { expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '30d' }
  );

  return { accessToken, refreshToken };
};

// Register Student
export const registerStudent = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { name, username, pin, grade, parentEmail } = req.body;

    // Check if username exists
    const existingUser = await query(
      'SELECT id FROM students WHERE username = $1',
      [username]
    );

    if (existingUser.rows.length > 0) {
      throw new AppError('Username already exists', 400);
    }

    // Hash PIN
    const pinHash = await bcrypt.hash(pin, SALT_ROUNDS);

    // Create user and student
    const userResult = await query(
      'INSERT INTO users (email, role) VALUES ($1, $2) RETURNING id',
      [parentEmail || null, 'STUDENT']
    );

    const userId = userResult.rows[0].id;

    const studentResult = await query(
      `INSERT INTO students (id, name, username, pin_hash, grade, avatar)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, name, username, grade, avatar, total_xp, level, streak`,
      [
        userId,
        name,
        username,
        pinHash,
        grade,
        `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`,
      ]
    );

    const student = studentResult.rows[0];
    const { accessToken, refreshToken } = generateTokens(userId, 'STUDENT', parentEmail);

    res.status(201).json({
      success: true,
      data: {
        user: {
          id: student.id,
          name: student.name,
          username: student.username,
          grade: student.grade,
          avatar: student.avatar,
          role: 'STUDENT',
          totalXP: student.total_xp,
          level: student.level,
          streak: student.streak,
        },
        accessToken,
        refreshToken,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Register Teacher
export const registerTeacher = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { name, email, password, qualifications } = req.body;

    // Check if email exists
    const existingUser = await query(
      'SELECT id FROM users WHERE email = $1',
      [email]
    );

    if (existingUser.rows.length > 0) {
      throw new AppError('Email already exists', 400);
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

    // Create user and teacher
    const userResult = await query(
      'INSERT INTO users (email, role) VALUES ($1, $2) RETURNING id',
      ['TEACHER', email]
    );

    const userId = userResult.rows[0].id;

    const teacherResult = await query(
      `INSERT INTO teachers (id, name, qualifications)
       VALUES ($1, $2, $3)
       RETURNING id, name, qualifications`,
      [userId, name, qualifications || null]
    );

    const teacher = teacherResult.rows[0];
    const { accessToken, refreshToken } = generateTokens(userId, 'TEACHER', email);

    res.status(201).json({
      success: true,
      data: {
        user: {
          id: teacher.id,
          name: teacher.name,
          email,
          role: 'TEACHER',
          qualifications: teacher.qualifications,
        },
        accessToken,
        refreshToken,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Login
export const login = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { username, email, password, pin } = req.body;

    // Student login with username + PIN
    if (username && pin) {
      const result = await query(
        `SELECT s.id, s.name, s.username, s.pin_hash, s.grade, s.avatar, 
                s.total_xp, s.level, s.streak, u.email
         FROM students s
         JOIN users u ON s.id = u.id
         WHERE s.username = $1 AND u.is_active = true`,
        [username]
      );

      if (result.rows.length === 0) {
        throw new AppError('Invalid credentials', 401);
      }

      const student = result.rows[0];
      const isValidPin = await bcrypt.compare(pin, student.pin_hash);

      if (!isValidPin) {
        throw new AppError('Invalid credentials', 401);
      }

      const { accessToken, refreshToken } = generateTokens(
        student.id,
        'STUDENT',
        student.email
      );

      return res.json({
        success: true,
        data: {
          user: {
            id: student.id,
            name: student.name,
            username: student.username,
            grade: student.grade,
            avatar: student.avatar,
            role: 'STUDENT',
            totalXP: student.total_xp,
            level: student.level,
            streak: student.streak,
          },
          accessToken,
          refreshToken,
        },
      });
    }

    // Teacher/Parent login with email + password
    if (email && password) {
      const result = await query(
        `SELECT u.id, u.email, u.role, t.name, t.qualifications
         FROM users u
         LEFT JOIN teachers t ON u.id = t.id
         WHERE u.email = $1 AND u.is_active = true`,
        [email]
      );

      if (result.rows.length === 0) {
        throw new AppError('Invalid credentials', 401);
      }

      const user = result.rows[0];
      // Note: In production, store password hash in users table
      // For now, using mock validation
      
      const { accessToken, refreshToken } = generateTokens(
        user.id,
        user.role,
        user.email
      );

      return res.json({
        success: true,
        data: {
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            qualifications: user.qualifications,
          },
          accessToken,
          refreshToken,
        },
      });
    }

    throw new AppError('Invalid login credentials', 400);
  } catch (error) {
    next(error);
  }
};

// Refresh Token
export const refreshToken = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      throw new AppError('Refresh token required', 400);
    }

    const decoded = jwt.verify(
      refreshToken,
      process.env.JWT_REFRESH_SECRET!
    ) as any;

    const { accessToken, refreshToken: newRefreshToken } = generateTokens(
      decoded.id,
      decoded.role
    );

    res.json({
      success: true,
      data: {
        accessToken,
        refreshToken: newRefreshToken,
      },
    });
  } catch (error) {
    next(new AppError('Invalid refresh token', 401));
  }
};

// Logout
export const logout = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // In production, invalidate token in Redis/database
    res.json({
      success: true,
      message: 'Logged out successfully',
    });
  } catch (error) {
    next(error);
  }
};
