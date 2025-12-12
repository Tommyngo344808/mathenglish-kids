# 🔒 Bảo Mật Dự Án MathEnglish Kids

**Ngày:** 12 tháng 12, 2025  
**Mức độ:** Quan trọng - Đọc kỹ trước khi deploy

---

## 📋 Mục Lục

1. [Bảo Mật Dữ Liệu Người Dùng](#1-bảo-mật-dữ-liệu-người-dùng)
2. [Bảo Mật Mã Nguồn](#2-bảo-mật-mã-nguồn)
3. [Bảo Mật API Keys](#3-bảo-mật-api-keys)
4. [Bảo Mật Khi Deploy](#4-bảo-mật-khi-deploy)
5. [Checklist Bảo Mật](#5-checklist-bảo-mật)

---

## 1. Bảo Mật Dữ Liệu Người Dùng

### 1.1. Dữ Liệu Hiện Tại (localStorage)

**Dữ liệu được lưu:**
```javascript
// Student data
{
  id: "student-123",
  name: "Nguyễn Văn A",
  username: "vana",
  pin: "1234",           // ⚠️ Cần mã hóa
  grade: 1,
  parentEmail: "parent@email.com",
  avatar: {...},
  progress: {...},
  achievements: [...]
}

// Teacher data
{
  classes: [...],
  students: [...],
  assignments: [...]
}
```

### 1.2. Vấn Đề Bảo Mật Hiện Tại

#### ⚠️ Vấn Đề 1: PIN Không Được Mã Hóa
**Hiện tại:** PIN lưu dạng plain text trong localStorage
```javascript
pin: "1234"  // ❌ Không an toàn
```

**Giải pháp:** Mã hóa PIN trước khi lưu
```javascript
import bcrypt from 'bcryptjs';

// Khi đăng ký
const hashedPin = await bcrypt.hash(pin, 10);
localStorage.setItem('pin', hashedPin);

// Khi đăng nhập
const isValid = await bcrypt.compare(inputPin, storedHashedPin);
```

#### ⚠️ Vấn Đề 2: localStorage Có Thể Bị Truy Cập
**Rủi ro:**
- Bất kỳ script nào trên trang đều có thể đọc localStorage
- XSS attacks có thể đánh cắp dữ liệu

**Giải pháp:**
1. **Mã hóa dữ liệu nhạy cảm:**
```javascript
import CryptoJS from 'crypto-js';

const SECRET_KEY = 'your-secret-key-here';

// Mã hóa
const encryptData = (data) => {
  return CryptoJS.AES.encrypt(
    JSON.stringify(data), 
    SECRET_KEY
  ).toString();
};

// Giải mã
const decryptData = (encryptedData) => {
  const bytes = CryptoJS.AES.decrypt(encryptedData, SECRET_KEY);
  return JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
};
```

2. **Chuyển sang Backend + Database (Khuyến nghị)**
   - Dữ liệu lưu trên server
   - Chỉ lưu token trên client
   - Bảo mật cao hơn nhiều

### 1.3. Bảo Vệ Thông Tin Cá Nhân (GDPR/PDPA)

#### Dữ Liệu Cần Bảo Vệ:
- ✅ Tên học sinh
- ✅ Email phụ huynh
- ✅ PIN/Password
- ✅ Tiến độ học tập
- ✅ Thông tin lớp học

#### Quyền Của Người Dùng:
1. **Quyền truy cập:** Xem dữ liệu của mình
2. **Quyền xóa:** Xóa tài khoản và dữ liệu
3. **Quyền sửa:** Cập nhật thông tin
4. **Quyền xuất:** Export dữ liệu

#### Thực Hiện:
```typescript
// stores/useAuthStore.ts
export const useAuthStore = create((set) => ({
  // Xóa tất cả dữ liệu người dùng
  deleteAccount: () => {
    localStorage.removeItem('auth');
    localStorage.removeItem('progress');
    localStorage.removeItem('achievements');
    localStorage.removeItem('teacher');
    set({ user: null });
  },
  
  // Export dữ liệu
  exportData: () => {
    const data = {
      auth: localStorage.getItem('auth'),
      progress: localStorage.getItem('progress'),
      achievements: localStorage.getItem('achievements')
    };
    return JSON.stringify(data, null, 2);
  }
}));
```

### 1.4. Chính Sách Bảo Mật (Privacy Policy)

**Cần tạo trang Privacy Policy:**
```markdown
# Chính Sách Bảo Mật

## 1. Thông Tin Thu Thập
- Tên học sinh
- Email phụ huynh (tùy chọn)
- Tiến độ học tập

## 2. Cách Sử Dụng
- Theo dõi tiến độ học tập
- Cải thiện trải nghiệm học tập
- Không chia sẻ với bên thứ ba

## 3. Bảo Mật
- Dữ liệu được mã hóa
- Lưu trữ an toàn
- Không bán thông tin

## 4. Quyền Của Bạn
- Xem dữ liệu
- Xóa tài khoản
- Export dữ liệu
```

---

## 2. Bảo Mật Mã Nguồn

### 2.1. Repository GitHub

#### ⚠️ Vấn Đề: Mã Nguồn Public

**Nếu repository là PUBLIC:**
- ✅ Ai cũng có thể xem code
- ✅ Ai cũng có thể copy
- ❌ Không bảo vệ được sở hữu trí tuệ

**Giải pháp:**

#### Option 1: Repository PRIVATE (Khuyến nghị)

**GitHub Free Plan:**
- ✅ Unlimited private repositories
- ✅ Chỉ bạn và collaborators xem được
- ✅ Vẫn deploy được lên Vercel/Netlify

**Cách chuyển sang Private:**
1. Vào repository trên GitHub
2. Settings → Danger Zone
3. Change visibility → Make private
4. Confirm

#### Option 2: Obfuscate Code (Làm khó đọc)

**Sử dụng JavaScript Obfuscator:**
```bash
npm install --save-dev javascript-obfuscator
```

**Cấu hình trong vite.config.ts:**
```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import obfuscator from 'rollup-plugin-obfuscator';

export default defineConfig({
  plugins: [
    react(),
    obfuscator({
      compact: true,
      controlFlowFlattening: true,
      deadCodeInjection: true,
      debugProtection: true,
      stringArray: true,
      stringArrayThreshold: 0.75
    })
  ]
});
```

**Lưu ý:** Obfuscation chỉ làm khó đọc, không bảo mật 100%

#### Option 3: License File (Bảo vệ pháp lý)

**Tạo file LICENSE:**
```
Copyright (c) 2025 [Tên Bạn]

All rights reserved.

This software and associated documentation files (the "Software") 
are proprietary and confidential.

Unauthorized copying, distribution, or use of this Software, 
via any medium, is strictly prohibited.

For licensing inquiries, contact: [email@example.com]
```

### 2.2. Bảo Vệ Nội Dung Giáo Dục

**Nội dung cần bảo vệ:**
- ✅ 40 bài học (lesson content)
- ✅ 320 exercises
- ✅ 320 audio files
- ✅ Phương pháp giảng dạy (CPA method)

**Giải pháp:**

#### 1. Mã Hóa Lesson Data
```typescript
// utils/encryption.ts
import CryptoJS from 'crypto-js';

const LESSON_KEY = 'your-lesson-encryption-key';

export const encryptLesson = (lesson: LessonContent) => {
  return CryptoJS.AES.encrypt(
    JSON.stringify(lesson),
    LESSON_KEY
  ).toString();
};

export const decryptLesson = (encrypted: string) => {
  const bytes = CryptoJS.AES.decrypt(encrypted, LESSON_KEY);
  return JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
};
```

#### 2. Watermark Audio Files
```typescript
// Thêm watermark vào audio
// "This content belongs to MathEnglish Kids"
```

#### 3. Disable Right-Click & Copy
```typescript
// App.tsx
useEffect(() => {
  // Disable right-click
  document.addEventListener('contextmenu', (e) => e.preventDefault());
  
  // Disable copy
  document.addEventListener('copy', (e) => e.preventDefault());
  
  // Disable inspect element (F12)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'F12' || 
        (e.ctrlKey && e.shiftKey && e.key === 'I')) {
      e.preventDefault();
    }
  });
}, []);
```

**Lưu ý:** Các biện pháp này chỉ làm khó, không ngăn chặn 100%

### 2.3. Bản Quyền & Trademark

**Đăng ký bản quyền:**
1. **Tên thương hiệu:** "MathEnglish Kids"
2. **Logo:** Đăng ký trademark
3. **Nội dung:** Đăng ký bản quyền tác giả

**Liên hệ:**
- Cục Sở hữu Trí tuệ (Việt Nam)
- Website: http://www.noip.gov.vn

---

## 3. Bảo Mật API Keys

### 3.1. Google Cloud TTS Key

**⚠️ QUAN TRỌNG NHẤT:**

File `google-cloud-key.json` chứa:
- Private key
- Service account credentials
- Có thể tốn tiền nếu bị lộ!

**Đã bảo vệ:**
```bash
# .gitignore
google-cloud-key.json  ✅
.env.local            ✅
```

**Kiểm tra:**
```bash
# Đảm bảo file KHÔNG có trên GitHub
git status
# Không thấy google-cloud-key.json = OK
```

**Nếu đã upload nhầm:**
```bash
# XÓA NGAY và tạo key mới!
1. Vào Google Cloud Console
2. Xóa service account cũ
3. Tạo service account mới
4. Download key mới
5. Cập nhật local
```

### 3.2. Environment Variables

**Không bao giờ hardcode API keys:**
```typescript
// ❌ SAI
const API_KEY = "AIzaSyABC123...";

// ✅ ĐÚNG
const API_KEY = import.meta.env.VITE_API_KEY;
```

**Cấu hình trên Vercel:**
1. Settings → Environment Variables
2. Thêm: `VITE_GOOGLE_CLOUD_KEY`
3. Value: Paste nội dung JSON
4. Save

**Cấu hình trên Netlify:**
1. Site settings → Environment variables
2. Thêm biến tương tự

---

## 4. Bảo Mật Khi Deploy

### 4.1. HTTPS

**Bắt buộc sử dụng HTTPS:**
- ✅ Vercel: Tự động HTTPS
- ✅ Netlify: Tự động HTTPS
- ✅ GitHub Pages: Tự động HTTPS

**Kiểm tra:**
```
https://mathenglish-kids.vercel.app  ✅
http://mathenglish-kids.vercel.app   ❌
```

### 4.2. Security Headers

**Thêm vào vercel.json:**
```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-XSS-Protection",
          "value": "1; mode=block"
        },
        {
          "key": "Referrer-Policy",
          "value": "strict-origin-when-cross-origin"
        },
        {
          "key": "Permissions-Policy",
          "value": "camera=(), microphone=(), geolocation=()"
        }
      ]
    }
  ]
}
```

### 4.3. Content Security Policy (CSP)

**Ngăn chặn XSS attacks:**
```json
{
  "key": "Content-Security-Policy",
  "value": "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self'"
}
```

### 4.4. Rate Limiting

**Ngăn chặn abuse:**
```typescript
// Nếu có backend API
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use('/api/', limiter);
```

---

## 5. Checklist Bảo Mật

### 5.1. Trước Khi Deploy

#### Dữ Liệu Người Dùng
- [ ] PIN được mã hóa (bcrypt)
- [ ] Dữ liệu nhạy cảm được encrypt
- [ ] Privacy Policy đã tạo
- [ ] Terms of Service đã tạo
- [ ] GDPR compliance (nếu có user EU)

#### Mã Nguồn
- [ ] Repository là PRIVATE (hoặc có license)
- [ ] Không có API keys trong code
- [ ] `.gitignore` đã đầy đủ
- [ ] `google-cloud-key.json` KHÔNG trên GitHub
- [ ] `.env.local` KHÔNG trên GitHub

#### API Keys
- [ ] Tất cả keys trong environment variables
- [ ] Google Cloud key an toàn
- [ ] Không có hardcoded secrets
- [ ] Keys được rotate định kỳ

#### Deploy
- [ ] HTTPS enabled
- [ ] Security headers configured
- [ ] CSP configured
- [ ] Rate limiting (nếu có API)

### 5.2. Sau Khi Deploy

#### Kiểm Tra Bảo Mật
- [ ] Test HTTPS hoạt động
- [ ] Test không thể access qua HTTP
- [ ] Kiểm tra headers (dùng securityheaders.com)
- [ ] Test XSS protection
- [ ] Test CSRF protection

#### Monitoring
- [ ] Setup error tracking (Sentry)
- [ ] Monitor API usage
- [ ] Check for suspicious activity
- [ ] Regular security audits

---

## 6. Khuyến Nghị Nâng Cao

### 6.1. Chuyển Sang Backend + Database

**Hiện tại:** localStorage (không an toàn)
**Nên:** Backend API + PostgreSQL

**Lợi ích:**
- ✅ Dữ liệu an toàn hơn
- ✅ Backup tự động
- ✅ Scalable
- ✅ Multi-device sync
- ✅ Better security

**Đã có sẵn:**
- ✅ Backend code trong `server/`
- ✅ Database schema
- ✅ Authentication system
- ✅ API endpoints

**Cần làm:**
1. Deploy backend lên Heroku/Railway
2. Setup PostgreSQL database
3. Connect frontend với backend
4. Migrate data từ localStorage

### 6.2. Two-Factor Authentication (2FA)

**Cho Teacher accounts:**
```typescript
// Thêm 2FA với email OTP
import nodemailer from 'nodemailer';

const sendOTP = async (email: string) => {
  const otp = Math.floor(100000 + Math.random() * 900000);
  // Send email with OTP
  // Store OTP in database with expiry
};
```

### 6.3. Audit Logs

**Track tất cả actions:**
```typescript
interface AuditLog {
  userId: string;
  action: string;
  timestamp: Date;
  ipAddress: string;
  userAgent: string;
}

// Log mọi action quan trọng
logAudit({
  userId: user.id,
  action: 'LOGIN',
  timestamp: new Date(),
  ipAddress: req.ip,
  userAgent: req.headers['user-agent']
});
```

### 6.4. Regular Security Updates

**Cập nhật dependencies:**
```bash
# Kiểm tra vulnerabilities
npm audit

# Fix vulnerabilities
npm audit fix

# Update packages
npm update
```

**Schedule:**
- Hàng tuần: Check npm audit
- Hàng tháng: Update dependencies
- Hàng quý: Security review

---

## 7. Liên Hệ & Hỗ Trợ

### Báo Cáo Lỗ Hổng Bảo Mật

**Email:** security@mathenglish-kids.com *(thay bằng email thật)*

**Quy trình:**
1. Gửi email mô tả lỗ hổng
2. Chờ xác nhận (24h)
3. Cung cấp chi tiết
4. Nhận credit khi fix

### Tài Liệu Tham Khảo

- OWASP Top 10: https://owasp.org/www-project-top-ten/
- Web Security: https://web.dev/secure/
- React Security: https://reactjs.org/docs/security.html
- Vercel Security: https://vercel.com/docs/security

---

## 8. Tóm Tắt

### ✅ Đã Bảo Vệ
- Google Cloud key trong .gitignore
- Environment variables riêng biệt
- HTTPS tự động (Vercel/Netlify)
- Build files không upload

### ⚠️ Cần Cải Thiện
- Mã hóa PIN trong localStorage
- Chuyển sang backend + database
- Thêm Privacy Policy
- Repository nên là PRIVATE
- Thêm security headers

### 🎯 Ưu Tiên Cao
1. **Ngay:** Chuyển repository sang PRIVATE
2. **Tuần này:** Mã hóa PIN
3. **Tháng này:** Tạo Privacy Policy
4. **Quý này:** Deploy backend + database

---

**Lưu ý cuối:** Bảo mật là quá trình liên tục, không phải một lần. Cần review và cập nhật thường xuyên!

**Ngày cập nhật:** 12/12/2025
