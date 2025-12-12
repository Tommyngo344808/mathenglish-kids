import { Achievement } from '../types/gamification';

export const ACHIEVEMENTS: Achievement[] = [
  // Streak Achievements
  {
    id: 'streak-3',
    title: { en: 'Three Day Streak', vi: 'Học 3 ngày liên tiếp' },
    description: { en: 'Learn for 3 days in a row', vi: 'Học liên tục 3 ngày' },
    icon: '🔥',
    category: 'STREAK',
    requirement: { type: 'streak', value: 3 },
    reward: { xp: 100, coins: 50, badge: 'streak-bronze' },
  },
  {
    id: 'streak-7',
    title: { en: 'Week Warrior', vi: 'Chiến binh tuần' },
    description: { en: 'Learn for 7 days in a row', vi: 'Học liên tục 7 ngày' },
    icon: '🔥',
    category: 'STREAK',
    requirement: { type: 'streak', value: 7 },
    reward: { xp: 300, coins: 150, badge: 'streak-silver' },
  },
  {
    id: 'streak-30',
    title: { en: 'Month Master', vi: 'Bậc thầy tháng' },
    description: { en: 'Learn for 30 days in a row', vi: 'Học liên tục 30 ngày' },
    icon: '🔥',
    category: 'STREAK',
    requirement: { type: 'streak', value: 30 },
    reward: { xp: 1000, coins: 500, badge: 'streak-gold' },
  },

  // Mastery Achievements
  {
    id: 'perfect-10',
    title: { en: 'Perfect Ten', vi: '10 điểm hoàn hảo' },
    description: { en: 'Get 100% on 10 lessons', vi: 'Đạt 100% ở 10 bài học' },
    icon: '💯',
    category: 'MASTERY',
    requirement: { type: 'perfect_lessons', value: 10 },
    reward: { xp: 500, coins: 200, badge: 'perfect-bronze' },
  },
  {
    id: 'perfect-50',
    title: { en: 'Perfectionist', vi: 'Người hoàn hảo' },
    description: { en: 'Get 100% on 50 lessons', vi: 'Đạt 100% ở 50 bài học' },
    icon: '💯',
    category: 'MASTERY',
    requirement: { type: 'perfect_lessons', value: 50 },
    reward: { xp: 2000, coins: 800, badge: 'perfect-gold' },
  },

  // Speed Achievements
  {
    id: 'speed-demon',
    title: { en: 'Speed Demon', vi: 'Tốc độ ánh sáng' },
    description: { en: 'Complete a lesson in under 5 minutes', vi: 'Hoàn thành bài học dưới 5 phút' },
    icon: '⚡',
    category: 'SPEED',
    requirement: { type: 'lesson_time', value: 300 },
    reward: { xp: 200, coins: 100, badge: 'speed' },
  },

  // Milestone Achievements
  {
    id: 'first-lesson',
    title: { en: 'First Steps', vi: 'Bước đầu tiên' },
    description: { en: 'Complete your first lesson', vi: 'Hoàn thành bài học đầu tiên' },
    icon: '🎯',
    category: 'MILESTONE',
    requirement: { type: 'lessons_completed', value: 1 },
    reward: { xp: 50, coins: 25, badge: 'first-lesson' },
  },
  {
    id: 'lesson-10',
    title: { en: 'Getting Started', vi: 'Khởi đầu tốt' },
    description: { en: 'Complete 10 lessons', vi: 'Hoàn thành 10 bài học' },
    icon: '📚',
    category: 'MILESTONE',
    requirement: { type: 'lessons_completed', value: 10 },
    reward: { xp: 200, coins: 100, badge: 'lessons-10' },
  },
  {
    id: 'lesson-50',
    title: { en: 'Dedicated Learner', vi: 'Học sinh chăm chỉ' },
    description: { en: 'Complete 50 lessons', vi: 'Hoàn thành 50 bài học' },
    icon: '📖',
    category: 'MILESTONE',
    requirement: { type: 'lessons_completed', value: 50 },
    reward: { xp: 1000, coins: 500, badge: 'lessons-50' },
  },
  {
    id: 'lesson-100',
    title: { en: 'Century Club', vi: 'Câu lạc bộ trăm bài' },
    description: { en: 'Complete 100 lessons', vi: 'Hoàn thành 100 bài học' },
    icon: '🏆',
    category: 'MILESTONE',
    requirement: { type: 'lessons_completed', value: 100 },
    reward: { xp: 3000, coins: 1500, badge: 'lessons-100' },
  },
  {
    id: 'level-5',
    title: { en: 'Rising Star', vi: 'Ngôi sao đang lên' },
    description: { en: 'Reach level 5', vi: 'Đạt cấp độ 5' },
    icon: '⭐',
    category: 'MILESTONE',
    requirement: { type: 'level', value: 5 },
    reward: { xp: 300, coins: 150, badge: 'level-5' },
  },
  {
    id: 'level-10',
    title: { en: 'Math Hero', vi: 'Anh hùng Toán học' },
    description: { en: 'Reach level 10', vi: 'Đạt cấp độ 10' },
    icon: '🦸',
    category: 'MILESTONE',
    requirement: { type: 'level', value: 10 },
    reward: { xp: 800, coins: 400, badge: 'level-10' },
  },
  {
    id: 'level-20',
    title: { en: 'Math Legend', vi: 'Huyền thoại Toán học' },
    description: { en: 'Reach level 20', vi: 'Đạt cấp độ 20' },
    icon: '👑',
    category: 'MILESTONE',
    requirement: { type: 'level', value: 20 },
    reward: { xp: 2000, coins: 1000, badge: 'level-20' },
  },

  // Module Completion
  {
    id: 'module-complete-1',
    title: { en: 'Forest Explorer', vi: 'Nhà thám hiểm rừng' },
    description: { en: 'Complete The Number Forest module', vi: 'Hoàn thành chương Khu Rừng Số Đếm' },
    icon: '🌲',
    category: 'MILESTONE',
    requirement: { type: 'module_complete', value: 1 },
    reward: { xp: 500, coins: 250, badge: 'forest-complete' },
  },
  {
    id: 'grade-complete-1',
    title: { en: 'Grade 1 Champion', vi: 'Nhà vô địch lớp 1' },
    description: { en: 'Complete all Grade 1 lessons', vi: 'Hoàn thành tất cả bài học lớp 1' },
    icon: '🏅',
    category: 'MILESTONE',
    requirement: { type: 'grade_complete', value: 1 },
    reward: { xp: 5000, coins: 2500, badge: 'grade-1-complete' },
  },

  // Vocabulary
  {
    id: 'vocab-50',
    title: { en: 'Word Collector', vi: 'Người sưu tầm từ' },
    description: { en: 'Learn 50 English words', vi: 'Học 50 từ tiếng Anh' },
    icon: '📝',
    category: 'MASTERY',
    requirement: { type: 'vocabulary', value: 50 },
    reward: { xp: 400, coins: 200, badge: 'vocab-50' },
  },
  {
    id: 'vocab-200',
    title: { en: 'Vocabulary Master', vi: 'Bậc thầy từ vựng' },
    description: { en: 'Learn 200 English words', vi: 'Học 200 từ tiếng Anh' },
    icon: '📚',
    category: 'MASTERY',
    requirement: { type: 'vocabulary', value: 200 },
    reward: { xp: 2000, coins: 1000, badge: 'vocab-200' },
  },

  // Social
  {
    id: 'first-friend',
    title: { en: 'Making Friends', vi: 'Kết bạn' },
    description: { en: 'Add your first friend', vi: 'Thêm bạn bè đầu tiên' },
    icon: '👥',
    category: 'SOCIAL',
    requirement: { type: 'friends', value: 1 },
    reward: { xp: 100, coins: 50, badge: 'social' },
  },
];
