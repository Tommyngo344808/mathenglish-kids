/**
 * Grade 2 - Module 3: Multiplication Foundations
 * CPA-Aligned Lessons with Visual Models
 * 
 * Module Structure: 8 Lessons
 * - Lesson 1: Understanding Multiplication as Repeated Addition
 * - Lesson 2: Equal Groups
 * - Lesson 3: Arrays and Rows
 * - Lesson 4: Multiplication by 2
 * - Lesson 5: Multiplication by 5
 * - Lesson 6: Multiplication by 10
 * - Lesson 7: Mid-Module Review
 * - Lesson 8: Module Assessment
 */

import { 
  LessonContent, 
  ExerciseType, 
  DifficultyLevel
} from '../../types/exercise';

// ============================================================================
// LESSON 1: Understanding Multiplication as Repeated Addition
// ============================================================================

export const LESSON_G2_M3_L1_CPA: LessonContent = {
  lessonId: 'g2-m3-l1-cpa',
  introduction: {
    title: { en: 'Multiplication as Repeated Addition', vi: 'Phép nhân như phép cộng lặp lại' },
    content: { en: 'Let\'s learn multiplication!', vi: 'Hãy học phép nhân!' }
  },
  exercises: [
    {
      id: 'g2-m3-l1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at 3 groups: 🍎🍎 + 🍎🍎 + 🍎🍎. Each group has 2 apples. How many apples in total?', vi: 'Nhìn 3 nhóm: 🍎🍎 + 🍎🍎 + 🍎🍎. Mỗi nhóm có 2 quả táo. Tổng cộng bao nhiêu quả táo?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'FOUR', vi: 'BỐN' } },
        { id: 'b', content: { en: 'FIVE', vi: 'NĂM' } },
        { id: 'c', content: { en: 'SIX', vi: 'SÁU' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: '2 + 2 + 2 = 6 apples! 3 groups of 2!', vi: '2 + 2 + 2 = 6 quả táo! 3 nhóm 2!' }
    },
    {
      id: 'g2-m3-l1-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Count: 🌟🌟🌟 + 🌟🌟🌟 + 🌟🌟🌟 + 🌟🌟🌟. How many stars?', vi: 'Đếm: 🌟🌟🌟 + 🌟🌟🌟 + 🌟🌟🌟 + 🌟🌟🌟. Bao nhiêu ngôi sao?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 12,
      explanation: { en: '3 + 3 + 3 + 3 = 12 stars! 4 groups of 3!', vi: '3 + 3 + 3 + 3 = 12 ngôi sao! 4 nhóm 3!' }
    },
    {
      id: 'g2-m3-l1-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at the picture: 4 boxes, each has 5 balls. Write as addition: 5 + 5 + 5 + 5. What is the total?', vi: 'Nhìn hình: 4 hộp, mỗi hộp có 5 quả bóng. Viết phép cộng: 5 + 5 + 5 + 5. Tổng là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '15', vi: '15' } },
        { id: 'b', content: { en: '20', vi: '20' } },
        { id: 'c', content: { en: '25', vi: '25' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '5 + 5 + 5 + 5 = 20!', vi: '5 + 5 + 5 + 5 = 20!' }
    },
    {
      id: 'g2-m3-l1-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match repeated addition with total', vi: 'Ghép phép cộng lặp lại với tổng' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'ans1', content: '6' },
        { id: 'ans2', content: '9' },
        { id: 'ans3', content: '12' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '2 + 2 + 2', vi: '2 + 2 + 2' }, correctItemIds: ['ans1'] },
        { id: 'zone2', label: { en: '3 + 3 + 3', vi: '3 + 3 + 3' }, correctItemIds: ['ans2'] },
        { id: 'zone3', label: { en: '4 + 4 + 4', vi: '4 + 4 + 4' }, correctItemIds: ['ans3'] }
      ],
      explanation: { en: 'Perfect! You understand repeated addition!', vi: 'Hoàn hảo! Bạn hiểu phép cộng lặp lại!' }
    },
    {
      id: 'g2-m3-l1-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 4 + 4 + 4 + 4 + 4?', vi: '4 + 4 + 4 + 4 + 4 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 20,
      explanation: { en: '4 + 4 + 4 + 4 + 4 = 20! 5 groups of 4!', vi: '4 + 4 + 4 + 4 + 4 = 20! 5 nhóm 4!' }
    },
    {
      id: 'g2-m3-l1-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 6 + 6 + 6?', vi: '6 + 6 + 6 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 18,
      explanation: { en: '6 + 6 + 6 = 18! 3 groups of 6!', vi: '6 + 6 + 6 = 18! 3 nhóm 6!' }
    },
    {
      id: 'g2-m3-l1-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A farmer has 5 baskets. Each basket has 3 eggs. How many eggs in total?', vi: 'Một nông dân có 5 giỏ. Mỗi giỏ có 3 quả trứng. Tổng cộng bao nhiêu quả trứng?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 15,
      unit: { en: 'eggs', vi: 'quả trứng' },
      explanation: { en: '3 + 3 + 3 + 3 + 3 = 15 eggs!', vi: '3 + 3 + 3 + 3 + 3 = 15 quả trứng!' }
    },
    {
      id: 'g2-m3-l1-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match repeated addition problems', vi: 'Ghép bài toán cộng lặp lại' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '2 + 2 + 2 + 2' },
        { id: 'left2', content: '5 + 5 + 5' },
        { id: 'left3', content: '3 + 3 + 3 + 3' },
        { id: 'left4', content: '4 + 4 + 4' }
      ],
      rightItems: [
        { id: 'right1', content: '8' },
        { id: 'right2', content: '15' },
        { id: 'right3', content: '12' },
        { id: 'right4', content: '12' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right3' }
      ],
      explanation: { en: 'Excellent! You understand repeated addition!', vi: 'Xuất sắc! Bạn hiểu phép cộng lặp lại!' }
    }
  ],
  summary: {
    title: { en: 'Great Start! ✖️', vi: 'Khởi đầu tuyệt vời! ✖️' },
    keyPoints: [
      { en: 'Multiplication is repeated addition', vi: 'Phép nhân là phép cộng lặp lại' },
      { en: 'Equal groups make multiplication', vi: 'Các nhóm bằng nhau tạo phép nhân' },
      { en: 'Count groups and items!', vi: 'Đếm nhóm và vật!' }
    ],
    vocabularyReview: [
      { word: 'MULTIPLICATION', translation: 'Phép nhân', example: { en: 'MULTIPLICATION is repeated addition', vi: 'PHÉP NHÂN là phép cộng lặp lại' } },
      { word: 'GROUPS', translation: 'Nhóm', example: { en: 'Equal GROUPS', vi: 'NHÓM bằng nhau' } }
    ]
  }
};

