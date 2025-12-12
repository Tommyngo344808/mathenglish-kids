# 🚀 Deploy Nhanh - Đã Có GitHub

**Thời gian:** 7 phút  
**Bạn đã có:** ✅ Tài khoản GitHub

---

## 📋 Còn 3 Bước

```
Bước 1: Upload code lên GitHub (3 phút)
    ↓
Bước 2: Đăng ký Vercel (1 phút)
    ↓
Bước 3: Deploy (3 phút)
    ↓
✅ Website online!
```

---

## 🎯 BƯỚC 1: Upload Code Lên GitHub (3 phút)

### Cách 1: Dùng GitHub Desktop (Dễ Nhất - Khuyến Nghị)

#### 1.1. Tải GitHub Desktop

1. Vào: **https://desktop.github.com**
2. Click **"Download for Windows"**
3. Chạy file cài đặt
4. Cài đặt với tùy chọn mặc định

#### 1.2. Đăng Nhập

1. Mở GitHub Desktop
2. Click **"Sign in to GitHub.com"**
3. Nhập email và password GitHub của bạn
4. Click **"Sign in"**
5. Click **"Authorize desktop"**
6. ✅ Đã đăng nhập

#### 1.3. Add Repository

1. Click **"File"** → **"Add local repository"**
2. Click **"Choose..."**
3. Chọn thư mục dự án này: `F:\Dự án\mathenglish-kids`
4. Click **"Select Folder"**

**Nếu thấy lỗi "not a Git repository":**
```
1. Click "create a repository"
2. Name: mathenglish-kids
3. Description: Math & English Learning Platform for Kids
4. ☐ BỎ CHỌN "Keep this code private"
5. Click "Create repository"
```

#### 1.4. Publish Repository

1. Click nút **"Publish repository"** (góc trên)
2. Điền:
   ```
   Name: mathenglish-kids
   Description: Math & English Learning Platform for Kids
   ☐ BỎ CHỌN "Keep this code private" (để public)
   ```
3. Click **"Publish repository"**
4. Đợi upload (2-3 phút - có 320 audio files)
5. ✅ Xong!

#### 1.5. Kiểm Tra

1. Vào: **https://github.com/[username]/mathenglish-kids**
2. Thấy tất cả files → Thành công! ✅

---

### Cách 2: Dùng Command Line (Nếu Quen)

```bash
# 1. Khởi tạo Git (nếu chưa có)
git init

# 2. Add tất cả files
git add .

# 3. Commit
git commit -m "Initial commit - MathEnglish Kids LMS"

# 4. Tạo repository trên GitHub
# Vào https://github.com/new
# Tên: mathenglish-kids
# Chọn: Public
# KHÔNG chọn "Initialize with README"
# Click "Create repository"

# 5. Link với GitHub (thay [USERNAME] bằng username của bạn)
git remote add origin https://github.com/[USERNAME]/mathenglish-kids.git

# 6. Push code
git branch -M main
git push -u origin main

# 7. Nhập username và password khi được hỏi
```

---

## 🎯 BƯỚC 2: Đăng Ký Vercel (1 phút)

### 2.1. Truy Cập Vercel

1. Vào: **https://vercel.com**
2. Click **"Sign Up"** (góc trên bên phải)

### 2.2. Đăng Ký Bằng GitHub

1. Click **"Continue with GitHub"**
2. Nhập email và password GitHub (nếu chưa đăng nhập)
3. Click **"Authorize Vercel"**
4. ✅ Xong! Tài khoản Vercel sẵn sàng

---

## 🎯 BƯỚC 3: Deploy (3 phút)

### 3.1. Import Project

1. Sau khi đăng nhập Vercel → Dashboard
2. Click **"Add New..."** (góc trên bên phải)
3. Chọn **"Project"**

### 3.2. Chọn Repository

1. Bạn sẽ thấy danh sách repositories
2. Tìm **"mathenglish-kids"**
3. Click **"Import"**

### 3.3. Configure (Để Mặc Định)

```
Project Name: mathenglish-kids
Framework Preset: Vite ✓ (tự động)
Root Directory: ./
Build Command: npm run build
Output Directory: dist
Install Command: npm install

→ Để tất cả mặc định!
```

### 3.4. Deploy

1. Click nút **"Deploy"** (màu đen, to)
2. Vercel bắt đầu:
   ```
   ⏳ Cloning repository...
   ⏳ Installing dependencies...
   ⏳ Building...
   ⏳ Deploying...
   ```
3. Đợi 2-3 phút
4. Thấy **"Congratulations!"** 🎉
5. ✅ Deploy thành công!

### 3.5. Lấy Link

```
🌐 https://mathenglish-kids.vercel.app
```

Hoặc có thể là:
```
🌐 https://mathenglish-kids-[random].vercel.app
```

---

## 🧪 Test Website

### Test Cơ Bản

1. Click vào link
2. Website mở ra
3. Test:
   - ✅ Trang chủ load
   - ✅ Click "Student"
   - ✅ Chọn Grade 1 → Module 1
   - ✅ Chơi bài học
   - ✅ Click 🔊 Listen (test audio)
   - ✅ Làm exercises

