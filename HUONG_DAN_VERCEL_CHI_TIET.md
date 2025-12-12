# 🚀 Hướng Dẫn Đăng Ký Vercel & Deploy - Chi Tiết Từng Bước

**Thời gian:** ~10 phút  
**Yêu cầu:** Chỉ cần email

---

## 📋 Tổng Quan Quy Trình

```
Bước 1: Đăng ký GitHub (2 phút)
    ↓
Bước 2: Upload code lên GitHub (3 phút)
    ↓
Bước 3: Đăng ký Vercel (1 phút)
    ↓
Bước 4: Deploy từ GitHub (3 phút)
    ↓
Bước 5: Lấy link website (1 phút)
```

---

## 🎯 BƯỚC 1: Đăng Ký GitHub (2 phút)

### 1.1. Truy Cập GitHub

1. Mở trình duyệt
2. Vào: **https://github.com**
3. Click nút **"Sign up"** (góc trên bên phải)

### 1.2. Điền Thông Tin

**Màn hình 1: Email**
```
Enter your email: [email của bạn]
Click: Continue
```

**Màn hình 2: Password**
```
Create a password: [mật khẩu mạnh, ít nhất 8 ký tự]
Click: Continue
```

**Màn hình 3: Username**
```
Enter a username: [tên đăng nhập, ví dụ: nguyenvana]
Click: Continue
```

**Màn hình 4: Email Preferences**
```
☐ Bỏ chọn "Email preferences" (không cần nhận email marketing)
Click: Continue
```

**Màn hình 5: Verify Account**
```
Giải puzzle để xác minh bạn không phải robot
Click: Create account
```

### 1.3. Xác Nhận Email

1. Mở email của bạn
2. Tìm email từ GitHub
3. Click link xác nhận
4. ✅ Xong! Tài khoản GitHub đã sẵn sàng

---

## 🎯 BƯỚC 2: Upload Code Lên GitHub (3 phút)

### Phương Án A: Dùng GitHub Desktop (Dễ Nhất - Khuyến Nghị)

#### 2A.1. Tải GitHub Desktop

1. Vào: **https://desktop.github.com**
2. Click **"Download for Windows"**
3. Chạy file cài đặt
4. Cài đặt với các tùy chọn mặc định

#### 2A.2. Đăng Nhập GitHub Desktop

1. Mở GitHub Desktop
2. Click **"Sign in to GitHub.com"**
3. Nhập email và password GitHub
4. Click **"Sign in"**
5. Click **"Authorize desktop"**
6. ✅ Đã đăng nhập

#### 2A.3. Add Repository

1. Click **"File"** → **"Add local repository"**
2. Click **"Choose..."**
3. Chọn thư mục dự án của bạn (thư mục chứa file `package.json`)
4. Click **"Select Folder"**

**Nếu thấy lỗi "This directory does not appear to be a Git repository":**
1. Click **"create a repository"**
2. Đặt tên: **mathenglish-kids**
3. ✅ Bỏ chọn "Keep this code private" (để public)
4. Click **"Create repository"**

#### 2A.4. Publish Repository

1. Click nút **"Publish repository"** (góc trên)
2. Điền thông tin:
   ```
   Name: mathenglish-kids
   Description: Math & English Learning Platform for Kids
   ☐ Keep this code private (BỎ CHỌN để public)
   ```
3. Click **"Publish repository"**
4. Đợi upload (2-3 phút)
5. ✅ Xong! Code đã lên GitHub

#### 2A.5. Kiểm Tra

1. Vào: **https://github.com/[username]/mathenglish-kids**
2. Thấy tất cả files → Thành công! ✅

---

### Phương Án B: Dùng Command Line (Nâng Cao)

```bash
# 1. Khởi tạo Git (nếu chưa có)
git init

# 2. Add tất cả files
git add .

# 3. Commit
git commit -m "Initial commit - MathEnglish Kids LMS"

# 4. Tạo repository trên GitHub
# Vào https://github.com/new
# Tạo repo tên: mathenglish-kids
# Chọn: Public
# KHÔNG chọn "Initialize with README"

# 5. Link với GitHub
git remote add origin https://github.com/[USERNAME]/mathenglish-kids.git

# 6. Push code
git branch -M main
git push -u origin main

# 7. Nhập username và password GitHub khi được hỏi
```

---

## 🎯 BƯỚC 3: Đăng Ký Vercel (1 phút)

### 3.1. Truy Cập Vercel

1. Mở trình duyệt
2. Vào: **https://vercel.com**
3. Click nút **"Sign Up"** (góc trên bên phải)

### 3.2. Đăng Ký Bằng GitHub

