/**
 * Grade 3 - Module 1: Multiplication and Division to 100
 * CPA-Aligned Lessons with Visual Models
 * 
 * Module Structure: 8 Lessons
 * - Lesson 1: Multiplication Tables 3 and 4
 * - Lesson 2: Multiplication Tables 6 and 7
 * - Lesson 3: Multiplication Tables 8 and 9
 * - Lesson 4: Division Facts Related to Multiplication
 * - Lesson 5: Multiplication and Division Word Problems
 * - Lesson 6: Properties of Multiplication
 * - Lesson 7: Mid-Module Review
 * - Lesson 8: Module Assessment
 */

import { 
  LessonContent, 
  ExerciseType, 
  DifficultyLevel
} from '../../types/exercise';

// ============================================================================
// LESSON 1: Multiplication Tables 3 and 4
// ============================================================================

export const LESSON_G3_M1_L1_CPA: LessonContent = {
  lessonId: 'g3-m1-l1-cpa',
  introduction: {
    title: { en: 'Multiplication Tables 3 and 4', vi: 'Bảng nhân 3 và 4' },
    content: { en: 'Let\'s master the 3 and 4 times tables!', vi: 'Hãy thành thạo bảng nhân 3 và 4!' }
  },
  exercises: [
    {
      id: 'g3-m1-l1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at 4 groups: 🍎🍎🍎 | 🍎🍎🍎 | 🍎🍎🍎 | 🍎🍎🍎. How many apples in total?', vi: 'Nhìn 4 nhóm: 🍎🍎🍎 | 🍎🍎🍎 | 🍎🍎🍎 | 🍎🍎🍎. Tổng cộng bao nhiêu quả táo?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'NINE', vi: 'CHÍN' } },
        { id: 'b', content: { en: 'TWELVE', vi: 'MƯỜI HAI' } },
        { id: 'c', content: { en: 'FIFTEEN', vi: 'MƯỜI LĂM' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '4 × 3 = 12 apples!', vi: '4 × 3 = 12 quả táo!' }
    },
    {
      id: 'g3-m1-l1-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 3 × 5?', vi: '3 × 5 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 15,
      explanation: { en: '3 × 5 = 15!', vi: '3 × 5 = 15!' }
    },
    {
      id: 'g3-m1-l1-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at the pattern: 3, 6, 9, 12, 15, 18. What comes next?', vi: 'Nhìn quy luật: 3, 6, 9, 12, 15, 18. Số tiếp theo là gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '20', vi: '20' } },
        { id: 'b', content: { en: '21', vi: '21' } },
        { id: 'c', content: { en: '22', vi: '22' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '21! Counting by 3s: 3 × 7 = 21!', vi: '21! Đếm nhảy 3: 3 × 7 = 21!' }
    },
    {
      id: 'g3-m1-l1-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match multiplication problems', vi: 'Ghép bài toán nhân' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'ans1', content: '12' },
        { id: 'ans2', content: '16' },
        { id: 'ans3', content: '24' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '3 × 4', vi: '3 × 4' }, correctItemIds: ['ans1'] },
        { id: 'zone2', label: { en: '4 × 4', vi: '4 × 4' }, correctItemIds: ['ans2'] },
        { id: 'zone3', label: { en: '4 × 6', vi: '4 × 6' }, correctItemIds: ['ans3'] }
      ],
      explanation: { en: 'Perfect! You know the 3 and 4 times tables!', vi: 'Hoàn hảo! Bạn biết bảng nhân 3 và 4!' }
    },
    {
      id: 'g3-m1-l1-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 3 × 8?', vi: '3 × 8 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 24,
      explanation: { en: '3 × 8 = 24!', vi: '3 × 8 = 24!' }
    },
    {
      id: 'g3-m1-l1-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 4 × 9?', vi: '4 × 9 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 36,
      explanation: { en: '4 × 9 = 36!', vi: '4 × 9 = 36!' }
    },
    {
      id: 'g3-m1-l1-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A box contains 4 rows of cookies with 7 cookies in each row. How many cookies are there in total?', vi: 'Một hộp có 4 hàng bánh quy với 7 bánh quy trong mỗi hàng. Tổng cộng có bao nhiêu bánh quy?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 28,
      unit: { en: 'cookies', vi: 'bánh quy' },
      explanation: { en: '4 × 7 = 28 cookies!', vi: '4 × 7 = 28 bánh quy!' }
    },
    {
      id: 'g3-m1-l1-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match the 3 and 4 times tables', vi: 'Ghép bảng nhân 3 và 4' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '3 × 6' },
        { id: 'left2', content: '4 × 5' },
        { id: 'left3', content: '3 × 9' },
        { id: 'left4', content: '4 × 8' }
      ],
      rightItems: [
        { id: 'right1', content: '18' },
        { id: 'right2', content: '20' },
        { id: 'right3', content: '27' },
        { id: 'right4', content: '32' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered 3 and 4 times tables!', vi: 'Xuất sắc! Bạn thành thạo bảng nhân 3 và 4!' }
    }
  ],
  summary: {
    title: { en: 'Great Start! ×3 ×4', vi: 'Khởi đầu tuyệt vời! ×3 ×4' },
    keyPoints: [
      { en: 'You learned the 3 times table', vi: 'Bạn đã học bảng nhân 3' },
      { en: 'You learned the 4 times table', vi: 'Bạn đã học bảng nhân 4' },
      { en: 'Count by 3s and 4s!', vi: 'Đếm nhảy 3 và 4!' }
    ],
    vocabularyReview: [
      { word: 'TIMES TABLE', translation: 'Bảng nhân', example: { en: 'Learn TIMES TABLES', vi: 'Học BẢNG NHÂN' } },
      { word: 'MULTIPLY', translation: 'Nhân', example: { en: 'MULTIPLY numbers', vi: 'NHÂN các số' } }
    ]
  }
};