// ============================================================================
// LESSON 2: Equal Groups
// ============================================================================

export const LESSON_G2_M3_L2_CPA: LessonContent = {
  lessonId: 'g2-m3-l2-cpa',
  introduction: {
    title: { en: 'Equal Groups', vi: 'Các nhóm bằng nhau' },
    content: { en: 'Let\'s work with equal groups!', vi: 'Hãy làm việc với các nhóm bằng nhau!' }
  },
  exercises: [
    {
      id: 'g2-m3-l2-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look: 🟦🟦🟦 | 🟦🟦🟦 | 🟦🟦🟦. How many groups? How many in each group?', vi: 'Nhìn: 🟦🟦🟦 | 🟦🟦🟦 | 🟦🟦🟦. Bao nhiêu nhóm? Mỗi nhóm có bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '3 groups of 3', vi: '3 nhóm 3' } },
        { id: 'b', content: { en: '3 groups of 4', vi: '3 nhóm 4' } },
        { id: 'c', content: { en: '4 groups of 3', vi: '4 nhóm 3' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '3 groups of 3 = 9!', vi: '3 nhóm 3 = 9!' }
    },
    {
      id: 'g2-m3-l2-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Count: 🍪🍪 | 🍪🍪 | 🍪🍪 | 🍪🍪 | 🍪🍪. How many cookies total?', vi: 'Đếm: 🍪🍪 | 🍪🍪 | 🍪🍪 | 🍪🍪 | 🍪🍪. Tổng cộng bao nhiêu bánh quy?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 10,
      explanation: { en: '5 groups of 2 = 10 cookies!', vi: '5 nhóm 2 = 10 bánh quy!' }
    },
    {
      id: 'g2-m3-l2-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A picture shows 4 plates, each with 4 apples. How many apples in total?', vi: 'Một hình cho thấy 4 đĩa, mỗi đĩa có 4 quả táo. Tổng cộng bao nhiêu quả táo?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '12', vi: '12' } },
        { id: 'b', content: { en: '16', vi: '16' } },
        { id: 'c', content: { en: '20', vi: '20' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '4 groups of 4 = 16 apples!', vi: '4 nhóm 4 = 16 quả táo!' }
    },
    {
      id: 'g2-m3-l2-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match the equal groups description', vi: 'Ghép mô tả nhóm bằng nhau' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'ans1', content: '2 groups of 5' },
        { id: 'ans2', content: '3 groups of 4' },
        { id: 'ans3', content: '5 groups of 2' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Total: 10', vi: 'Tổng: 10' }, correctItemIds: ['ans1', 'ans3'] },
        { id: 'zone2', label: { en: 'Total: 12', vi: 'Tổng: 12' }, correctItemIds: ['ans2'] }
      ],
      explanation: { en: 'Perfect! Different groups can have same total!', vi: 'Hoàn hảo! Các nhóm khác nhau có thể có cùng tổng!' }
    },
    {
      id: 'g2-m3-l2-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'If you have 6 groups of 3, what is the total?', vi: 'Nếu bạn có 6 nhóm 3, tổng là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 18,
      explanation: { en: '6 groups of 3 = 18!', vi: '6 nhóm 3 = 18!' }
    },
    {
      id: 'g2-m3-l2-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 4 groups of 5?', vi: '4 nhóm 5 là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 20,
      explanation: { en: '4 groups of 5 = 20!', vi: '4 nhóm 5 = 20!' }
    },
    {
      id: 'g2-m3-l2-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A teacher has 5 tables. Each table has 4 students. How many students in total?', vi: 'Một giáo viên có 5 bàn. Mỗi bàn có 4 học sinh. Tổng cộng bao nhiêu học sinh?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 20,
      unit: { en: 'students', vi: 'học sinh' },
      explanation: { en: '5 groups of 4 = 20 students!', vi: '5 nhóm 4 = 20 học sinh!' }
    },
    {
      id: 'g2-m3-l2-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match equal groups with totals', vi: 'Ghép nhóm bằng nhau với tổng' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '3 groups of 5' },
        { id: 'left2', content: '5 groups of 3' },
        { id: 'left3', content: '2 groups of 6' },
        { id: 'left4', content: '6 groups of 2' }
      ],
      rightItems: [
        { id: 'right1', content: '15' },
        { id: 'right2', content: '15' },
        { id: 'right3', content: '12' },
        { id: 'right4', content: '12' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right1' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right3' }
      ],
      explanation: { en: 'Excellent! You understand equal groups!', vi: 'Xuất sắc! Bạn hiểu nhóm bằng nhau!' }
    }
  ],
  summary: {
    title: { en: 'Well Done! 👥', vi: 'Làm tốt lắm! 👥' },
    keyPoints: [
      { en: 'Equal groups have same number', vi: 'Nhóm bằng nhau có cùng số lượng' },
      { en: 'Count groups and items in each', vi: 'Đếm nhóm và vật trong mỗi nhóm' },
      { en: 'Different groups can equal same total!', vi: 'Các nhóm khác nhau có thể bằng cùng tổng!' }
    ],
    vocabularyReview: [
      { word: 'EQUAL', translation: 'Bằng nhau', example: { en: 'EQUAL groups', vi: 'Nhóm BẰNG NHAU' } },
      { word: 'TOTAL', translation: 'Tổng', example: { en: 'Find the TOTAL', vi: 'Tìm TỔNG' } }
    ]
  }
};

