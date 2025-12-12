# 🚀 Hướng Dẫn Deploy MathEnglish Kids

**Ngày:** 12 tháng 12, 2025  
**Trạng thái:** ✅ Sẵn sàng deploy

---

## 📊 Tổng Quan Dự Án

- **Tên:** MathEnglish Kids - LMS cho học sinh tiểu học
- **Công nghệ:** React + TypeScript + Vite
- **Kích thước:** ~12.17 MB (bao gồm 320 file audio)
- **Tính năng:** Offline-first, không cần database ban đầu

---

## 🎯 Top 3 Nền Tảng Hosting Miễn Phí

### 1. ⭐ Vercel (KHUYẾN NGHỊ NHẤT)

**Ưu điểm:**
- ✅ Miễn phí hoàn toàn cho dự án cá nhân
- ✅ Deploy tự động từ GitHub
- ✅ CDN toàn cầu (tốc độ nhanh)
- ✅ HTTPS miễn phí
- ✅ Hỗ trợ Vite/React tốt nhất
- ✅ Không giới hạn bandwidth
- ✅ Domain miễn phí: `ten-du-an.vercel.app`

**Giới hạn:**
- 100GB bandwidth/tháng (đủ cho hàng nghìn người dùng)
- 100 deployments/ngày

### 2. ⭐ Netlify

**Ưu điểm:**
- ✅ Miễn phí 100GB bandwidth/tháng
- ✅ Deploy dễ dàng
- ✅ HTTPS miễn phí
- ✅ Form handling
- ✅ Domain miễn phí: `ten-du-an.netlify.app`

**Giới hạn:**
- 100GB bandwidth/tháng
- 300 build minutes/tháng

### 3. GitHub Pages

**Ưu điểm:**
- ✅ Miễn phí hoàn toàn
- ✅ Tích hợp GitHub
- ✅ Domain: `username.github.io/repo-name`

**Nhược điểm:**
- ⚠️ Chỉ hỗ trợ static sites
- ⚠️ Cần cấu hình thêm cho React Router

---

## 🚀 PHƯƠNG ÁN 1: Deploy Lên Vercel (Khuyến Nghị)

### Bước 1: Chuẩn Bị

1. **Tạo tài khoản GitHub** (nếu chưa có)
   - Truy cập: https://github.com
   - Đăng ký miễn phí

2. **Tạo tài khoản Vercel**
   - Truy cập: https://vercel.com
   - Click "Sign Up"
   - Chọn "Continue with GitHub" (đăng nhập bằng GitHub)

### Bước 2: Upload Code Lên GitHub

**Cách 1: Dùng GitHub Desktop (Dễ nhất)**

1. Tải GitHub Desktop: https://desktop.github.com
2. Cài đặt và đăng nhập
3. Click "File" → "Add Local Repository"
4. Chọn thư mục dự án của bạn
5. Click "Publish repository"
6. Đặt tên: `mathenglish-kids`
7. ✅ Bỏ chọn "Keep this code private" (để public)
8. Click "Publish repository"

**Cách 2: Dùng Command Line**

```bash
# Khởi tạo Git (nếu chưa có)
git init

# Thêm tất cả files
git add .

# Commit
git commit -m "Initial commit - MathEnglish Kids LMS"

# Tạo repository trên GitHub rồi chạy:
git remote add origin https://github.com/USERNAME/mathenglish-kids.git
git branch -M main
git push -u origin main
```

### Bước 3: Deploy Lên Vercel

1. **Đăng nhập Vercel**
   - Truy cập: https://vercel.com/dashboard
   - Đăng nhập bằng GitHub

2. **Import Project**
   - Click "Add New..." → "Project"
   - Chọn repository `mathenglish-kids`
   - Click "Import"

3. **Cấu Hình Build**
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
   - ✅ Để mặc định (Vercel tự động nhận diện)

4. **Deploy**
   - Click "Deploy"
   - Đợi 2-3 phút
   - ✅ Xong! Website của bạn đã online