// ============================================================================
// LESSON 2: Multiplication Tables 6 and 7
// ============================================================================

export const LESSON_G3_M1_L2_CPA: LessonContent = {
  lessonId: 'g3-m1-l2-cpa',
  introduction: {
    title: { en: 'Multiplication Tables 6 and 7', vi: 'Bảng nhân 6 và 7' },
    content: { en: 'Let\'s master the 6 and 7 times tables!', vi: 'Hãy thành thạo bảng nhân 6 và 7!' }
  },
  exercises: [
    {
      id: 'g3-m1-l2-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at 3 groups: 🌟🌟🌟🌟🌟🌟 | 🌟🌟🌟🌟🌟🌟 | 🌟🌟🌟🌟🌟🌟. How many stars?', vi: 'Nhìn 3 nhóm: 🌟🌟🌟🌟🌟🌟 | 🌟🌟🌟🌟🌟🌟 | 🌟🌟🌟🌟🌟🌟. Bao nhiêu ngôi sao?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'FIFTEEN', vi: 'MƯỜI LĂM' } },
        { id: 'b', content: { en: 'EIGHTEEN', vi: 'MƯỜI TÁM' } },
        { id: 'c', content: { en: 'TWENTY-ONE', vi: 'HAI MƯƠI MỘT' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '3 × 6 = 18 stars!', vi: '3 × 6 = 18 ngôi sao!' }
    },
    {
      id: 'g3-m1-l2-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 6 × 4?', vi: '6 × 4 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 24,
      explanation: { en: '6 × 4 = 24!', vi: '6 × 4 = 24!' }
    },
    {
      id: 'g3-m1-l2-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at the pattern: 7, 14, 21, 28, 35. What comes next?', vi: 'Nhìn quy luật: 7, 14, 21, 28, 35. Số tiếp theo là gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '40', vi: '40' } },
        { id: 'b', content: { en: '42', vi: '42' } },
        { id: 'c', content: { en: '45', vi: '45' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '42! Counting by 7s: 7 × 6 = 42!', vi: '42! Đếm nhảy 7: 7 × 6 = 42!' }
    },
    {
      id: 'g3-m1-l2-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match multiplication problems', vi: 'Ghép bài toán nhân' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'ans1', content: '30' },
        { id: 'ans2', content: '35' },
        { id: 'ans3', content: '42' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '6 × 5', vi: '6 × 5' }, correctItemIds: ['ans1'] },
        { id: 'zone2', label: { en: '7 × 5', vi: '7 × 5' }, correctItemIds: ['ans2'] },
        { id: 'zone3', label: { en: '6 × 7', vi: '6 × 7' }, correctItemIds: ['ans3'] }
      ],
      explanation: { en: 'Perfect! You know the 6 and 7 times tables!', vi: 'Hoàn hảo! Bạn biết bảng nhân 6 và 7!' }
    },
    {
      id: 'g3-m1-l2-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 6 × 8?', vi: '6 × 8 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 48,
      explanation: { en: '6 × 8 = 48!', vi: '6 × 8 = 48!' }
    },
    {
      id: 'g3-m1-l2-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 7 × 9?', vi: '7 × 9 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 63,
      explanation: { en: '7 × 9 = 63!', vi: '7 × 9 = 63!' }
    },
    {
      id: 'g3-m1-l2-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A garden has 7 rows of flowers with 8 flowers in each row. How many flowers are there in total?', vi: 'Một vườn có 7 hàng hoa với 8 bông hoa trong mỗi hàng. Tổng cộng có bao nhiêu bông hoa?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 56,
      unit: { en: 'flowers', vi: 'bông hoa' },
      explanation: { en: '7 × 8 = 56 flowers!', vi: '7 × 8 = 56 bông hoa!' }
    },
    {
      id: 'g3-m1-l2-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match the 6 and 7 times tables', vi: 'Ghép bảng nhân 6 và 7' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '6 × 6' },
        { id: 'left2', content: '7 × 4' },
        { id: 'left3', content: '6 × 9' },
        { id: 'left4', content: '7 × 7' }
      ],
      rightItems: [
        { id: 'right1', content: '36' },
        { id: 'right2', content: '28' },
        { id: 'right3', content: '54' },
        { id: 'right4', content: '49' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered 6 and 7 times tables!', vi: 'Xuất sắc! Bạn thành thạo bảng nhân 6 và 7!' }
    }
  ],
  summary: {
    title: { en: 'Well Done! ×6 ×7', vi: 'Làm tốt lắm! ×6 ×7' },
    keyPoints: [
      { en: 'You learned the 6 times table', vi: 'Bạn đã học bảng nhân 6' },
      { en: 'You learned the 7 times table', vi: 'Bạn đã học bảng nhân 7' },
      { en: 'Count by 6s and 7s!', vi: 'Đếm nhảy 6 và 7!' }
    ],
    vocabularyReview: [
      { word: 'PRODUCT', translation: 'Tích', example: { en: 'Find the PRODUCT', vi: 'Tìm TÍCH' } },
      { word: 'FACTOR', translation: 'Thừa số', example: { en: 'FACTORS in multiplication', vi: 'THỪA SỐ trong phép nhân' } }
    ]
  }
};