// ============================================================================
// LESSON 3: Arrays and Rows
// ============================================================================

export const LESSON_G2_M3_L3_CPA: LessonContent = {
  lessonId: 'g2-m3-l3-cpa',
  introduction: {
    title: { en: 'Arrays and Rows', vi: 'Mảng và hàng' },
    content: { en: 'Let\'s learn about arrays!', vi: 'Hãy học về mảng!' }
  },
  exercises: [
    {
      id: 'g2-m3-l3-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at array: 🟥🟥🟥 (row 1), 🟥🟥🟥 (row 2). How many rows? How many in each row?', vi: 'Nhìn mảng: 🟥🟥🟥 (hàng 1), 🟥🟥🟥 (hàng 2). Bao nhiêu hàng? Mỗi hàng có bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '2 rows of 3', vi: '2 hàng 3' } },
        { id: 'b', content: { en: '3 rows of 2', vi: '3 hàng 2' } },
        { id: 'c', content: { en: '2 rows of 2', vi: '2 hàng 2' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '2 rows of 3 = 6!', vi: '2 hàng 3 = 6!' }
    },
    {
      id: 'g2-m3-l3-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Array: ⭐⭐⭐⭐ (row 1), ⭐⭐⭐⭐ (row 2), ⭐⭐⭐⭐ (row 3). How many stars total?', vi: 'Mảng: ⭐⭐⭐⭐ (hàng 1), ⭐⭐⭐⭐ (hàng 2), ⭐⭐⭐⭐ (hàng 3). Tổng cộng bao nhiêu ngôi sao?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 12,
      explanation: { en: '3 rows of 4 = 12 stars!', vi: '3 hàng 4 = 12 ngôi sao!' }
    },
    {
      id: 'g2-m3-l3-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A picture shows an array with 4 rows and 5 items in each row. How many items total?', vi: 'Một hình cho thấy mảng có 4 hàng và 5 vật trong mỗi hàng. Tổng cộng bao nhiêu vật?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '15', vi: '15' } },
        { id: 'b', content: { en: '20', vi: '20' } },
        { id: 'c', content: { en: '25', vi: '25' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '4 rows of 5 = 20!', vi: '4 hàng 5 = 20!' }
    },
    {
      id: 'g2-m3-l3-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match array descriptions', vi: 'Ghép mô tả mảng' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'ans1', content: '6' },
        { id: 'ans2', content: '12' },
        { id: 'ans3', content: '15' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '2 rows of 3', vi: '2 hàng 3' }, correctItemIds: ['ans1'] },
        { id: 'zone2', label: { en: '3 rows of 4', vi: '3 hàng 4' }, correctItemIds: ['ans2'] },
        { id: 'zone3', label: { en: '3 rows of 5', vi: '3 hàng 5' }, correctItemIds: ['ans3'] }
      ],
      explanation: { en: 'Perfect! You understand arrays!', vi: 'Hoàn hảo! Bạn hiểu mảng!' }
    },
    {
      id: 'g2-m3-l3-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'An array has 5 rows with 2 items in each row. What is the total?', vi: 'Một mảng có 5 hàng với 2 vật trong mỗi hàng. Tổng là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 10,
      explanation: { en: '5 rows of 2 = 10!', vi: '5 hàng 2 = 10!' }
    },
    {
      id: 'g2-m3-l3-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 6 rows of 2?', vi: '6 hàng 2 là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 12,
      explanation: { en: '6 rows of 2 = 12!', vi: '6 hàng 2 = 12!' }
    },
    {
      id: 'g2-m3-l3-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A parking lot has 4 rows. Each row has 6 cars. How many cars in total?', vi: 'Một bãi đỗ xe có 4 hàng. Mỗi hàng có 6 xe. Tổng cộng bao nhiêu xe?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 24,
      unit: { en: 'cars', vi: 'xe' },
      explanation: { en: '4 rows of 6 = 24 cars!', vi: '4 hàng 6 = 24 xe!' }
    },
    {
      id: 'g2-m3-l3-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match arrays with totals', vi: 'Ghép mảng với tổng' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '2 rows of 5' },
        { id: 'left2', content: '5 rows of 2' },
        { id: 'left3', content: '3 rows of 6' },
        { id: 'left4', content: '6 rows of 3' }
      ],
      rightItems: [
        { id: 'right1', content: '10' },
        { id: 'right2', content: '10' },
        { id: 'right3', content: '18' },
        { id: 'right4', content: '18' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right1' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right3' }
      ],
      explanation: { en: 'Excellent! Arrays help visualize multiplication!', vi: 'Xuất sắc! Mảng giúp hình dung phép nhân!' }
    }
  ],
  summary: {
    title: { en: 'Amazing! 📊', vi: 'Tuyệt vời! 📊' },
    keyPoints: [
      { en: 'Arrays show multiplication in rows', vi: 'Mảng cho thấy phép nhân theo hàng' },
      { en: 'Count rows and items per row', vi: 'Đếm hàng và vật mỗi hàng' },
      { en: 'Arrays make multiplication visual!', vi: 'Mảng làm phép nhân trực quan!' }
    ],
    vocabularyReview: [
      { word: 'ARRAY', translation: 'Mảng', example: { en: 'An ARRAY of objects', vi: 'Một MẢNG vật' } },
      { word: 'ROW', translation: 'Hàng', example: { en: 'Items in a ROW', vi: 'Vật trong một HÀNG' } }
    ]
  }
};

