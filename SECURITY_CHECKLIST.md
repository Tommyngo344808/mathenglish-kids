# ✅ Security Checklist - MathEnglish Kids

**Ngày:** 12/12/2025  
**Trạng thái:** Cần kiểm tra trước khi deploy

---

## 🔒 Bảo Mật Cơ Bản

### Files Nhạy Cảm
- [x] ✅ `google-cloud-key.json` trong `.gitignore`
- [x] ✅ `.env.local` trong `.gitignore`
- [x] ✅ `node_modules/` trong `.gitignore`
- [x] ✅ `dist/` trong `.gitignore`

### Kiểm Tra Git
```bash
# Chạy lệnh này để kiểm tra
git status

# KHÔNG được thấy:
# - google-cloud-key.json
# - .env.local
# - node_modules/
```

---

## 🔐 Bảo Mật Dữ Liệu Người Dùng

### Hiện Tại (localStorage)
- [ ] ⚠️ PIN cần được mã hóa (bcrypt)
- [ ] ⚠️ Dữ liệu nhạy cảm cần encrypt
- [x] ✅ Không lưu password plain text

### Cần Làm Ngay
```typescript
// 1. Cài đặt bcryptjs
npm install bcryptjs

// 2. Mã hóa PIN
import bcrypt from 'bcryptjs';
const hashedPin = await bcrypt.hash(pin, 10);

// 3. Verify PIN
const isValid = await bcrypt.compare(inputPin, hashedPin);
```

---

## 📝 Tài Liệu Pháp Lý

### Đã Có
- [x] ✅ `LICENSE` - Bản quyền phần mềm
- [x] ✅ `PRIVACY_POLICY.md` - Chính sách bảo mật
- [x] ✅ `BAO_MAT_DU_AN.md` - Hướng dẫn bảo mật

### Cần Thêm
- [ ] Terms of Service (Điều khoản sử dụng)
- [ ] Cookie Policy (nếu dùng cookies)
- [ ] GDPR Compliance (nếu có user EU)

---

## 🌐 Bảo Mật Deploy

### Vercel/Netlify
- [x] ✅ HTTPS tự động
- [x] ✅ Security headers trong `vercel.json`
- [ ] Environment variables cho API keys
- [ ] Custom domain với SSL

### Security Headers (Đã có trong vercel.json)
- [x] ✅ X-Content-Type-Options: nosniff
- [x] ✅ X-Frame-Options: DENY
- [x] ✅ X-XSS-Protection: 1; mode=block
- [x] ✅ Referrer-Policy
- [x] ✅ Permissions-Policy

---

## 🔑 API Keys & Secrets

### Google Cloud TTS
- [x] ✅ Key file trong `.gitignore`
- [ ] ⚠️ Chưa setup environment variable trên Vercel
- [ ] ⚠️ Chưa rotate key định kỳ

### Cách Setup trên Vercel
```
1. Vào Vercel Dashboard
2. Settings → Environment Variables
3. Thêm: VITE_GOOGLE_CLOUD_KEY
4. Value: Paste nội dung JSON
5. Save
```

---

## 🛡️ Bảo Vệ Mã Nguồn

### Repository
- [ ] ⚠️ Repository đang PUBLIC (nên chuyển PRIVATE)
- [x] ✅ LICENSE file đã có
- [ ] Copyright notice trong code

### Cách Chuyển Private
```
1. Vào GitHub repository
2. Settings → Danger Zone
3. Change visibility → Make private
4. Confirm
```

### Bảo Vệ Nội Dung
- [ ] Disable right-click (optional)
- [ ] Disable F12 inspect (optional)
- [ ] Watermark audio files (optional)
- [ ] Obfuscate code (optional)

---

## 👥 Quyền Người Dùng (GDPR/PDPA)

### Cần Implement
- [ ] Xem dữ liệu cá nhân
- [ ] Export dữ liệu (JSON)
- [ ] Xóa tài khoản
- [ ] Opt-out email

