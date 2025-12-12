/**
 * Grade 5 - Module 2: Fractions and Decimals
 * CPA-Aligned Lessons with Visual Models
 * 
 * Module Structure: 8 Lessons
 * - Lesson 1: Adding and Subtracting Fractions with Unlike Denominators
 * - Lesson 2: Multiplying Fractions
 * - Lesson 3: Dividing Fractions
 * - Lesson 4: Converting Between Fractions and Decimals
 * - Lesson 5: Adding and Subtracting Decimals
 * - Lesson 6: Multiplying and Dividing Decimals
 * - Lesson 7: Mid-Module Review
 * - Lesson 8: Module Assessment
 */

import { 
  LessonContent, 
  ExerciseType, 
  DifficultyLevel
} from '../../types/exercise';

// ============================================================================
// LESSON 1: Adding and Subtracting Fractions with Unlike Denominators
// ============================================================================

export const LESSON_G5_M2_L1_CPA: LessonContent = {
  lessonId: 'g5-m2-l1-cpa',
  introduction: {
    title: { en: 'Adding and Subtracting Fractions with Unlike Denominators', vi: 'Cộng và trừ phân số với mẫu số khác nhau' },
    content: { en: 'Let\'s find common denominators!', vi: 'Hãy tìm mẫu số chung!' }
  },
  exercises: [
    {
      id: 'g5-m2-l1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at 1/2 + 1/4. What is the common denominator?', vi: 'Nhìn 1/2 + 1/4. Mẫu số chung là gì?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '2', vi: '2' } },
        { id: 'b', content: { en: '4', vi: '4' } },
        { id: 'c', content: { en: '6', vi: '6' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Common denominator is 4! 1/2 = 2/4, then 2/4 + 1/4 = 3/4!', vi: 'Mẫu số chung là 4! 1/2 = 2/4, rồi 2/4 + 1/4 = 3/4!' }
    },
    {
      id: 'g5-m2-l1-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What is 1/3 + 1/6?', vi: '1/3 + 1/6 là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '1/2', vi: '1/2' } },
        { id: 'b', content: { en: '2/9', vi: '2/9' } },
        { id: 'c', content: { en: '1/3', vi: '1/3' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '1/3 = 2/6, then 2/6 + 1/6 = 3/6 = 1/2!', vi: '1/3 = 2/6, rồi 2/6 + 1/6 = 3/6 = 1/2!' }
    },
    {
      id: 'g5-m2-l1-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 2/5 + 1/3', vi: 'Tính: 2/5 + 1/3' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '11/15', vi: '11/15' } },
        { id: 'b', content: { en: '3/8', vi: '3/8' } },
        { id: 'c', content: { en: '7/15', vi: '7/15' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Common denominator 15: 6/15 + 5/15 = 11/15!', vi: 'Mẫu số chung 15: 6/15 + 5/15 = 11/15!' }
    },
    {
      id: 'g5-m2-l1-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match fraction additions with answers', vi: 'Ghép phép cộng phân số với đáp án' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'ans1', content: '5/6' },
        { id: 'ans2', content: '7/12' },
        { id: 'ans3', content: '3/4' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '1/2 + 1/3', vi: '1/2 + 1/3' }, correctItemIds: ['ans1'] },
        { id: 'zone2', label: { en: '1/4 + 1/3', vi: '1/4 + 1/3' }, correctItemIds: ['ans2'] },
        { id: 'zone3', label: { en: '1/2 + 1/4', vi: '1/2 + 1/4' }, correctItemIds: ['ans3'] }
      ],
      explanation: { en: 'Perfect! You found common denominators!', vi: 'Hoàn hảo! Bạn tìm được mẫu số chung!' }
    },
    {
      id: 'g5-m2-l1-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 3/4 - 1/3', vi: 'Tính: 3/4 - 1/3' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '5/12', vi: '5/12' } },
        { id: 'b', content: { en: '2/7', vi: '2/7' } },
        { id: 'c', content: { en: '1/2', vi: '1/2' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Common denominator 12: 9/12 - 4/12 = 5/12!', vi: 'Mẫu số chung 12: 9/12 - 4/12 = 5/12!' }
    },
    {
      id: 'g5-m2-l1-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 5/6 - 2/9', vi: 'Tính: 5/6 - 2/9' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '11/18', vi: '11/18' } },
        { id: 'b', content: { en: '3/15', vi: '3/15' } },
        { id: 'c', content: { en: '1/3', vi: '1/3' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Common denominator 18: 15/18 - 4/18 = 11/18!', vi: 'Mẫu số chung 18: 15/18 - 4/18 = 11/18!' }
    },
    {
      id: 'g5-m2-l1-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Maria ate 1/3 of a pizza and John ate 1/4. How much did they eat together?', vi: 'Maria ăn 1/3 chiếc pizza và John ăn 1/4. Họ ăn tổng cộng bao nhiêu?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '2/7 of the pizza', vi: '2/7 chiếc pizza' } },
        { id: 'b', content: { en: '7/12 of the pizza', vi: '7/12 chiếc pizza' } },
        { id: 'c', content: { en: '5/12 of the pizza', vi: '5/12 chiếc pizza' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '1/3 + 1/4 = 4/12 + 3/12 = 7/12 of the pizza!', vi: '1/3 + 1/4 = 4/12 + 3/12 = 7/12 chiếc pizza!' }
    },
    {
      id: 'g5-m2-l1-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match fraction operations with results', vi: 'Ghép phép tính phân số với kết quả' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '2/3 + 1/4' },
        { id: 'left2', content: '3/5 - 1/4' },
        { id: 'left3', content: '1/2 + 2/5' },
        { id: 'left4', content: '5/6 - 1/3' }
      ],
      rightItems: [
        { id: 'right1', content: '11/12' },
        { id: 'right2', content: '7/20' },
        { id: 'right3', content: '9/10' },
        { id: 'right4', content: '1/2' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered unlike denominators!', vi: 'Xuất sắc! Bạn đã thành thạo mẫu số khác nhau!' }
    }
  ],
  summary: {
    title: { en: 'Great Start! 🍕', vi: 'Khởi đầu tuyệt vời! 🍕' },
    keyPoints: [
      { en: 'Find common denominator first', vi: 'Tìm mẫu số chung trước' },
      { en: 'Convert fractions to same denominator', vi: 'Chuyển phân số về cùng mẫu số' },
      { en: 'Then add or subtract numerators!', vi: 'Rồi cộng hoặc trừ tử số!' }
    ],
    vocabularyReview: [
      { word: 'COMMON DENOMINATOR', translation: 'Mẫu số chung', example: { en: 'Find COMMON DENOMINATOR', vi: 'Tìm MẪU SỐ CHUNG' } },
      { word: 'UNLIKE DENOMINATORS', translation: 'Mẫu số khác nhau', example: { en: 'UNLIKE DENOMINATORS need conversion', vi: 'MẪU SỐ KHÁC NHAU cần chuyển đổi' } },
      { word: 'EQUIVALENT FRACTION', translation: 'Phân số tương đương', example: { en: 'EQUIVALENT FRACTION has same value', vi: 'PHÂN SỐ TƯƠNG ĐƯƠNG có giá trị bằng nhau' } }
    ]
  }
};

// ============================================================================
// LESSON 2: Multiplying Fractions
// ============================================================================

export const LESSON_G5_M2_L2_CPA: LessonContent = {
  lessonId: 'g5-m2-l2-cpa',
  introduction: {
    title: { en: 'Multiplying Fractions', vi: 'Nhân phân số' },
    content: { en: 'Let\'s multiply fractions!', vi: 'Hãy nhân phân số!' }
  },
  exercises: [
    {
      id: 'g5-m2-l2-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at 1/2 × 1/3. Multiply numerators: 1 × 1 = ?', vi: 'Nhìn 1/2 × 1/3. Nhân tử số: 1 × 1 = ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '1', vi: '1' } },
        { id: 'b', content: { en: '2', vi: '2' } },
        { id: 'c', content: { en: '3', vi: '3' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '1 × 1 = 1, then multiply denominators: 2 × 3 = 6, so 1/6!', vi: '1 × 1 = 1, rồi nhân mẫu số: 2 × 3 = 6, nên 1/6!' }
    },
    {
      id: 'g5-m2-l2-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What is 1/4 × 1/2?', vi: '1/4 × 1/2 là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '1/6', vi: '1/6' } },
        { id: 'b', content: { en: '1/8', vi: '1/8' } },
        { id: 'c', content: { en: '1/2', vi: '1/2' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '1 × 1 = 1, 4 × 2 = 8, so 1/8!', vi: '1 × 1 = 1, 4 × 2 = 8, nên 1/8!' }
    },
    {
      id: 'g5-m2-l2-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 2/3 × 3/4', vi: 'Tính: 2/3 × 3/4' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '1/2', vi: '1/2' } },
        { id: 'b', content: { en: '6/12 = 1/2', vi: '6/12 = 1/2' } },
        { id: 'c', content: { en: '5/7', vi: '5/7' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '2 × 3 = 6, 3 × 4 = 12, so 6/12 = 1/2!', vi: '2 × 3 = 6, 3 × 4 = 12, nên 6/12 = 1/2!' }
    },
    {
      id: 'g5-m2-l2-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match fraction multiplications with products', vi: 'Ghép phép nhân phân số với tích' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'prod1', content: '1/6' },
        { id: 'prod2', content: '2/15' },
        { id: 'prod3', content: '3/8' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '1/2 × 1/3', vi: '1/2 × 1/3' }, correctItemIds: ['prod1'] },
        { id: 'zone2', label: { en: '2/3 × 1/5', vi: '2/3 × 1/5' }, correctItemIds: ['prod2'] },
        { id: 'zone3', label: { en: '3/4 × 1/2', vi: '3/4 × 1/2' }, correctItemIds: ['prod3'] }
      ],
      explanation: { en: 'Perfect multiplication!', vi: 'Nhân hoàn hảo!' }
    },
    {
      id: 'g5-m2-l2-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 3/5 × 2/7', vi: 'Tính: 3/5 × 2/7' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '6/35', vi: '6/35' } },
        { id: 'b', content: { en: '5/12', vi: '5/12' } },
        { id: 'c', content: { en: '1/2', vi: '1/2' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '3 × 2 = 6, 5 × 7 = 35, so 6/35!', vi: '3 × 2 = 6, 5 × 7 = 35, nên 6/35!' }
    },
    {
      id: 'g5-m2-l2-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 4/9 × 3/8', vi: 'Tính: 4/9 × 3/8' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '1/6', vi: '1/6' } },
        { id: 'b', content: { en: '12/72 = 1/6', vi: '12/72 = 1/6' } },
        { id: 'c', content: { en: '7/17', vi: '7/17' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '4 × 3 = 12, 9 × 8 = 72, so 12/72 = 1/6!', vi: '4 × 3 = 12, 9 × 8 = 72, nên 12/72 = 1/6!' }
    },
    {
      id: 'g5-m2-l2-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A recipe needs 2/3 cup of flour. You want to make 1/2 of the recipe. How much flour?', vi: 'Một công thức cần 2/3 cốc bột. Bạn muốn làm 1/2 công thức. Cần bao nhiêu bột?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '1/3 cup', vi: '1/3 cốc' } },
        { id: 'b', content: { en: '2/6 = 1/3 cup', vi: '2/6 = 1/3 cốc' } },
        { id: 'c', content: { en: '1/6 cup', vi: '1/6 cốc' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '2/3 × 1/2 = 2/6 = 1/3 cup!', vi: '2/3 × 1/2 = 2/6 = 1/3 cốc!' }
    },
    {
      id: 'g5-m2-l2-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match fraction multiplications with simplified answers', vi: 'Ghép phép nhân phân số với đáp án rút gọn' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '2/5 × 5/6' },
        { id: 'left2', content: '3/8 × 4/9' },
        { id: 'left3', content: '5/12 × 3/10' },
        { id: 'left4', content: '7/10 × 5/14' }
      ],
      rightItems: [
        { id: 'right1', content: '1/3' },
        { id: 'right2', content: '1/6' },
        { id: 'right3', content: '1/8' },
        { id: 'right4', content: '1/4' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You can multiply and simplify!', vi: 'Xuất sắc! Bạn có thể nhân và rút gọn!' }
    }
  ],
  summary: {
    title: { en: 'Well Done! ✖️', vi: 'Làm tốt lắm! ✖️' },
    keyPoints: [
      { en: 'Multiply numerators together', vi: 'Nhân tử số với nhau' },
      { en: 'Multiply denominators together', vi: 'Nhân mẫu số với nhau' },
      { en: 'Simplify the result!', vi: 'Rút gọn kết quả!' }
    ],
    vocabularyReview: [
      { word: 'MULTIPLY', translation: 'Nhân', example: { en: 'MULTIPLY fractions', vi: 'NHÂN phân số' } },
      { word: 'PRODUCT', translation: 'Tích', example: { en: 'PRODUCT of fractions', vi: 'TÍCH của phân số' } },
      { word: 'SIMPLIFY', translation: 'Rút gọn', example: { en: 'SIMPLIFY the answer', vi: 'RÚT GỌN đáp án' } }
    ]
  }
};