// ============================================================================
// LESSON 3: Multiplication Tables 8 and 9
// ============================================================================

export const LESSON_G3_M1_L3_CPA: LessonContent = {
  lessonId: 'g3-m1-l3-cpa',
  introduction: {
    title: { en: 'Multiplication Tables 8 and 9', vi: 'Bảng nhân 8 và 9' },
    content: { en: 'Let\'s master the 8 and 9 times tables!', vi: 'Hãy thành thạo bảng nhân 8 và 9!' }
  },
  exercises: [
    {
      id: 'g3-m1-l3-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at 4 groups: 🔵🔵🔵🔵🔵🔵🔵🔵 (8 each). How many circles total?', vi: 'Nhìn 4 nhóm: 🔵🔵🔵🔵🔵🔵🔵🔵 (8 mỗi nhóm). Tổng cộng bao nhiêu hình tròn?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'TWENTY-FOUR', vi: 'HAI MƯƠI BỐN' } },
        { id: 'b', content: { en: 'THIRTY-TWO', vi: 'BA MƯƠI HAI' } },
        { id: 'c', content: { en: 'FORTY', vi: 'BỐN MƯƠI' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '4 × 8 = 32!', vi: '4 × 8 = 32!' }
    },
    {
      id: 'g3-m1-l3-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 8 × 5?', vi: '8 × 5 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 40,
      explanation: { en: '8 × 5 = 40!', vi: '8 × 5 = 40!' }
    },
    {
      id: 'g3-m1-l3-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at the pattern: 9, 18, 27, 36, 45. What comes next?', vi: 'Nhìn quy luật: 9, 18, 27, 36, 45. Số tiếp theo là gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '50', vi: '50' } },
        { id: 'b', content: { en: '54', vi: '54' } },
        { id: 'c', content: { en: '55', vi: '55' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '54! Counting by 9s: 9 × 6 = 54!', vi: '54! Đếm nhảy 9: 9 × 6 = 54!' }
    },
    {
      id: 'g3-m1-l3-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match multiplication problems', vi: 'Ghép bài toán nhân' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'ans1', content: '48' },
        { id: 'ans2', content: '63' },
        { id: 'ans3', content: '72' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '8 × 6', vi: '8 × 6' }, correctItemIds: ['ans1'] },
        { id: 'zone2', label: { en: '9 × 7', vi: '9 × 7' }, correctItemIds: ['ans2'] },
        { id: 'zone3', label: { en: '8 × 9', vi: '8 × 9' }, correctItemIds: ['ans3'] }
      ],
      explanation: { en: 'Perfect! You know the 8 and 9 times tables!', vi: 'Hoàn hảo! Bạn biết bảng nhân 8 và 9!' }
    },
    {
      id: 'g3-m1-l3-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 8 × 7?', vi: '8 × 7 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 56,
      explanation: { en: '8 × 7 = 56!', vi: '8 × 7 = 56!' }
    },
    {
      id: 'g3-m1-l3-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 9 × 9?', vi: '9 × 9 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 81,
      explanation: { en: '9 × 9 = 81!', vi: '9 × 9 = 81!' }
    },
    {
      id: 'g3-m1-l3-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A classroom has 8 tables with 6 students at each table. How many students are there in total?', vi: 'Một lớp học có 8 bàn với 6 học sinh ở mỗi bàn. Tổng cộng có bao nhiêu học sinh?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 48,
      unit: { en: 'students', vi: 'học sinh' },
      explanation: { en: '8 × 6 = 48 students!', vi: '8 × 6 = 48 học sinh!' }
    },
    {
      id: 'g3-m1-l3-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match the 8 and 9 times tables', vi: 'Ghép bảng nhân 8 và 9' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '8 × 8' },
        { id: 'left2', content: '9 × 5' },
        { id: 'left3', content: '8 × 9' },
        { id: 'left4', content: '9 × 8' }
      ],
      rightItems: [
        { id: 'right1', content: '64' },
        { id: 'right2', content: '45' },
        { id: 'right3', content: '72' },
        { id: 'right4', content: '72' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right3' }
      ],
      explanation: { en: 'Excellent! 8×9 and 9×8 both equal 72!', vi: 'Xuất sắc! 8×9 và 9×8 đều bằng 72!' }
    }
  ],
  summary: {
    title: { en: 'Amazing! ×8 ×9', vi: 'Tuyệt vời! ×8 ×9' },
    keyPoints: [
      { en: 'You learned the 8 times table', vi: 'Bạn đã học bảng nhân 8' },
      { en: 'You learned the 9 times table', vi: 'Bạn đã học bảng nhân 9' },
      { en: 'Now you know all times tables!', vi: 'Bây giờ bạn biết tất cả bảng nhân!' }
    ],
    vocabularyReview: [
      { word: 'COMMUTATIVE', translation: 'Giao hoán', example: { en: '8×9 = 9×8 (COMMUTATIVE)', vi: '8×9 = 9×8 (GIAO HOÁN)' } }
    ]
  }
};