// ============================================================================
// LESSON 4: Multiplication by 2
// ============================================================================

export const LESSON_G2_M3_L4_CPA: LessonContent = {
  lessonId: 'g2-m3-l4-cpa',
  introduction: {
    title: { en: 'Multiplication by 2', vi: 'Nhân với 2' },
    content: { en: 'Let\'s learn the 2 times table!', vi: 'Hãy học bảng nhân 2!' }
  },
  exercises: [
    {
      id: 'g2-m3-l4-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look: 👟👟 (1 pair). How many shoes in 3 pairs? 👟👟 + 👟👟 + 👟👟', vi: 'Nhìn: 👟👟 (1 đôi). Bao nhiêu giày trong 3 đôi? 👟👟 + 👟👟 + 👟👟' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'FOUR', vi: 'BỐN' } },
        { id: 'b', content: { en: 'SIX', vi: 'SÁU' } },
        { id: 'c', content: { en: 'EIGHT', vi: 'TÁM' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '3 × 2 = 6 shoes! 3 pairs!', vi: '3 × 2 = 6 giày! 3 đôi!' }
    },
    {
      id: 'g2-m3-l4-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 2 × 4? (2 groups of 4 OR 4 groups of 2)', vi: '2 × 4 bằng bao nhiêu? (2 nhóm 4 HOẶC 4 nhóm 2)' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 8,
      explanation: { en: '2 × 4 = 8!', vi: '2 × 4 = 8!' }
    },
    {
      id: 'g2-m3-l4-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at the pattern: 2, 4, 6, 8, 10. What comes next?', vi: 'Nhìn quy luật: 2, 4, 6, 8, 10. Số tiếp theo là gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '11', vi: '11' } },
        { id: 'b', content: { en: '12', vi: '12' } },
        { id: 'c', content: { en: '13', vi: '13' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '12! Counting by 2s!', vi: '12! Đếm nhảy 2!' }
    },
    {
      id: 'g2-m3-l4-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match multiplication by 2', vi: 'Ghép phép nhân với 2' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'ans1', content: '4' },
        { id: 'ans2', content: '10' },
        { id: 'ans3', content: '14' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '2 × 2', vi: '2 × 2' }, correctItemIds: ['ans1'] },
        { id: 'zone2', label: { en: '2 × 5', vi: '2 × 5' }, correctItemIds: ['ans2'] },
        { id: 'zone3', label: { en: '2 × 7', vi: '2 × 7' }, correctItemIds: ['ans3'] }
      ],
      explanation: { en: 'Perfect! You know the 2 times table!', vi: 'Hoàn hảo! Bạn biết bảng nhân 2!' }
    },
    {
      id: 'g2-m3-l4-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 2 × 6?', vi: '2 × 6 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 12,
      explanation: { en: '2 × 6 = 12!', vi: '2 × 6 = 12!' }
    },
    {
      id: 'g2-m3-l4-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 2 × 8?', vi: '2 × 8 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 16,
      explanation: { en: '2 × 8 = 16!', vi: '2 × 8 = 16!' }
    },
    {
      id: 'g2-m3-l4-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A bicycle has 2 wheels. How many wheels do 7 bicycles have?', vi: 'Một xe đạp có 2 bánh xe. 7 xe đạp có bao nhiêu bánh xe?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 14,
      unit: { en: 'wheels', vi: 'bánh xe' },
      explanation: { en: '2 × 7 = 14 wheels!', vi: '2 × 7 = 14 bánh xe!' }
    },
    {
      id: 'g2-m3-l4-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match the 2 times table', vi: 'Ghép bảng nhân 2' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '2 × 3' },
        { id: 'left2', content: '2 × 5' },
        { id: 'left3', content: '2 × 9' },
        { id: 'left4', content: '2 × 10' }
      ],
      rightItems: [
        { id: 'right1', content: '6' },
        { id: 'right2', content: '10' },
        { id: 'right3', content: '18' },
        { id: 'right4', content: '20' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered multiplying by 2!', vi: 'Xuất sắc! Bạn thành thạo nhân với 2!' }
    }
  ],
  summary: {
    title: { en: 'Great Work! ×2', vi: 'Làm tốt lắm! ×2' },
    keyPoints: [
      { en: 'Multiplying by 2 is doubling', vi: 'Nhân với 2 là gấp đôi' },
      { en: 'Count by 2s: 2, 4, 6, 8, 10...', vi: 'Đếm nhảy 2: 2, 4, 6, 8, 10...' },
      { en: 'Think of pairs!', vi: 'Nghĩ về các đôi!' }
    ],
    vocabularyReview: [
      { word: 'DOUBLE', translation: 'Gấp đôi', example: { en: 'DOUBLE the number', vi: 'GẤP ĐÔI số' } },
      { word: 'PAIR', translation: 'Đôi', example: { en: 'A PAIR of shoes', vi: 'Một ĐÔI giày' } }
    ]
  }
};