// ============================================================================
// LESSON 3: Dividing Fractions
// ============================================================================

export const LESSON_G5_M2_L3_CPA: LessonContent = {
  lessonId: 'g5-m2-l3-cpa',
  introduction: {
    title: { en: 'Dividing Fractions', vi: 'Chia phân số' },
    content: { en: 'Let\'s divide fractions!', vi: 'Hãy chia phân số!' }
  },
  exercises: [
    {
      id: 'g5-m2-l3-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at 1/2 ÷ 1/4. To divide, multiply by the reciprocal. What is the reciprocal of 1/4?', vi: 'Nhìn 1/2 ÷ 1/4. Để chia, nhân với nghịch đảo. Nghịch đảo của 1/4 là gì?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '4/1 or 4', vi: '4/1 hoặc 4' } },
        { id: 'b', content: { en: '1/4', vi: '1/4' } },
        { id: 'c', content: { en: '2/1', vi: '2/1' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Reciprocal of 1/4 is 4/1 = 4! Then 1/2 × 4 = 2!', vi: 'Nghịch đảo của 1/4 là 4/1 = 4! Rồi 1/2 × 4 = 2!' }
    },
    {
      id: 'g5-m2-l3-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What is 1/3 ÷ 1/6?', vi: '1/3 ÷ 1/6 là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '1/2', vi: '1/2' } },
        { id: 'b', content: { en: '2', vi: '2' } },
        { id: 'c', content: { en: '1/18', vi: '1/18' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '1/3 ÷ 1/6 = 1/3 × 6/1 = 6/3 = 2!', vi: '1/3 ÷ 1/6 = 1/3 × 6/1 = 6/3 = 2!' }
    },
    {
      id: 'g5-m2-l3-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 2/3 ÷ 1/2', vi: 'Tính: 2/3 ÷ 1/2' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '1/3', vi: '1/3' } },
        { id: 'b', content: { en: '4/3', vi: '4/3' } },
        { id: 'c', content: { en: '2/6', vi: '2/6' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '2/3 ÷ 1/2 = 2/3 × 2/1 = 4/3!', vi: '2/3 ÷ 1/2 = 2/3 × 2/1 = 4/3!' }
    },
    {
      id: 'g5-m2-l3-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match division problems with quotients', vi: 'Ghép phép chia với thương' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'quot1', content: '3' },
        { id: 'quot2', content: '4/3' },
        { id: 'quot3', content: '5/2' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '3/4 ÷ 1/4', vi: '3/4 ÷ 1/4' }, correctItemIds: ['quot1'] },
        { id: 'zone2', label: { en: '2/3 ÷ 1/2', vi: '2/3 ÷ 1/2' }, correctItemIds: ['quot2'] },
        { id: 'zone3', label: { en: '5/6 ÷ 1/3', vi: '5/6 ÷ 1/3' }, correctItemIds: ['quot3'] }
      ],
      explanation: { en: 'Perfect! You can divide fractions!', vi: 'Hoàn hảo! Bạn có thể chia phân số!' }
    },
    {
      id: 'g5-m2-l3-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 3/5 ÷ 2/3', vi: 'Tính: 3/5 ÷ 2/3' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '9/10', vi: '9/10' } },
        { id: 'b', content: { en: '6/15', vi: '6/15' } },
        { id: 'c', content: { en: '1/2', vi: '1/2' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '3/5 ÷ 2/3 = 3/5 × 3/2 = 9/10!', vi: '3/5 ÷ 2/3 = 3/5 × 3/2 = 9/10!' }
    },
    {
      id: 'g5-m2-l3-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 5/8 ÷ 3/4', vi: 'Tính: 5/8 ÷ 3/4' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '5/6', vi: '5/6' } },
        { id: 'b', content: { en: '20/24 = 5/6', vi: '20/24 = 5/6' } },
        { id: 'c', content: { en: '15/32', vi: '15/32' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '5/8 ÷ 3/4 = 5/8 × 4/3 = 20/24 = 5/6!', vi: '5/8 ÷ 3/4 = 5/8 × 4/3 = 20/24 = 5/6!' }
    },
    {
      id: 'g5-m2-l3-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'You have 3/4 cup of sugar. Each cookie needs 1/8 cup. How many cookies can you make?', vi: 'Bạn có 3/4 cốc đường. Mỗi bánh cần 1/8 cốc. Bạn có thể làm bao nhiêu bánh?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '4 cookies', vi: '4 bánh' } },
        { id: 'b', content: { en: '6 cookies', vi: '6 bánh' } },
        { id: 'c', content: { en: '8 cookies', vi: '8 bánh' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '3/4 ÷ 1/8 = 3/4 × 8/1 = 24/4 = 6 cookies!', vi: '3/4 ÷ 1/8 = 3/4 × 8/1 = 24/4 = 6 bánh!' }
    },
    {
      id: 'g5-m2-l3-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match division problems with simplified answers', vi: 'Ghép phép chia với đáp án rút gọn' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '4/5 ÷ 2/3' },
        { id: 'left2', content: '7/8 ÷ 1/4' },
        { id: 'left3', content: '2/3 ÷ 4/9' },
        { id: 'left4', content: '5/6 ÷ 5/12' }
      ],
      rightItems: [
        { id: 'right1', content: '6/5' },
        { id: 'right2', content: '7/2' },
        { id: 'right3', content: '3/2' },
        { id: 'right4', content: '2' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered dividing fractions!', vi: 'Xuất sắc! Bạn đã thành thạo chia phân số!' }
    }
  ],
  summary: {
    title: { en: 'Outstanding! ➗', vi: 'Xuất sắc! ➗' },
    keyPoints: [
      { en: 'To divide, multiply by reciprocal', vi: 'Để chia, nhân với nghịch đảo' },
      { en: 'Flip the second fraction', vi: 'Lật phân số thứ hai' },
      { en: 'Then multiply and simplify!', vi: 'Rồi nhân và rút gọn!' }
    ],
    vocabularyReview: [
      { word: 'DIVIDE', translation: 'Chia', example: { en: 'DIVIDE fractions', vi: 'CHIA phân số' } },
      { word: 'RECIPROCAL', translation: 'Nghịch đảo', example: { en: 'RECIPROCAL of 2/3 is 3/2', vi: 'NGHỊCH ĐẢO của 2/3 là 3/2' } },
      { word: 'QUOTIENT', translation: 'Thương', example: { en: 'QUOTIENT of division', vi: 'THƯƠNG của phép chia' } }
    ]
  }
};