// ============================================================================
// LESSON 4: Division Facts Related to Multiplication
// ============================================================================

export const LESSON_G3_M1_L4_CPA: LessonContent = {
  lessonId: 'g3-m1-l4-cpa',
  introduction: {
    title: { en: 'Division Facts Related to Multiplication', vi: 'Phép chia liên quan đến phép nhân' },
    content: { en: 'Let\'s connect division and multiplication!', vi: 'Hãy kết nối phép chia và phép nhân!' }
  },
  exercises: [
    {
      id: 'g3-m1-l4-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'If 3 × 4 = 12, then what is 12 ÷ 3?', vi: 'Nếu 3 × 4 = 12, thì 12 ÷ 3 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'THREE', vi: 'BA' } },
        { id: 'b', content: { en: 'FOUR', vi: 'BỐN' } },
        { id: 'c', content: { en: 'FIVE', vi: 'NĂM' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '12 ÷ 3 = 4! Division undoes multiplication!', vi: '12 ÷ 3 = 4! Phép chia đảo ngược phép nhân!' }
    },
    {
      id: 'g3-m1-l4-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'If 6 × 5 = 30, what is 30 ÷ 6?', vi: 'Nếu 6 × 5 = 30, thì 30 ÷ 6 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 5,
      explanation: { en: '30 ÷ 6 = 5!', vi: '30 ÷ 6 = 5!' }
    },
    {
      id: 'g3-m1-l4-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A picture shows: 7 × 8 = 56. Which division fact is related?', vi: 'Một hình cho thấy: 7 × 8 = 56. Phép chia nào liên quan?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '56 ÷ 7 = 8', vi: '56 ÷ 7 = 8' } },
        { id: 'b', content: { en: '56 ÷ 6 = 9', vi: '56 ÷ 6 = 9' } },
        { id: 'c', content: { en: '56 ÷ 4 = 14', vi: '56 ÷ 4 = 14' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '56 ÷ 7 = 8 is related to 7 × 8 = 56!', vi: '56 ÷ 7 = 8 liên quan đến 7 × 8 = 56!' }
    },
    {
      id: 'g3-m1-l4-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match multiplication with related division', vi: 'Ghép phép nhân với phép chia liên quan' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'div1', content: '24 ÷ 4 = 6' },
        { id: 'div2', content: '35 ÷ 5 = 7' },
        { id: 'div3', content: '48 ÷ 6 = 8' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '4 × 6 = 24', vi: '4 × 6 = 24' }, correctItemIds: ['div1'] },
        { id: 'zone2', label: { en: '5 × 7 = 35', vi: '5 × 7 = 35' }, correctItemIds: ['div2'] },
        { id: 'zone3', label: { en: '6 × 8 = 48', vi: '6 × 8 = 48' }, correctItemIds: ['div3'] }
      ],
      explanation: { en: 'Perfect! You see the connection!', vi: 'Hoàn hảo! Bạn thấy mối liên hệ!' }
    },
    {
      id: 'g3-m1-l4-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 42 ÷ 7?', vi: '42 ÷ 7 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 6,
      explanation: { en: '42 ÷ 7 = 6! (Because 7 × 6 = 42)', vi: '42 ÷ 7 = 6! (Vì 7 × 6 = 42)' }
    },
    {
      id: 'g3-m1-l4-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 72 ÷ 9?', vi: '72 ÷ 9 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 8,
      explanation: { en: '72 ÷ 9 = 8! (Because 9 × 8 = 72)', vi: '72 ÷ 9 = 8! (Vì 9 × 8 = 72)' }
    },
    {
      id: 'g3-m1-l4-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A baker made 63 cookies and packed them into 7 equal boxes. How many cookies are in each box?', vi: 'Một thợ làm bánh làm 63 bánh quy và đóng gói chúng vào 7 hộp bằng nhau. Mỗi hộp có bao nhiêu bánh quy?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 9,
      unit: { en: 'cookies', vi: 'bánh quy' },
      explanation: { en: '63 ÷ 7 = 9 cookies! (7 × 9 = 63)', vi: '63 ÷ 7 = 9 bánh quy! (7 × 9 = 63)' }
    },
    {
      id: 'g3-m1-l4-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match fact families', vi: 'Ghép họ phép tính' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '3 × 8 = 24' },
        { id: 'left2', content: '4 × 9 = 36' },
        { id: 'left3', content: '6 × 7 = 42' },
        { id: 'left4', content: '5 × 8 = 40' }
      ],
      rightItems: [
        { id: 'right1', content: '24 ÷ 3 = 8' },
        { id: 'right2', content: '36 ÷ 4 = 9' },
        { id: 'right3', content: '42 ÷ 6 = 7' },
        { id: 'right4', content: '40 ÷ 5 = 8' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You understand fact families!', vi: 'Xuất sắc! Bạn hiểu họ phép tính!' }
    }
  ],
  summary: {
    title: { en: 'Fantastic! ×÷', vi: 'Tuyệt vời! ×÷' },
    keyPoints: [
      { en: 'Division is the inverse of multiplication', vi: 'Phép chia là nghịch đảo của phép nhân' },
      { en: 'Use multiplication to help with division', vi: 'Dùng phép nhân để giúp phép chia' },
      { en: 'Fact families connect operations!', vi: 'Họ phép tính kết nối các phép toán!' }
    ],
    vocabularyReview: [
      { word: 'INVERSE', translation: 'Nghịch đảo', example: { en: 'Division is INVERSE of multiplication', vi: 'Phép chia là NGHỊCH ĐẢO của phép nhân' } },
      { word: 'FACT FAMILY', translation: 'Họ phép tính', example: { en: 'Related FACT FAMILY', vi: 'HỌ PHÉP TÍNH liên quan' } }
    ]
  }
};