### Code Mẫu
```typescript
// stores/useAuthStore.ts
export const useAuthStore = create((set) => ({
  // Export data
  exportData: () => {
    const data = {
      auth: localStorage.getItem('auth'),
      progress: localStorage.getItem('progress')
    };
    return JSON.stringify(data, null, 2);
  },
  
  // Delete account
  deleteAccount: () => {
    localStorage.clear();
    set({ user: null });
  }
}));
```

---

## 🚨 Trước Khi Deploy - QUAN TRỌNG

### Bước 1: Kiểm Tra Files
```bash
# Đảm bảo KHÔNG có files này trên Git
git ls-files | grep -E "(google-cloud-key|\.env\.local)"

# Nếu có → XÓA NGAY
git rm --cached google-cloud-key.json
git commit -m "Remove sensitive file"
```

### Bước 2: Chuyển Repository Private
```
GitHub → Settings → Change visibility → Private
```

### Bước 3: Setup Environment Variables
```
Vercel → Settings → Environment Variables
Thêm tất cả API keys
```

### Bước 4: Test Security
```bash
# Build local
npm run build

# Test
npm run preview

# Kiểm tra:
# - HTTPS hoạt động
# - Không có lỗi console
# - API keys không lộ
```

---

## 📊 Mức Độ Bảo Mật Hiện Tại

### ✅ Tốt (Đã Có)
- Files nhạy cảm trong .gitignore
- Security headers configured
- HTTPS enabled
- LICENSE file
- Privacy Policy

### ⚠️ Cần Cải Thiện (Ưu Tiên Cao)
- PIN chưa được mã hóa
- Repository đang PUBLIC
- Chưa có environment variables trên Vercel
- Chưa có Terms of Service

### 🔄 Nâng Cao (Tương Lai)
- Chuyển sang Backend + Database
- Two-Factor Authentication
- Audit logs
- Rate limiting
- Regular security audits

---

## 🎯 Action Items - Làm Ngay

### Trước Deploy (30 phút)
1. [ ] Chuyển repository sang PRIVATE
2. [ ] Kiểm tra không có sensitive files trên Git
3. [ ] Setup environment variables trên Vercel
4. [ ] Test build local

### Tuần Này (2-3 giờ)
1. [ ] Implement PIN encryption (bcrypt)
2. [ ] Add Terms of Service
3. [ ] Add user data export function
4. [ ] Add delete account function

### Tháng Này (1-2 ngày)
1. [ ] Deploy backend API
2. [ ] Setup PostgreSQL database
3. [ ] Migrate từ localStorage sang database
4. [ ] Implement proper authentication

---

## 📞 Nếu Phát Hiện Lỗ Hổng Bảo Mật

### Báo Cáo Ngay
1. Email: security@mathenglish-kids.com
2. Mô tả chi tiết lỗ hổng
3. Không công khai trước khi fix
4. Sẽ được credit khi fix xong

### Xử Lý Khẩn Cấp
1. Tạm dừng deploy nếu cần
2. Fix lỗ hổng ngay
3. Thông báo người dùng nếu ảnh hưởng
4. Update security policy

---

## 📚 Tài Liệu Tham Khảo

- **Chi tiết:** `BAO_MAT_DU_AN.md`
- **Privacy:** `PRIVACY_POLICY.md`
- **License:** `LICENSE`
- **Deploy:** `HUONG_DAN_DEPLOY.md`

---

## ✅ Xác Nhận Cuối Cùng

Trước khi deploy, xác nhận:

```
[ ] Đã đọc BAO_MAT_DU_AN.md
[ ] Đã kiểm tra tất cả items trong checklist này
[ ] Repository là PRIVATE (hoặc có LICENSE)
[ ] Không có sensitive files trên Git
[ ] Environment variables đã setup
[ ] Đã test build local
[ ] Đã đọc Privacy Policy
[ ] Sẵn sàng deploy!
```

---

**Lưu ý:** Bảo mật là quá trình liên tục. Cần review checklist này định kỳ!

**Cập nhật:** 12/12/2025