// ============================================================================
// LESSON 4: Converting Between Fractions and Decimals
// ============================================================================

export const LESSON_G5_M2_L4_CPA: LessonContent = {
  lessonId: 'g5-m2-l4-cpa',
  introduction: {
    title: { en: 'Converting Between Fractions and Decimals', vi: 'Chuyển đổi giữa phân số và số thập phân' },
    content: { en: 'Let\'s convert between forms!', vi: 'Hãy chuyển đổi giữa các dạng!' }
  },
  exercises: [
    {
      id: 'g5-m2-l4-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at 1/2. What is this as a decimal?', vi: 'Nhìn 1/2. Đây là số thập phân nào?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '0.5', vi: '0,5' } },
        { id: 'b', content: { en: '0.2', vi: '0,2' } },
        { id: 'c', content: { en: '0.12', vi: '0,12' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '1/2 = 0.5 (divide 1 by 2)!', vi: '1/2 = 0,5 (chia 1 cho 2)!' }
    },
    {
      id: 'g5-m2-l4-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What is 1/4 as a decimal?', vi: '1/4 là số thập phân nào?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '0.14', vi: '0,14' } },
        { id: 'b', content: { en: '0.25', vi: '0,25' } },
        { id: 'c', content: { en: '0.4', vi: '0,4' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '1/4 = 0.25 (divide 1 by 4)!', vi: '1/4 = 0,25 (chia 1 cho 4)!' }
    },
    {
      id: 'g5-m2-l4-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Convert 0.75 to a fraction', vi: 'Chuyển 0,75 thành phân số' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '3/4', vi: '3/4' } },
        { id: 'b', content: { en: '75/100 = 3/4', vi: '75/100 = 3/4' } },
        { id: 'c', content: { en: '7/5', vi: '7/5' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '0.75 = 75/100 = 3/4!', vi: '0,75 = 75/100 = 3/4!' }
    },
    {
      id: 'g5-m2-l4-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match fractions with decimals', vi: 'Ghép phân số với số thập phân' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'dec1', content: '0.2' },
        { id: 'dec2', content: '0.6' },
        { id: 'dec3', content: '0.8' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '1/5', vi: '1/5' }, correctItemIds: ['dec1'] },
        { id: 'zone2', label: { en: '3/5', vi: '3/5' }, correctItemIds: ['dec2'] },
        { id: 'zone3', label: { en: '4/5', vi: '4/5' }, correctItemIds: ['dec3'] }
      ],
      explanation: { en: 'Perfect! You can convert!', vi: 'Hoàn hảo! Bạn có thể chuyển đổi!' }
    },
    {
      id: 'g5-m2-l4-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Convert 3/8 to a decimal', vi: 'Chuyển 3/8 thành số thập phân' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '0.375', vi: '0,375' } },
        { id: 'b', content: { en: '0.38', vi: '0,38' } },
        { id: 'c', content: { en: '0.3', vi: '0,3' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '3/8 = 0.375 (divide 3 by 8)!', vi: '3/8 = 0,375 (chia 3 cho 8)!' }
    },
    {
      id: 'g5-m2-l4-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Convert 0.6 to a fraction in simplest form', vi: 'Chuyển 0,6 thành phân số tối giản' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '6/10', vi: '6/10' } },
        { id: 'b', content: { en: '3/5', vi: '3/5' } },
        { id: 'c', content: { en: '60/100', vi: '60/100' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '0.6 = 6/10 = 3/5 in simplest form!', vi: '0,6 = 6/10 = 3/5 ở dạng tối giản!' }
    },
    {
      id: 'g5-m2-l4-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A student scored 0.85 on a test. What fraction is this?', vi: 'Một học sinh đạt 0,85 điểm trong bài kiểm tra. Đây là phân số nào?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '85/100 = 17/20', vi: '85/100 = 17/20' } },
        { id: 'b', content: { en: '8/5', vi: '8/5' } },
        { id: 'c', content: { en: '85/10', vi: '85/10' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '0.85 = 85/100 = 17/20 in simplest form!', vi: '0,85 = 85/100 = 17/20 ở dạng tối giản!' }
    },
    {
      id: 'g5-m2-l4-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match all conversions', vi: 'Ghép tất cả chuyển đổi' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '1/5' },
        { id: 'left2', content: '0.125' },
        { id: 'left3', content: '7/10' },
        { id: 'left4', content: '0.4' }
      ],
      rightItems: [
        { id: 'right1', content: '0.2' },
        { id: 'right2', content: '1/8' },
        { id: 'right3', content: '0.7' },
        { id: 'right4', content: '2/5' }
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
    title: { en: 'Great Work! 🔄', vi: 'Làm việc tuyệt vời! 🔄' },
    keyPoints: [
      { en: 'Fraction to decimal: divide numerator by denominator', vi: 'Phân số sang thập phân: chia tử cho mẫu' },
      { en: 'Decimal to fraction: use place value', vi: 'Thập phân sang phân số: dùng giá trị vị trí' },
      { en: 'Always simplify fractions!', vi: 'Luôn rút gọn phân số!' }
    ],
    vocabularyReview: [
      { word: 'CONVERT', translation: 'Chuyển đổi', example: { en: 'CONVERT between forms', vi: 'CHUYỂN ĐỔI giữa các dạng' } },
      { word: 'DECIMAL', translation: 'Số thập phân', example: { en: 'DECIMAL form', vi: 'Dạng SỐ THẬP PHÂN' } },
      { word: 'EQUIVALENT', translation: 'Tương đương', example: { en: 'EQUIVALENT values', vi: 'Giá trị TƯƠNG ĐƯƠNG' } }
    ]
  }
};

