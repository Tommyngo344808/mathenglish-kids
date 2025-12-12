# 🚀 Deploy Nhanh - 5 Phút

## Bước 1: Tạo Tài Khoản (1 phút)

1. **GitHub:** https://github.com → Sign up
2. **Vercel:** https://vercel.com → Sign up with GitHub

## Bước 2: Upload Code Lên GitHub (2 phút)

### Cách Dễ Nhất - Dùng GitHub Desktop:

1. Tải: https://desktop.github.com
2. Cài đặt và đăng nhập
3. File → Add Local Repository
4. Chọn thư mục dự án này
5. Click "Publish repository"
6. Đặt tên: `mathenglish-kids`
7. ✅ Bỏ chọn "Keep this code private"
8. Click "Publish"

### Hoặc Dùng Command Line:

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/USERNAME/mathenglish-kids.git
git push -u origin main
```

## Bước 3: Deploy Lên Vercel (2 phút)

1. Vào: https://vercel.com/dashboard
2. Click "Add New..." → "Project"
3. Chọn repository `mathenglish-kids`
4. Click "Import"
5. Click "Deploy"
6. Đợi 2-3 phút
7. ✅ Xong!

## Link Website:

Sau khi deploy xong, bạn sẽ có link:
```
https://mathenglish-kids.vercel.app
```

## ✅ Hoàn Thành!

Website của bạn đã online và có thể truy cập từ bất kỳ đâu!

---

**Lưu ý:**
- Mỗi khi push code mới lên GitHub, Vercel tự động cập nhật website
- Miễn phí hoàn toàn
- HTTPS tự động
- Tốc độ nhanh (CDN toàn cầu)

**Cần hỗ trợ?** Xem file `HUONG_DAN_DEPLOY.md` để biết chi tiết hơn.
