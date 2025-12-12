# LMS Backend API

Backend API cho hệ thống Learning Management System (LMS) - Math & English Learning Platform.

## 🚀 Tech Stack

- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL 14+
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: express-validator
- **Security**: helmet, bcrypt, rate-limiting

## 📋 Prerequisites

- Node.js 18+ và npm
- PostgreSQL 14+
- Git

## 🛠️ Installation

### 1. Clone và cài đặt dependencies

```bash
cd server
npm install
```

### 2. Setup Database

#### Cài đặt PostgreSQL

**Windows:**
```bash
# Download từ https://www.postgresql.org/download/windows/
# Hoặc dùng Chocolatey
choco install postgresql
```

**Mac:**
```bash
brew install postgresql@14
brew services start postgresql@14
```

**Linux:**
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
```

#### Tạo Database

```bash
# Đăng nhập PostgreSQL
psql -U postgres

# Tạo database
CREATE DATABASE lms_db;

# Tạo user (optional)
CREATE USER lms_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE lms_db TO lms_user;

# Thoát
\q
```

#### Chạy Schema

```bash
psql -U postgres -d lms_db -f src/database/schema.sql
```

### 3. Environment Variables

Tạo file `.env` từ `.env.example`:

```bash
cp .env.example .env
```

Cập nhật các giá trị trong `.env`:

```env
NODE_ENV=development
PORT=5000
API_VERSION=v1

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=lms_db
DB_USER=postgres
DB_PASSWORD=your_password

# JWT
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRES_IN=7d
JWT_REFRESH_SECRET=your_refresh_token_secret
JWT_REFRESH_EXPIRES_IN=30d

# CORS
CORS_ORIGIN=http://localhost:3000
```

### 4. Start Development Server

```bash
npm run dev
```

Server sẽ chạy tại: `http://localhost:5000`

## 📚 API Documentation

### Base URL

```
http://localhost:5000/api/v1
```

### Authentication

Hầu hết endpoints yêu cầu JWT token trong header:

```
Authorization: Bearer <your_jwt_token>
```

---

## 🔐 Authentication Endpoints

### Register Student

```http
POST /api/v1/auth/register/student
Content-Type: application/json

{
  "name": "Nguyen Van A",
  "username": "nguyenvana",
  "pin": "1234",
  "grade": 1,
  "parentEmail": "parent@example.com"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "name": "Nguyen Van A",
      "username": "nguyenvana",
      "grade": 1,
      "avatar": "https://...",
      "role": "STUDENT",
      "totalXP": 0,
      "level": 1,
      "streak": 0
    },
    "accessToken": "jwt_token",
    "refreshToken": "refresh_token"
  }
}
```

### Register Teacher

```http
POST /api/v1/auth/register/teacher
Content-Type: application/json

{
  "name": "Teacher Name",
  "email": "teacher@example.com",
  "password": "password123",
  "qualifications": "Bachelor of Education"
}
```

### Login

```http
POST /api/v1/auth/login
Content-Type: application/json

# Student login
{
  "username": "nguyenvana",
  "pin": "1234"
}

# Teacher/Parent login
{
  "email": "teacher@example.com",
  "password": "password123"
}
```

### Refresh Token

```http
POST /api/v1/auth/refresh
Content-Type: application/json

{
  "refreshToken": "your_refresh_token"
}
```

---

## 👨‍🎓 Student Endpoints

### Get Profile

```http
GET /api/v1/students/profile
Authorization: Bearer <token>
```

### Update Profile

```http
PATCH /api/v1/students/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "New Name",
  "avatar": "https://..."
}
```

### Get Dashboard

```http
GET /api/v1/students/dashboard
Authorization: Bearer <token>
```

### Get Achievements

```http
GET /api/v1/students/achievements
Authorization: Bearer <token>
```

### Get Leaderboard

```http
GET /api/v1/students/leaderboard?period=weekly&limit=10
Authorization: Bearer <token>
```

---

## 📖 Lesson Endpoints

### Get All Grades

```http
GET /api/v1/lessons/grades
Authorization: Bearer <token>
```

### Get Modules by Grade

```http
GET /api/v1/lessons/grades/:gradeId/modules
Authorization: Bearer <token>
```

### Get Lessons by Module

```http
GET /api/v1/lessons/modules/:moduleId/lessons
Authorization: Bearer <token>
```

### Get Lesson Details

```http
GET /api/v1/lessons/:lessonId
Authorization: Bearer <token>
```

---

## 📊 Progress Endpoints

### Start Lesson

```http
POST /api/v1/progress/lesson/:lessonId/start
Authorization: Bearer <token>
```

### Submit Exercise Attempt