// ============================================================================
// LESSON 5: Adding and Subtracting Decimals
// ============================================================================

export const LESSON_G5_M2_L5_CPA: LessonContent = {
  lessonId: 'g5-m2-l5-cpa',
  introduction: {
    title: { en: 'Adding and Subtracting Decimals', vi: 'Cộng và trừ số thập phân' },
    content: { en: 'Let\'s work with decimals!', vi: 'Hãy làm việc với số thập phân!' }
  },
  exercises: [
    {
      id: 'g5-m2-l5-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at 2.5 + 1.3. Line up the decimal points. What is the sum?', vi: 'Nhìn 2,5 + 1,3. Thẳng hàng dấu thập phân. Tổng là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '3.8', vi: '3,8' } },
        { id: 'b', content: { en: '2.8', vi: '2,8' } },
        { id: 'c', content: { en: '4.8', vi: '4,8' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '2.5 + 1.3 = 3.8!', vi: '2,5 + 1,3 = 3,8!' }
    },
    {
      id: 'g5-m2-l5-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What is 5.7 - 2.4?', vi: '5,7 - 2,4 là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '3.3', vi: '3,3' } },
        { id: 'b', content: { en: '3.1', vi: '3,1' } },
        { id: 'c', content: { en: '2.3', vi: '2,3' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '5.7 - 2.4 = 3.3!', vi: '5,7 - 2,4 = 3,3!' }
    },
    {
      id: 'g5-m2-l5-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 12.45 + 7.8', vi: 'Tính: 12,45 + 7,8' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '19.25', vi: '19,25' } },
        { id: 'b', content: { en: '20.25', vi: '20,25' } },
        { id: 'c', content: { en: '19.53', vi: '19,53' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '12.45 + 7.80 = 20.25 (add zero to align)!', vi: '12,45 + 7,80 = 20,25 (thêm số 0 để thẳng hàng)!' }
    },
    {
      id: 'g5-m2-l5-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match decimal operations with results', vi: 'Ghép phép tính thập phân với kết quả' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'res1', content: '8.7' },
        { id: 'res2', content: '4.5' },
        { id: 'res3', content: '11.2' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '5.2 + 3.5', vi: '5,2 + 3,5' }, correctItemIds: ['res1'] },
        { id: 'zone2', label: { en: '7.8 - 3.3', vi: '7,8 - 3,3' }, correctItemIds: ['res2'] },
        { id: 'zone3', label: { en: '6.7 + 4.5', vi: '6,7 + 4,5' }, correctItemIds: ['res3'] }
      ],
      explanation: { en: 'Perfect! You can add and subtract decimals!', vi: 'Hoàn hảo! Bạn có thể cộng và trừ thập phân!' }
    },
    {
      id: 'g5-m2-l5-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 25.6 - 18.75', vi: 'Tính: 25,6 - 18,75' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '6.85', vi: '6,85' } },
        { id: 'b', content: { en: '7.85', vi: '7,85' } },
        { id: 'c', content: { en: '6.95', vi: '6,95' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '25.60 - 18.75 = 6.85!', vi: '25,60 - 18,75 = 6,85!' }
    },
    {
      id: 'g5-m2-l5-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 8.3 + 12.47 + 5.6', vi: 'Tính: 8,3 + 12,47 + 5,6' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '25.37', vi: '25,37' } },
        { id: 'b', content: { en: '26.37', vi: '26,37' } },
        { id: 'c', content: { en: '27.37', vi: '27,37' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '8.30 + 12.47 + 5.60 = 26.37!', vi: '8,30 + 12,47 + 5,60 = 26,37!' }
    },
    {
      id: 'g5-m2-l5-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'You buy items for $12.75, $8.50, and $15.25. What is the total cost?', vi: 'Bạn mua đồ với giá $12,75, $8,50 và $15,25. Tổng chi phí là bao nhiêu?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '$35.50', vi: '$35,50' } },
        { id: 'b', content: { en: '$36.50', vi: '$36,50' } },
        { id: 'c', content: { en: '$37.50', vi: '$37,50' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '$12.75 + $8.50 + $15.25 = $36.50!', vi: '$12,75 + $8,50 + $15,25 = $36,50!' }
    },
    {
      id: 'g5-m2-l5-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match decimal problems with solutions', vi: 'Ghép bài toán thập phân với lời giải' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '45.8 + 23.65' },
        { id: 'left2', content: '100 - 37.48' },
        { id: 'left3', content: '18.9 + 12.75 + 6.4' },
        { id: 'left4', content: '50.25 - 28.7' }
      ],
      rightItems: [
        { id: 'right1', content: '69.45' },
        { id: 'right2', content: '62.52' },
        { id: 'right3', content: '38.05' },
        { id: 'right4', content: '21.55' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered decimal operations!', vi: 'Xuất sắc! Bạn đã thành thạo phép tính thập phân!' }
    }
  ],
  summary: {
    title: { en: 'Fantastic! 💯', vi: 'Tuyệt vời! 💯' },
    keyPoints: [
      { en: 'Line up decimal points', vi: 'Thẳng hàng dấu thập phân' },
      { en: 'Add zeros if needed', vi: 'Thêm số 0 nếu cần' },
      { en: 'Add or subtract like whole numbers!', vi: 'Cộng hoặc trừ như số nguyên!' }
    ],
    vocabularyReview: [
      { word: 'DECIMAL POINT', translation: 'Dấu thập phân', example: { en: 'Line up DECIMAL POINT', vi: 'Thẳng hàng DẤU THẬP PHÂN' } },
      { word: 'ALIGN', translation: 'Thẳng hàng', example: { en: 'ALIGN the numbers', vi: 'THẲNG HÀNG các số' } },
      { word: 'SUM', translation: 'Tổng', example: { en: 'Find the SUM', vi: 'Tìm TỔNG' } }
    ]
  }
};