5. **Lấy Link**
   - Link sẽ có dạng: `https://mathenglish-kids.vercel.app`
   - Hoặc: `https://mathenglish-kids-abc123.vercel.app`

### Bước 4: Cấu Hình Domain (Tùy Chọn)

**Domain miễn phí từ Vercel:**
- Mặc định: `mathenglish-kids.vercel.app`
- Có thể đổi tên trong Settings

**Domain riêng (nếu có):**
1. Vào Settings → Domains
2. Thêm domain của bạn
3. Cấu hình DNS theo hướng dẫn

---

## 🚀 PHƯƠNG ÁN 2: Deploy Lên Netlify

### Bước 1: Chuẩn Bị

1. Upload code lên GitHub (giống Vercel)
2. Tạo tài khoản Netlify: https://netlify.com

### Bước 2: Deploy

1. **Đăng nhập Netlify**
   - Click "Sign up" → "GitHub"

2. **Import Project**
   - Click "Add new site" → "Import an existing project"
   - Chọn "GitHub"
   - Chọn repository `mathenglish-kids`

3. **Cấu Hình Build**
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Click "Deploy site"

4. **Lấy Link**
   - Link: `https://random-name-123.netlify.app`
   - Có thể đổi tên trong Site settings

---

## 🚀 PHƯƠNG ÁN 3: Deploy Lên GitHub Pages

### Bước 1: Cài Đặt gh-pages

```bash
npm install --save-dev gh-pages
```

### Bước 2: Cập Nhật package.json

Thêm vào `package.json`:

```json
{
  "homepage": "https://USERNAME.github.io/mathenglish-kids",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

### Bước 3: Cập Nhật vite.config.ts

```typescript
export default defineConfig({
  base: '/mathenglish-kids/', // Tên repository
  // ... các config khác
})
```

### Bước 4: Deploy

```bash
npm run deploy
```

Website sẽ có tại: `https://USERNAME.github.io/mathenglish-kids`

---

## ⚠️ LƯU Ý QUAN TRỌNG

### 1. File google-cloud-key.json

**QUAN TRỌNG:** Không upload file này lên GitHub!

- File này chứa thông tin bảo mật
- Đã được thêm vào `.gitignore`
- Chỉ dùng trên máy local để generate audio

### 2. File Audio

- ✅ Tất cả 320 file MP3 đã được generate
- ✅ Nằm trong `public/audio/`
- ✅ Sẽ được upload cùng code
- ✅ Tổng dung lượng: 12.17 MB (chấp nhận được)

### 3. Environment Variables

Nếu cần dùng API keys:

**Vercel:**
1. Vào Settings → Environment Variables
2. Thêm biến: `VITE_API_KEY=your_key`

**Netlify:**
1. Vào Site settings → Environment variables
2. Thêm biến tương tự

### 4. Build Time

- Lần đầu: 3-5 phút
- Các lần sau: 1-2 phút
- Vercel/Netlify tự động build khi push code mới

---

## 📝 Checklist Trước Khi Deploy

- [x] Code đã hoàn thiện
- [x] Đã test trên local (`npm run dev`)
- [x] Đã build thành công (`npm run build`)
- [x] File `.gitignore` đã được tạo
- [x] File `google-cloud-key.json` trong `.gitignore`
- [x] Tất cả audio files đã được generate
- [x] File `vercel.json` đã được tạo
- [x] File `netlify.toml` đã được tạo
- [ ] Đã tạo tài khoản GitHub
- [ ] Đã upload code lên GitHub
- [ ] Đã tạo tài khoản Vercel/Netlify
- [ ] Đã deploy thành công

---

## 🧪 Test Build Trước Khi Deploy

```bash
# Build dự án
npm run build

# Preview build
npm run preview

# Mở browser: http://localhost:4173
# Test tất cả tính năng
```

**Kiểm tra:**
- ✅ Tất cả trang load được
- ✅ Audio files phát được
- ✅ Exercises hoạt động
- ✅ Navigation hoạt động
- ✅ Không có lỗi console