// ============================================================================
// LESSON 5: Multiplication by 5
// ============================================================================

export const LESSON_G2_M3_L5_CPA: LessonContent = {
  lessonId: 'g2-m3-l5-cpa',
  introduction: {
    title: { en: 'Multiplication by 5', vi: 'Nhân với 5' },
    content: { en: 'Let\'s learn the 5 times table!', vi: 'Hãy học bảng nhân 5!' }
  },
  exercises: [
    {
      id: 'g2-m3-l5-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look: 🖐️ (1 hand = 5 fingers). How many fingers on 3 hands? 🖐️🖐️🖐️', vi: 'Nhìn: 🖐️ (1 bàn tay = 5 ngón). Bao nhiêu ngón trên 3 bàn tay? 🖐️🖐️🖐️' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'TEN', vi: 'MƯỜI' } },
        { id: 'b', content: { en: 'FIFTEEN', vi: 'MƯỜI LĂM' } },
        { id: 'c', content: { en: 'TWENTY', vi: 'HAI MƯƠI' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '3 × 5 = 15 fingers!', vi: '3 × 5 = 15 ngón!' }
    },
    {
      id: 'g2-m3-l5-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 5 × 4?', vi: '5 × 4 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 20,
      explanation: { en: '5 × 4 = 20!', vi: '5 × 4 = 20!' }
    },
    {
      id: 'g2-m3-l5-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at the pattern: 5, 10, 15, 20, 25. What comes next?', vi: 'Nhìn quy luật: 5, 10, 15, 20, 25. Số tiếp theo là gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '26', vi: '26' } },
        { id: 'b', content: { en: '28', vi: '28' } },
        { id: 'c', content: { en: '30', vi: '30' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: '30! Counting by 5s!', vi: '30! Đếm nhảy 5!' }
    },
    {
      id: 'g2-m3-l5-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match multiplication by 5', vi: 'Ghép phép nhân với 5' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'ans1', content: '10' },
        { id: 'ans2', content: '25' },
        { id: 'ans3', content: '35' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '5 × 2', vi: '5 × 2' }, correctItemIds: ['ans1'] },
        { id: 'zone2', label: { en: '5 × 5', vi: '5 × 5' }, correctItemIds: ['ans2'] },
        { id: 'zone3', label: { en: '5 × 7', vi: '5 × 7' }, correctItemIds: ['ans3'] }
      ],
      explanation: { en: 'Perfect! You know the 5 times table!', vi: 'Hoàn hảo! Bạn biết bảng nhân 5!' }
    },
    {
      id: 'g2-m3-l5-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 5 × 6?', vi: '5 × 6 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 30,
      explanation: { en: '5 × 6 = 30!', vi: '5 × 6 = 30!' }
    },
    {
      id: 'g2-m3-l5-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 5 × 8?', vi: '5 × 8 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 40,
      explanation: { en: '5 × 8 = 40!', vi: '5 × 8 = 40!' }
    },
    {
      id: 'g2-m3-l5-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A nickel is worth 5 cents. How much are 9 nickels worth?', vi: 'Một đồng xu 5 xu. 9 đồng xu đáng giá bao nhiêu?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 45,
      unit: { en: 'cents', vi: 'xu' },
      explanation: { en: '5 × 9 = 45 cents!', vi: '5 × 9 = 45 xu!' }
    },
    {
      id: 'g2-m3-l5-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match the 5 times table', vi: 'Ghép bảng nhân 5' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '5 × 3' },
        { id: 'left2', content: '5 × 5' },
        { id: 'left3', content: '5 × 7' },
        { id: 'left4', content: '5 × 10' }
      ],
      rightItems: [
        { id: 'right1', content: '15' },
        { id: 'right2', content: '25' },
        { id: 'right3', content: '35' },
        { id: 'right4', content: '50' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered multiplying by 5!', vi: 'Xuất sắc! Bạn thành thạo nhân với 5!' }
    }
  ],
  summary: {
    title: { en: 'Fantastic! ×5', vi: 'Tuyệt vời! ×5' },
    keyPoints: [
      { en: 'Multiplying by 5 is easy!', vi: 'Nhân với 5 dễ dàng!' },
      { en: 'Count by 5s: 5, 10, 15, 20, 25...', vi: 'Đếm nhảy 5: 5, 10, 15, 20, 25...' },
      { en: 'Think of hands with 5 fingers!', vi: 'Nghĩ về bàn tay có 5 ngón!' }
    ],
    vocabularyReview: [
      { word: 'NICKEL', translation: 'Đồng 5 xu', example: { en: 'A NICKEL is 5 cents', vi: 'ĐỒNG 5 XU là 5 xu' } },
      { word: 'PATTERN', translation: 'Quy luật', example: { en: 'Find the PATTERN', vi: 'Tìm QUY LUẬT' } }
    ]
  }
};