// ============================================================================
// LESSON 6: Multiplying and Dividing Decimals
// ============================================================================

export const LESSON_G5_M2_L6_CPA: LessonContent = {
  lessonId: 'g5-m2-l6-cpa',
  introduction: {
    title: { en: 'Multiplying and Dividing Decimals', vi: 'Nhân và chia số thập phân' },
    content: { en: 'Let\'s multiply and divide decimals!', vi: 'Hãy nhân và chia thập phân!' }
  },
  exercises: [
    {
      id: 'g5-m2-l6-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at 2.5 × 3. Multiply like whole numbers: 25 × 3 = 75. Count 1 decimal place. What is the answer?', vi: 'Nhìn 2,5 × 3. Nhân như số nguyên: 25 × 3 = 75. Đếm 1 chữ số thập phân. Đáp án là gì?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '7.5', vi: '7,5' } },
        { id: 'b', content: { en: '75', vi: '75' } },
        { id: 'c', content: { en: '0.75', vi: '0,75' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '2.5 × 3 = 7.5 (1 decimal place)!', vi: '2,5 × 3 = 7,5 (1 chữ số thập phân)!' }
    },
    {
      id: 'g5-m2-l6-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What is 1.2 × 4?', vi: '1,2 × 4 là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '4.8', vi: '4,8' } },
        { id: 'b', content: { en: '48', vi: '48' } },
        { id: 'c', content: { en: '0.48', vi: '0,48' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '1.2 × 4 = 4.8!', vi: '1,2 × 4 = 4,8!' }
    },
    {
      id: 'g5-m2-l6-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 3.6 × 2.5', vi: 'Tính: 3,6 × 2,5' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '9.0', vi: '9,0' } },
        { id: 'b', content: { en: '90', vi: '90' } },
        { id: 'c', content: { en: '0.9', vi: '0,9' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '36 × 25 = 900, count 2 decimal places: 9.00 = 9.0!', vi: '36 × 25 = 900, đếm 2 chữ số thập phân: 9,00 = 9,0!' }
    },
    {
      id: 'g5-m2-l6-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match decimal multiplications with products', vi: 'Ghép phép nhân thập phân với tích' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'prod1', content: '6.3' },
        { id: 'prod2', content: '12.8' },
        { id: 'prod3', content: '15.6' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '2.1 × 3', vi: '2,1 × 3' }, correctItemIds: ['prod1'] },
        { id: 'zone2', label: { en: '3.2 × 4', vi: '3,2 × 4' }, correctItemIds: ['prod2'] },
        { id: 'zone3', label: { en: '5.2 × 3', vi: '5,2 × 3' }, correctItemIds: ['prod3'] }
      ],
      explanation: { en: 'Perfect! You can multiply decimals!', vi: 'Hoàn hảo! Bạn có thể nhân thập phân!' }
    },
    {
      id: 'g5-m2-l6-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 12.6 ÷ 3', vi: 'Tính: 12,6 ÷ 3' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '4.2', vi: '4,2' } },
        { id: 'b', content: { en: '42', vi: '42' } },
        { id: 'c', content: { en: '3.2', vi: '3,2' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '12.6 ÷ 3 = 4.2!', vi: '12,6 ÷ 3 = 4,2!' }
    },
    {
      id: 'g5-m2-l6-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 8.4 ÷ 2.1', vi: 'Tính: 8,4 ÷ 2,1' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '3', vi: '3' } },
        { id: 'b', content: { en: '4', vi: '4' } },
        { id: 'c', content: { en: '5', vi: '5' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '8.4 ÷ 2.1 = 84 ÷ 21 = 4!', vi: '8,4 ÷ 2,1 = 84 ÷ 21 = 4!' }
    },
    {
      id: 'g5-m2-l6-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A ribbon is 15.6 meters long. Cut into 4 equal pieces. How long is each piece?', vi: 'Một dải ruy băng dài 15,6 mét. Cắt thành 4 phần bằng nhau. Mỗi phần dài bao nhiêu?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '3.8 meters', vi: '3,8 mét' } },
        { id: 'b', content: { en: '3.9 meters', vi: '3,9 mét' } },
        { id: 'c', content: { en: '4.0 meters', vi: '4,0 mét' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '15.6 ÷ 4 = 3.9 meters!', vi: '15,6 ÷ 4 = 3,9 mét!' }
    },
    {
      id: 'g5-m2-l6-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match decimal operations with results', vi: 'Ghép phép tính thập phân với kết quả' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '4.5 × 1.2' },
        { id: 'left2', content: '18.9 ÷ 3' },
        { id: 'left3', content: '7.2 × 0.5' },
        { id: 'left4', content: '24.8 ÷ 4' }
      ],
      rightItems: [
        { id: 'right1', content: '5.4' },
        { id: 'right2', content: '6.3' },
        { id: 'right3', content: '3.6' },
        { id: 'right4', content: '6.2' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered decimal operations!', vi: 'Xuất sắc! Bạn đã thành thạo phép tính thập phân!' }
    }
  ],
  summary: {
    title: { en: 'Amazing! ✖️➗', vi: 'Tuyệt vời! ✖️➗' },
    keyPoints: [
      { en: 'Multiply: count total decimal places', vi: 'Nhân: đếm tổng chữ số thập phân' },
      { en: 'Divide: move decimal points together', vi: 'Chia: di chuyển dấu thập phân cùng nhau' },
      { en: 'Check answers with estimation!', vi: 'Kiểm tra đáp án bằng ước lượng!' }
    ],
    vocabularyReview: [
      { word: 'MULTIPLY', translation: 'Nhân', example: { en: 'MULTIPLY decimals', vi: 'NHÂN thập phân' } },
      { word: 'DIVIDE', translation: 'Chia', example: { en: 'DIVIDE decimals', vi: 'CHIA thập phân' } },
      { word: 'DECIMAL PLACES', translation: 'Chữ số thập phân', example: { en: 'Count DECIMAL PLACES', vi: 'Đếm CHỮ SỐ THẬP PHÂN' } }
    ]
  }
};

