/**
 * Grade 4 - Module 3: Fraction Operations
 * CPA-Aligned Lessons with Visual Models
 * 
 * Module Structure: 8 Lessons
 * - Lesson 1: Understanding Equivalent Fractions
 * - Lesson 2: Comparing and Ordering Fractions
 * - Lesson 3: Adding Fractions with Like Denominators
 * - Lesson 4: Subtracting Fractions with Like Denominators
 * - Lesson 5: Mixed Numbers and Improper Fractions
 * - Lesson 6: Adding and Subtracting Mixed Numbers
 * - Lesson 7: Mid-Module Review
 * - Lesson 8: Module Assessment
 */

import { 
  LessonContent, 
  ExerciseType, 
  DifficultyLevel
} from '../../types/exercise';

// ============================================================================
// LESSON 1: Understanding Equivalent Fractions
// ============================================================================

export const LESSON_G4_M3_L1_CPA: LessonContent = {
  lessonId: 'g4-m3-l1-cpa',
  introduction: {
    title: { en: 'Understanding Equivalent Fractions', vi: 'Hiểu phân số tương đương' },
    content: { en: 'Let\'s discover fractions that are equal!', vi: 'Hãy khám phá các phân số bằng nhau!' }
  },
  exercises: [
    {
      id: 'g4-m3-l1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at fraction bars: 1/2 and 2/4 show the same amount. Are they equivalent?', vi: 'Nhìn thanh phân số: 1/2 và 2/4 cho thấy cùng lượng. Chúng có tương đương không?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'Yes, they are equivalent', vi: 'Có, chúng tương đương' } },
        { id: 'b', content: { en: 'No, they are different', vi: 'Không, chúng khác nhau' } },
        { id: 'c', content: { en: 'Cannot tell', vi: 'Không thể biết' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '1/2 = 2/4, they are equivalent!', vi: '1/2 = 2/4, chúng tương đương!' }
    },
    {
      id: 'g4-m3-l1-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Using fraction circles: 1/3 = ?/6. What number makes them equivalent?', vi: 'Dùng hình tròn phân số: 1/3 = ?/6. Số nào làm chúng tương đương?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '1', vi: '1' } },
        { id: 'b', content: { en: '2', vi: '2' } },
        { id: 'c', content: { en: '3', vi: '3' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '1/3 = 2/6 (multiply by 2)!', vi: '1/3 = 2/6 (nhân với 2)!' }
    },
    {
      id: 'g4-m3-l1-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Find the equivalent fraction: 2/5 = ?/10', vi: 'Tìm phân số tương đương: 2/5 = ?/10' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '3/10', vi: '3/10' } },
        { id: 'b', content: { en: '4/10', vi: '4/10' } },
        { id: 'c', content: { en: '5/10', vi: '5/10' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '2/5 = 4/10 (multiply by 2)!', vi: '2/5 = 4/10 (nhân với 2)!' }
    },
    {
      id: 'g4-m3-l1-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match equivalent fractions', vi: 'Ghép các phân số tương đương' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'frac1', content: '2/6' },
        { id: 'frac2', content: '3/6' },
        { id: 'frac3', content: '4/8' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '1/3', vi: '1/3' }, correctItemIds: ['frac1'] },
        { id: 'zone2', label: { en: '1/2', vi: '1/2' }, correctItemIds: ['frac2', 'frac3'] },
        { id: 'zone3', label: { en: '1/2', vi: '1/2' }, correctItemIds: ['frac2', 'frac3'] }
      ],
      explanation: { en: 'Perfect! You found equivalent fractions!', vi: 'Hoàn hảo! Bạn đã tìm phân số tương đương!' }
    },
    {
      id: 'g4-m3-l1-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Simplify: 6/8 = ?', vi: 'Rút gọn: 6/8 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '2/3', vi: '2/3' } },
        { id: 'b', content: { en: '3/4', vi: '3/4' } },
        { id: 'c', content: { en: '4/5', vi: '4/5' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '6/8 = 3/4 (divide by 2)!', vi: '6/8 = 3/4 (chia cho 2)!' }
    },
    {
      id: 'g4-m3-l1-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Find the equivalent: 3/4 = ?/12', vi: 'Tìm tương đương: 3/4 = ?/12' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '6/12', vi: '6/12' } },
        { id: 'b', content: { en: '9/12', vi: '9/12' } },
        { id: 'c', content: { en: '12/12', vi: '12/12' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '3/4 = 9/12 (multiply by 3)!', vi: '3/4 = 9/12 (nhân với 3)!' }
    },
    {
      id: 'g4-m3-l1-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Maria ate 2/8 of a pizza. Her brother ate 1/4. Did they eat the same amount?', vi: 'Maria ăn 2/8 chiếc pizza. Em trai cô ấy ăn 1/4. Họ có ăn cùng lượng không?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: 'Yes, 2/8 = 1/4', vi: 'Có, 2/8 = 1/4' } },
        { id: 'b', content: { en: 'No, Maria ate more', vi: 'Không, Maria ăn nhiều hơn' } },
        { id: 'c', content: { en: 'No, brother ate more', vi: 'Không, em trai ăn nhiều hơn' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '2/8 = 1/4, they ate the same!', vi: '2/8 = 1/4, họ ăn bằng nhau!' }
    },
    {
      id: 'g4-m3-l1-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match fractions with their simplest form', vi: 'Ghép phân số với dạng rút gọn' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '4/6' },
        { id: 'left2', content: '6/9' },
        { id: 'left3', content: '8/12' },
        { id: 'left4', content: '10/15' }
      ],
      rightItems: [
        { id: 'right1', content: '2/3' },
        { id: 'right2', content: '2/3' },
        { id: 'right3', content: '2/3' },
        { id: 'right4', content: '2/3' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! All simplify to 2/3!', vi: 'Xuất sắc! Tất cả rút gọn thành 2/3!' }
    }
  ],
  summary: {
    title: { en: 'Great Start! 🎯', vi: 'Khởi đầu tuyệt vời! 🎯' },
    keyPoints: [
      { en: 'Equivalent fractions show the same amount', vi: 'Phân số tương đương cho thấy cùng lượng' },
      { en: 'Multiply or divide numerator and denominator by same number', vi: 'Nhân hoặc chia tử số và mẫu số với cùng số' },
      { en: 'Simplify by dividing by common factors!', vi: 'Rút gọn bằng cách chia cho ước chung!' }
    ],
    vocabularyReview: [
      { word: 'EQUIVALENT', translation: 'Tương đương', example: { en: 'EQUIVALENT fractions', vi: 'Phân số TƯƠNG ĐƯƠNG' } },
      { word: 'SIMPLIFY', translation: 'Rút gọn', example: { en: 'SIMPLIFY the fraction', vi: 'RÚT GỌN phân số' } },
      { word: 'NUMERATOR', translation: 'Tử số', example: { en: 'Top number is NUMERATOR', vi: 'Số trên là TỬ SỐ' } }
    ]
  }
};