// ============================================================================
// LESSON 6: Multiplication by 10
// ============================================================================

export const LESSON_G2_M3_L6_CPA: LessonContent = {
  lessonId: 'g2-m3-l6-cpa',
  introduction: {
    title: { en: 'Multiplication by 10', vi: 'Nhân với 10' },
    content: { en: 'Let\'s learn the 10 times table!', vi: 'Hãy học bảng nhân 10!' }
  },
  exercises: [
    {
      id: 'g2-m3-l6-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look: 🟦🟦🟦🟦🟦🟦🟦🟦🟦🟦 (1 group of 10). How many in 3 groups of 10?', vi: 'Nhìn: 🟦🟦🟦🟦🟦🟦🟦🟦🟦🟦 (1 nhóm 10). Bao nhiêu trong 3 nhóm 10?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'TWENTY', vi: 'HAI MƯƠI' } },
        { id: 'b', content: { en: 'THIRTY', vi: 'BA MƯƠI' } },
        { id: 'c', content: { en: 'FORTY', vi: 'BỐN MƯƠI' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '3 × 10 = 30!', vi: '3 × 10 = 30!' }
    },
    {
      id: 'g2-m3-l6-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 10 × 5?', vi: '10 × 5 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 50,
      explanation: { en: '10 × 5 = 50!', vi: '10 × 5 = 50!' }
    },
    {
      id: 'g2-m3-l6-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at the pattern: 10, 20, 30, 40, 50. What comes next?', vi: 'Nhìn quy luật: 10, 20, 30, 40, 50. Số tiếp theo là gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '55', vi: '55' } },
        { id: 'b', content: { en: '60', vi: '60' } },
        { id: 'c', content: { en: '70', vi: '70' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '60! Counting by 10s!', vi: '60! Đếm nhảy 10!' }
    },
    {
      id: 'g2-m3-l6-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match multiplication by 10', vi: 'Ghép phép nhân với 10' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'ans1', content: '20' },
        { id: 'ans2', content: '40' },
        { id: 'ans3', content: '70' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '10 × 2', vi: '10 × 2' }, correctItemIds: ['ans1'] },
        { id: 'zone2', label: { en: '10 × 4', vi: '10 × 4' }, correctItemIds: ['ans2'] },
        { id: 'zone3', label: { en: '10 × 7', vi: '10 × 7' }, correctItemIds: ['ans3'] }
      ],
      explanation: { en: 'Perfect! Just add a zero!', vi: 'Hoàn hảo! Chỉ cần thêm số 0!' }
    },
    {
      id: 'g2-m3-l6-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 10 × 6?', vi: '10 × 6 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 60,
      explanation: { en: '10 × 6 = 60!', vi: '10 × 6 = 60!' }
    },
    {
      id: 'g2-m3-l6-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 10 × 9?', vi: '10 × 9 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 90,
      explanation: { en: '10 × 9 = 90!', vi: '10 × 9 = 90!' }
    },
    {
      id: 'g2-m3-l6-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A box holds 10 pencils. How many pencils are in 8 boxes?', vi: 'Một hộp chứa 10 cây bút chì. 8 hộp có bao nhiêu cây bút chì?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 80,
      unit: { en: 'pencils', vi: 'cây bút chì' },
      explanation: { en: '10 × 8 = 80 pencils!', vi: '10 × 8 = 80 cây bút chì!' }
    },
    {
      id: 'g2-m3-l6-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match the 10 times table', vi: 'Ghép bảng nhân 10' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '10 × 3' },
        { id: 'left2', content: '10 × 5' },
        { id: 'left3', content: '10 × 7' },
        { id: 'left4', content: '10 × 10' }
      ],
      rightItems: [
        { id: 'right1', content: '30' },
        { id: 'right2', content: '50' },
        { id: 'right3', content: '70' },
        { id: 'right4', content: '100' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! Multiplying by 10 is easy!', vi: 'Xuất sắc! Nhân với 10 dễ dàng!' }
    }
  ],
  summary: {
    title: { en: 'Amazing! ×10', vi: 'Tuyệt vời! ×10' },
    keyPoints: [
      { en: 'Multiplying by 10 adds a zero!', vi: 'Nhân với 10 thêm số 0!' },
      { en: 'Count by 10s: 10, 20, 30, 40...', vi: 'Đếm nhảy 10: 10, 20, 30, 40...' },
      { en: '10 times table is the easiest!', vi: 'Bảng nhân 10 dễ nhất!' }
    ],
    vocabularyReview: [
      { word: 'TENS', translation: 'Chục', example: { en: 'Count by TENS', vi: 'Đếm theo CHỤC' } },
      { word: 'ZERO', translation: 'Số không', example: { en: 'Add a ZERO', vi: 'Thêm SỐ KHÔNG' } }
    ]
  }
};