// ============================================================================
// LESSON 7: Mid-Module Review
// ============================================================================

export const LESSON_G5_M2_L7_CPA: LessonContent = {
  lessonId: 'g5-m2-l7-cpa',
  introduction: {
    title: { en: 'Mid-Module Review', vi: 'Ôn tập giữa module' },
    content: { en: 'Let\'s review fractions and decimals!', vi: 'Hãy ôn tập phân số và thập phân!' }
  },
  exercises: [
    {
      id: 'g5-m2-l7-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: 1/2 + 1/3 = ?', vi: 'Ôn tập: 1/2 + 1/3 = ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '2/5', vi: '2/5' } },
        { id: 'b', content: { en: '5/6', vi: '5/6' } },
        { id: 'c', content: { en: '3/6', vi: '3/6' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '3/6 + 2/6 = 5/6!', vi: '3/6 + 2/6 = 5/6!' }
    },
    {
      id: 'g5-m2-l7-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: 2/3 × 3/4 = ?', vi: 'Ôn tập: 2/3 × 3/4 = ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '1/2', vi: '1/2' } },
        { id: 'b', content: { en: '6/12 = 1/2', vi: '6/12 = 1/2' } },
        { id: 'c', content: { en: '5/7', vi: '5/7' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '6/12 = 1/2!', vi: '6/12 = 1/2!' }
    },
    {
      id: 'g5-m2-l7-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: 3/4 ÷ 1/2 = ?', vi: 'Ôn tập: 3/4 ÷ 1/2 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '3/2', vi: '3/2' } },
        { id: 'b', content: { en: '3/8', vi: '3/8' } },
        { id: 'c', content: { en: '6/4', vi: '6/4' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '3/4 × 2/1 = 6/4 = 3/2!', vi: '3/4 × 2/1 = 6/4 = 3/2!' }
    },
    {
      id: 'g5-m2-l7-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Review: Match conversions', vi: 'Ôn tập: Ghép chuyển đổi' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'conv1', content: '0.5' },
        { id: 'conv2', content: '3/4' },
        { id: 'conv3', content: '0.2' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '1/2', vi: '1/2' }, correctItemIds: ['conv1'] },
        { id: 'zone2', label: { en: '0.75', vi: '0,75' }, correctItemIds: ['conv2'] },
        { id: 'zone3', label: { en: '1/5', vi: '1/5' }, correctItemIds: ['conv3'] }
      ],
      explanation: { en: 'Great review!', vi: 'Ôn tập tuyệt vời!' }
    },
    {
      id: 'g5-m2-l7-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: 12.5 + 8.75 = ?', vi: 'Ôn tập: 12,5 + 8,75 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '20.25', vi: '20,25' } },
        { id: 'b', content: { en: '21.25', vi: '21,25' } },
        { id: 'c', content: { en: '21.75', vi: '21,75' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '12.50 + 8.75 = 21.25!', vi: '12,50 + 8,75 = 21,25!' }
    },
    {
      id: 'g5-m2-l7-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: 3.6 × 2.5 = ?', vi: 'Ôn tập: 3,6 × 2,5 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '9.0', vi: '9,0' } },
        { id: 'b', content: { en: '8.0', vi: '8,0' } },
        { id: 'c', content: { en: '10.0', vi: '10,0' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '36 × 25 = 900, count 2 decimals: 9.0!', vi: '36 × 25 = 900, đếm 2 thập phân: 9,0!' }
    },
    {
      id: 'g5-m2-l7-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: 18.6 ÷ 3 = ?', vi: 'Ôn tập: 18,6 ÷ 3 = ?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '6.0', vi: '6,0' } },
        { id: 'b', content: { en: '6.2', vi: '6,2' } },
        { id: 'c', content: { en: '6.3', vi: '6,3' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '18.6 ÷ 3 = 6.2!', vi: '18,6 ÷ 3 = 6,2!' }
    },
    {
      id: 'g5-m2-l7-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Review: Match all concepts', vi: 'Ôn tập: Ghép tất cả khái niệm' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '2/5 + 1/4' },
        { id: 'left2', content: '1/2 × 2/3' },
        { id: 'left3', content: '0.25 as fraction' },
        { id: 'left4', content: '4.5 × 2' }
      ],
      rightItems: [
        { id: 'right1', content: '13/20' },
        { id: 'right2', content: '1/3' },
        { id: 'right3', content: '1/4' },
        { id: 'right4', content: '9.0' }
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
      { en: 'Reviewed fraction operations', vi: 'Đã ôn phép tính phân số' },
      { en: 'Reviewed conversions', vi: 'Đã ôn chuyển đổi' },
      { en: 'Reviewed decimal operations!', vi: 'Đã ôn phép tính thập phân!' }
    ],
    vocabularyReview: [
      { word: 'REVIEW', translation: 'Ôn tập', example: { en: 'REVIEW all concepts', vi: 'ÔN TẬP tất cả khái niệm' } }
    ]
  }
};

// ============================================================================
// LESSON 8: Module Assessment
// ============================================================================

export const LESSON_G5_M2_L8_CPA: LessonContent = {
  lessonId: 'g5-m2-l8-cpa',
  introduction: {
    title: { en: 'Module Assessment', vi: 'Bài kiểm tra module' },
    content: { en: 'Show your mastery of fractions and decimals!', vi: 'Cho thấy sự thành thạo về phân số và thập phân!' }
  },
  exercises: [
    {
      id: 'g5-m2-l8-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: 3/5 + 2/3 = ?', vi: 'Kiểm tra: 3/5 + 2/3 = ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '19/15', vi: '19/15' } },
        { id: 'b', content: { en: '5/8', vi: '5/8' } },
        { id: 'c', content: { en: '1', vi: '1' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '9/15 + 10/15 = 19/15!', vi: '9/15 + 10/15 = 19/15!' }
    },
    {
      id: 'g5-m2-l8-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: 5/8 × 4/5 = ?', vi: 'Kiểm tra: 5/8 × 4/5 = ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '1/2', vi: '1/2' } },
        { id: 'b', content: { en: '20/40 = 1/2', vi: '20/40 = 1/2' } },
        { id: 'c', content: { en: '9/13', vi: '9/13' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '20/40 = 1/2!', vi: '20/40 = 1/2!' }
    },
    {
      id: 'g5-m2-l8-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: 7/8 ÷ 3/4 = ?', vi: 'Kiểm tra: 7/8 ÷ 3/4 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '7/6', vi: '7/6' } },
        { id: 'b', content: { en: '21/32', vi: '21/32' } },
        { id: 'c', content: { en: '28/24', vi: '28/24' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '7/8 × 4/3 = 28/24 = 7/6!', vi: '7/8 × 4/3 = 28/24 = 7/6!' }
    },
    {
      id: 'g5-m2-l8-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Assessment: Match all operations', vi: 'Kiểm tra: Ghép tất cả phép tính' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'ans1', content: '0.375' },
        { id: 'ans2', content: '27.8' },
        { id: 'ans3', content: '10.8' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '3/8 as decimal', vi: '3/8 thành thập phân' }, correctItemIds: ['ans1'] },
        { id: 'zone2', label: { en: '15.3 + 12.5', vi: '15,3 + 12,5' }, correctItemIds: ['ans2'] },
        { id: 'zone3', label: { en: '3.6 × 3', vi: '3,6 × 3' }, correctItemIds: ['ans3'] }
      ],
      explanation: { en: 'Excellent work!', vi: 'Làm việc xuất sắc!' }
    },
    {
      id: 'g5-m2-l8-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: Convert 0.625 to a fraction', vi: 'Kiểm tra: Chuyển 0,625 thành phân số' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '5/8', vi: '5/8' } },
        { id: 'b', content: { en: '625/1000 = 5/8', vi: '625/1000 = 5/8' } },
        { id: 'c', content: { en: '3/5', vi: '3/5' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '0.625 = 625/1000 = 5/8!', vi: '0,625 = 625/1000 = 5/8!' }
    },
    {
      id: 'g5-m2-l8-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: 45.8 - 27.65 = ?', vi: 'Kiểm tra: 45,8 - 27,65 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '18.15', vi: '18,15' } },
        { id: 'b', content: { en: '17.15', vi: '17,15' } },
        { id: 'c', content: { en: '18.25', vi: '18,25' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '45.80 - 27.65 = 18.15!', vi: '45,80 - 27,65 = 18,15!' }
    },
    {
      id: 'g5-m2-l8-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: A recipe needs 2/3 cup flour. You make 1.5 times the recipe. How much flour?', vi: 'Kiểm tra: Một công thức cần 2/3 cốc bột. Bạn làm 1,5 lần công thức. Cần bao nhiêu bột?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '1 cup', vi: '1 cốc' } },
        { id: 'b', content: { en: '3/2 = 1 cup', vi: '3/2 = 1 cốc' } },
        { id: 'c', content: { en: '2/3 cup', vi: '2/3 cốc' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '2/3 × 1.5 = 2/3 × 3/2 = 6/6 = 1 cup!', vi: '2/3 × 1,5 = 2/3 × 3/2 = 6/6 = 1 cốc!' }
    },
    {
      id: 'g5-m2-l8-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Assessment: Match advanced problems', vi: 'Kiểm tra: Ghép bài toán nâng cao' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '4/5 - 2/3' },
        { id: 'left2', content: '3/4 ÷ 2/5' },
        { id: 'left3', content: '5.4 × 1.5' },
        { id: 'left4', content: '32.4 ÷ 1.8' }
      ],
      rightItems: [
        { id: 'right1', content: '2/15' },
        { id: 'right2', content: '15/8' },
        { id: 'right3', content: '8.1' },
        { id: 'right4', content: '18' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Outstanding! You mastered Module 2!', vi: 'Xuất sắc! Bạn đã thành thạo Module 2!' }
    }
  ],
  summary: {
    title: { en: 'Module 2 Complete! 🏆', vi: 'Hoàn thành Module 2! 🏆' },
    keyPoints: [
      { en: 'Mastered fraction operations', vi: 'Đã thành thạo phép tính phân số' },
      { en: 'Mastered decimal operations', vi: 'Đã thành thạo phép tính thập phân' },
      { en: 'Ready for Module 3!', vi: 'Sẵn sàng cho Module 3!' }
    ],
    vocabularyReview: [
      { word: 'MASTERY', translation: 'Thành thạo', example: { en: 'Achieved MASTERY', vi: 'Đạt được THÀNH THẠO' } },
      { word: 'ASSESSMENT', translation: 'Kiểm tra', example: { en: 'Complete ASSESSMENT', vi: 'Hoàn thành KIỂM TRA' } }
    ]
  }
};

// Export all 8 lessons
export const grade5Module2CPALessons = [
  LESSON_G5_M2_L1_CPA,
  LESSON_G5_M2_L2_CPA,
  LESSON_G5_M2_L3_CPA,
  LESSON_G5_M2_L4_CPA,
  LESSON_G5_M2_L5_CPA,
  LESSON_G5_M2_L6_CPA,
  LESSON_G5_M2_L7_CPA,
  LESSON_G5_M2_L8_CPA
];