```http
POST /api/v1/progress/exercise/:exerciseId/attempt
Authorization: Bearer <token>
Content-Type: application/json

{
  "answer": "3 + 5 = 8",
  "isCorrect": true,
  "timeSpent": 15
}
```

### Complete Lesson

```http
POST /api/v1/progress/lesson/:lessonId/complete
Authorization: Bearer <token>
Content-Type: application/json

{
  "score": 100,
  "timeSpent": 300
}
```

### Get My Progress

```http
GET /api/v1/progress/my-progress
Authorization: Bearer <token>
```

---

## 👨‍🏫 Teacher Endpoints

### Get Dashboard

```http
GET /api/v1/teachers/dashboard
Authorization: Bearer <token>
```

### Get All Students

```http
GET /api/v1/teachers/students?grade=1&search=nguyen
Authorization: Bearer <token>
```

### Get Student Details

```http
GET /api/v1/teachers/students/:studentId
Authorization: Bearer <token>
```

---

## 🏫 Class Endpoints

### Get My Classes

```http
GET /api/v1/classes
Authorization: Bearer <token>
```

### Create Class

```http
POST /api/v1/classes
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Class 1A",
  "grade": 1,
  "schoolYear": "2024-2025"
}
```

### Get Class Details

```http
GET /api/v1/classes/:classId
Authorization: Bearer <token>
```

### Add Student to Class

```http
POST /api/v1/classes/:classId/students
Authorization: Bearer <token>
Content-Type: application/json

{
  "studentId": "student_uuid"
}
```

### Get Class Students

```http
GET /api/v1/classes/:classId/students
Authorization: Bearer <token>
```

### Get Class Progress

```http
GET /api/v1/classes/:classId/progress
Authorization: Bearer <token>
```

---

## 📝 Assignment Endpoints

### Create Assignment

```http
POST /api/v1/assignments
Authorization: Bearer <token>
Content-Type: application/json

{
  "classId": "class_uuid",
  "title": "Week 1 Homework",
  "description": "Complete lessons 1-3",
  "lessonIds": ["g1-m1-l1", "g1-m1-l2", "g1-m1-l3"],
  "dueDate": "2024-12-20T23:59:59Z",
  "totalPoints": 100
}
```

### Get Teacher Assignments

```http
GET /api/v1/assignments/teacher
Authorization: Bearer <token>
```

### Get My Assignments (Student)

```http
GET /api/v1/assignments/student/my-assignments
Authorization: Bearer <token>
```

### Submit Assignment

```http
POST /api/v1/assignments/:assignmentId/submit
Authorization: Bearer <token>
```

---

## 🔧 Development

### Project Structure

```
server/
├── src/
│   ├── controllers/      # Request handlers
│   ├── routes/          # API routes
│   ├── middleware/      # Custom middleware
│   ├── database/        # Database connection & schema
│   ├── utils/           # Utility functions
│   └── server.ts        # Entry point
├── dist/                # Compiled JavaScript
├── .env                 # Environment variables
├── package.json
└── tsconfig.json
```

### Available Scripts

```bash
# Development with hot reload
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run database migrations
npm run db:migrate

# Seed database with sample data
npm run db:seed
```

### Database Migrations

Để thêm migration mới:

1. Tạo file SQL trong `src/database/migrations/`
2. Chạy: `npm run db:migrate`

---

## 🔒 Security Features

- ✅ JWT authentication
- ✅ Password hashing with bcrypt
- ✅ Rate limiting
- ✅ Helmet security headers
- ✅ CORS protection
- ✅ Input validation
- ✅ SQL injection prevention
- ✅ XSS protection

---

## 🧪 Testing

```bash
# Run tests (coming soon)
npm test

# Run tests with coverage
npm run test:coverage
```

---

## 📦 Deployment

### Production Build

```bash
npm run build
npm start
```

### Environment Variables (Production)

Đảm bảo set các biến môi trường sau trong production:

- `NODE_ENV=production`
- `JWT_SECRET` - Strong random string
- `DB_PASSWORD` - Secure database password
- `CORS_ORIGIN` - Your frontend URL

### Docker (Optional)

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 5000
CMD ["npm", "start"]
```

---

## 🐛 Troubleshooting

### Database Connection Error

```
Error: connect ECONNREFUSED 127.0.0.1:5432
```

**Solution**: Kiểm tra PostgreSQL đang chạy:
```bash
# Windows
pg_ctl status

# Mac/Linux
brew services list
sudo systemctl status postgresql
```

### Port Already in Use

```
Error: listen EADDRINUSE: address already in use :::5000
```

**Solution**: Thay đổi PORT trong `.env` hoặc kill process:
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill -9
```

---

## 📞 Support

Nếu gặp vấn đề, vui lòng tạo issue hoặc liên hệ team.

---

## 📄 License

MIT License