### Test Trên Mobile

1. Mở link trên điện thoại
2. Test tương tự
3. Kiểm tra responsive

---

## 🔄 Cập Nhật Code (Tự Động)

### Mỗi Khi Sửa Code:

**Dùng GitHub Desktop:**
1. Mở GitHub Desktop
2. Thấy files đã sửa
3. Điền commit message: "Update [tính năng]"
4. Click **"Commit to main"**
5. Click **"Push origin"**
6. ✅ Vercel tự động deploy sau 2-3 phút!

**Dùng Command Line:**
```bash
git add .
git commit -m "Update [tính năng]"
git push
```

---

## ⚠️ Lưu Ý Quan Trọng

### 1. Repository Nên Là PRIVATE

**Hiện tại:** Public (ai cũng xem được code)

**Khuyến nghị:** Chuyển sang Private để bảo vệ mã nguồn

**Cách chuyển:**
1. Vào: https://github.com/[username]/mathenglish-kids
2. Click **"Settings"**
3. Kéo xuống **"Danger Zone"**
4. Click **"Change visibility"**
5. Chọn **"Make private"**
6. Nhập tên repository để xác nhận
7. Click **"I understand, change repository visibility"**

**Lưu ý:** Vercel vẫn deploy được dù repository là private!

### 2. Kiểm Tra Files Nhạy Cảm

**Đảm bảo KHÔNG upload:**
- ❌ `google-cloud-key.json`
- ❌ `.env.local`
- ❌ `node_modules/`

**Kiểm tra:**
```bash
# Vào thư mục dự án
cd F:\Dự án\mathenglish-kids

# Kiểm tra git status
git status

# Nếu thấy google-cloud-key.json → XÓA NGAY
git rm --cached google-cloud-key.json
git commit -m "Remove sensitive file"
git push
```

---

## 📊 Sau Khi Deploy

### Vercel Dashboard

Vào: **https://vercel.com/dashboard**

Xem:
- **Deployments:** Lịch sử deploy
- **Analytics:** Số lượt truy cập
- **Settings:** Cấu hình

### Đổi Tên Domain (Tùy Chọn)

1. Vào project → **Settings** → **Domains**
2. Click **"Edit"**
3. Đổi tên: `ten-ban-muon.vercel.app`
4. Click **"Save"**

---

## 🎊 Hoàn Thành!

### Link Website:
```
🌐 https://mathenglish-kids.vercel.app
```

### Chia Sẻ:
```
🎉 MathEnglish Kids đã online!

🔗 Link: https://mathenglish-kids.vercel.app

📚 Tính năng:
✅ 40 bài học (Grade 1-5)
✅ 320 exercises với audio
✅ Teacher Mode đầy đủ
✅ Student Dashboard
✅ Offline-first
✅ Song ngữ Anh-Việt

🎯 Dành cho: Học sinh tiểu học (6-11 tuổi)
💰 Miễn phí 100%!
```

---

## 🔍 Troubleshooting

### Lỗi: Build Failed

**Xem logs:**
1. Vercel Dashboard → Deployments
2. Click deployment failed
3. Xem "Build Logs"
4. Tìm dòng lỗi màu đỏ

**Fix:**
```bash
# Test local trước
npm run build
npm run preview

# Nếu OK → Push lại
git add .
git commit -m "Fix build error"
git push
```

### Lỗi: Repository Not Found

**Giải pháp:**
1. Vào: https://github.com/settings/installations
2. Tìm **"Vercel"**
3. Click **"Configure"**
4. Chọn **"All repositories"**
5. Click **"Save"**
6. Quay lại Vercel và refresh

### Lỗi: Audio Không Load

**Kiểm tra:**
1. F12 → Console
2. Xem có lỗi 404 không
3. Kiểm tra `public/audio/` có 320 files

**Fix:**
- Đảm bảo audio files đã push lên GitHub
- Kiểm tra `.gitignore` không block `public/audio/`

---

## 📞 Cần Hỗ Trợ?

**Tài liệu:**
- `HUONG_DAN_VERCEL_CHI_TIET.md` - Chi tiết đầy đủ
- `HUONG_DAN_HINH_ANH.md` - Có hình minh họa
- `BAO_MAT_DU_AN.md` - Bảo mật

**Links:**
- Vercel Docs: https://vercel.com/docs
- GitHub Desktop: https://desktop.github.com

---

## ✅ Checklist

```
Upload Code:
☐ Tải GitHub Desktop
☐ Đăng nhập GitHub
☐ Add repository
☐ Publish repository
☐ Kiểm tra trên GitHub

Deploy:
☐ Đăng ký Vercel
☐ Authorize GitHub
☐ Import project
☐ Click Deploy
☐ Lấy link

Test:
☐ Mở website
☐ Test tính năng
☐ Test audio
☐ Test trên mobile

Bảo Mật:
☐ Chuyển repository sang PRIVATE
☐ Kiểm tra không có sensitive files
☐ Đọc BAO_MAT_DU_AN.md
```

---

**Tổng thời gian: 7 phút**  
**Chi phí: $0 (Miễn phí)**  
**Kết quả: Website online 24/7**

🚀 Bắt đầu ngay!