---

## 🔧 Xử Lý Lỗi Thường Gặp

### Lỗi 1: "Failed to load module"

**Nguyên nhân:** Đường dẫn import sai

**Giải pháp:**
- Kiểm tra tất cả import paths
- Đảm bảo case-sensitive đúng

### Lỗi 2: "404 Not Found" khi refresh

**Nguyên nhân:** React Router không được cấu hình

**Giải pháp:**
- Vercel/Netlify: Đã có trong config
- GitHub Pages: Cần thêm 404.html

### Lỗi 3: Audio files không load

**Nguyên nhân:** Đường dẫn public folder sai

**Giải pháp:**
- Đảm bảo `vite.config.ts` có `publicDir: 'public'`
- Audio files phải trong `public/audio/`

### Lỗi 4: Build quá lâu

**Nguyên nhân:** Dependencies lớn

**Giải pháp:**
- Bình thường, lần đầu sẽ lâu
- Các lần sau sẽ nhanh hơn (cache)

---

## 📊 So Sánh Các Nền Tảng

| Tính năng | Vercel | Netlify | GitHub Pages |
|-----------|--------|---------|--------------|
| **Giá** | Miễn phí | Miễn phí | Miễn phí |
| **Bandwidth** | Không giới hạn | 100GB/tháng | 100GB/tháng |
| **Build time** | Nhanh | Nhanh | Trung bình |
| **Auto deploy** | ✅ | ✅ | ⚠️ Manual |
| **HTTPS** | ✅ | ✅ | ✅ |
| **Custom domain** | ✅ | ✅ | ✅ |
| **CDN** | ✅ Toàn cầu | ✅ Toàn cầu | ✅ |
| **Dễ dùng** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ |
| **Khuyến nghị** | ✅ Tốt nhất | ✅ Tốt | ⚠️ OK |

---

## 🎯 Khuyến Nghị Cuối Cùng

### Cho Dự Án Này (MathEnglish Kids):

**Chọn Vercel** vì:
1. ✅ Miễn phí hoàn toàn
2. ✅ Hỗ trợ Vite/React tốt nhất
3. ✅ Tốc độ nhanh nhất
4. ✅ Deploy tự động
5. ✅ Không giới hạn bandwidth
6. ✅ Dễ dùng nhất

### Quy Trình Deploy Nhanh (5 phút):

1. **Upload lên GitHub** (2 phút)
   - Dùng GitHub Desktop
   - Hoặc command line

2. **Deploy lên Vercel** (3 phút)
   - Đăng nhập Vercel
   - Import từ GitHub
   - Click Deploy
   - ✅ Xong!

---

## 📞 Hỗ Trợ

### Nếu Gặp Vấn Đề:

1. **Kiểm tra build local:**
   ```bash
   npm run build
   npm run preview
   ```

2. **Xem logs trên Vercel/Netlify:**
   - Vào Deployments
   - Click vào deployment mới nhất
   - Xem logs để tìm lỗi

3. **Tài liệu:**
   - Vercel: https://vercel.com/docs
   - Netlify: https://docs.netlify.com
   - Vite: https://vitejs.dev/guide/static-deploy.html

---

## ✅ Sau Khi Deploy Thành Công

### Chia Sẻ Link:

```
🎉 MathEnglish Kids đã online!

Link: https://mathenglish-kids.vercel.app

Tính năng:
✅ 40 bài học (Grade 1-5)
✅ 320 exercises với audio
✅ Teacher Mode
✅ Student Dashboard
✅ Offline-first
✅ Bilingual (English/Vietnamese)
```

### Cập Nhật Code:

Mỗi khi bạn push code mới lên GitHub:
1. Vercel/Netlify tự động build
2. Website tự động cập nhật
3. Không cần làm gì thêm!

---

**Chúc bạn deploy thành công! 🚀**

Nếu cần hỗ trợ thêm, hãy hỏi tôi!
