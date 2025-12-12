<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# 🎮 MathEnglish Kids - Ứng dụng học Toán song ngữ cho trẻ em

Ứng dụng học Toán kết hợp tiếng Anh dành cho trẻ em Việt Nam từ lớp 1-5, với giao diện 3D game-like hấp dẫn!

## 🚀 Demo & Deploy

**🌐 Live Demo:** [https://mathenglish-kids.vercel.app](https://mathenglish-kids.vercel.app) *(Sẽ có sau khi deploy)*

**📖 Hướng dẫn deploy:**
- [DEPLOY_NHANH.md](./DEPLOY_NHANH.md) - Quick start 5 phút
- [HUONG_DAN_DEPLOY.md](./HUONG_DAN_DEPLOY.md) - Hướng dẫn chi tiết
- [DEPLOY_CHECKLIST.md](./DEPLOY_CHECKLIST.md) - Checklist đầy đủ

**🎯 Deploy miễn phí lên:**
- ✅ Vercel (Khuyến nghị)
- ✅ Netlify
- ✅ GitHub Pages

## 🎓 Chương Trình Học Nâng Cao

### ✅ Module 1: The Number Forest (75% Hoàn Thành)
**6/8 bài học đã được nâng cấp với nội dung tiếng Anh phong phú:**

- ✅ **Lesson 1**: Apple Picking Adventure (Số 1-5) - 7 exercises, 110 XP
- ✅ **Lesson 2**: Shopping Adventure (Số 6-10) - 6 exercises, 90 XP
- ✅ **Lesson 3**: Number Games (Ôn tập 1-10) - 6 exercises, 90 XP
- ✅ **Lesson 4**: Number Writing Workshop (Viết số 0-9) - 6 exercises, 89 XP
- ✅ **Lesson 5**: Rocket Launch (Số 0 & Đếm ngược) - 6 exercises, 90 XP
- ✅ **Lesson 6**: Forest Adventure Quiz (Kiểm tra giữa kỳ) - 6 exercises, 95 XP
- 🔄 **Lesson 7**: Birthday Party (Số 11-20) - Đang nâng cấp
- 🔄 **Lesson 8**: Forest Challenge (Kiểm tra cuối) - Đang nâng cấp

**Đặc điểm nội dung mới:**
- 📖 Story-based contexts (vườn táo, mua sắm, phóng tên lửa)
- 🌍 Real-life applications (cơ thể, gia đình, lớp học, trò chơi)
- 🦉 Character interactions (Owl guide, Rabbit friend, Fox family)
- 📚 Grammar explanations (plural rules, sentence structures)
- 💬 Conversation practice (questions & answers)
- 🎯 CPA method (Concrete → Pictorial → Abstract)
- ✨ Practical vocabulary (immediately usable phrases)

**Xem chi tiết:** [ENHANCED_LESSONS_SUMMARY.md](./ENHANCED_LESSONS_SUMMARY.md) | [CURRICULUM_ROADMAP.md](./CURRICULUM_ROADMAP.md)

## ✨ Tính năng nổi bật

### 🎨 Giao diện 3D Game Map
- **Đường đi vòng vèo** như Super Mario
- **Islands 3D** cho mỗi module
- **Animated mascot** (Owl) hướng dẫn
- **Decorative elements** (trees, flowers, clouds)
- **Sky background** với sun, clouds, birds

### 🎮 6 Loại Bài Tập Tương Tác
1. Multiple Choice (Trắc nghiệm)
2. Number Input (Nhập số với bàn phím ảo)
3. True/False (Đúng/Sai)
4. Drag & Drop (Kéo thả)
5. Matching (Ghép cặp)
6. Sorting (Sắp xếp)

### 🏆 Gamification Đầy Đủ
- XP & Level system
- Coins & Shop
- Avatar customization (8 avatars, 13 accessories, 5 pets)
- 20+ Achievements
- Daily challenges
- Streak tracking
- Leaderboard

### 📊 Parent Dashboard
- Theo dõi tiến độ chi tiết
- Weekly activity charts
- Performance analysis
- AI recommendations

## 🚀 Chạy App

### Prerequisites
- Node.js (v18+)
- npm hoặc yarn

### Installation

1. **Clone repository**
```bash
git clone <repo-url>
cd mathenglish-kids
```

2. **Install dependencies**
```bash
npm install
```

3. **Run development server**
```bash
npm run dev
```

4. **Open browser**
```
http://localhost:5173
```

## 🎯 Hướng dẫn sử dụng

### Cho Học Sinh:
1. Chọn **Role Selection** → **Student**
2. Login (mock authentication)
3. Xem **Dashboard** với stats và daily challenges
4. Vào **Learning Path** (Bản đồ phiêu lưu)
5. Chọn **Module** (Island)
6. Click vào **Lesson Node** trên đường đi
7. Hoàn thành bài tập → Nhận XP & Coins
8. Customize avatar tại **Avatar Shop**
9. Xem achievements tại **Achievements**

### Cho Phụ Huynh:
1. Chọn **Role Selection** → **Parent**
2. Xem **Parent Dashboard**
3. Theo dõi tiến độ, stats, recommendations

## 📁 Cấu trúc Project

```
mathenglish-kids/
├── components/          # UI components
│   ├── exercises/      # 6 exercise types
│   └── ...
├── pages/              # Page components
│   ├── Student/       # Student pages (3D enhanced)
│   └── Parent/        # Parent dashboard
├── stores/            # Zustand state management
├── data/              # Curriculum, avatars, achievements
├── types/             # TypeScript definitions
├── utils/             # Utilities (sound manager)
├── tailwind.config.js # Tailwind + custom animations
└── index.css          # Custom CSS + 3D effects
```

## 🎨 Design Highlights

- **3D Effects**: Box shadows, transforms, perspectives
- **Animations**: Float, sway, bounce, confetti
- **Gradients**: Colorful backgrounds
- **Responsive**: Mobile-first design
- **Accessibility**: Keyboard navigation, reduced motion

## 🛠️ Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS
- Zustand (state management)
- React Router v7
- Lucide React (icons)

## 📊 Current Content

- **1 Complete Lesson**: Grade 1, Module 1, Lesson 1 (Numbers 1-5)
  - 6 exercises covering all types
  - ~100 XP available
  - Vocabulary review

## 🎯 Roadmap

- [ ] More lesson content
- [ ] Backend API integration
- [ ] Real audio files
- [ ] Video lessons
- [ ] Multiplayer features
- [ ] AI tutor chatbot
- [ ] Offline mode

## 📝 Documentation

- `FEATURES.md` - Detailed feature list
- `IMPLEMENTATION_SUMMARY.md` - Complete implementation summary

## 🎉 Demo Flow

1. Start app → Landing page
2. Click "Start Learning" → Role Selection
3. Choose "Student" → Login
4. Dashboard → See stats, challenges
5. Click "Bản Đồ Phiêu Lưu" → 3D Game Map
6. Explore winding path with islands
7. Click lesson node → Play lesson
8. Complete exercises → Earn rewards
9. Customize avatar → Buy accessories
10. Check achievements → View progress

## 🌟 Key Features for Kids

✅ Colorful 3D graphics
✅ Smooth animations
✅ Friendly mascot (Owl)
✅ Instant feedback
✅ Rewards & achievements
✅ Fun sound effects
✅ Easy navigation
✅ Bilingual support (Vietnamese/English)

## 📱 Responsive Design

- Desktop: Full 3D effects
- Tablet: Optimized layout
- Mobile: Touch-friendly, simplified animations

## 🎮 Ready to Play!

The app is fully functional and ready for:
- User testing
- Content creation
- Backend integration
- Production deployment

**Have fun learning Math & English! 🚀📚**