// ============================================================================
// LESSON 5: Multiplication and Division Word Problems
// ============================================================================

export const LESSON_G3_M1_L5_CPA: LessonContent = {
  lessonId: 'g3-m1-l5-cpa',
  introduction: {
    title: { en: 'Multiplication and Division Word Problems', vi: 'Bài toán nhân và chia có lời văn' },
    content: { en: 'Let\'s solve real-world problems!', vi: 'Hãy giải bài toán thực tế!' }
  },
  exercises: [
    {
      id: 'g3-m1-l5-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A store has 6 shelves. Each shelf has 8 books. How many books in total?', vi: 'Một cửa hàng có 6 kệ. Mỗi kệ có 8 quyển sách. Tổng cộng bao nhiêu quyển sách?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '42 books', vi: '42 quyển sách' } },
        { id: 'b', content: { en: '48 books', vi: '48 quyển sách' } },
        { id: 'c', content: { en: '54 books', vi: '54 quyển sách' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '6 × 8 = 48 books!', vi: '6 × 8 = 48 quyển sách!' }
    },
    {
      id: 'g3-m1-l5-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A teacher has 35 pencils to share equally among 7 students. How many pencils does each student get?', vi: 'Một giáo viên có 35 cây bút chì để chia đều cho 7 học sinh. Mỗi học sinh nhận được bao nhiêu cây bút chì?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 5,
      unit: { en: 'pencils', vi: 'cây bút chì' },
      explanation: { en: '35 ÷ 7 = 5 pencils each!', vi: '35 ÷ 7 = 5 cây bút chì mỗi người!' }
    },
    {
      id: 'g3-m1-l5-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A picture shows: A farmer has 9 baskets with 7 apples in each. How many apples total?', vi: 'Một hình cho thấy: Một nông dân có 9 giỏ với 7 quả táo trong mỗi giỏ. Tổng cộng bao nhiêu quả táo?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '56 apples', vi: '56 quả táo' } },
        { id: 'b', content: { en: '63 apples', vi: '63 quả táo' } },
        { id: 'c', content: { en: '72 apples', vi: '72 quả táo' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '9 × 7 = 63 apples!', vi: '9 × 7 = 63 quả táo!' }
    },
    {
      id: 'g3-m1-l5-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match problem type with operation', vi: 'Ghép loại bài toán với phép toán' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'op1', content: 'Multiplication' },
        { id: 'op2', content: 'Division' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Equal groups, find total', vi: 'Nhóm bằng nhau, tìm tổng' }, correctItemIds: ['op1'] },
        { id: 'zone2', label: { en: 'Share equally', vi: 'Chia đều' }, correctItemIds: ['op2'] },
        { id: 'zone3', label: { en: 'Arrays, find total', vi: 'Mảng, tìm tổng' }, correctItemIds: ['op1'] }
      ],
      explanation: { en: 'Perfect! You know when to multiply or divide!', vi: 'Hoàn hảo! Bạn biết khi nào nhân hoặc chia!' }
    },
    {
      id: 'g3-m1-l5-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A parking lot has 8 rows with 9 cars in each row. How many cars are there?', vi: 'Một bãi đỗ xe có 8 hàng với 9 xe trong mỗi hàng. Có bao nhiêu xe?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 72,
      unit: { en: 'cars', vi: 'xe' },
      explanation: { en: '8 × 9 = 72 cars!', vi: '8 × 9 = 72 xe!' }
    },
    {
      id: 'g3-m1-l5-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: '56 students need to sit in 8 equal rows. How many students in each row?', vi: '56 học sinh cần ngồi thành 8 hàng bằng nhau. Mỗi hàng có bao nhiêu học sinh?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 7,
      unit: { en: 'students', vi: 'học sinh' },
      explanation: { en: '56 ÷ 8 = 7 students per row!', vi: '56 ÷ 8 = 7 học sinh mỗi hàng!' }
    },
    {
      id: 'g3-m1-l5-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A bakery makes 7 trays of cookies with 8 cookies on each tray. They sell 20 cookies. How many cookies are left?', vi: 'Một tiệm bánh làm 7 khay bánh quy với 8 bánh quy trên mỗi khay. Họ bán 20 bánh quy. Còn lại bao nhiêu bánh quy?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 36,
      unit: { en: 'cookies', vi: 'bánh quy' },
      explanation: { en: '7 × 8 = 56, then 56 - 20 = 36 cookies left!', vi: '7 × 8 = 56, sau đó 56 - 20 = 36 bánh quy còn lại!' }
    },
    {
      id: 'g3-m1-l5-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match word problems with answers', vi: 'Ghép bài toán với đáp án' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '6 boxes, 9 items each' },
        { id: 'left2', content: '48 items, 6 boxes' },
        { id: 'left3', content: '7 groups, 8 items each' },
        { id: 'left4', content: '54 items, 9 groups' }
      ],
      rightItems: [
        { id: 'right1', content: '54 total' },
        { id: 'right2', content: '8 per box' },
        { id: 'right3', content: '56 total' },
        { id: 'right4', content: '6 per group' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent problem solving!', vi: 'Giải bài toán xuất sắc!' }
    }
  ],
  summary: {
    title: { en: 'Excellent! 📖', vi: 'Xuất sắc! 📖' },
    keyPoints: [
      { en: 'You solved multiplication word problems', vi: 'Bạn đã giải bài toán nhân có lời văn' },
      { en: 'You solved division word problems', vi: 'Bạn đã giải bài toán chia có lời văn' },
      { en: 'Read carefully and choose the right operation!', vi: 'Đọc kỹ và chọn phép toán đúng!' }
    ],
    vocabularyReview: [
      { word: 'WORD PROBLEM', translation: 'Bài toán có lời văn', example: { en: 'Solve WORD PROBLEMS', vi: 'Giải BÀI TOÁN CÓ LỜI VĂN' } }
    ]
  }
};

// ============================================================================
// LESSON 6: Properties of Multiplication
// ============================================================================

export const LESSON_G3_M1_L6_CPA: LessonContent = {
  lessonId: 'g3-m1-l6-cpa',
  introduction: {
    title: { en: 'Properties of Multiplication', vi: 'Tính chất của phép nhân' },
    content: { en: 'Let\'s learn multiplication properties!', vi: 'Hãy học tính chất phép nhân!' }
  },
  exercises: [
    {
      id: 'g3-m1-l6-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look: 3 × 5 = 15 and 5 × 3 = 15. What property is this?', vi: 'Nhìn: 3 × 5 = 15 và 5 × 3 = 15. Đây là tính chất gì?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'Commutative Property', vi: 'Tính chất giao hoán' } },
        { id: 'b', content: { en: 'Identity Property', vi: 'Tính chất đồng nhất' } },
        { id: 'c', content: { en: 'Zero Property', vi: 'Tính chất số không' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Commutative Property: order doesn\'t matter!', vi: 'Tính chất giao hoán: thứ tự không quan trọng!' }
    },
    {
      id: 'g3-m1-l6-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What is 7 × 1?', vi: '7 × 1 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'ONE', vi: 'MỘT' } },
        { id: 'b', content: { en: 'SEVEN', vi: 'BẢY' } },
        { id: 'c', content: { en: 'EIGHT', vi: 'TÁM' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '7 × 1 = 7! Identity Property: any number × 1 = that number!', vi: '7 × 1 = 7! Tính chất đồng nhất: số nào × 1 = số đó!' }
    },
    {
      id: 'g3-m1-l6-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A picture shows: 9 × 0 = ? What is the answer?', vi: 'Một hình cho thấy: 9 × 0 = ? Đáp án là gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '0', vi: '0' } },
        { id: 'b', content: { en: '1', vi: '1' } },
        { id: 'c', content: { en: '9', vi: '9' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '9 × 0 = 0! Zero Property: any number × 0 = 0!', vi: '9 × 0 = 0! Tính chất số không: số nào × 0 = 0!' }
    },
    {
      id: 'g3-m1-l6-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match properties', vi: 'Ghép tính chất' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'prop1', content: 'Commutative' },
        { id: 'prop2', content: 'Identity' },
        { id: 'prop3', content: 'Zero' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '4 × 6 = 6 × 4', vi: '4 × 6 = 6 × 4' }, correctItemIds: ['prop1'] },
        { id: 'zone2', label: { en: '8 × 1 = 8', vi: '8 × 1 = 8' }, correctItemIds: ['prop2'] },
        { id: 'zone3', label: { en: '5 × 0 = 0', vi: '5 × 0 = 0' }, correctItemIds: ['prop3'] }
      ],
      explanation: { en: 'Perfect! You know multiplication properties!', vi: 'Hoàn hảo! Bạn biết tính chất phép nhân!' }
    },
    {
      id: 'g3-m1-l6-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'If 6 × 7 = 42, what is 7 × 6?', vi: 'Nếu 6 × 7 = 42, thì 7 × 6 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 42,
      explanation: { en: '7 × 6 = 42! Commutative Property!', vi: '7 × 6 = 42! Tính chất giao hoán!' }
    },
    {
      id: 'g3-m1-l6-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 15 × 0?', vi: '15 × 0 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 0,
      explanation: { en: '15 × 0 = 0! Zero Property!', vi: '15 × 0 = 0! Tính chất số không!' }
    },
    {
      id: 'g3-m1-l6-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which property helps you know that 8 × 9 = 9 × 8 without calculating?', vi: 'Tính chất nào giúp bạn biết 8 × 9 = 9 × 8 mà không cần tính?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: 'Commutative Property', vi: 'Tính chất giao hoán' } },
        { id: 'b', content: { en: 'Identity Property', vi: 'Tính chất đồng nhất' } },
        { id: 'c', content: { en: 'Zero Property', vi: 'Tính chất số không' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Commutative Property! Order doesn\'t change the product!', vi: 'Tính chất giao hoán! Thứ tự không thay đổi tích!' }
    },
    {
      id: 'g3-m1-l6-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match examples with properties', vi: 'Ghép ví dụ với tính chất' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '3 × 8 = 8 × 3' },
        { id: 'left2', content: '12 × 1 = 12' },
        { id: 'left3', content: '7 × 0 = 0' },
        { id: 'left4', content: '5 × 9 = 9 × 5' }
      ],
      rightItems: [
        { id: 'right1', content: 'Commutative' },
        { id: 'right2', content: 'Identity' },
        { id: 'right3', content: 'Zero' },
        { id: 'right4', content: 'Commutative' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right1' }
      ],
      explanation: { en: 'Excellent! You understand properties!', vi: 'Xuất sắc! Bạn hiểu tính chất!' }
    }
  ],
  summary: {
    title: { en: 'Amazing! 🎓', vi: 'Tuyệt vời! 🎓' },
    keyPoints: [
      { en: 'Commutative: order doesn\'t matter', vi: 'Giao hoán: thứ tự không quan trọng' },
      { en: 'Identity: any number × 1 = that number', vi: 'Đồng nhất: số nào × 1 = số đó' },
      { en: 'Zero: any number × 0 = 0!', vi: 'Số không: số nào × 0 = 0!' }
    ],
    vocabularyReview: [
      { word: 'PROPERTY', translation: 'Tính chất', example: { en: 'Multiplication PROPERTIES', vi: 'TÍNH CHẤT phép nhân' } },
      { word: 'COMMUTATIVE', translation: 'Giao hoán', example: { en: 'COMMUTATIVE property', vi: 'Tính chất GIAO HOÁN' } }
    ]
  }
};

// ============================================================================
// LESSON 7: Mid-Module Review
// ============================================================================

export const LESSON_G3_M1_L7_CPA: LessonContent = {
  lessonId: 'g3-m1-l7-cpa',
  introduction: {
    title: { en: 'Mid-Module Review', vi: 'Ôn tập giữa module' },
    content: { en: 'Let\'s review multiplication and division!', vi: 'Hãy ôn tập phép nhân và chia!' }
  },
  exercises: [
    {
      id: 'g3-m1-l7-ex1',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 3 × 7?', vi: '3 × 7 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 21,
      explanation: { en: '3 × 7 = 21!', vi: '3 × 7 = 21!' }
    },
    {
      id: 'g3-m1-l7-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 48 ÷ 6?', vi: '48 ÷ 6 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 8,
      explanation: { en: '48 ÷ 6 = 8!', vi: '48 ÷ 6 = 8!' }
    },
    {
      id: 'g3-m1-l7-ex3',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 8 × 7?', vi: '8 × 7 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 56,
      explanation: { en: '8 × 7 = 56!', vi: '8 × 7 = 56!' }
    },
    {
      id: 'g3-m1-l7-ex4',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 63 ÷ 9?', vi: '63 ÷ 9 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 7,
      explanation: { en: '63 ÷ 9 = 7!', vi: '63 ÷ 9 = 7!' }
    },
    {
      id: 'g3-m1-l7-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'If 7 × 8 = 56, what is 8 × 7?', vi: 'Nếu 7 × 8 = 56, thì 8 × 7 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 56,
      explanation: { en: '8 × 7 = 56! Commutative Property!', vi: '8 × 7 = 56! Tính chất giao hoán!' }
    },
    {
      id: 'g3-m1-l7-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 9 × 0?', vi: '9 × 0 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 0,
      explanation: { en: '9 × 0 = 0! Zero Property!', vi: '9 × 0 = 0! Tính chất số không!' }
    },
    {
      id: 'g3-m1-l7-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A school has 8 classrooms with 9 computers in each. How many computers in total?', vi: 'Một trường có 8 lớp học với 9 máy tính trong mỗi lớp. Tổng cộng bao nhiêu máy tính?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 72,
      unit: { en: 'computers', vi: 'máy tính' },
      explanation: { en: '8 × 9 = 72 computers!', vi: '8 × 9 = 72 máy tính!' }
    },
    {
      id: 'g3-m1-l7-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Review: Match all concepts', vi: 'Ôn tập: Ghép tất cả khái niệm' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '6 × 9' },
        { id: 'left2', content: '42 ÷ 7' },
        { id: 'left3', content: '7 × 8' },
        { id: 'left4', content: '72 ÷ 8' }
      ],
      rightItems: [
        { id: 'right1', content: '54' },
        { id: 'right2', content: '6' },
        { id: 'right3', content: '56' },
        { id: 'right4', content: '9' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Great review!', vi: 'Ôn tập tốt!' }
    }
  ],
  summary: {
    title: { en: 'Great Review! 🎯', vi: 'Ôn tập tốt! 🎯' },
    keyPoints: [
      { en: 'You reviewed all times tables', vi: 'Bạn đã ôn tập tất cả bảng nhân' },
      { en: 'You reviewed division facts', vi: 'Bạn đã ôn tập phép chia' },
      { en: 'You reviewed properties!', vi: 'Bạn đã ôn tập tính chất!' }
    ],
    vocabularyReview: [
      { word: 'REVIEW', translation: 'Ôn tập', example: { en: 'REVIEW all skills', vi: 'ÔN TẬP tất cả kỹ năng' } }
    ]
  }
};

// ============================================================================
// LESSON 8: Module Assessment
// ============================================================================

export const LESSON_G3_M1_L8_CPA: LessonContent = {
  lessonId: 'g3-m1-l8-cpa',
  introduction: {
    title: { en: 'Module Assessment', vi: 'Đánh giá module' },
    content: { en: 'Show what you learned!', vi: 'Cho thấy những gì bạn đã học!' }
  },
  exercises: [
    {
      id: 'g3-m1-l8-ex1',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 4 × 8?', vi: '4 × 8 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 32,
      explanation: { en: '4 × 8 = 32!', vi: '4 × 8 = 32!' }
    },
    {
      id: 'g3-m1-l8-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 54 ÷ 6?', vi: '54 ÷ 6 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 9,
      explanation: { en: '54 ÷ 6 = 9!', vi: '54 ÷ 6 = 9!' }
    },
    {
      id: 'g3-m1-l8-ex3',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 9 × 6?', vi: '9 × 6 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 54,
      explanation: { en: '9 × 6 = 54!', vi: '9 × 6 = 54!' }
    },
    {
      id: 'g3-m1-l8-ex4',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 56 ÷ 8?', vi: '56 ÷ 8 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 7,
      explanation: { en: '56 ÷ 8 = 7!', vi: '56 ÷ 8 = 7!' }
    },
    {
      id: 'g3-m1-l8-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 7 × 9?', vi: '7 × 9 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 63,
      explanation: { en: '7 × 9 = 63!', vi: '7 × 9 = 63!' }
    },
    {
      id: 'g3-m1-l8-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 81 ÷ 9?', vi: '81 ÷ 9 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 9,
      explanation: { en: '81 ÷ 9 = 9!', vi: '81 ÷ 9 = 9!' }
    },
    {
      id: 'g3-m1-l8-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Final challenge: A library has 9 shelves with 8 books on each shelf. The librarian adds 3 more shelves with 7 books each. How many books are on the 3 new shelves?', vi: 'Thử thách cuối: Một thư viện có 9 kệ với 8 quyển sách trên mỗi kệ. Thủ thư thêm 3 kệ nữa với 7 quyển sách mỗi kệ. Có bao nhiêu quyển sách trên 3 kệ mới?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 21,
      unit: { en: 'books', vi: 'quyển sách' },
      explanation: { en: '3 × 7 = 21 books on new shelves!', vi: '3 × 7 = 21 quyển sách trên kệ mới!' }
    },
    {
      id: 'g3-m1-l8-ex8',
      type: ExerciseType.SORTING,
      question: { en: 'Sort these products from smallest to largest', vi: 'Sắp xếp các tích từ nhỏ đến lớn' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      items: [
        { id: 'ans1', content: '6×8=48' },
        { id: 'ans2', content: '4×7=28' },
        { id: 'ans3', content: '9×7=63' },
        { id: 'ans4', content: '5×9=45' }
      ],
      correctOrder: ['ans2', 'ans4', 'ans1', 'ans3'],
      sortCriteria: { en: 'Smallest to Largest', vi: 'Nhỏ nhất đến lớn nhất' },
      explanation: { en: 'Perfect! 28, 45, 48, 63!', vi: 'Hoàn hảo! 28, 45, 48, 63!' }
    }
  ],
  summary: {
    title: { en: 'Module Complete! 🏆', vi: 'Hoàn thành module! 🏆' },
    keyPoints: [
      { en: 'You mastered all times tables!', vi: 'Bạn đã thành thạo tất cả bảng nhân!' },
      { en: 'You understand division facts', vi: 'Bạn hiểu phép chia' },
      { en: 'You know multiplication properties!', vi: 'Bạn biết tính chất phép nhân!' }
    ],
    vocabularyReview: [
      { word: 'MASTERY', translation: 'Thành thạo', example: { en: 'Achieved MASTERY', vi: 'Đạt được SỰ THÀNH THẠO' } },
      { word: 'COMPLETE', translation: 'Hoàn thành', example: { en: 'Module COMPLETE', vi: 'Module HOÀN THÀNH' } }
    ]
  }
};

// Export all lessons
export const grade3Module1CPALessons = [
  LESSON_G3_M1_L1_CPA,
  LESSON_G3_M1_L2_CPA,
  LESSON_G3_M1_L3_CPA,
  LESSON_G3_M1_L4_CPA,
  LESSON_G3_M1_L5_CPA,
  LESSON_G3_M1_L6_CPA,
  LESSON_G3_M1_L7_CPA,
  LESSON_G3_M1_L8_CPA
];