// ============================================================================
// LESSON 7: Mid-Module Review
// ============================================================================

export const LESSON_G2_M3_L7_CPA: LessonContent = {
  lessonId: 'g2-m3-l7-cpa',
  introduction: {
    title: { en: 'Mid-Module Review', vi: 'Ôn tập giữa module' },
    content: { en: 'Let\'s review multiplication!', vi: 'Hãy ôn tập phép nhân!' }
  },
  exercises: [
    {
      id: 'g2-m3-l7-ex1',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 3 + 3 + 3 + 3?', vi: '3 + 3 + 3 + 3 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 12,
      explanation: { en: '4 groups of 3 = 12!', vi: '4 nhóm 3 = 12!' }
    },
    {
      id: 'g2-m3-l7-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'How many in 5 groups of 4?', vi: '5 nhóm 4 là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 20,
      explanation: { en: '5 groups of 4 = 20!', vi: '5 nhóm 4 = 20!' }
    },
    {
      id: 'g2-m3-l7-ex3',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 2 × 7?', vi: '2 × 7 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 14,
      explanation: { en: '2 × 7 = 14!', vi: '2 × 7 = 14!' }
    },
    {
      id: 'g2-m3-l7-ex4',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 5 × 6?', vi: '5 × 6 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 30,
      explanation: { en: '5 × 6 = 30!', vi: '5 × 6 = 30!' }
    },
    {
      id: 'g2-m3-l7-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 10 × 4?', vi: '10 × 4 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 40,
      explanation: { en: '10 × 4 = 40!', vi: '10 × 4 = 40!' }
    },
    {
      id: 'g2-m3-l7-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'An array has 3 rows with 6 items in each row. What is the total?', vi: 'Một mảng có 3 hàng với 6 vật trong mỗi hàng. Tổng là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 18,
      explanation: { en: '3 × 6 = 18!', vi: '3 × 6 = 18!' }
    },
    {
      id: 'g2-m3-l7-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A store has 6 shelves. Each shelf has 5 books. How many books in total?', vi: 'Một cửa hàng có 6 kệ. Mỗi kệ có 5 quyển sách. Tổng cộng bao nhiêu quyển sách?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 30,
      unit: { en: 'books', vi: 'quyển sách' },
      explanation: { en: '6 × 5 = 30 books!', vi: '6 × 5 = 30 quyển sách!' }
    },
    {
      id: 'g2-m3-l7-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Review: Match all multiplication', vi: 'Ôn tập: Ghép tất cả phép nhân' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '2 × 8' },
        { id: 'left2', content: '5 × 4' },
        { id: 'left3', content: '10 × 3' },
        { id: 'left4', content: '2 × 10' }
      ],
      rightItems: [
        { id: 'right1', content: '16' },
        { id: 'right2', content: '20' },
        { id: 'right3', content: '30' },
        { id: 'right4', content: '20' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right2' }
      ],
      explanation: { en: 'Great review!', vi: 'Ôn tập tốt!' }
    }
  ],
  summary: {
    title: { en: 'Great Review! 🎯', vi: 'Ôn tập tốt! 🎯' },
    keyPoints: [
      { en: 'You reviewed multiplication concepts', vi: 'Bạn đã ôn tập khái niệm phép nhân' },
      { en: 'Repeated addition, groups, arrays', vi: 'Cộng lặp lại, nhóm, mảng' },
      { en: 'Times tables: 2, 5, 10!', vi: 'Bảng nhân: 2, 5, 10!' }
    ],
    vocabularyReview: [
      { word: 'REVIEW', translation: 'Ôn tập', example: { en: 'REVIEW multiplication', vi: 'ÔN TẬP phép nhân' } }
    ]
  }
};

