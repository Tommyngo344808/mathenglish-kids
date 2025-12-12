/**
 * Grade 3 - Module 2: Fractions
 * CPA-Aligned Lessons with Visual Models
 * 
 * Module Structure: 8 Lessons
 * - Lesson 1: Understanding Fractions as Parts of a Whole
 * - Lesson 2: Unit Fractions (1/2, 1/3, 1/4)
 * - Lesson 3: Non-Unit Fractions (2/3, 3/4, etc.)
 * - Lesson 4: Fractions on a Number Line
 * - Lesson 5: Comparing Fractions
 * - Lesson 6: Equivalent Fractions
 * - Lesson 7: Mid-Module Review
 * - Lesson 8: Module Assessment
 */

import { 
  LessonContent, 
  ExerciseType, 
  DifficultyLevel
} from '../../types/exercise';

// ============================================================================
// LESSON 1: Understanding Fractions as Parts of a Whole
// ============================================================================

export const LESSON_G3_M2_L1_CPA: LessonContent = {
  lessonId: 'g3-m2-l1-cpa',
  introduction: {
    title: { en: 'Fractions as Parts of a Whole', vi: 'Phân số như phần của một tổng thể' },
    content: { en: 'Let\'s learn about fractions!', vi: 'Hãy học về phân số!' }
  },
  exercises: [
    {
      id: 'g3-m2-l1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at a pizza cut into 2 equal pieces: 🍕|🍕. If you eat 1 piece, what fraction did you eat?', vi: 'Nhìn một chiếc pizza cắt thành 2 phần bằng nhau: 🍕|🍕. Nếu bạn ăn 1 phần, bạn đã ăn phân số nào?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'ONE HALF (1/2)', vi: 'MỘT PHẦN HAI (1/2)' } },
        { id: 'b', content: { en: 'ONE THIRD (1/3)', vi: 'MỘT PHẦN BA (1/3)' } },
        { id: 'c', content: { en: 'ONE FOURTH (1/4)', vi: 'MỘT PHẦN TƯ (1/4)' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '1 out of 2 equal parts = 1/2 (one half)!', vi: '1 trong 2 phần bằng nhau = 1/2 (một phần hai)!' }
    },
    {
      id: 'g3-m2-l1-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A circle is divided into 4 equal parts: ◐◑◐◑. What is each part called?', vi: 'Một hình tròn được chia thành 4 phần bằng nhau: ◐◑◐◑. Mỗi phần được gọi là gì?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'ONE HALF', vi: 'MỘT PHẦN HAI' } },
        { id: 'b', content: { en: 'ONE THIRD', vi: 'MỘT PHẦN BA' } },
        { id: 'c', content: { en: 'ONE FOURTH', vi: 'MỘT PHẦN TƯ' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: 'Each part is 1/4 (one fourth)!', vi: 'Mỗi phần là 1/4 (một phần tư)!' }
    },
    {
      id: 'g3-m2-l1-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A picture shows a rectangle divided into 3 equal parts with 1 part shaded. What fraction is shaded?', vi: 'Một hình cho thấy hình chữ nhật chia thành 3 phần bằng nhau với 1 phần được tô màu. Phân số nào được tô màu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '1/2', vi: '1/2' } },
        { id: 'b', content: { en: '1/3', vi: '1/3' } },
        { id: 'c', content: { en: '1/4', vi: '1/4' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '1 out of 3 equal parts = 1/3!', vi: '1 trong 3 phần bằng nhau = 1/3!' }
    },
    {
      id: 'g3-m2-l1-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match the fraction with its meaning', vi: 'Ghép phân số với ý nghĩa' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'mean1', content: '1 out of 2 equal parts' },
        { id: 'mean2', content: '1 out of 3 equal parts' },
        { id: 'mean3', content: '1 out of 4 equal parts' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '1/2', vi: '1/2' }, correctItemIds: ['mean1'] },
        { id: 'zone2', label: { en: '1/3', vi: '1/3' }, correctItemIds: ['mean2'] },
        { id: 'zone3', label: { en: '1/4', vi: '1/4' }, correctItemIds: ['mean3'] }
      ],
      explanation: { en: 'Perfect! You understand fractions!', vi: 'Hoàn hảo! Bạn hiểu phân số!' }
    },
    {
      id: 'g3-m2-l1-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'In the fraction 1/3, what does the 3 represent?', vi: 'Trong phân số 1/3, số 3 đại diện cho gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Number of parts shaded', vi: 'Số phần được tô màu' } },
        { id: 'b', content: { en: 'Total number of equal parts', vi: 'Tổng số phần bằng nhau' } },
        { id: 'c', content: { en: 'The whole', vi: 'Toàn bộ' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'The bottom number (denominator) shows total equal parts!', vi: 'Số dưới (mẫu số) cho thấy tổng số phần bằng nhau!' }
    },
    {
      id: 'g3-m2-l1-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'In the fraction 1/4, what does the 1 represent?', vi: 'Trong phân số 1/4, số 1 đại diện cho gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Number of parts we have', vi: 'Số phần chúng ta có' } },
        { id: 'b', content: { en: 'Total number of parts', vi: 'Tổng số phần' } },
        { id: 'c', content: { en: 'The whole', vi: 'Toàn bộ' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'The top number (numerator) shows parts we have!', vi: 'Số trên (tử số) cho thấy số phần chúng ta có!' }
    },
    {
      id: 'g3-m2-l1-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A cake is cut into 8 equal slices. Tom eats 1 slice. What fraction of the cake did Tom eat?', vi: 'Một chiếc bánh được cắt thành 8 lát bằng nhau. Tom ăn 1 lát. Tom đã ăn phân số nào của chiếc bánh?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '1/6', vi: '1/6' } },
        { id: 'b', content: { en: '1/8', vi: '1/8' } },
        { id: 'c', content: { en: '1/10', vi: '1/10' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '1 out of 8 equal slices = 1/8!', vi: '1 trong 8 lát bằng nhau = 1/8!' }
    },
    {
      id: 'g3-m2-l1-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match fractions with descriptions', vi: 'Ghép phân số với mô tả' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '1/2' },
        { id: 'left2', content: '1/3' },
        { id: 'left3', content: '1/4' },
        { id: 'left4', content: '1/5' }
      ],
      rightItems: [
        { id: 'right1', content: 'One half' },
        { id: 'right2', content: 'One third' },
        { id: 'right3', content: 'One fourth' },
        { id: 'right4', content: 'One fifth' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You know fraction names!', vi: 'Xuất sắc! Bạn biết tên phân số!' }
    }
  ],
  summary: {
    title: { en: 'Great Start! ½', vi: 'Khởi đầu tuyệt vời! ½' },
    keyPoints: [
      { en: 'Fractions show parts of a whole', vi: 'Phân số cho thấy phần của tổng thể' },
      { en: 'Top number = parts we have (numerator)', vi: 'Số trên = phần chúng ta có (tử số)' },
      { en: 'Bottom number = total equal parts (denominator)!', vi: 'Số dưới = tổng số phần bằng nhau (mẫu số)!' }
    ],
    vocabularyReview: [
      { word: 'FRACTION', translation: 'Phân số', example: { en: 'A FRACTION of the whole', vi: 'Một PHÂN SỐ của tổng thể' } },
      { word: 'NUMERATOR', translation: 'Tử số', example: { en: 'Top number is NUMERATOR', vi: 'Số trên là TỬ SỐ' } },
      { word: 'DENOMINATOR', translation: 'Mẫu số', example: { en: 'Bottom number is DENOMINATOR', vi: 'Số dưới là MẪU SỐ' } }
    ]
  }
};

// ============================================================================
// LESSON 2: Unit Fractions (1/2, 1/3, 1/4)
// ============================================================================

export const LESSON_G3_M2_L2_CPA: LessonContent = {
  lessonId: 'g3-m2-l2-cpa',
  introduction: {
    title: { en: 'Unit Fractions', vi: 'Phân số đơn vị' },
    content: { en: 'Let\'s learn about unit fractions!', vi: 'Hãy học về phân số đơn vị!' }
  },
  exercises: [
    {
      id: 'g3-m2-l2-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look: A bar divided in half with 1 part shaded: ▓░. What fraction is shaded?', vi: 'Nhìn: Một thanh chia đôi với 1 phần được tô: ▓░. Phân số nào được tô?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '1/2', vi: '1/2' } },
        { id: 'b', content: { en: '1/3', vi: '1/3' } },
        { id: 'c', content: { en: '2/2', vi: '2/2' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '1/2 is shaded!', vi: '1/2 được tô màu!' }
    },
    {
      id: 'g3-m2-l2-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A circle divided into 3 equal parts with 1 part shaded. What fraction?', vi: 'Một hình tròn chia thành 3 phần bằng nhau với 1 phần được tô. Phân số nào?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '1/2', vi: '1/2' } },
        { id: 'b', content: { en: '1/3', vi: '1/3' } },
        { id: 'c', content: { en: '1/4', vi: '1/4' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '1/3 is shaded!', vi: '1/3 được tô màu!' }
    },
    {
      id: 'g3-m2-l2-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A picture shows a square divided into 4 equal parts with 1 part shaded. What fraction is shaded?', vi: 'Một hình cho thấy hình vuông chia thành 4 phần bằng nhau với 1 phần được tô. Phân số nào được tô?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '1/3', vi: '1/3' } },
        { id: 'b', content: { en: '1/4', vi: '1/4' } },
        { id: 'c', content: { en: '1/5', vi: '1/5' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '1/4 is shaded!', vi: '1/4 được tô màu!' }
    },
    {
      id: 'g3-m2-l2-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match unit fractions', vi: 'Ghép phân số đơn vị' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'frac1', content: '1/2' },
        { id: 'frac2', content: '1/3' },
        { id: 'frac3', content: '1/6' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '2 equal parts, 1 shaded', vi: '2 phần bằng nhau, 1 tô' }, correctItemIds: ['frac1'] },
        { id: 'zone2', label: { en: '3 equal parts, 1 shaded', vi: '3 phần bằng nhau, 1 tô' }, correctItemIds: ['frac2'] },
        { id: 'zone3', label: { en: '6 equal parts, 1 shaded', vi: '6 phần bằng nhau, 1 tô' }, correctItemIds: ['frac3'] }
      ],
      explanation: { en: 'Perfect! You know unit fractions!', vi: 'Hoàn hảo! Bạn biết phân số đơn vị!' }
    },
    {
      id: 'g3-m2-l2-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which is a unit fraction?', vi: 'Cái nào là phân số đơn vị?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '1/5', vi: '1/5' } },
        { id: 'b', content: { en: '2/3', vi: '2/3' } },
        { id: 'c', content: { en: '3/4', vi: '3/4' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '1/5 is a unit fraction (numerator is 1)!', vi: '1/5 là phân số đơn vị (tử số là 1)!' }
    },
    {
      id: 'g3-m2-l2-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What makes a fraction a "unit fraction"?', vi: 'Điều gì làm cho phân số là "phân số đơn vị"?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Numerator is 1', vi: 'Tử số là 1' } },
        { id: 'b', content: { en: 'Denominator is 1', vi: 'Mẫu số là 1' } },
        { id: 'c', content: { en: 'Both are 1', vi: 'Cả hai đều là 1' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Unit fractions have numerator = 1!', vi: 'Phân số đơn vị có tử số = 1!' }
    },
    {
      id: 'g3-m2-l2-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A ribbon is cut into 5 equal pieces. Sarah takes 1 piece. What fraction does Sarah have?', vi: 'Một dải ruy băng được cắt thành 5 phần bằng nhau. Sarah lấy 1 phần. Sarah có phân số nào?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '1/4', vi: '1/4' } },
        { id: 'b', content: { en: '1/5', vi: '1/5' } },
        { id: 'c', content: { en: '1/6', vi: '1/6' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Sarah has 1/5 of the ribbon!', vi: 'Sarah có 1/5 dải ruy băng!' }
    },
    {
      id: 'g3-m2-l2-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match unit fractions with words', vi: 'Ghép phân số đơn vị với từ' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '1/2' },
        { id: 'left2', content: '1/4' },
        { id: 'left3', content: '1/6' },
        { id: 'left4', content: '1/8' }
      ],
      rightItems: [
        { id: 'right1', content: 'One half' },
        { id: 'right2', content: 'One fourth' },
        { id: 'right3', content: 'One sixth' },
        { id: 'right4', content: 'One eighth' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You know unit fractions!', vi: 'Xuất sắc! Bạn biết phân số đơn vị!' }
    }
  ],
  summary: {
    title: { en: 'Well Done! ⅓', vi: 'Làm tốt lắm! ⅓' },
    keyPoints: [
      { en: 'Unit fractions have numerator = 1', vi: 'Phân số đơn vị có tử số = 1' },
      { en: 'Examples: 1/2, 1/3, 1/4, 1/5', vi: 'Ví dụ: 1/2, 1/3, 1/4, 1/5' },
      { en: 'They represent one equal part!', vi: 'Chúng đại diện cho một phần bằng nhau!' }
    ],
    vocabularyReview: [
      { word: 'UNIT FRACTION', translation: 'Phân số đơn vị', example: { en: 'UNIT FRACTION has numerator 1', vi: 'PHÂN SỐ ĐƠN VỊ có tử số 1' } }
    ]
  }
};

// ============================================================================
// LESSON 3: Non-Unit Fractions
// ============================================================================

export const LESSON_G3_M2_L3_CPA: LessonContent = {
  lessonId: 'g3-m2-l3-cpa',
  introduction: {
    title: { en: 'Non-Unit Fractions', vi: 'Phân số không đơn vị' },
    content: { en: 'Let\'s learn fractions with numerator > 1!', vi: 'Hãy học phân số với tử số > 1!' }
  },
  exercises: [
    {
      id: 'g3-m2-l3-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look: A bar divided into 3 parts with 2 parts shaded: ▓▓░. What fraction is shaded?', vi: 'Nhìn: Một thanh chia thành 3 phần với 2 phần được tô: ▓▓░. Phân số nào được tô?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '1/3', vi: '1/3' } },
        { id: 'b', content: { en: '2/3', vi: '2/3' } },
        { id: 'c', content: { en: '3/3', vi: '3/3' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '2 out of 3 parts = 2/3!', vi: '2 trong 3 phần = 2/3!' }
    },
    {
      id: 'g3-m2-l3-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A circle divided into 4 parts with 3 parts shaded. What fraction?', vi: 'Một hình tròn chia thành 4 phần với 3 phần được tô. Phân số nào?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '1/4', vi: '1/4' } },
        { id: 'b', content: { en: '2/4', vi: '2/4' } },
        { id: 'c', content: { en: '3/4', vi: '3/4' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: '3 out of 4 parts = 3/4!', vi: '3 trong 4 phần = 3/4!' }
    },
    {
      id: 'g3-m2-l3-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A picture shows a rectangle divided into 5 equal parts with 4 parts shaded. What fraction is shaded?', vi: 'Một hình cho thấy hình chữ nhật chia thành 5 phần bằng nhau với 4 phần được tô. Phân số nào được tô?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '3/5', vi: '3/5' } },
        { id: 'b', content: { en: '4/5', vi: '4/5' } },
        { id: 'c', content: { en: '5/5', vi: '5/5' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '4 out of 5 parts = 4/5!', vi: '4 trong 5 phần = 4/5!' }
    },
    {
      id: 'g3-m2-l3-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match fractions with shaded parts', vi: 'Ghép phân số với phần tô' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'frac1', content: '2/3' },
        { id: 'frac2', content: '3/4' },
        { id: 'frac3', content: '5/6' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '3 parts, 2 shaded', vi: '3 phần, 2 tô' }, correctItemIds: ['frac1'] },
        { id: 'zone2', label: { en: '4 parts, 3 shaded', vi: '4 phần, 3 tô' }, correctItemIds: ['frac2'] },
        { id: 'zone3', label: { en: '6 parts, 5 shaded', vi: '6 phần, 5 tô' }, correctItemIds: ['frac3'] }
      ],
      explanation: { en: 'Perfect! You understand non-unit fractions!', vi: 'Hoàn hảo! Bạn hiểu phân số không đơn vị!' }
    },
    {
      id: 'g3-m2-l3-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'In the fraction 5/6, what does the 5 mean?', vi: 'Trong phân số 5/6, số 5 có nghĩa là gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'We have 5 parts', vi: 'Chúng ta có 5 phần' } },
        { id: 'b', content: { en: 'Total is 5 parts', vi: 'Tổng là 5 phần' } },
        { id: 'c', content: { en: 'We need 5 parts', vi: 'Chúng ta cần 5 phần' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'The numerator shows parts we have!', vi: 'Tử số cho thấy phần chúng ta có!' }
    },
    {
      id: 'g3-m2-l3-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which fraction is NOT a unit fraction?', vi: 'Phân số nào KHÔNG phải phân số đơn vị?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '1/3', vi: '1/3' } },
        { id: 'b', content: { en: '2/5', vi: '2/5' } },
        { id: 'c', content: { en: '1/8', vi: '1/8' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '2/5 is not a unit fraction (numerator ≠ 1)!', vi: '2/5 không phải phân số đơn vị (tử số ≠ 1)!' }
    },
    {
      id: 'g3-m2-l3-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A pizza is cut into 8 slices. You eat 5 slices. What fraction of the pizza did you eat?', vi: 'Một chiếc pizza được cắt thành 8 lát. Bạn ăn 5 lát. Bạn đã ăn phân số nào của chiếc pizza?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '3/8', vi: '3/8' } },
        { id: 'b', content: { en: '5/8', vi: '5/8' } },
        { id: 'c', content: { en: '8/8', vi: '8/8' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'You ate 5/8 of the pizza!', vi: 'Bạn đã ăn 5/8 chiếc pizza!' }
    },
    {
      id: 'g3-m2-l3-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match fractions with words', vi: 'Ghép phân số với từ' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '2/3' },
        { id: 'left2', content: '3/4' },
        { id: 'left3', content: '4/5' },
        { id: 'left4', content: '5/6' }
      ],
      rightItems: [
        { id: 'right1', content: 'Two thirds' },
        { id: 'right2', content: 'Three fourths' },
        { id: 'right3', content: 'Four fifths' },
        { id: 'right4', content: 'Five sixths' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You know non-unit fractions!', vi: 'Xuất sắc! Bạn biết phân số không đơn vị!' }
    }
  ],
  summary: {
    title: { en: 'Amazing! ⅔', vi: 'Tuyệt vời! ⅔' },
    keyPoints: [
      { en: 'Non-unit fractions have numerator > 1', vi: 'Phân số không đơn vị có tử số > 1' },
      { en: 'Examples: 2/3, 3/4, 4/5, 5/6', vi: 'Ví dụ: 2/3, 3/4, 4/5, 5/6' },
      { en: 'They represent multiple equal parts!', vi: 'Chúng đại diện cho nhiều phần bằng nhau!' }
    ],
    vocabularyReview: [
      { word: 'NON-UNIT FRACTION', translation: 'Phân số không đơn vị', example: { en: 'NON-UNIT FRACTION has numerator > 1', vi: 'PHÂN SỐ KHÔNG ĐƠN VỊ có tử số > 1' } }
    ]
  }
};

// ============================================================================
// LESSON 4: Fractions on a Number Line
// ============================================================================

export const LESSON_G3_M2_L4_CPA: LessonContent = {
  lessonId: 'g3-m2-l4-cpa',
  introduction: {
    title: { en: 'Fractions on a Number Line', vi: 'Phân số trên trục số' },
    content: { en: 'Let\'s place fractions on a number line!', vi: 'Hãy đặt phân số trên trục số!' }
  },
  exercises: [
    {
      id: 'g3-m2-l4-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at a number line from 0 to 1 divided in half: 0__|__1. Where is 1/2?', vi: 'Nhìn trục số từ 0 đến 1 chia đôi: 0__|__1. 1/2 ở đâu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'At the middle mark', vi: 'Ở vạch giữa' } },
        { id: 'b', content: { en: 'At 0', vi: 'Ở 0' } },
        { id: 'c', content: { en: 'At 1', vi: 'Ở 1' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '1/2 is halfway between 0 and 1!', vi: '1/2 ở giữa 0 và 1!' }
    },
    {
      id: 'g3-m2-l4-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A number line from 0 to 1 is divided into 4 equal parts. Where is 1/4?', vi: 'Trục số từ 0 đến 1 được chia thành 4 phần bằng nhau. 1/4 ở đâu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'At the first mark after 0', vi: 'Ở vạch đầu tiên sau 0' } },
        { id: 'b', content: { en: 'At the second mark', vi: 'Ở vạch thứ hai' } },
        { id: 'c', content: { en: 'At the third mark', vi: 'Ở vạch thứ ba' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '1/4 is at the first mark!', vi: '1/4 ở vạch đầu tiên!' }
    },
    {
      id: 'g3-m2-l4-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A picture shows a number line from 0 to 1 divided into 3 parts. Where is 2/3?', vi: 'Một hình cho thấy trục số từ 0 đến 1 chia thành 3 phần. 2/3 ở đâu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'At the first mark', vi: 'Ở vạch thứ nhất' } },
        { id: 'b', content: { en: 'At the second mark', vi: 'Ở vạch thứ hai' } },
        { id: 'c', content: { en: 'At 1', vi: 'Ở 1' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '2/3 is at the second mark (2 jumps of 1/3)!', vi: '2/3 ở vạch thứ hai (2 bước nhảy 1/3)!' }
    },
    {
      id: 'g3-m2-l4-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Place fractions on the number line', vi: 'Đặt phân số trên trục số' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'frac1', content: '1/4' },
        { id: 'frac2', content: '2/4' },
        { id: 'frac3', content: '3/4' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'First mark', vi: 'Vạch thứ nhất' }, correctItemIds: ['frac1'] },
        { id: 'zone2', label: { en: 'Second mark', vi: 'Vạch thứ hai' }, correctItemIds: ['frac2'] },
        { id: 'zone3', label: { en: 'Third mark', vi: 'Vạch thứ ba' }, correctItemIds: ['frac3'] }
      ],
      explanation: { en: 'Perfect! You can place fractions on a number line!', vi: 'Hoàn hảo! Bạn có thể đặt phân số trên trục số!' }
    },
    {
      id: 'g3-m2-l4-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'On a number line divided into 6 parts, how many jumps from 0 to reach 5/6?', vi: 'Trên trục số chia thành 6 phần, cần bao nhiêu bước nhảy từ 0 để đến 5/6?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '4 jumps', vi: '4 bước' } },
        { id: 'b', content: { en: '5 jumps', vi: '5 bước' } },
        { id: 'c', content: { en: '6 jumps', vi: '6 bước' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '5 jumps of 1/6 each = 5/6!', vi: '5 bước nhảy mỗi bước 1/6 = 5/6!' }
    },
    {
      id: 'g3-m2-l4-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What fraction is at the point halfway between 0 and 1?', vi: 'Phân số nào ở điểm giữa 0 và 1?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '1/2', vi: '1/2' } },
        { id: 'b', content: { en: '1/3', vi: '1/3' } },
        { id: 'c', content: { en: '2/3', vi: '2/3' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Halfway is always 1/2!', vi: 'Giữa chừng luôn là 1/2!' }
    },
    {
      id: 'g3-m2-l4-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A number line from 0 to 1 is divided into 8 equal parts. Mark is at the 3rd mark. What fraction is Mark at?', vi: 'Trục số từ 0 đến 1 được chia thành 8 phần bằng nhau. Mark ở vạch thứ 3. Mark ở phân số nào?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '2/8', vi: '2/8' } },
        { id: 'b', content: { en: '3/8', vi: '3/8' } },
        { id: 'c', content: { en: '4/8', vi: '4/8' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'The 3rd mark is at 3/8!', vi: 'Vạch thứ 3 ở 3/8!' }
    },
    {
      id: 'g3-m2-l4-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match fractions with positions', vi: 'Ghép phân số với vị trí' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '1/3' },
        { id: 'left2', content: '2/3' },
        { id: 'left3', content: '1/2' },
        { id: 'left4', content: '3/4' }
      ],
      rightItems: [
        { id: 'right1', content: 'First third' },
        { id: 'right2', content: 'Two thirds' },
        { id: 'right3', content: 'Halfway' },
        { id: 'right4', content: 'Three quarters' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You understand fractions on number lines!', vi: 'Xuất sắc! Bạn hiểu phân số trên trục số!' }
    }
  ],
  summary: {
    title: { en: 'Fantastic! ¾', vi: 'Tuyệt vời! ¾' },
    keyPoints: [
      { en: 'Fractions can be shown on number lines', vi: 'Phân số có thể được hiển thị trên trục số' },
      { en: 'Each jump represents one unit fraction', vi: 'Mỗi bước nhảy đại diện cho một phân số đơn vị' },
      { en: 'Count jumps to find the fraction!', vi: 'Đếm bước nhảy để tìm phân số!' }
    ],
    vocabularyReview: [
      { word: 'NUMBER LINE', translation: 'Trục số', example: { en: 'Show fractions on NUMBER LINE', vi: 'Hiển thị phân số trên TRỤC SỐ' } }
    ]
  }
};

// ============================================================================
// LESSON 5: Comparing Fractions
// ============================================================================

export const LESSON_G3_M2_L5_CPA: LessonContent = {
  lessonId: 'g3-m2-l5-cpa',
  introduction: {
    title: { en: 'Comparing Fractions', vi: 'So sánh phân số' },
    content: { en: 'Let\'s compare fractions!', vi: 'Hãy so sánh phân số!' }
  },
  exercises: [
    {
      id: 'g3-m2-l5-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at two pizzas: Pizza A has 1/2 eaten, Pizza B has 1/4 eaten. Which has MORE eaten?', vi: 'Nhìn hai chiếc pizza: Pizza A đã ăn 1/2, Pizza B đã ăn 1/4. Cái nào đã ăn NHIỀU hơn?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'Pizza A (1/2)', vi: 'Pizza A (1/2)' } },
        { id: 'b', content: { en: 'Pizza B (1/4)', vi: 'Pizza B (1/4)' } },
        { id: 'c', content: { en: 'Same amount', vi: 'Bằng nhau' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '1/2 is greater than 1/4!', vi: '1/2 lớn hơn 1/4!' }
    },
    {
      id: 'g3-m2-l5-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Two bars of the same size: Bar A has 2/3 shaded, Bar B has 1/3 shaded. Which is greater?', vi: 'Hai thanh cùng kích thước: Thanh A có 2/3 tô màu, Thanh B có 1/3 tô màu. Cái nào lớn hơn?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '1/3', vi: '1/3' } },
        { id: 'b', content: { en: '2/3', vi: '2/3' } },
        { id: 'c', content: { en: 'Equal', vi: 'Bằng nhau' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '2/3 > 1/3 (same denominator, bigger numerator)!', vi: '2/3 > 1/3 (cùng mẫu số, tử số lớn hơn)!' }
    },
    {
      id: 'g3-m2-l5-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A picture shows two circles: Circle A has 3/4 shaded, Circle B has 2/4 shaded. Which is less?', vi: 'Một hình cho thấy hai hình tròn: Hình tròn A có 3/4 tô màu, Hình tròn B có 2/4 tô màu. Cái nào nhỏ hơn?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '3/4', vi: '3/4' } },
        { id: 'b', content: { en: '2/4', vi: '2/4' } },
        { id: 'c', content: { en: 'Same', vi: 'Bằng nhau' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '2/4 < 3/4!', vi: '2/4 < 3/4!' }
    },
    {
      id: 'g3-m2-l5-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Order fractions from smallest to largest', vi: 'Sắp xếp phân số từ nhỏ đến lớn' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'frac1', content: '1/6' },
        { id: 'frac2', content: '3/6' },
        { id: 'frac3', content: '5/6' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Smallest', vi: 'Nhỏ nhất' }, correctItemIds: ['frac1'] },
        { id: 'zone2', label: { en: 'Middle', vi: 'Giữa' }, correctItemIds: ['frac2'] },
        { id: 'zone3', label: { en: 'Largest', vi: 'Lớn nhất' }, correctItemIds: ['frac3'] }
      ],
      explanation: { en: 'Perfect! 1/6 < 3/6 < 5/6!', vi: 'Hoàn hảo! 1/6 < 3/6 < 5/6!' }
    },
    {
      id: 'g3-m2-l5-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'When comparing fractions with the same denominator, which is larger?', vi: 'Khi so sánh phân số có cùng mẫu số, cái nào lớn hơn?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'The one with larger numerator', vi: 'Cái có tử số lớn hơn' } },
        { id: 'b', content: { en: 'The one with smaller numerator', vi: 'Cái có tử số nhỏ hơn' } },
        { id: 'c', content: { en: 'They are equal', vi: 'Chúng bằng nhau' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Larger numerator = larger fraction (same denominator)!', vi: 'Tử số lớn hơn = phân số lớn hơn (cùng mẫu số)!' }
    },
    {
      id: 'g3-m2-l5-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Compare: 1/2 and 1/4. Which is greater?', vi: 'So sánh: 1/2 và 1/4. Cái nào lớn hơn?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '1/2', vi: '1/2' } },
        { id: 'b', content: { en: '1/4', vi: '1/4' } },
        { id: 'c', content: { en: 'Equal', vi: 'Bằng nhau' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '1/2 > 1/4 (bigger pieces when fewer parts)!', vi: '1/2 > 1/4 (phần lớn hơn khi ít phần hơn)!' }
    },
    {
      id: 'g3-m2-l5-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Sarah ate 3/8 of a cake. Tom ate 5/8 of the same cake. Who ate more?', vi: 'Sarah ăn 3/8 chiếc bánh. Tom ăn 5/8 cùng chiếc bánh. Ai ăn nhiều hơn?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: 'Sarah', vi: 'Sarah' } },
        { id: 'b', content: { en: 'Tom', vi: 'Tom' } },
        { id: 'c', content: { en: 'Same amount', vi: 'Bằng nhau' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Tom ate more: 5/8 > 3/8!', vi: 'Tom ăn nhiều hơn: 5/8 > 3/8!' }
    },
    {
      id: 'g3-m2-l5-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match comparisons', vi: 'Ghép phép so sánh' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '1/3 __ 2/3' },
        { id: 'left2', content: '4/5 __ 2/5' },
        { id: 'left3', content: '3/6 __ 5/6' },
        { id: 'left4', content: '1/2 __ 1/4' }
      ],
      rightItems: [
        { id: 'right1', content: '<' },
        { id: 'right2', content: '>' },
        { id: 'right3', content: '<' },
        { id: 'right4', content: '>' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You can compare fractions!', vi: 'Xuất sắc! Bạn có thể so sánh phân số!' }
    }
  ],
  summary: {
    title: { en: 'Superb! ⅘', vi: 'Tuyệt hảo! ⅘' },
    keyPoints: [
      { en: 'Same denominator: compare numerators', vi: 'Cùng mẫu số: so sánh tử số' },
      { en: 'Larger numerator = larger fraction', vi: 'Tử số lớn hơn = phân số lớn hơn' },
      { en: 'Use pictures to help compare!', vi: 'Dùng hình ảnh để giúp so sánh!' }
    ],
    vocabularyReview: [
      { word: 'COMPARE', translation: 'So sánh', example: { en: 'COMPARE fractions', vi: 'SO SÁNH phân số' } },
      { word: 'GREATER', translation: 'Lớn hơn', example: { en: '3/4 is GREATER than 1/4', vi: '3/4 LỚN HƠN 1/4' } }
    ]
  }
};

// ============================================================================
// LESSON 6: Equivalent Fractions
// ============================================================================

export const LESSON_G3_M2_L6_CPA: LessonContent = {
  lessonId: 'g3-m2-l6-cpa',
  introduction: {
    title: { en: 'Equivalent Fractions', vi: 'Phân số tương đương' },
    content: { en: 'Let\'s find fractions that are equal!', vi: 'Hãy tìm phân số bằng nhau!' }
  },
  exercises: [
    {
      id: 'g3-m2-l6-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at two circles: Circle A has 1/2 shaded, Circle B has 2/4 shaded. Are they equal?', vi: 'Nhìn hai hình tròn: Hình tròn A có 1/2 tô màu, Hình tròn B có 2/4 tô màu. Chúng có bằng nhau không?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'Yes, 1/2 = 2/4', vi: 'Có, 1/2 = 2/4' } },
        { id: 'b', content: { en: 'No, different', vi: 'Không, khác nhau' } },
        { id: 'c', content: { en: 'Cannot tell', vi: 'Không thể biết' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '1/2 and 2/4 are equivalent fractions!', vi: '1/2 và 2/4 là phân số tương đương!' }
    },
    {
      id: 'g3-m2-l6-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Two bars: Bar A has 1/3 shaded, Bar B has 2/6 shaded. Are they equal?', vi: 'Hai thanh: Thanh A có 1/3 tô màu, Thanh B có 2/6 tô màu. Chúng có bằng nhau không?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'Yes, 1/3 = 2/6', vi: 'Có, 1/3 = 2/6' } },
        { id: 'b', content: { en: 'No, different', vi: 'Không, khác nhau' } },
        { id: 'c', content: { en: 'Cannot tell', vi: 'Không thể biết' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '1/3 = 2/6 (equivalent fractions)!', vi: '1/3 = 2/6 (phân số tương đương)!' }
    },
    {
      id: 'g3-m2-l6-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A picture shows 2/4 and 4/8 shaded. Are they equivalent?', vi: 'Một hình cho thấy 2/4 và 4/8 được tô màu. Chúng có tương đương không?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Yes, 2/4 = 4/8', vi: 'Có, 2/4 = 4/8' } },
        { id: 'b', content: { en: 'No, different', vi: 'Không, khác nhau' } },
        { id: 'c', content: { en: 'Cannot tell', vi: 'Không thể biết' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '2/4 = 4/8 (both equal to 1/2)!', vi: '2/4 = 4/8 (cả hai bằng 1/2)!' }
    },
    {
      id: 'g3-m2-l6-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match equivalent fractions', vi: 'Ghép phân số tương đương' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'frac1', content: '1/2' },
        { id: 'frac2', content: '1/3' },
        { id: 'frac3', content: '1/4' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '2/4', vi: '2/4' }, correctItemIds: ['frac1'] },
        { id: 'zone2', label: { en: '2/6', vi: '2/6' }, correctItemIds: ['frac2'] },
        { id: 'zone3', label: { en: '2/8', vi: '2/8' }, correctItemIds: ['frac3'] }
      ],
      explanation: { en: 'Perfect! You found equivalent fractions!', vi: 'Hoàn hảo! Bạn tìm được phân số tương đương!' }
    },
    {
      id: 'g3-m2-l6-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which fraction is equivalent to 3/6?', vi: 'Phân số nào tương đương với 3/6?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '1/2', vi: '1/2' } },
        { id: 'b', content: { en: '1/3', vi: '1/3' } },
        { id: 'c', content: { en: '2/3', vi: '2/3' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '3/6 = 1/2 (both are half)!', vi: '3/6 = 1/2 (cả hai đều là một nửa)!' }
    },
    {
      id: 'g3-m2-l6-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which fraction is NOT equivalent to 2/3?', vi: 'Phân số nào KHÔNG tương đương với 2/3?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '4/6', vi: '4/6' } },
        { id: 'b', content: { en: '6/9', vi: '6/9' } },
        { id: 'c', content: { en: '3/6', vi: '3/6' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: '3/6 = 1/2, not 2/3!', vi: '3/6 = 1/2, không phải 2/3!' }
    },
    {
      id: 'g3-m2-l6-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A recipe needs 2/4 cup of sugar. You only have 1/2 cup measures. Can you measure the right amount?', vi: 'Một công thức cần 2/4 cốc đường. Bạn chỉ có cốc đo 1/2. Bạn có thể đo đúng lượng không?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: 'Yes, 2/4 = 1/2', vi: 'Có, 2/4 = 1/2' } },
        { id: 'b', content: { en: 'No, need different amount', vi: 'Không, cần lượng khác' } },
        { id: 'c', content: { en: 'Need to buy more', vi: 'Cần mua thêm' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Yes! 2/4 = 1/2, so use 1/2 cup!', vi: 'Có! 2/4 = 1/2, nên dùng 1/2 cốc!' }
    },
    {
      id: 'g3-m2-l6-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match equivalent fractions', vi: 'Ghép phân số tương đương' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '1/2' },
        { id: 'left2', content: '1/3' },
        { id: 'left3', content: '2/3' },
        { id: 'left4', content: '3/4' }
      ],
      rightItems: [
        { id: 'right1', content: '4/8' },
        { id: 'right2', content: '3/9' },
        { id: 'right3', content: '4/6' },
        { id: 'right4', content: '6/8' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You understand equivalent fractions!', vi: 'Xuất sắc! Bạn hiểu phân số tương đương!' }
    }
  ],
  summary: {
    title: { en: 'Outstanding! ⅚', vi: 'Xuất sắc! ⅚' },
    keyPoints: [
      { en: 'Equivalent fractions show the same amount', vi: 'Phân số tương đương cho thấy cùng lượng' },
      { en: 'Examples: 1/2 = 2/4 = 4/8', vi: 'Ví dụ: 1/2 = 2/4 = 4/8' },
      { en: 'Different fractions, same value!', vi: 'Phân số khác nhau, giá trị giống nhau!' }
    ],
    vocabularyReview: [
      { word: 'EQUIVALENT', translation: 'Tương đương', example: { en: 'EQUIVALENT fractions are equal', vi: 'Phân số TƯƠNG ĐƯƠNG bằng nhau' } }
    ]
  }
};

// ============================================================================
// LESSON 7: Mid-Module Review
// ============================================================================

export const LESSON_G3_M2_L7_CPA: LessonContent = {
  lessonId: 'g3-m2-l7-cpa',
  introduction: {
    title: { en: 'Mid-Module Review', vi: 'Ôn tập giữa module' },
    content: { en: 'Let\'s review what we learned!', vi: 'Hãy ôn lại những gì chúng ta đã học!' }
  },
  exercises: [
    {
      id: 'g3-m2-l7-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A circle is divided into 4 equal parts with 1 part shaded. What fraction?', vi: 'Một hình tròn chia thành 4 phần bằng nhau với 1 phần được tô. Phân số nào?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '1/4', vi: '1/4' } },
        { id: 'b', content: { en: '1/3', vi: '1/3' } },
        { id: 'c', content: { en: '1/2', vi: '1/2' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '1 out of 4 parts = 1/4!', vi: '1 trong 4 phần = 1/4!' }
    },
    {
      id: 'g3-m2-l7-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which is a unit fraction?', vi: 'Cái nào là phân số đơn vị?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '1/6', vi: '1/6' } },
        { id: 'b', content: { en: '2/3', vi: '2/3' } },
        { id: 'c', content: { en: '3/4', vi: '3/4' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '1/6 is a unit fraction (numerator = 1)!', vi: '1/6 là phân số đơn vị (tử số = 1)!' }
    },
    {
      id: 'g3-m2-l7-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'On a number line from 0 to 1 divided into 4 parts, where is 3/4?', vi: 'Trên trục số từ 0 đến 1 chia thành 4 phần, 3/4 ở đâu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'At the first mark', vi: 'Ở vạch thứ nhất' } },
        { id: 'b', content: { en: 'At the second mark', vi: 'Ở vạch thứ hai' } },
        { id: 'c', content: { en: 'At the third mark', vi: 'Ở vạch thứ ba' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: '3/4 is at the third mark!', vi: '3/4 ở vạch thứ ba!' }
    },
    {
      id: 'g3-m2-l7-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Order from smallest to largest', vi: 'Sắp xếp từ nhỏ đến lớn' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'frac1', content: '1/8' },
        { id: 'frac2', content: '4/8' },
        { id: 'frac3', content: '7/8' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Smallest', vi: 'Nhỏ nhất' }, correctItemIds: ['frac1'] },
        { id: 'zone2', label: { en: 'Middle', vi: 'Giữa' }, correctItemIds: ['frac2'] },
        { id: 'zone3', label: { en: 'Largest', vi: 'Lớn nhất' }, correctItemIds: ['frac3'] }
      ],
      explanation: { en: 'Perfect! 1/8 < 4/8 < 7/8!', vi: 'Hoàn hảo! 1/8 < 4/8 < 7/8!' }
    },
    {
      id: 'g3-m2-l7-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which fraction is equivalent to 1/2?', vi: 'Phân số nào tương đương với 1/2?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '2/4', vi: '2/4' } },
        { id: 'b', content: { en: '1/3', vi: '1/3' } },
        { id: 'c', content: { en: '2/3', vi: '2/3' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '2/4 = 1/2 (equivalent fractions)!', vi: '2/4 = 1/2 (phân số tương đương)!' }
    },
    {
      id: 'g3-m2-l7-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Compare: 5/6 and 2/6. Which is greater?', vi: 'So sánh: 5/6 và 2/6. Cái nào lớn hơn?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '5/6', vi: '5/6' } },
        { id: 'b', content: { en: '2/6', vi: '2/6' } },
        { id: 'c', content: { en: 'Equal', vi: 'Bằng nhau' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '5/6 > 2/6!', vi: '5/6 > 2/6!' }
    },
    {
      id: 'g3-m2-l7-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A chocolate bar has 6 pieces. You eat 4 pieces. What fraction did you eat?', vi: 'Một thanh sô-cô-la có 6 miếng. Bạn ăn 4 miếng. Bạn đã ăn phân số nào?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '2/6', vi: '2/6' } },
        { id: 'b', content: { en: '4/6', vi: '4/6' } },
        { id: 'c', content: { en: '6/6', vi: '6/6' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'You ate 4/6 of the chocolate bar!', vi: 'Bạn đã ăn 4/6 thanh sô-cô-la!' }
    },
    {
      id: 'g3-m2-l7-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Review: Match concepts', vi: 'Ôn tập: Ghép khái niệm' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Unit fraction' },
        { id: 'left2', content: 'Numerator' },
        { id: 'left3', content: 'Denominator' },
        { id: 'left4', content: 'Equivalent' }
      ],
      rightItems: [
        { id: 'right1', content: 'Numerator is 1' },
        { id: 'right2', content: 'Top number' },
        { id: 'right3', content: 'Bottom number' },
        { id: 'right4', content: 'Same value' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent review! You remember everything!', vi: 'Ôn tập xuất sắc! Bạn nhớ mọi thứ!' }
    }
  ],
  summary: {
    title: { en: 'Great Review! 📚', vi: 'Ôn tập tuyệt vời! 📚' },
    keyPoints: [
      { en: 'Fractions show parts of a whole', vi: 'Phân số cho thấy phần của tổng thể' },
      { en: 'Unit fractions have numerator = 1', vi: 'Phân số đơn vị có tử số = 1' },
      { en: 'Equivalent fractions have same value!', vi: 'Phân số tương đương có cùng giá trị!' }
    ],
    vocabularyReview: [
      { word: 'REVIEW', translation: 'Ôn tập', example: { en: 'REVIEW all concepts', vi: 'ÔN TẬP tất cả khái niệm' } }
    ]
  }
};

// ============================================================================
// LESSON 8: Module Assessment
// ============================================================================

export const LESSON_G3_M2_L8_CPA: LessonContent = {
  lessonId: 'g3-m2-l8-cpa',
  introduction: {
    title: { en: 'Module 2 Assessment', vi: 'Đánh giá Module 2' },
    content: { en: 'Show what you learned about fractions!', vi: 'Cho thấy những gì bạn đã học về phân số!' }
  },
  exercises: [
    {
      id: 'g3-m2-l8-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A rectangle is divided into 5 equal parts with 3 parts shaded. What fraction is shaded?', vi: 'Một hình chữ nhật chia thành 5 phần bằng nhau với 3 phần được tô. Phân số nào được tô?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '2/5', vi: '2/5' } },
        { id: 'b', content: { en: '3/5', vi: '3/5' } },
        { id: 'c', content: { en: '5/5', vi: '5/5' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '3 out of 5 parts = 3/5!', vi: '3 trong 5 phần = 3/5!' }
    },
    {
      id: 'g3-m2-l8-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which fraction represents "one eighth"?', vi: 'Phân số nào đại diện cho "một phần tám"?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '1/6', vi: '1/6' } },
        { id: 'b', content: { en: '1/8', vi: '1/8' } },
        { id: 'c', content: { en: '1/10', vi: '1/10' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'One eighth = 1/8!', vi: 'Một phần tám = 1/8!' }
    },
    {
      id: 'g3-m2-l8-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'On a number line from 0 to 1 divided into 6 parts, where is 5/6?', vi: 'Trên trục số từ 0 đến 1 chia thành 6 phần, 5/6 ở đâu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'At the 4th mark', vi: 'Ở vạch thứ 4' } },
        { id: 'b', content: { en: 'At the 5th mark', vi: 'Ở vạch thứ 5' } },
        { id: 'c', content: { en: 'At the 6th mark', vi: 'Ở vạch thứ 6' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '5/6 is at the 5th mark!', vi: '5/6 ở vạch thứ 5!' }
    },
    {
      id: 'g3-m2-l8-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match equivalent fractions', vi: 'Ghép phân số tương đương' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'frac1', content: '1/2' },
        { id: 'frac2', content: '2/3' },
        { id: 'frac3', content: '3/4' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '3/6', vi: '3/6' }, correctItemIds: ['frac1'] },
        { id: 'zone2', label: { en: '4/6', vi: '4/6' }, correctItemIds: ['frac2'] },
        { id: 'zone3', label: { en: '6/8', vi: '6/8' }, correctItemIds: ['frac3'] }
      ],
      explanation: { en: 'Perfect! You know equivalent fractions!', vi: 'Hoàn hảo! Bạn biết phân số tương đương!' }
    },
    {
      id: 'g3-m2-l8-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Compare: 7/10 and 3/10. Which is greater?', vi: 'So sánh: 7/10 và 3/10. Cái nào lớn hơn?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '7/10', vi: '7/10' } },
        { id: 'b', content: { en: '3/10', vi: '3/10' } },
        { id: 'c', content: { en: 'Equal', vi: 'Bằng nhau' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '7/10 > 3/10 (larger numerator)!', vi: '7/10 > 3/10 (tử số lớn hơn)!' }
    },
    {
      id: 'g3-m2-l8-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which shows the correct order from smallest to largest: 1/4, 2/4, 3/4?', vi: 'Cái nào cho thấy thứ tự đúng từ nhỏ đến lớn: 1/4, 2/4, 3/4?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Yes, correct order', vi: 'Có, thứ tự đúng' } },
        { id: 'b', content: { en: 'No, wrong order', vi: 'Không, thứ tự sai' } },
        { id: 'c', content: { en: 'All equal', vi: 'Tất cả bằng nhau' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Correct! 1/4 < 2/4 < 3/4!', vi: 'Đúng! 1/4 < 2/4 < 3/4!' }
    },
    {
      id: 'g3-m2-l8-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A garden has 8 sections. Flowers are planted in 5 sections. What fraction of the garden has flowers?', vi: 'Một khu vườn có 8 phần. Hoa được trồng ở 5 phần. Phân số nào của khu vườn có hoa?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '3/8', vi: '3/8' } },
        { id: 'b', content: { en: '5/8', vi: '5/8' } },
        { id: 'c', content: { en: '8/8', vi: '8/8' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '5 out of 8 sections = 5/8 has flowers!', vi: '5 trong 8 phần = 5/8 có hoa!' }
    },
    {
      id: 'g3-m2-l8-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Final Assessment: Match all concepts', vi: 'Đánh giá cuối: Ghép tất cả khái niệm' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '1/3' },
        { id: 'left2', content: '2/6' },
        { id: 'left3', content: '3/4' },
        { id: 'left4', content: '6/8' }
      ],
      rightItems: [
        { id: 'right1', content: 'Unit fraction' },
        { id: 'right2', content: 'Equivalent to 1/3' },
        { id: 'right3', content: 'Three fourths' },
        { id: 'right4', content: 'Equivalent to 3/4' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Outstanding! You mastered fractions!', vi: 'Xuất sắc! Bạn đã thành thạo phân số!' }
    }
  ],
  summary: {
    title: { en: 'Module 2 Complete! 🎉', vi: 'Hoàn thành Module 2! 🎉' },
    keyPoints: [
      { en: 'You understand fractions as parts of a whole', vi: 'Bạn hiểu phân số như phần của tổng thể' },
      { en: 'You can compare and order fractions', vi: 'Bạn có thể so sánh và sắp xếp phân số' },
      { en: 'You know equivalent fractions!', vi: 'Bạn biết phân số tương đương!' }
    ],
    vocabularyReview: [
      { word: 'MASTERY', translation: 'Thành thạo', example: { en: 'You achieved MASTERY!', vi: 'Bạn đã đạt được SỰ THÀNH THẠO!' } }
    ]
  }
};

// ============================================================================
// EXPORT ALL LESSONS
// ============================================================================

export const grade3Module2CPALessons = [
  LESSON_G3_M2_L1_CPA,
  LESSON_G3_M2_L2_CPA,
  LESSON_G3_M2_L3_CPA,
  LESSON_G3_M2_L4_CPA,
  LESSON_G3_M2_L5_CPA,
  LESSON_G3_M2_L6_CPA,
  LESSON_G3_M2_L7_CPA,
  LESSON_G3_M2_L8_CPA
];