// ============================================================================
// LESSON 2: Comparing and Ordering Fractions
// ============================================================================

export const LESSON_G4_M3_L2_CPA: LessonContent = {
  lessonId: 'g4-m3-l2-cpa',
  introduction: {
    title: { en: 'Comparing and Ordering Fractions', vi: 'So sánh và sắp xếp phân số' },
    content: { en: 'Let\'s compare fractions to see which is greater!', vi: 'Hãy so sánh phân số để xem cái nào lớn hơn!' }
  },
  exercises: [
    {
      id: 'g4-m3-l2-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at fraction bars: Which is greater, 1/2 or 1/4?', vi: 'Nhìn thanh phân số: Cái nào lớn hơn, 1/2 hay 1/4?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '1/2 is greater', vi: '1/2 lớn hơn' } },
        { id: 'b', content: { en: '1/4 is greater', vi: '1/4 lớn hơn' } },
        { id: 'c', content: { en: 'They are equal', vi: 'Chúng bằng nhau' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '1/2 > 1/4 (larger piece)!', vi: '1/2 > 1/4 (miếng lớn hơn)!' }
    },
    {
      id: 'g4-m3-l2-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Using fraction circles: Compare 2/3 and 1/3. Which is greater?', vi: 'Dùng hình tròn phân số: So sánh 2/3 và 1/3. Cái nào lớn hơn?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '1/3', vi: '1/3' } },
        { id: 'b', content: { en: '2/3', vi: '2/3' } },
        { id: 'c', content: { en: 'Equal', vi: 'Bằng nhau' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '2/3 > 1/3 (same denominator, compare numerators)!', vi: '2/3 > 1/3 (cùng mẫu số, so sánh tử số)!' }
    },
    {
      id: 'g4-m3-l2-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Compare: 3/8 and 5/8. Which is greater?', vi: 'So sánh: 3/8 và 5/8. Cái nào lớn hơn?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '3/8', vi: '3/8' } },
        { id: 'b', content: { en: '5/8', vi: '5/8' } },
        { id: 'c', content: { en: 'Equal', vi: 'Bằng nhau' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '5/8 > 3/8!', vi: '5/8 > 3/8!' }
    },
    {
      id: 'g4-m3-l2-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Order fractions from smallest to largest', vi: 'Sắp xếp phân số từ nhỏ đến lớn' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'frac1', content: '1/6' },
        { id: 'frac2', content: '1/3' },
        { id: 'frac3', content: '1/2' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Smallest', vi: 'Nhỏ nhất' }, correctItemIds: ['frac1'] },
        { id: 'zone2', label: { en: 'Middle', vi: 'Giữa' }, correctItemIds: ['frac2'] },
        { id: 'zone3', label: { en: 'Largest', vi: 'Lớn nhất' }, correctItemIds: ['frac3'] }
      ],
      explanation: { en: 'Perfect! 1/6 < 1/3 < 1/2!', vi: 'Hoàn hảo! 1/6 < 1/3 < 1/2!' }
    },
    {
      id: 'g4-m3-l2-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Compare using common denominators: 1/2 and 2/5. Which is greater?', vi: 'So sánh dùng mẫu số chung: 1/2 và 2/5. Cái nào lớn hơn?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '1/2 (5/10 > 4/10)', vi: '1/2 (5/10 > 4/10)' } },
        { id: 'b', content: { en: '2/5 (4/10 > 5/10)', vi: '2/5 (4/10 > 5/10)' } },
        { id: 'c', content: { en: 'Equal', vi: 'Bằng nhau' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '1/2 = 5/10 and 2/5 = 4/10, so 1/2 > 2/5!', vi: '1/2 = 5/10 và 2/5 = 4/10, nên 1/2 > 2/5!' }
    },
    {
      id: 'g4-m3-l2-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Order from least to greatest: 2/6, 4/6, 1/6', vi: 'Sắp xếp từ nhỏ đến lớn: 2/6, 4/6, 1/6' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '1/6, 2/6, 4/6', vi: '1/6, 2/6, 4/6' } },
        { id: 'b', content: { en: '4/6, 2/6, 1/6', vi: '4/6, 2/6, 1/6' } },
        { id: 'c', content: { en: '2/6, 1/6, 4/6', vi: '2/6, 1/6, 4/6' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '1/6 < 2/6 < 4/6!', vi: '1/6 < 2/6 < 4/6!' }
    },
    {
      id: 'g4-m3-l2-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Tom ran 3/4 of a mile. Sarah ran 2/3 of a mile. Who ran farther?', vi: 'Tom chạy 3/4 dặm. Sarah chạy 2/3 dặm. Ai chạy xa hơn?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: 'Tom (3/4 = 9/12 > 8/12 = 2/3)', vi: 'Tom (3/4 = 9/12 > 8/12 = 2/3)' } },
        { id: 'b', content: { en: 'Sarah', vi: 'Sarah' } },
        { id: 'c', content: { en: 'Same distance', vi: 'Cùng khoảng cách' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Tom ran farther: 3/4 > 2/3!', vi: 'Tom chạy xa hơn: 3/4 > 2/3!' }
    },
    {
      id: 'g4-m3-l2-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match fractions with correct comparison', vi: 'Ghép phân số với so sánh đúng' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '3/5 __ 2/5' },
        { id: 'left2', content: '1/4 __ 1/3' },
        { id: 'left3', content: '5/8 __ 3/4' },
        { id: 'left4', content: '2/3 __ 4/6' }
      ],
      rightItems: [
        { id: 'right1', content: '>' },
        { id: 'right2', content: '<' },
        { id: 'right3', content: '<' },
        { id: 'right4', content: '=' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered comparing fractions!', vi: 'Xuất sắc! Bạn đã thành thạo so sánh phân số!' }
    }
  ],
  summary: {
    title: { en: 'Well Done! 📊', vi: 'Làm tốt lắm! 📊' },
    keyPoints: [
      { en: 'Same denominator: compare numerators', vi: 'Cùng mẫu số: so sánh tử số' },
      { en: 'Different denominators: find common denominator', vi: 'Khác mẫu số: tìm mẫu số chung' },
      { en: 'Use visual models to help compare!', vi: 'Dùng mô hình trực quan để giúp so sánh!' }
    ],
    vocabularyReview: [
      { word: 'COMPARE', translation: 'So sánh', example: { en: 'COMPARE fractions', vi: 'SO SÁNH phân số' } },
      { word: 'GREATER THAN', translation: 'Lớn hơn', example: { en: '3/4 is GREATER THAN 1/2', vi: '3/4 LỚN HƠN 1/2' } },
      { word: 'LESS THAN', translation: 'Nhỏ hơn', example: { en: '1/4 is LESS THAN 1/2', vi: '1/4 NHỎ HƠN 1/2' } }
    ]
  }
};

// ============================================================================
// LESSON 3: Adding Fractions with Like Denominators
// ============================================================================

export const LESSON_G4_M3_L3_CPA: LessonContent = {
  lessonId: 'g4-m3-l3-cpa',
  introduction: {
    title: { en: 'Adding Fractions with Like Denominators', vi: 'Cộng phân số cùng mẫu số' },
    content: { en: 'Let\'s add fractions with the same denominator!', vi: 'Hãy cộng phân số có cùng mẫu số!' }
  },
  exercises: [
    {
      id: 'g4-m3-l3-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at fraction bars: 1/4 + 2/4 = ?', vi: 'Nhìn thanh phân số: 1/4 + 2/4 = ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '2/4', vi: '2/4' } },
        { id: 'b', content: { en: '3/4', vi: '3/4' } },
        { id: 'c', content: { en: '3/8', vi: '3/8' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '1/4 + 2/4 = 3/4 (add numerators)!', vi: '1/4 + 2/4 = 3/4 (cộng tử số)!' }
    },
    {
      id: 'g4-m3-l3-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Using fraction circles: 2/6 + 3/6 = ?', vi: 'Dùng hình tròn phân số: 2/6 + 3/6 = ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '5/6', vi: '5/6' } },
        { id: 'b', content: { en: '5/12', vi: '5/12' } },
        { id: 'c', content: { en: '6/6', vi: '6/6' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '2/6 + 3/6 = 5/6!', vi: '2/6 + 3/6 = 5/6!' }
    },
    {
      id: 'g4-m3-l3-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 3/8 + 4/8 = ?', vi: 'Tính: 3/8 + 4/8 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '6/8', vi: '6/8' } },
        { id: 'b', content: { en: '7/8', vi: '7/8' } },
        { id: 'c', content: { en: '7/16', vi: '7/16' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '3/8 + 4/8 = 7/8!', vi: '3/8 + 4/8 = 7/8!' }
    },
    {
      id: 'g4-m3-l3-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match addition problems with sums', vi: 'Ghép phép cộng với tổng' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'sum1', content: '4/5' },
        { id: 'sum2', content: '5/6' },
        { id: 'sum3', content: '6/7' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '1/5 + 3/5', vi: '1/5 + 3/5' }, correctItemIds: ['sum1'] },
        { id: 'zone2', label: { en: '2/6 + 3/6', vi: '2/6 + 3/6' }, correctItemIds: ['sum2'] },
        { id: 'zone3', label: { en: '2/7 + 4/7', vi: '2/7 + 4/7' }, correctItemIds: ['sum3'] }
      ],
      explanation: { en: 'Perfect! You can add fractions!', vi: 'Hoàn hảo! Bạn có thể cộng phân số!' }
    },
    {
      id: 'g4-m3-l3-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What is 5/10 + 3/10?', vi: '5/10 + 3/10 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '7/10', vi: '7/10' } },
        { id: 'b', content: { en: '8/10', vi: '8/10' } },
        { id: 'c', content: { en: '8/20', vi: '8/20' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '5/10 + 3/10 = 8/10!', vi: '5/10 + 3/10 = 8/10!' }
    },
    {
      id: 'g4-m3-l3-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate and simplify: 2/8 + 4/8 = ?', vi: 'Tính và rút gọn: 2/8 + 4/8 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '6/8 = 3/4', vi: '6/8 = 3/4' } },
        { id: 'b', content: { en: '6/8 = 2/3', vi: '6/8 = 2/3' } },
        { id: 'c', content: { en: '6/16', vi: '6/16' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '2/8 + 4/8 = 6/8 = 3/4!', vi: '2/8 + 4/8 = 6/8 = 3/4!' }
    },
    {
      id: 'g4-m3-l3-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Maria ate 2/8 of a pizza. Her friend ate 3/8. How much pizza did they eat together?', vi: 'Maria ăn 2/8 chiếc pizza. Bạn cô ấy ăn 3/8. Họ đã ăn bao nhiêu pizza cùng nhau?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '4/8 = 1/2', vi: '4/8 = 1/2' } },
        { id: 'b', content: { en: '5/8', vi: '5/8' } },
        { id: 'c', content: { en: '5/16', vi: '5/16' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '2/8 + 3/8 = 5/8 of the pizza!', vi: '2/8 + 3/8 = 5/8 chiếc pizza!' }
    },
    {
      id: 'g4-m3-l3-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match addition problems with simplified answers', vi: 'Ghép phép cộng với đáp án rút gọn' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '1/6 + 2/6' },
        { id: 'left2', content: '2/10 + 3/10' },
        { id: 'left3', content: '3/12 + 5/12' },
        { id: 'left4', content: '4/16 + 8/16' }
      ],
      rightItems: [
        { id: 'right1', content: '1/2' },
        { id: 'right2', content: '1/2' },
        { id: 'right3', content: '2/3' },
        { id: 'right4', content: '3/4' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You can add and simplify!', vi: 'Xuất sắc! Bạn có thể cộng và rút gọn!' }
    }
  ],
  summary: {
    title: { en: 'Great Work! ➕', vi: 'Làm việc tuyệt vời! ➕' },
    keyPoints: [
      { en: 'Same denominator: add numerators only', vi: 'Cùng mẫu số: chỉ cộng tử số' },
      { en: 'Keep the denominator the same', vi: 'Giữ mẫu số như cũ' },
      { en: 'Simplify the answer if possible!', vi: 'Rút gọn đáp án nếu có thể!' }
    ],
    vocabularyReview: [
      { word: 'ADD', translation: 'Cộng', example: { en: 'ADD fractions', vi: 'CỘNG phân số' } },
      { word: 'SUM', translation: 'Tổng', example: { en: 'Find the SUM', vi: 'Tìm TỔNG' } },
      { word: 'LIKE DENOMINATORS', translation: 'Cùng mẫu số', example: { en: 'LIKE DENOMINATORS', vi: 'CÙNG MẪU SỐ' } }
    ]
  }
};

// ============================================================================
// LESSON 4: Subtracting Fractions with Like Denominators
// ============================================================================

export const LESSON_G4_M3_L4_CPA: LessonContent = {
  lessonId: 'g4-m3-l4-cpa',
  introduction: {
    title: { en: 'Subtracting Fractions with Like Denominators', vi: 'Trừ phân số cùng mẫu số' },
    content: { en: 'Let\'s subtract fractions with the same denominator!', vi: 'Hãy trừ phân số có cùng mẫu số!' }
  },
  exercises: [
    {
      id: 'g4-m3-l4-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at fraction bars: 3/4 - 1/4 = ?', vi: 'Nhìn thanh phân số: 3/4 - 1/4 = ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '1/4', vi: '1/4' } },
        { id: 'b', content: { en: '2/4', vi: '2/4' } },
        { id: 'c', content: { en: '2/0', vi: '2/0' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '3/4 - 1/4 = 2/4 (subtract numerators)!', vi: '3/4 - 1/4 = 2/4 (trừ tử số)!' }
    },
    {
      id: 'g4-m3-l4-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Using fraction circles: 5/6 - 2/6 = ?', vi: 'Dùng hình tròn phân số: 5/6 - 2/6 = ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '2/6', vi: '2/6' } },
        { id: 'b', content: { en: '3/6', vi: '3/6' } },
        { id: 'c', content: { en: '3/0', vi: '3/0' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '5/6 - 2/6 = 3/6!', vi: '5/6 - 2/6 = 3/6!' }
    },
    {
      id: 'g4-m3-l4-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 7/8 - 3/8 = ?', vi: 'Tính: 7/8 - 3/8 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '3/8', vi: '3/8' } },
        { id: 'b', content: { en: '4/8', vi: '4/8' } },
        { id: 'c', content: { en: '4/0', vi: '4/0' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '7/8 - 3/8 = 4/8!', vi: '7/8 - 3/8 = 4/8!' }
    },
    {
      id: 'g4-m3-l4-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match subtraction problems with differences', vi: 'Ghép phép trừ với hiệu' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'diff1', content: '2/5' },
        { id: 'diff2', content: '3/7' },
        { id: 'diff3', content: '4/9' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '4/5 - 2/5', vi: '4/5 - 2/5' }, correctItemIds: ['diff1'] },
        { id: 'zone2', label: { en: '6/7 - 3/7', vi: '6/7 - 3/7' }, correctItemIds: ['diff2'] },
        { id: 'zone3', label: { en: '8/9 - 4/9', vi: '8/9 - 4/9' }, correctItemIds: ['diff3'] }
      ],
      explanation: { en: 'Perfect! You can subtract fractions!', vi: 'Hoàn hảo! Bạn có thể trừ phân số!' }
    },
    {
      id: 'g4-m3-l4-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What is 9/10 - 4/10?', vi: '9/10 - 4/10 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '4/10', vi: '4/10' } },
        { id: 'b', content: { en: '5/10', vi: '5/10' } },
        { id: 'c', content: { en: '5/0', vi: '5/0' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '9/10 - 4/10 = 5/10!', vi: '9/10 - 4/10 = 5/10!' }
    },
    {
      id: 'g4-m3-l4-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate and simplify: 6/8 - 2/8 = ?', vi: 'Tính và rút gọn: 6/8 - 2/8 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '4/8 = 1/2', vi: '4/8 = 1/2' } },
        { id: 'b', content: { en: '4/8 = 2/3', vi: '4/8 = 2/3' } },
        { id: 'c', content: { en: '4/0', vi: '4/0' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '6/8 - 2/8 = 4/8 = 1/2!', vi: '6/8 - 2/8 = 4/8 = 1/2!' }
    },
    {
      id: 'g4-m3-l4-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Tom had 7/8 of a cake. He gave away 3/8. How much cake does he have left?', vi: 'Tom có 7/8 chiếc bánh. Anh ấy cho đi 3/8. Anh ấy còn lại bao nhiêu bánh?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '3/8', vi: '3/8' } },
        { id: 'b', content: { en: '4/8 = 1/2', vi: '4/8 = 1/2' } },
        { id: 'c', content: { en: '5/8', vi: '5/8' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '7/8 - 3/8 = 4/8 = 1/2 of the cake!', vi: '7/8 - 3/8 = 4/8 = 1/2 chiếc bánh!' }
    },
    {
      id: 'g4-m3-l4-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match subtraction problems with simplified answers', vi: 'Ghép phép trừ với đáp án rút gọn' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '5/6 - 2/6' },
        { id: 'left2', content: '8/10 - 3/10' },
        { id: 'left3', content: '9/12 - 3/12' },
        { id: 'left4', content: '12/16 - 4/16' }
      ],
      rightItems: [
        { id: 'right1', content: '1/2' },
        { id: 'right2', content: '1/2' },
        { id: 'right3', content: '1/2' },
        { id: 'right4', content: '1/2' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! All simplify to 1/2!', vi: 'Xuất sắc! Tất cả rút gọn thành 1/2!' }
    }
  ],
  summary: {
    title: { en: 'Fantastic! ➖', vi: 'Tuyệt vời! ➖' },
    keyPoints: [
      { en: 'Same denominator: subtract numerators only', vi: 'Cùng mẫu số: chỉ trừ tử số' },
      { en: 'Keep the denominator the same', vi: 'Giữ mẫu số như cũ' },
      { en: 'Simplify the answer if possible!', vi: 'Rút gọn đáp án nếu có thể!' }
    ],
    vocabularyReview: [
      { word: 'SUBTRACT', translation: 'Trừ', example: { en: 'SUBTRACT fractions', vi: 'TRỪ phân số' } },
      { word: 'DIFFERENCE', translation: 'Hiệu', example: { en: 'Find the DIFFERENCE', vi: 'Tìm HIỆU' } }
    ]
  }
};

// ============================================================================
// LESSON 5: Mixed Numbers and Improper Fractions
// ============================================================================

export const LESSON_G4_M3_L5_CPA: LessonContent = {
  lessonId: 'g4-m3-l5-cpa',
  introduction: {
    title: { en: 'Mixed Numbers and Improper Fractions', vi: 'Hỗn số và phân số không thực sự' },
    content: { en: 'Let\'s learn about fractions greater than 1!', vi: 'Hãy học về phân số lớn hơn 1!' }
  },
  exercises: [
    {
      id: 'g4-m3-l5-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at fraction circles: 1 whole + 1/2 = ?', vi: 'Nhìn hình tròn phân số: 1 nguyên + 1/2 = ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '1 1/2 (mixed number)', vi: '1 1/2 (hỗn số)' } },
        { id: 'b', content: { en: '2/2', vi: '2/2' } },
        { id: 'c', content: { en: '1/3', vi: '1/3' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '1 whole + 1/2 = 1 1/2!', vi: '1 nguyên + 1/2 = 1 1/2!' }
    },
    {
      id: 'g4-m3-l5-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Using fraction bars: Convert 5/4 to a mixed number', vi: 'Dùng thanh phân số: Chuyển 5/4 thành hỗn số' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '1 1/4', vi: '1 1/4' } },
        { id: 'b', content: { en: '1 2/4', vi: '1 2/4' } },
        { id: 'c', content: { en: '2 1/4', vi: '2 1/4' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '5/4 = 1 1/4 (4/4 = 1, plus 1/4)!', vi: '5/4 = 1 1/4 (4/4 = 1, cộng 1/4)!' }
    },
    {
      id: 'g4-m3-l5-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Convert to improper fraction: 2 1/3 = ?', vi: 'Chuyển thành phân số không thực sự: 2 1/3 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '5/3', vi: '5/3' } },
        { id: 'b', content: { en: '6/3', vi: '6/3' } },
        { id: 'c', content: { en: '7/3', vi: '7/3' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: '2 1/3 = 7/3 (2×3 + 1 = 7)!', vi: '2 1/3 = 7/3 (2×3 + 1 = 7)!' }
    },
    {
      id: 'g4-m3-l5-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match improper fractions with mixed numbers', vi: 'Ghép phân số không thực sự với hỗn số' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'mixed1', content: '1 1/2' },
        { id: 'mixed2', content: '2 1/3' },
        { id: 'mixed3', content: '3 1/4' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '3/2', vi: '3/2' }, correctItemIds: ['mixed1'] },
        { id: 'zone2', label: { en: '7/3', vi: '7/3' }, correctItemIds: ['mixed2'] },
        { id: 'zone3', label: { en: '13/4', vi: '13/4' }, correctItemIds: ['mixed3'] }
      ],
      explanation: { en: 'Perfect! You can convert fractions!', vi: 'Hoàn hảo! Bạn có thể chuyển đổi phân số!' }
    },
    {
      id: 'g4-m3-l5-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Convert to mixed number: 11/5 = ?', vi: 'Chuyển thành hỗn số: 11/5 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '2 1/5', vi: '2 1/5' } },
        { id: 'b', content: { en: '2 2/5', vi: '2 2/5' } },
        { id: 'c', content: { en: '3 1/5', vi: '3 1/5' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '11/5 = 2 1/5 (11 ÷ 5 = 2 R1)!', vi: '11/5 = 2 1/5 (11 ÷ 5 = 2 dư 1)!' }
    },
    {
      id: 'g4-m3-l5-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Convert to improper fraction: 3 2/5 = ?', vi: 'Chuyển thành phân số không thực sự: 3 2/5 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '15/5', vi: '15/5' } },
        { id: 'b', content: { en: '16/5', vi: '16/5' } },
        { id: 'c', content: { en: '17/5', vi: '17/5' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: '3 2/5 = 17/5 (3×5 + 2 = 17)!', vi: '3 2/5 = 17/5 (3×5 + 2 = 17)!' }
    },
    {
      id: 'g4-m3-l5-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A recipe needs 2 3/4 cups of flour. How many quarter-cups is that?', vi: 'Một công thức cần 2 3/4 cốc bột. Đó là bao nhiêu phần tư cốc?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '9 quarter-cups (9/4)', vi: '9 phần tư cốc (9/4)' } },
        { id: 'b', content: { en: '10 quarter-cups (10/4)', vi: '10 phần tư cốc (10/4)' } },
        { id: 'c', content: { en: '11 quarter-cups (11/4)', vi: '11 phần tư cốc (11/4)' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: '2 3/4 = 11/4 quarter-cups!', vi: '2 3/4 = 11/4 phần tư cốc!' }
    },
    {
      id: 'g4-m3-l5-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match conversions correctly', vi: 'Ghép chuyển đổi đúng' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '9/4' },
        { id: 'left2', content: '13/6' },
        { id: 'left3', content: '17/8' },
        { id: 'left4', content: '23/10' }
      ],
      rightItems: [
        { id: 'right1', content: '2 1/4' },
        { id: 'right2', content: '2 1/6' },
        { id: 'right3', content: '2 1/8' },
        { id: 'right4', content: '2 3/10' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered conversions!', vi: 'Xuất sắc! Bạn đã thành thạo chuyển đổi!' }
    }
  ],
  summary: {
    title: { en: 'Outstanding! 🔄', vi: 'Xuất sắc! 🔄' },
    keyPoints: [
      { en: 'Mixed number: whole number + fraction', vi: 'Hỗn số: số nguyên + phân số' },
      { en: 'Improper fraction: numerator > denominator', vi: 'Phân số không thực sự: tử số > mẫu số' },
      { en: 'Convert by multiplying and dividing!', vi: 'Chuyển đổi bằng cách nhân và chia!' }
    ],
    vocabularyReview: [
      { word: 'MIXED NUMBER', translation: 'Hỗn số', example: { en: '2 1/3 is a MIXED NUMBER', vi: '2 1/3 là HỖN SỐ' } },
      { word: 'IMPROPER FRACTION', translation: 'Phân số không thực sự', example: { en: '7/3 is IMPROPER', vi: '7/3 là KHÔNG THỰC SỰ' } },
      { word: 'CONVERT', translation: 'Chuyển đổi', example: { en: 'CONVERT between forms', vi: 'CHUYỂN ĐỔI giữa các dạng' } }
    ]
  }
};

// ============================================================================
// LESSON 6: Adding and Subtracting Mixed Numbers
// ============================================================================

export const LESSON_G4_M3_L6_CPA: LessonContent = {
  lessonId: 'g4-m3-l6-cpa',
  introduction: {
    title: { en: 'Adding and Subtracting Mixed Numbers', vi: 'Cộng và trừ hỗn số' },
    content: { en: 'Let\'s work with mixed numbers!', vi: 'Hãy làm việc với hỗn số!' }
  },
  exercises: [
    {
      id: 'g4-m3-l6-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at models: 1 1/4 + 1 1/4 = ?', vi: 'Nhìn mô hình: 1 1/4 + 1 1/4 = ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '2 1/4', vi: '2 1/4' } },
        { id: 'b', content: { en: '2 2/4', vi: '2 2/4' } },
        { id: 'c', content: { en: '3 1/4', vi: '3 1/4' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '1 1/4 + 1 1/4 = 2 2/4!', vi: '1 1/4 + 1 1/4 = 2 2/4!' }
    },
    {
      id: 'g4-m3-l6-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Using visual models: 2 1/3 + 1 1/3 = ?', vi: 'Dùng mô hình trực quan: 2 1/3 + 1 1/3 = ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '3 1/3', vi: '3 1/3' } },
        { id: 'b', content: { en: '3 2/3', vi: '3 2/3' } },
        { id: 'c', content: { en: '4 1/3', vi: '4 1/3' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '2 1/3 + 1 1/3 = 3 2/3!', vi: '2 1/3 + 1 1/3 = 3 2/3!' }
    },
    {
      id: 'g4-m3-l6-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 1 2/5 + 2 1/5 = ?', vi: 'Tính: 1 2/5 + 2 1/5 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '3 2/5', vi: '3 2/5' } },
        { id: 'b', content: { en: '3 3/5', vi: '3 3/5' } },
        { id: 'c', content: { en: '4 3/5', vi: '4 3/5' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '1 2/5 + 2 1/5 = 3 3/5!', vi: '1 2/5 + 2 1/5 = 3 3/5!' }
    },
    {
      id: 'g4-m3-l6-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match mixed number additions with sums', vi: 'Ghép phép cộng hỗn số với tổng' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'sum1', content: '3 1/2' },
        { id: 'sum2', content: '4 1/3' },
        { id: 'sum3', content: '5 1/4' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '1 1/2 + 2', vi: '1 1/2 + 2' }, correctItemIds: ['sum1'] },
        { id: 'zone2', label: { en: '2 1/3 + 2', vi: '2 1/3 + 2' }, correctItemIds: ['sum2'] },
        { id: 'zone3', label: { en: '3 1/4 + 2', vi: '3 1/4 + 2' }, correctItemIds: ['sum3'] }
      ],
      explanation: { en: 'Perfect! You can add mixed numbers!', vi: 'Hoàn hảo! Bạn có thể cộng hỗn số!' }
    },
    {
      id: 'g4-m3-l6-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Subtract: 3 3/4 - 1 1/4 = ?', vi: 'Trừ: 3 3/4 - 1 1/4 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '2 1/4', vi: '2 1/4' } },
        { id: 'b', content: { en: '2 2/4', vi: '2 2/4' } },
        { id: 'c', content: { en: '2 3/4', vi: '2 3/4' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '3 3/4 - 1 1/4 = 2 2/4!', vi: '3 3/4 - 1 1/4 = 2 2/4!' }
    },
    {
      id: 'g4-m3-l6-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 4 2/3 - 2 1/3 = ?', vi: 'Tính: 4 2/3 - 2 1/3 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '2 1/3', vi: '2 1/3' } },
        { id: 'b', content: { en: '2 2/3', vi: '2 2/3' } },
        { id: 'c', content: { en: '3 1/3', vi: '3 1/3' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '4 2/3 - 2 1/3 = 2 1/3!', vi: '4 2/3 - 2 1/3 = 2 1/3!' }
    },
    {
      id: 'g4-m3-l6-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Sarah ran 2 3/4 miles on Monday and 1 1/4 miles on Tuesday. How many miles did she run in total?', vi: 'Sarah chạy 2 3/4 dặm vào thứ Hai và 1 1/4 dặm vào thứ Ba. Cô ấy đã chạy tổng cộng bao nhiêu dặm?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '3 4/4 = 4 miles', vi: '3 4/4 = 4 dặm' } },
        { id: 'b', content: { en: '4 1/4 miles', vi: '4 1/4 dặm' } },
        { id: 'c', content: { en: '3 2/4 miles', vi: '3 2/4 dặm' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '2 3/4 + 1 1/4 = 3 4/4 = 4 miles!', vi: '2 3/4 + 1 1/4 = 3 4/4 = 4 dặm!' }
    },
    {
      id: 'g4-m3-l6-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match mixed number operations with answers', vi: 'Ghép phép tính hỗn số với đáp án' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '2 1/6 + 1 3/6' },
        { id: 'left2', content: '3 2/8 + 1 4/8' },
        { id: 'left3', content: '5 3/5 - 2 1/5' },
        { id: 'left4', content: '6 5/10 - 3 2/10' }
      ],
      rightItems: [
        { id: 'right1', content: '3 4/6' },
        { id: 'right2', content: '4 6/8' },
        { id: 'right3', content: '3 2/5' },
        { id: 'right4', content: '3 3/10' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered mixed number operations!', vi: 'Xuất sắc! Bạn đã thành thạo phép tính hỗn số!' }
    }
  ],
  summary: {
    title: { en: 'Amazing Work! 🎯', vi: 'Làm việc tuyệt vời! 🎯' },
    keyPoints: [
      { en: 'Add/subtract whole numbers separately', vi: 'Cộng/trừ số nguyên riêng' },
      { en: 'Add/subtract fractions separately', vi: 'Cộng/trừ phân số riêng' },
      { en: 'Combine and simplify the result!', vi: 'Kết hợp và rút gọn kết quả!' }
    ],
    vocabularyReview: [
      { word: 'WHOLE NUMBER', translation: 'Số nguyên', example: { en: 'The WHOLE NUMBER part', vi: 'Phần SỐ NGUYÊN' } },
      { word: 'FRACTION PART', translation: 'Phần phân số', example: { en: 'The FRACTION PART', vi: 'PHẦN PHÂN SỐ' } }
    ]
  }
};

// ============================================================================
// LESSON 7: Mid-Module Review
// ============================================================================

export const LESSON_G4_M3_L7_CPA: LessonContent = {
  lessonId: 'g4-m3-l7-cpa',
  introduction: {
    title: { en: 'Mid-Module Review', vi: 'Ôn tập giữa module' },
    content: { en: 'Let\'s review fraction operations!', vi: 'Hãy ôn tập các phép tính phân số!' }
  },
  exercises: [
    {
      id: 'g4-m3-l7-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: Find equivalent fraction: 1/2 = ?/8', vi: 'Ôn tập: Tìm phân số tương đương: 1/2 = ?/8' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '3/8', vi: '3/8' } },
        { id: 'b', content: { en: '4/8', vi: '4/8' } },
        { id: 'c', content: { en: '5/8', vi: '5/8' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '1/2 = 4/8!', vi: '1/2 = 4/8!' }
    },
    {
      id: 'g4-m3-l7-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: Compare: 3/5 __ 2/5', vi: 'Ôn tập: So sánh: 3/5 __ 2/5' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '>', vi: '>' } },
        { id: 'b', content: { en: '<', vi: '<' } },
        { id: 'c', content: { en: '=', vi: '=' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '3/5 > 2/5!', vi: '3/5 > 2/5!' }
    },
    {
      id: 'g4-m3-l7-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: Add: 2/7 + 3/7 = ?', vi: 'Ôn tập: Cộng: 2/7 + 3/7 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '4/7', vi: '4/7' } },
        { id: 'b', content: { en: '5/7', vi: '5/7' } },
        { id: 'c', content: { en: '5/14', vi: '5/14' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '2/7 + 3/7 = 5/7!', vi: '2/7 + 3/7 = 5/7!' }
    },
    {
      id: 'g4-m3-l7-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Review: Match operations with answers', vi: 'Ôn tập: Ghép phép tính với đáp án' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'ans1', content: '3/8' },
        { id: 'ans2', content: '2/5' },
        { id: 'ans3', content: '1 1/3' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '7/8 - 4/8', vi: '7/8 - 4/8' }, correctItemIds: ['ans1'] },
        { id: 'zone2', label: { en: '4/5 - 2/5', vi: '4/5 - 2/5' }, correctItemIds: ['ans2'] },
        { id: 'zone3', label: { en: 'Convert 4/3', vi: 'Chuyển 4/3' }, correctItemIds: ['ans3'] }
      ],
      explanation: { en: 'Great review!', vi: 'Ôn tập tuyệt vời!' }
    },
    {
      id: 'g4-m3-l7-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: Convert to improper: 2 2/5 = ?', vi: 'Ôn tập: Chuyển thành không thực sự: 2 2/5 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '10/5', vi: '10/5' } },
        { id: 'b', content: { en: '11/5', vi: '11/5' } },
        { id: 'c', content: { en: '12/5', vi: '12/5' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: '2 2/5 = 12/5 (2×5 + 2)!', vi: '2 2/5 = 12/5 (2×5 + 2)!' }
    },
    {
      id: 'g4-m3-l7-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: Add mixed numbers: 1 1/4 + 2 2/4 = ?', vi: 'Ôn tập: Cộng hỗn số: 1 1/4 + 2 2/4 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '3 2/4', vi: '3 2/4' } },
        { id: 'b', content: { en: '3 3/4', vi: '3 3/4' } },
        { id: 'c', content: { en: '4 3/4', vi: '4 3/4' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '1 1/4 + 2 2/4 = 3 3/4!', vi: '1 1/4 + 2 2/4 = 3 3/4!' }
    },
    {
      id: 'g4-m3-l7-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: A recipe needs 1 3/8 cups sugar and 2 1/8 cups flour. How much total?', vi: 'Ôn tập: Một công thức cần 1 3/8 cốc đường và 2 1/8 cốc bột. Tổng cộng bao nhiêu?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '3 3/8 cups', vi: '3 3/8 cốc' } },
        { id: 'b', content: { en: '3 4/8 cups', vi: '3 4/8 cốc' } },
        { id: 'c', content: { en: '4 4/8 cups', vi: '4 4/8 cốc' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '1 3/8 + 2 1/8 = 3 4/8 cups!', vi: '1 3/8 + 2 1/8 = 3 4/8 cốc!' }
    },
    {
      id: 'g4-m3-l7-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Review: Match all fraction concepts', vi: 'Ôn tập: Ghép tất cả khái niệm phân số' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Simplify 6/9' },
        { id: 'left2', content: '3/8 + 2/8' },
        { id: 'left3', content: '7/6 as mixed' },
        { id: 'left4', content: '2 1/5 - 1 1/5' }
      ],
      rightItems: [
        { id: 'right1', content: '2/3' },
        { id: 'right2', content: '5/8' },
        { id: 'right3', content: '1 1/6' },
        { id: 'right4', content: '1' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent review! Ready for assessment!', vi: 'Ôn tập xuất sắc! Sẵn sàng cho bài kiểm tra!' }
    }
  ],
  summary: {
    title: { en: 'Review Complete! 📚', vi: 'Hoàn thành ôn tập! 📚' },
    keyPoints: [
      { en: 'Reviewed equivalent fractions', vi: 'Đã ôn phân số tương đương' },
      { en: 'Reviewed adding and subtracting fractions', vi: 'Đã ôn cộng và trừ phân số' },
      { en: 'Reviewed mixed numbers and conversions!', vi: 'Đã ôn hỗn số và chuyển đổi!' }
    ],
    vocabularyReview: [
      { word: 'REVIEW', translation: 'Ôn tập', example: { en: 'REVIEW all concepts', vi: 'ÔN TẬP tất cả khái niệm' } }
    ]
  }
};

// ============================================================================
// LESSON 8: Module Assessment
// ============================================================================

export const LESSON_G4_M3_L8_CPA: LessonContent = {
  lessonId: 'g4-m3-l8-cpa',
  introduction: {
    title: { en: 'Module Assessment', vi: 'Bài kiểm tra module' },
    content: { en: 'Show what you\'ve learned about fractions!', vi: 'Cho thấy những gì bạn đã học về phân số!' }
  },
  exercises: [
    {
      id: 'g4-m3-l8-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: Simplify 8/12 = ?', vi: 'Kiểm tra: Rút gọn 8/12 = ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '2/3', vi: '2/3' } },
        { id: 'b', content: { en: '3/4', vi: '3/4' } },
        { id: 'c', content: { en: '4/6', vi: '4/6' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '8/12 = 2/3!', vi: '8/12 = 2/3!' }
    },
    {
      id: 'g4-m3-l8-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: Which is greater: 5/8 or 3/4?', vi: 'Kiểm tra: Cái nào lớn hơn: 5/8 hay 3/4?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '5/8', vi: '5/8' } },
        { id: 'b', content: { en: '3/4 (6/8)', vi: '3/4 (6/8)' } },
        { id: 'c', content: { en: 'Equal', vi: 'Bằng nhau' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '3/4 = 6/8 > 5/8!', vi: '3/4 = 6/8 > 5/8!' }
    },
    {
      id: 'g4-m3-l8-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: Calculate: 4/9 + 3/9 = ?', vi: 'Kiểm tra: Tính: 4/9 + 3/9 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '6/9', vi: '6/9' } },
        { id: 'b', content: { en: '7/9', vi: '7/9' } },
        { id: 'c', content: { en: '7/18', vi: '7/18' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '4/9 + 3/9 = 7/9!', vi: '4/9 + 3/9 = 7/9!' }
    },
    {
      id: 'g4-m3-l8-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Assessment: Match operations with answers', vi: 'Kiểm tra: Ghép phép tính với đáp án' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'ans1', content: '1/3' },
        { id: 'ans2', content: '2/5' },
        { id: 'ans3', content: '3/8' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '5/6 - 3/6', vi: '5/6 - 3/6' }, correctItemIds: ['ans1'] },
        { id: 'zone2', label: { en: '7/10 - 5/10', vi: '7/10 - 5/10' }, correctItemIds: ['ans2'] },
        { id: 'zone3', label: { en: '1/8 + 2/8', vi: '1/8 + 2/8' }, correctItemIds: ['ans3'] }
      ],
      explanation: { en: 'Excellent work!', vi: 'Làm việc xuất sắc!' }
    },
    {
      id: 'g4-m3-l8-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: Convert to mixed number: 15/4 = ?', vi: 'Kiểm tra: Chuyển thành hỗn số: 15/4 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '3 2/4', vi: '3 2/4' } },
        { id: 'b', content: { en: '3 3/4', vi: '3 3/4' } },
        { id: 'c', content: { en: '4 3/4', vi: '4 3/4' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '15/4 = 3 3/4!', vi: '15/4 = 3 3/4!' }
    },
    {
      id: 'g4-m3-l8-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: Convert to improper: 4 1/6 = ?', vi: 'Kiểm tra: Chuyển thành không thực sự: 4 1/6 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '23/6', vi: '23/6' } },
        { id: 'b', content: { en: '24/6', vi: '24/6' } },
        { id: 'c', content: { en: '25/6', vi: '25/6' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: '4 1/6 = 25/6 (4×6 + 1)!', vi: '4 1/6 = 25/6 (4×6 + 1)!' }
    },
    {
      id: 'g4-m3-l8-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: John walked 2 3/5 miles in the morning and 1 4/5 miles in the afternoon. How many miles total?', vi: 'Kiểm tra: John đi bộ 2 3/5 dặm vào buổi sáng và 1 4/5 dặm vào buổi chiều. Tổng cộng bao nhiêu dặm?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '3 7/5 = 4 2/5 miles', vi: '3 7/5 = 4 2/5 dặm' } },
        { id: 'b', content: { en: '4 1/5 miles', vi: '4 1/5 dặm' } },
        { id: 'c', content: { en: '3 2/5 miles', vi: '3 2/5 dặm' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '2 3/5 + 1 4/5 = 3 7/5 = 4 2/5 miles!', vi: '2 3/5 + 1 4/5 = 3 7/5 = 4 2/5 dặm!' }
    },
    {
      id: 'g4-m3-l8-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Assessment: Match complex fraction problems', vi: 'Kiểm tra: Ghép bài toán phân số phức tạp' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '3/4 = ?/12' },
        { id: 'left2', content: '5/6 - 1/6' },
        { id: 'left3', content: '11/3 as mixed' },
        { id: 'left4', content: '3 2/7 - 1 1/7' }
      ],
      rightItems: [
        { id: 'right1', content: '9/12' },
        { id: 'right2', content: '4/6 = 2/3' },
        { id: 'right3', content: '3 2/3' },
        { id: 'right4', content: '2 1/7' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Outstanding! You mastered Module 3!', vi: 'Xuất sắc! Bạn đã thành thạo Module 3!' }
    }
  ],
  summary: {
    title: { en: 'Module 3 Complete! 🏆', vi: 'Hoàn thành Module 3! 🏆' },
    keyPoints: [
      { en: 'Mastered equivalent fractions', vi: 'Đã thành thạo phân số tương đương' },
      { en: 'Mastered fraction operations', vi: 'Đã thành thạo phép tính phân số' },
      { en: 'Ready for Module 4: Decimals!', vi: 'Sẵn sàng cho Module 4: Số thập phân!' }
    ],
    vocabularyReview: [
      { word: 'MASTERY', translation: 'Thành thạo', example: { en: 'Achieved MASTERY', vi: 'Đạt được THÀNH THẠO' } },
      { word: 'ASSESSMENT', translation: 'Kiểm tra', example: { en: 'Complete ASSESSMENT', vi: 'Hoàn thành KIỂM TRA' } }
    ]
  }
};

// Export all 8 lessons
export const grade4Module3CPALessons = [
  LESSON_G4_M3_L1_CPA,
  LESSON_G4_M3_L2_CPA,
  LESSON_G4_M3_L3_CPA,
  LESSON_G4_M3_L4_CPA,
  LESSON_G4_M3_L5_CPA,
  LESSON_G4_M3_L6_CPA,
  LESSON_G4_M3_L7_CPA,
  LESSON_G4_M3_L8_CPA
];