// ============================================================================
// LESSON 8: Module Assessment
// ============================================================================

export const LESSON_G2_M3_L8_CPA: LessonContent = {
  lessonId: 'g2-m3-l8-cpa',
  introduction: {
    title: { en: 'Module Assessment', vi: 'Đánh giá module' },
    content: { en: 'Show what you learned!', vi: 'Cho thấy những gì bạn đã học!' }
  },
  exercises: [
    {
      id: 'g2-m3-l8-ex1',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 4 + 4 + 4 + 4 + 4?', vi: '4 + 4 + 4 + 4 + 4 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 20,
      explanation: { en: '5 groups of 4 = 20!', vi: '5 nhóm 4 = 20!' }
    },
    {
      id: 'g2-m3-l8-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'How many in 7 groups of 2?', vi: '7 nhóm 2 là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 14,
      explanation: { en: '7 groups of 2 = 14!', vi: '7 nhóm 2 = 14!' }
    },
    {
      id: 'g2-m3-l8-ex3',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 2 × 9?', vi: '2 × 9 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 18,
      explanation: { en: '2 × 9 = 18!', vi: '2 × 9 = 18!' }
    },
    {
      id: 'g2-m3-l8-ex4',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 5 × 7?', vi: '5 × 7 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 35,
      explanation: { en: '5 × 7 = 35!', vi: '5 × 7 = 35!' }
    },
    {
      id: 'g2-m3-l8-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 10 × 8?', vi: '10 × 8 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 80,
      explanation: { en: '10 × 8 = 80!', vi: '10 × 8 = 80!' }
    },
    {
      id: 'g2-m3-l8-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'An array has 4 rows with 5 items in each row. What is the total?', vi: 'Một mảng có 4 hàng với 5 vật trong mỗi hàng. Tổng là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 20,
      explanation: { en: '4 × 5 = 20!', vi: '4 × 5 = 20!' }
    },
    {
      id: 'g2-m3-l8-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Final challenge: A garden has 5 rows of flowers. Each row has 8 flowers. The gardener plants 2 more rows with 10 flowers each. How many flowers are in the 2 new rows?', vi: 'Thử thách cuối: Một vườn có 5 hàng hoa. Mỗi hàng có 8 bông hoa. Người làm vườn trồng thêm 2 hàng với 10 bông hoa mỗi hàng. Có bao nhiêu bông hoa trong 2 hàng mới?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 20,
      unit: { en: 'flowers', vi: 'bông hoa' },
      explanation: { en: '2 × 10 = 20 flowers in new rows!', vi: '2 × 10 = 20 bông hoa trong hàng mới!' }
    },
    {
      id: 'g2-m3-l8-ex8',
      type: ExerciseType.SORTING,
      question: { en: 'Sort these products from smallest to largest', vi: 'Sắp xếp các tích từ nhỏ đến lớn' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      items: [
        { id: 'ans1', content: '2×8=16' },
        { id: 'ans2', content: '5×5=25' },
        { id: 'ans3', content: '10×4=40' },
        { id: 'ans4', content: '2×6=12' }
      ],
      correctOrder: ['ans4', 'ans1', 'ans2', 'ans3'],
      sortCriteria: { en: 'Smallest to Largest', vi: 'Nhỏ nhất đến lớn nhất' },
      explanation: { en: 'Perfect! 12, 16, 25, 40!', vi: 'Hoàn hảo! 12, 16, 25, 40!' }
    }
  ],
  summary: {
    title: { en: 'Module Complete! 🏆', vi: 'Hoàn thành module! 🏆' },
    keyPoints: [
      { en: 'You mastered multiplication foundations!', vi: 'Bạn đã thành thạo nền tảng phép nhân!' },
      { en: 'Repeated addition, groups, arrays', vi: 'Cộng lặp lại, nhóm, mảng' },
      { en: 'Times tables: 2, 5, 10!', vi: 'Bảng nhân: 2, 5, 10!' }
    ],
    vocabularyReview: [
      { word: 'MULTIPLICATION', translation: 'Phép nhân', example: { en: 'MULTIPLICATION mastery', vi: 'Thành thạo PHÉP NHÂN' } },
      { word: 'PRODUCT', translation: 'Tích', example: { en: 'The PRODUCT of numbers', vi: 'TÍCH của các số' } }
    ]
  }
};

// Export all lessons
export const grade2Module3CPALessons = [
  LESSON_G2_M3_L1_CPA,
  LESSON_G2_M3_L2_CPA,
  LESSON_G2_M3_L3_CPA,
  LESSON_G2_M3_L4_CPA,
  LESSON_G2_M3_L5_CPA,
  LESSON_G2_M3_L6_CPA,
  LESSON_G2_M3_L7_CPA,
  LESSON_G2_M3_L8_CPA
];