1. Click **"Continue with GitHub"**
2. Nhập email và password GitHub (nếu chưa đăng nhập)
3. Click **"Authorize Vercel"**
4. ✅ Xong! Tài khoản Vercel đã sẵn sàng

**Lưu ý:** Vercel sẽ tự động liên kết với GitHub của bạn

---

## 🎯 BƯỚC 4: Deploy Từ GitHub (3 phút)

### 4.1. Import Project

1. Sau khi đăng nhập Vercel, bạn sẽ thấy Dashboard
2. Click nút **"Add New..."** (góc trên bên phải)
3. Chọn **"Project"**

### 4.2. Import Git Repository

1. Bạn sẽ thấy danh sách repositories từ GitHub
2. Tìm **"mathenglish-kids"**
3. Click nút **"Import"** bên cạnh tên repository

### 4.3. Configure Project

**Màn hình Configure Project:**

```
Project Name: mathenglish-kids
Framework Preset: Vite (tự động nhận diện)
Root Directory: ./ (để mặc định)
Build Command: npm run build (tự động)
Output Directory: dist (tự động)
Install Command: npm install (tự động)
```

**Để tất cả mặc định, Vercel tự động nhận diện!**

### 4.4. Environment Variables (Tùy Chọn)

**Nếu cần thêm API keys:**
1. Click **"Environment Variables"**
2. Thêm biến (nếu có):
   ```
   Name: VITE_API_KEY
   Value: [your-api-key]
   ```
3. Click **"Add"**

**Hiện tại:** Có thể bỏ qua bước này vì app chạy offline

### 4.5. Deploy

1. Click nút **"Deploy"** (màu đen, to)
2. Vercel bắt đầu build:
   ```
   ⏳ Cloning repository...
   ⏳ Installing dependencies...
   ⏳ Building...
   ⏳ Deploying...
   ```
3. Đợi 2-3 phút
4. Thấy màn hình **"Congratulations!"** với confetti 🎉
5. ✅ Deploy thành công!

---

## 🎯 BƯỚC 5: Lấy Link Website (1 phút)

### 5.1. Xem Link

Sau khi deploy xong, bạn sẽ thấy:

```
🎉 Congratulations!

Your project has been deployed!

https://mathenglish-kids.vercel.app
```

### 5.2. Test Website

1. Click vào link
2. Website mở ra
3. Test các tính năng:
   - ✅ Trang chủ load được
   - ✅ Navigation hoạt động
   - ✅ Chọn grade và module
   - ✅ Bài học load được
   - ✅ Audio phát được
   - ✅ Exercises hoạt động

### 5.3. Chia Sẻ Link

Copy link và chia sẻ:
```
https://mathenglish-kids.vercel.app
```

---

## 📊 Sau Khi Deploy

### Dashboard Vercel

Vào: **https://vercel.com/dashboard**

Bạn sẽ thấy:
- **Project:** mathenglish-kids
- **Status:** Ready
- **Domains:** mathenglish-kids.vercel.app
- **Last Deployed:** [thời gian]

### Deployments

Click vào project → Tab **"Deployments"**

Xem:
- Build logs
- Deploy history
- Performance metrics

### Settings

Click vào project → Tab **"Settings"**

Có thể:
- Đổi tên domain
- Thêm custom domain
- Cấu hình environment variables
- Xem analytics

---

## 🔄 Cập Nhật Code (Tự Động)

### Mỗi Khi Bạn Sửa Code:

**Dùng GitHub Desktop:**
1. Mở GitHub Desktop
2. Thấy danh sách files đã sửa
3. Điền commit message: "Update [tính năng gì]"
4. Click **"Commit to main"**
5. Click **"Push origin"**
6. ✅ Vercel tự động build và deploy!

**Dùng Command Line:**
```bash
git add .
git commit -m "Update [tính năng gì]"
git push
```

### Vercel Tự Động:
1. Nhận thông báo có code mới
2. Tự động build
3. Tự động deploy
4. Website cập nhật sau 2-3 phút

---

## 🎨 Tùy Chỉnh Domain (Tùy Chọn)

### Đổi Tên Subdomain Miễn Phí

1. Vào Vercel Dashboard
2. Click vào project **"mathenglish-kids"**
3. Tab **"Settings"** → **"Domains"**
4. Click **"Edit"** bên cạnh domain hiện tại
5. Đổi tên: `ten-moi.vercel.app`
6. Click **"Save"**

### Thêm Custom Domain (Nếu Có)

**Nếu bạn có domain riêng (ví dụ: mathenglish.com):**

1. Tab **"Settings"** → **"Domains"**
2. Click **"Add"**
3. Nhập domain: `mathenglish.com`
4. Click **"Add"**
5. Vercel sẽ hướng dẫn cấu hình DNS
6. Vào nhà cung cấp domain (GoDaddy, Namecheap, etc.)
7. Thêm DNS records theo hướng dẫn
8. Đợi 24-48h để DNS propagate
9. ✅ Domain riêng hoạt động!

---

## 🔍 Troubleshooting (Xử Lý Lỗi)

### Lỗi 1: Build Failed

**Triệu chứng:** Deploy fail, thấy lỗi đỏ

**Giải pháp:**
1. Click vào deployment failed
2. Xem **"Build Logs"**
3. Tìm dòng lỗi (màu đỏ)
4. Fix lỗi trong code
5. Push lại lên GitHub

**Test local trước:**
```bash
npm run build
npm run preview
```

### Lỗi 2: 404 Not Found Khi Refresh

**Triệu chứng:** Trang chủ OK, nhưng refresh trang con → 404

**Giải pháp:** Đã fix trong `vercel.json`
```json
"rewrites": [
  {
    "source": "/(.*)",
    "destination": "/index.html"
  }
]
```

### Lỗi 3: Audio Files Không Load

**Triệu chứng:** Exercises load nhưng audio không phát

**Kiểm tra:**
1. Vào browser console (F12)
2. Xem có lỗi 404 cho audio files không
3. Kiểm tra `public/audio/` có 320 files MP3

**Giải pháp:**
- Đảm bảo `vite.config.ts` có `publicDir: 'public'`
- Đảm bảo audio files đã push lên GitHub

### Lỗi 4: Repository Not Found

**Triệu chứng:** Vercel không thấy repository

**Giải pháp:**
1. Vào GitHub: https://github.com/settings/installations
2. Tìm **"Vercel"**
3. Click **"Configure"**
4. Chọn **"All repositories"** hoặc chọn `mathenglish-kids`
5. Click **"Save"**
6. Quay lại Vercel và refresh

---

## 📱 Test Trên Mobile

### Test Responsive

1. Mở website trên điện thoại
2. Test các tính năng:
   - Touch interactions
   - Audio playback
   - Exercises
   - Navigation

### Test Trên Nhiều Thiết Bị

- ✅ Desktop (Chrome, Firefox, Edge)
- ✅ Mobile (iOS Safari, Android Chrome)
- ✅ Tablet (iPad, Android tablet)

---

## 📊 Analytics & Monitoring

### Vercel Analytics (Miễn Phí)

1. Vào project → Tab **"Analytics"**
2. Xem:
   - Page views
   - Unique visitors
   - Top pages
   - Performance metrics

### Speed Insights

1. Tab **"Speed Insights"**
2. Xem:
   - Core Web Vitals
   - Performance score
   - Suggestions for improvement

---

## 🎯 Checklist Hoàn Thành

### Trước Deploy
- [x] ✅ Code đã hoàn thiện
- [x] ✅ Build thành công local
- [x] ✅ Files bảo mật trong .gitignore
- [x] ✅ Audio files đã có (320 files)

### Deploy
- [ ] Đăng ký GitHub
- [ ] Upload code lên GitHub
- [ ] Đăng ký Vercel
- [ ] Import project từ GitHub
- [ ] Deploy thành công
- [ ] Test website hoạt động

### Sau Deploy
- [ ] Test tất cả tính năng
- [ ] Test trên mobile
- [ ] Chia sẻ link với người khác
- [ ] Monitor analytics

---

## 🎊 Hoàn Thành!

Chúc mừng! Website của bạn đã online tại:

```
🌐 https://mathenglish-kids.vercel.app
```

### Chia Sẻ:

```
🎉 MathEnglish Kids đã online!

🔗 Link: https://mathenglish-kids.vercel.app

📚 Tính năng:
✅ 40 bài học (Grade 1-5)
✅ 320 exercises với audio chất lượng cao
✅ Teacher Mode đầy đủ
✅ Student Dashboard
✅ Offline-first
✅ Song ngữ Anh-Việt

🎯 Dành cho: Học sinh tiểu học (6-11 tuổi)

💰 Miễn phí 100%!
```

---

## 📞 Hỗ Trợ

### Nếu Gặp Vấn Đề:

1. **Xem logs:** Vercel Dashboard → Deployments → View logs
2. **Test local:** `npm run build && npm run preview`
3. **Check GitHub:** Đảm bảo code đã push
4. **Vercel Docs:** https://vercel.com/docs

### Liên Hệ:

- **Vercel Support:** https://vercel.com/support
- **GitHub Support:** https://support.github.com

---

**Chúc bạn deploy thành công! 🚀**

Nếu cần hỗ trợ thêm, hãy hỏi tôi!
