/**
 * Grade 4 - Module 1: Multi-Digit Multiplication
 * CPA-Aligned Lessons with Visual Models
 * 
 * Module Structure: 8 Lessons
 * - Lesson 1: Multiplying by 10, 100, 1000
 * - Lesson 2: Multiplying 2-Digit by 1-Digit Numbers
 * - Lesson 3: Multiplying 3-Digit by 1-Digit Numbers
 * - Lesson 4: Multiplying 2-Digit by 2-Digit Numbers
 * - Lesson 5: Multiplying with Area Models
 * - Lesson 6: Multi-Step Multiplication Problems
 * - Lesson 7: Mid-Module Review
 * - Lesson 8: Module Assessment
 */

import { 
  LessonContent, 
  ExerciseType, 
  DifficultyLevel
} from '../../types/exercise';

// ============================================================================
// LESSON 1: Multiplying by 10, 100, 1000
// ============================================================================

export const LESSON_G4_M1_L1_CPA: LessonContent = {
  lessonId: 'g4-m1-l1-cpa',
  introduction: {
    title: { en: 'Multiplying by 10, 100, 1000', vi: 'Nhân với 10, 100, 1000' },
    content: { en: 'Let\'s learn patterns in multiplication!', vi: 'Hãy học các mẫu trong phép nhân!' }
  },
  exercises: [
    {
      id: 'g4-m1-l1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at base-10 blocks: 5 ones × 10 = 5 tens. What is 5 × 10?', vi: 'Nhìn khối cơ số 10: 5 đơn vị × 10 = 5 chục. 5 × 10 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '15', vi: '15' } },
        { id: 'b', content: { en: '50', vi: '50' } },
        { id: 'c', content: { en: '500', vi: '500' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '5 × 10 = 50 (add one zero)!', vi: '5 × 10 = 50 (thêm một số 0)!' }
    },
    {
      id: 'g4-m1-l1-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Pattern: 3 × 10 = 30. What is 3 × 100?', vi: 'Mẫu: 3 × 10 = 30. 3 × 100 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '30', vi: '30' } },
        { id: 'b', content: { en: '300', vi: '300' } },
        { id: 'c', content: { en: '3000', vi: '3000' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '3 × 100 = 300 (add two zeros)!', vi: '3 × 100 = 300 (thêm hai số 0)!' }
    },
    {
      id: 'g4-m1-l1-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 7 × 1000 = ?', vi: 'Tính: 7 × 1000 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '70', vi: '70' } },
        { id: 'b', content: { en: '700', vi: '700' } },
        { id: 'c', content: { en: '7000', vi: '7000' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: '7 × 1000 = 7000 (add three zeros)!', vi: '7 × 1000 = 7000 (thêm ba số 0)!' }
    },
    {
      id: 'g4-m1-l1-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match multiplications with products', vi: 'Ghép phép nhân với tích' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'prod1', content: '60' },
        { id: 'prod2', content: '600' },
        { id: 'prod3', content: '6000' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '6 × 10', vi: '6 × 10' }, correctItemIds: ['prod1'] },
        { id: 'zone2', label: { en: '6 × 100', vi: '6 × 100' }, correctItemIds: ['prod2'] },
        { id: 'zone3', label: { en: '6 × 1000', vi: '6 × 1000' }, correctItemIds: ['prod3'] }
      ],
      explanation: { en: 'Perfect! You see the pattern!', vi: 'Hoàn hảo! Bạn thấy mẫu!' }
    },
    {
      id: 'g4-m1-l1-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What is the pattern when multiplying by 10?', vi: 'Mẫu là gì khi nhân với 10?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Add one zero', vi: 'Thêm một số 0' } },
        { id: 'b', content: { en: 'Add two zeros', vi: 'Thêm hai số 0' } },
        { id: 'c', content: { en: 'Multiply by 2', vi: 'Nhân với 2' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Multiply by 10: add one zero!', vi: 'Nhân với 10: thêm một số 0!' }
    },
    {
      id: 'g4-m1-l1-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 25 × 10 = ?', vi: 'Tính: 25 × 10 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '35', vi: '35' } },
        { id: 'b', content: { en: '250', vi: '250' } },
        { id: 'c', content: { en: '2500', vi: '2500' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '25 × 10 = 250!', vi: '25 × 10 = 250!' }
    },
    {
      id: 'g4-m1-l1-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A box contains 12 pencils. How many pencils in 100 boxes?', vi: 'Một hộp chứa 12 bút chì. Bao nhiêu bút chì trong 100 hộp?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '120 pencils', vi: '120 bút' } },
        { id: 'b', content: { en: '1200 pencils', vi: '1200 bút' } },
        { id: 'c', content: { en: '12000 pencils', vi: '12000 bút' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '12 × 100 = 1200 pencils!', vi: '12 × 100 = 1200 bút!' }
    },
    {
      id: 'g4-m1-l1-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match multiplications with products', vi: 'Ghép phép nhân với tích' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '8 × 10' },
        { id: 'left2', content: '8 × 100' },
        { id: 'left3', content: '8 × 1000' },
        { id: 'left4', content: '80 × 10' }
      ],
      rightItems: [
        { id: 'right1', content: '80' },
        { id: 'right2', content: '800' },
        { id: 'right3', content: '8000' },
        { id: 'right4', content: '800' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered the pattern!', vi: 'Xuất sắc! Bạn đã thành thạo mẫu!' }
    }
  ],
  summary: {
    title: { en: 'Great Start! ✖️', vi: 'Khởi đầu tuyệt vời! ✖️' },
    keyPoints: [
      { en: 'Multiply by 10: add one zero', vi: 'Nhân với 10: thêm một số 0' },
      { en: 'Multiply by 100: add two zeros', vi: 'Nhân với 100: thêm hai số 0' },
      { en: 'Multiply by 1000: add three zeros!', vi: 'Nhân với 1000: thêm ba số 0!' }
    ],
    vocabularyReview: [
      { word: 'MULTIPLY', translation: 'Nhân', example: { en: 'MULTIPLY by 10', vi: 'NHÂN với 10' } },
      { word: 'PRODUCT', translation: 'Tích', example: { en: 'The PRODUCT is the answer', vi: 'TÍCH là đáp án' } },
      { word: 'PATTERN', translation: 'Mẫu', example: { en: 'See the PATTERN', vi: 'Thấy MẪU' } }
    ]
  }
};

// ============================================================================
// LESSON 2: Multiplying 2-Digit by 1-Digit Numbers
// ============================================================================

export const LESSON_G4_M1_L2_CPA: LessonContent = {
  lessonId: 'g4-m1-l2-cpa',
  introduction: {
    title: { en: 'Multiplying 2-Digit by 1-Digit Numbers', vi: 'Nhân số 2 chữ số với số 1 chữ số' },
    content: { en: 'Let\'s multiply larger numbers!', vi: 'Hãy nhân các số lớn hơn!' }
  },
  exercises: [
    {
      id: 'g4-m1-l2-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at area model: 23 × 2 = (20 × 2) + (3 × 2). What is the product?', vi: 'Nhìn mô hình diện tích: 23 × 2 = (20 × 2) + (3 × 2). Tích là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '40', vi: '40' } },
        { id: 'b', content: { en: '46', vi: '46' } },
        { id: 'c', content: { en: '50', vi: '50' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '40 + 6 = 46!', vi: '40 + 6 = 46!' }
    },
    {
      id: 'g4-m1-l2-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Using partial products: 34 × 3 = (30 × 3) + (4 × 3) = 90 + 12 = ?', vi: 'Dùng tích từng phần: 34 × 3 = (30 × 3) + (4 × 3) = 90 + 12 = ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '92', vi: '92' } },
        { id: 'b', content: { en: '102', vi: '102' } },
        { id: 'c', content: { en: '112', vi: '112' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '90 + 12 = 102!', vi: '90 + 12 = 102!' }
    },
    {
      id: 'g4-m1-l2-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 45 × 4 = ?', vi: 'Tính: 45 × 4 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '160', vi: '160' } },
        { id: 'b', content: { en: '180', vi: '180' } },
        { id: 'c', content: { en: '200', vi: '200' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '45 × 4 = 180!', vi: '45 × 4 = 180!' }
    },
    {
      id: 'g4-m1-l2-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match multiplications with products', vi: 'Ghép phép nhân với tích' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'prod1', content: '84' },
        { id: 'prod2', content: '126' },
        { id: 'prod3', content: '168' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '21 × 4', vi: '21 × 4' }, correctItemIds: ['prod1'] },
        { id: 'zone2', label: { en: '21 × 6', vi: '21 × 6' }, correctItemIds: ['prod2'] },
        { id: 'zone3', label: { en: '21 × 8', vi: '21 × 8' }, correctItemIds: ['prod3'] }
      ],
      explanation: { en: 'Perfect! You can multiply 2-digit numbers!', vi: 'Hoàn hảo! Bạn có thể nhân số 2 chữ số!' }
    },
    {
      id: 'g4-m1-l2-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What is 67 × 5?', vi: '67 × 5 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '325', vi: '325' } },
        { id: 'b', content: { en: '335', vi: '335' } },
        { id: 'c', content: { en: '345', vi: '345' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '67 × 5 = 335!', vi: '67 × 5 = 335!' }
    },
    {
      id: 'g4-m1-l2-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 89 × 7 = ?', vi: 'Tính: 89 × 7 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '613', vi: '613' } },
        { id: 'b', content: { en: '623', vi: '623' } },
        { id: 'c', content: { en: '633', vi: '633' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '89 × 7 = 623!', vi: '89 × 7 = 623!' }
    },
    {
      id: 'g4-m1-l2-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A box contains 36 cookies. How many cookies in 8 boxes?', vi: 'Một hộp chứa 36 bánh quy. Bao nhiêu bánh trong 8 hộp?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '268 cookies', vi: '268 bánh' } },
        { id: 'b', content: { en: '288 cookies', vi: '288 bánh' } },
        { id: 'c', content: { en: '308 cookies', vi: '308 bánh' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '36 × 8 = 288 cookies!', vi: '36 × 8 = 288 bánh!' }
    },
    {
      id: 'g4-m1-l2-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match multiplications with products', vi: 'Ghép phép nhân với tích' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '52 × 3' },
        { id: 'left2', content: '64 × 4' },
        { id: 'left3', content: '73 × 6' },
        { id: 'left4', content: '85 × 9' }
      ],
      rightItems: [
        { id: 'right1', content: '156' },
        { id: 'right2', content: '256' },
        { id: 'right3', content: '438' },
        { id: 'right4', content: '765' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered 2-digit multiplication!', vi: 'Xuất sắc! Bạn đã thành thạo nhân 2 chữ số!' }
    }
  ],
  summary: {
    title: { en: 'Well Done! 🔢', vi: 'Làm tốt lắm! 🔢' },
    keyPoints: [
      { en: 'Break into tens and ones', vi: 'Chia thành chục và đơn vị' },
      { en: 'Multiply each part separately', vi: 'Nhân từng phần riêng' },
      { en: 'Add the partial products!', vi: 'Cộng các tích từng phần!' }
    ],
    vocabularyReview: [
      { word: 'PARTIAL PRODUCTS', translation: 'Tích từng phần', example: { en: 'Use PARTIAL PRODUCTS', vi: 'Dùng TÍCH TỪNG PHẦN' } }
    ]
  }
};

// ============================================================================
// LESSON 3: Multiplying 3-Digit by 1-Digit Numbers
// ============================================================================

export const LESSON_G4_M1_L3_CPA: LessonContent = {
  lessonId: 'g4-m1-l3-cpa',
  introduction: {
    title: { en: 'Multiplying 3-Digit by 1-Digit Numbers', vi: 'Nhân số 3 chữ số với số 1 chữ số' },
    content: { en: 'Let\'s multiply even larger numbers!', vi: 'Hãy nhân các số còn lớn hơn!' }
  },
  exercises: [
    {
      id: 'g4-m1-l3-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at base-10 blocks: 123 × 2 = (100 × 2) + (20 × 2) + (3 × 2). What is the product?', vi: 'Nhìn khối cơ số 10: 123 × 2 = (100 × 2) + (20 × 2) + (3 × 2). Tích là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '226', vi: '226' } },
        { id: 'b', content: { en: '246', vi: '246' } },
        { id: 'c', content: { en: '266', vi: '266' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '200 + 40 + 6 = 246!', vi: '200 + 40 + 6 = 246!' }
    },
    {
      id: 'g4-m1-l3-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Using partial products: 234 × 3 = (200 × 3) + (30 × 3) + (4 × 3) = 600 + 90 + 12 = ?', vi: 'Dùng tích từng phần: 234 × 3 = (200 × 3) + (30 × 3) + (4 × 3) = 600 + 90 + 12 = ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '692', vi: '692' } },
        { id: 'b', content: { en: '702', vi: '702' } },
        { id: 'c', content: { en: '712', vi: '712' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '600 + 90 + 12 = 702!', vi: '600 + 90 + 12 = 702!' }
    },
    {
      id: 'g4-m1-l3-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 345 × 4 = ?', vi: 'Tính: 345 × 4 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '1360', vi: '1360' } },
        { id: 'b', content: { en: '1380', vi: '1380' } },
        { id: 'c', content: { en: '1400', vi: '1400' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '345 × 4 = 1380!', vi: '345 × 4 = 1380!' }
    },
    {
      id: 'g4-m1-l3-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match multiplications with products', vi: 'Ghép phép nhân với tích' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'prod1', content: '642' },
        { id: 'prod2', content: '963' },
        { id: 'prod3', content: '1284' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '214 × 3', vi: '214 × 3' }, correctItemIds: ['prod1'] },
        { id: 'zone2', label: { en: '321 × 3', vi: '321 × 3' }, correctItemIds: ['prod2'] },
        { id: 'zone3', label: { en: '321 × 4', vi: '321 × 4' }, correctItemIds: ['prod3'] }
      ],
      explanation: { en: 'Perfect! You can multiply 3-digit numbers!', vi: 'Hoàn hảo! Bạn có thể nhân số 3 chữ số!' }
    },
    {
      id: 'g4-m1-l3-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What is 456 × 5?', vi: '456 × 5 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '2260', vi: '2260' } },
        { id: 'b', content: { en: '2280', vi: '2280' } },
        { id: 'c', content: { en: '2300', vi: '2300' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '456 × 5 = 2280!', vi: '456 × 5 = 2280!' }
    },
    {
      id: 'g4-m1-l3-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 678 × 7 = ?', vi: 'Tính: 678 × 7 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '4726', vi: '4726' } },
        { id: 'b', content: { en: '4746', vi: '4746' } },
        { id: 'c', content: { en: '4766', vi: '4766' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '678 × 7 = 4746!', vi: '678 × 7 = 4746!' }
    },
    {
      id: 'g4-m1-l3-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A school has 248 students. Each student needs 6 books. How many books total?', vi: 'Một trường có 248 học sinh. Mỗi học sinh cần 6 sách. Tổng cộng bao nhiêu sách?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '1468 books', vi: '1468 sách' } },
        { id: 'b', content: { en: '1488 books', vi: '1488 sách' } },
        { id: 'c', content: { en: '1508 books', vi: '1508 sách' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '248 × 6 = 1488 books!', vi: '248 × 6 = 1488 sách!' }
    },
    {
      id: 'g4-m1-l3-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match multiplications with products', vi: 'Ghép phép nhân với tích' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '152 × 4' },
        { id: 'left2', content: '263 × 5' },
        { id: 'left3', content: '374 × 6' },
        { id: 'left4', content: '485 × 8' }
      ],
      rightItems: [
        { id: 'right1', content: '608' },
        { id: 'right2', content: '1315' },
        { id: 'right3', content: '2244' },
        { id: 'right4', content: '3880' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered 3-digit multiplication!', vi: 'Xuất sắc! Bạn đã thành thạo nhân 3 chữ số!' }
    }
  ],
  summary: {
    title: { en: 'Amazing Progress! 🎯', vi: 'Tiến bộ tuyệt vời! 🎯' },
    keyPoints: [
      { en: 'Break into hundreds, tens, and ones', vi: 'Chia thành trăm, chục và đơn vị' },
      { en: 'Multiply each part separately', vi: 'Nhân từng phần riêng' },
      { en: 'Add all partial products!', vi: 'Cộng tất cả tích từng phần!' }
    ],
    vocabularyReview: [
      { word: 'HUNDREDS', translation: 'Trăm', example: { en: 'Break into HUNDREDS', vi: 'Chia thành TRĂM' } },
      { word: 'REGROUP', translation: 'Nhóm lại', example: { en: 'REGROUP when needed', vi: 'NHÓM LẠI khi cần' } }
    ]
  }
};

// ============================================================================
// LESSON 4: Multiplying 2-Digit by 2-Digit Numbers
// ============================================================================

export const LESSON_G4_M1_L4_CPA: LessonContent = {
  lessonId: 'g4-m1-l4-cpa',
  introduction: {
    title: { en: 'Multiplying 2-Digit by 2-Digit Numbers', vi: 'Nhân số 2 chữ số với số 2 chữ số' },
    content: { en: 'Let\'s multiply two 2-digit numbers together!', vi: 'Hãy nhân hai số 2 chữ số với nhau!' }
  },
  exercises: [
    {
      id: 'g4-m1-l4-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at area model: 12 × 13 = (10 × 10) + (10 × 3) + (2 × 10) + (2 × 3). What is the product?', vi: 'Nhìn mô hình diện tích: 12 × 13 = (10 × 10) + (10 × 3) + (2 × 10) + (2 × 3). Tích là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '146', vi: '146' } },
        { id: 'b', content: { en: '156', vi: '156' } },
        { id: 'c', content: { en: '166', vi: '166' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '100 + 30 + 20 + 6 = 156!', vi: '100 + 30 + 20 + 6 = 156!' }
    },
    {
      id: 'g4-m1-l4-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Using partial products: 23 × 14 = (20 × 10) + (20 × 4) + (3 × 10) + (3 × 4) = 200 + 80 + 30 + 12 = ?', vi: 'Dùng tích từng phần: 23 × 14 = (20 × 10) + (20 × 4) + (3 × 10) + (3 × 4) = 200 + 80 + 30 + 12 = ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '312', vi: '312' } },
        { id: 'b', content: { en: '322', vi: '322' } },
        { id: 'c', content: { en: '332', vi: '332' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '200 + 80 + 30 + 12 = 322!', vi: '200 + 80 + 30 + 12 = 322!' }
    },
    {
      id: 'g4-m1-l4-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 34 × 25 = ?', vi: 'Tính: 34 × 25 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '830', vi: '830' } },
        { id: 'b', content: { en: '850', vi: '850' } },
        { id: 'c', content: { en: '870', vi: '870' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '34 × 25 = 850!', vi: '34 × 25 = 850!' }
    },
    {
      id: 'g4-m1-l4-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match multiplications with products', vi: 'Ghép phép nhân với tích' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'prod1', content: '420' },
        { id: 'prod2', content: '630' },
        { id: 'prod3', content: '840' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '21 × 20', vi: '21 × 20' }, correctItemIds: ['prod1'] },
        { id: 'zone2', label: { en: '21 × 30', vi: '21 × 30' }, correctItemIds: ['prod2'] },
        { id: 'zone3', label: { en: '21 × 40', vi: '21 × 40' }, correctItemIds: ['prod3'] }
      ],
      explanation: { en: 'Perfect! You see the pattern!', vi: 'Hoàn hảo! Bạn thấy mẫu!' }
    },
    {
      id: 'g4-m1-l4-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What is 45 × 32?', vi: '45 × 32 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '1420', vi: '1420' } },
        { id: 'b', content: { en: '1440', vi: '1440' } },
        { id: 'c', content: { en: '1460', vi: '1460' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '45 × 32 = 1440!', vi: '45 × 32 = 1440!' }
    },
    {
      id: 'g4-m1-l4-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 67 × 48 = ?', vi: 'Tính: 67 × 48 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '3196', vi: '3196' } },
        { id: 'b', content: { en: '3216', vi: '3216' } },
        { id: 'c', content: { en: '3236', vi: '3236' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '67 × 48 = 3216!', vi: '67 × 48 = 3216!' }
    },
    {
      id: 'g4-m1-l4-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A theater has 36 rows with 24 seats in each row. How many seats total?', vi: 'Một rạp có 36 hàng với 24 ghế mỗi hàng. Tổng cộng bao nhiêu ghế?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '844 seats', vi: '844 ghế' } },
        { id: 'b', content: { en: '864 seats', vi: '864 ghế' } },
        { id: 'c', content: { en: '884 seats', vi: '884 ghế' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '36 × 24 = 864 seats!', vi: '36 × 24 = 864 ghế!' }
    },
    {
      id: 'g4-m1-l4-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match multiplications with products', vi: 'Ghép phép nhân với tích' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '28 × 15' },
        { id: 'left2', content: '39 × 26' },
        { id: 'left3', content: '54 × 37' },
        { id: 'left4', content: '76 × 49' }
      ],
      rightItems: [
        { id: 'right1', content: '420' },
        { id: 'right2', content: '1014' },
        { id: 'right3', content: '1998' },
        { id: 'right4', content: '3724' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered 2-digit by 2-digit multiplication!', vi: 'Xuất sắc! Bạn đã thành thạo nhân 2 chữ số với 2 chữ số!' }
    }
  ],
  summary: {
    title: { en: 'Fantastic Work! 🌟', vi: 'Làm việc tuyệt vời! 🌟' },
    keyPoints: [
      { en: 'Break both numbers into tens and ones', vi: 'Chia cả hai số thành chục và đơn vị' },
      { en: 'Multiply all four parts', vi: 'Nhân cả bốn phần' },
      { en: 'Add all partial products together!', vi: 'Cộng tất cả tích từng phần lại!' }
    ],
    vocabularyReview: [
      { word: 'AREA MODEL', translation: 'Mô hình diện tích', example: { en: 'Use AREA MODEL', vi: 'Dùng MÔ HÌNH DIỆN TÍCH' } },
      { word: 'DISTRIBUTE', translation: 'Phân phối', example: { en: 'DISTRIBUTE multiplication', vi: 'PHÂN PHỐI phép nhân' } }
    ]
  }
};

// ============================================================================
// LESSON 5: Multiplying with Area Models
// ============================================================================

export const LESSON_G4_M1_L5_CPA: LessonContent = {
  lessonId: 'g4-m1-l5-cpa',
  introduction: {
    title: { en: 'Multiplying with Area Models', vi: 'Nhân với mô hình diện tích' },
    content: { en: 'Let\'s visualize multiplication with area models!', vi: 'Hãy hình dung phép nhân với mô hình diện tích!' }
  },
  exercises: [
    {
      id: 'g4-m1-l5-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at area model divided into 4 parts for 15 × 12. Which parts do we multiply?', vi: 'Nhìn mô hình diện tích chia thành 4 phần cho 15 × 12. Chúng ta nhân phần nào?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '(10×10), (10×2), (5×10), (5×2)', vi: '(10×10), (10×2), (5×10), (5×2)' } },
        { id: 'b', content: { en: '(15×10), (15×2)', vi: '(15×10), (15×2)' } },
        { id: 'c', content: { en: '(10×12), (5×12)', vi: '(10×12), (5×12)' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Break both numbers into parts!', vi: 'Chia cả hai số thành phần!' }
    },
    {
      id: 'g4-m1-l5-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Using area model: 18 × 14 = (10×10) + (10×4) + (8×10) + (8×4) = 100 + 40 + 80 + 32 = ?', vi: 'Dùng mô hình diện tích: 18 × 14 = (10×10) + (10×4) + (8×10) + (8×4) = 100 + 40 + 80 + 32 = ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '242', vi: '242' } },
        { id: 'b', content: { en: '252', vi: '252' } },
        { id: 'c', content: { en: '262', vi: '262' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '100 + 40 + 80 + 32 = 252!', vi: '100 + 40 + 80 + 32 = 252!' }
    },
    {
      id: 'g4-m1-l5-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Draw area model for 27 × 16. What is the product?', vi: 'Vẽ mô hình diện tích cho 27 × 16. Tích là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '412', vi: '412' } },
        { id: 'b', content: { en: '432', vi: '432' } },
        { id: 'c', content: { en: '452', vi: '452' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '27 × 16 = 432!', vi: '27 × 16 = 432!' }
    },
    {
      id: 'g4-m1-l5-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match area model parts for 35 × 24', vi: 'Ghép các phần mô hình diện tích cho 35 × 24' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'prod1', content: '600' },
        { id: 'prod2', content: '120' },
        { id: 'prod3', content: '100' },
        { id: 'prod4', content: '20' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '30 × 20', vi: '30 × 20' }, correctItemIds: ['prod1'] },
        { id: 'zone2', label: { en: '30 × 4', vi: '30 × 4' }, correctItemIds: ['prod2'] },
        { id: 'zone3', label: { en: '5 × 20', vi: '5 × 20' }, correctItemIds: ['prod3'] },
        { id: 'zone4', label: { en: '5 × 4', vi: '5 × 4' }, correctItemIds: ['prod4'] }
      ],
      explanation: { en: 'Perfect! 600 + 120 + 100 + 20 = 840!', vi: 'Hoàn hảo! 600 + 120 + 100 + 20 = 840!' }
    },
    {
      id: 'g4-m1-l5-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Using area model, what is 43 × 28?', vi: 'Dùng mô hình diện tích, 43 × 28 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '1184', vi: '1184' } },
        { id: 'b', content: { en: '1204', vi: '1204' } },
        { id: 'c', content: { en: '1224', vi: '1224' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '43 × 28 = 1204!', vi: '43 × 28 = 1204!' }
    },
    {
      id: 'g4-m1-l5-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate using area model: 56 × 37 = ?', vi: 'Tính dùng mô hình diện tích: 56 × 37 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '2052', vi: '2052' } },
        { id: 'b', content: { en: '2072', vi: '2072' } },
        { id: 'c', content: { en: '2092', vi: '2092' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '56 × 37 = 2072!', vi: '56 × 37 = 2072!' }
    },
    {
      id: 'g4-m1-l5-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A garden is 48 meters long and 35 meters wide. What is the area?', vi: 'Một khu vườn dài 48 mét và rộng 35 mét. Diện tích là bao nhiêu?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '1660 square meters', vi: '1660 mét vuông' } },
        { id: 'b', content: { en: '1680 square meters', vi: '1680 mét vuông' } },
        { id: 'c', content: { en: '1700 square meters', vi: '1700 mét vuông' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '48 × 35 = 1680 square meters!', vi: '48 × 35 = 1680 mét vuông!' }
    },
    {
      id: 'g4-m1-l5-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match area model multiplications with products', vi: 'Ghép phép nhân mô hình diện tích với tích' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '32 × 25' },
        { id: 'left2', content: '47 × 34' },
        { id: 'left3', content: '63 × 42' },
        { id: 'left4', content: '85 × 56' }
      ],
      rightItems: [
        { id: 'right1', content: '800' },
        { id: 'right2', content: '1598' },
        { id: 'right3', content: '2646' },
        { id: 'right4', content: '4760' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered area models!', vi: 'Xuất sắc! Bạn đã thành thạo mô hình diện tích!' }
    }
  ],
  summary: {
    title: { en: 'Outstanding! 📐', vi: 'Xuất sắc! 📐' },
    keyPoints: [
      { en: 'Area models show multiplication visually', vi: 'Mô hình diện tích hiển thị phép nhân trực quan' },
      { en: 'Break into 4 parts for 2-digit × 2-digit', vi: 'Chia thành 4 phần cho 2 chữ số × 2 chữ số' },
      { en: 'Add all parts to find the product!', vi: 'Cộng tất cả phần để tìm tích!' }
    ],
    vocabularyReview: [
      { word: 'AREA', translation: 'Diện tích', example: { en: 'Find the AREA', vi: 'Tìm DIỆN TÍCH' } },
      { word: 'VISUALIZE', translation: 'Hình dung', example: { en: 'VISUALIZE the problem', vi: 'HÌNH DUNG bài toán' } }
    ]
  }
};

// ============================================================================
// LESSON 6: Multi-Step Multiplication Problems
// ============================================================================

export const LESSON_G4_M1_L6_CPA: LessonContent = {
  lessonId: 'g4-m1-l6-cpa',
  introduction: {
    title: { en: 'Multi-Step Multiplication Problems', vi: 'Bài toán nhân nhiều bước' },
    content: { en: 'Let\'s solve real-world problems with multiplication!', vi: 'Hãy giải các bài toán thực tế với phép nhân!' }
  },
  exercises: [
    {
      id: 'g4-m1-l6-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at the problem: A box has 12 apples. There are 5 boxes. How many apples total?', vi: 'Nhìn bài toán: Một hộp có 12 táo. Có 5 hộp. Tổng cộng bao nhiêu táo?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '50 apples', vi: '50 táo' } },
        { id: 'b', content: { en: '60 apples', vi: '60 táo' } },
        { id: 'c', content: { en: '70 apples', vi: '70 táo' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '12 × 5 = 60 apples!', vi: '12 × 5 = 60 táo!' }
    },
    {
      id: 'g4-m1-l6-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A store has 8 shelves. Each shelf has 15 books. How many books total?', vi: 'Một cửa hàng có 8 kệ. Mỗi kệ có 15 sách. Tổng cộng bao nhiêu sách?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '110 books', vi: '110 sách' } },
        { id: 'b', content: { en: '120 books', vi: '120 sách' } },
        { id: 'c', content: { en: '130 books', vi: '130 sách' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '8 × 15 = 120 books!', vi: '8 × 15 = 120 sách!' }
    },
    {
      id: 'g4-m1-l6-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A school has 24 classrooms. Each classroom has 28 students. How many students total?', vi: 'Một trường có 24 lớp học. Mỗi lớp có 28 học sinh. Tổng cộng bao nhiêu học sinh?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '652 students', vi: '652 học sinh' } },
        { id: 'b', content: { en: '672 students', vi: '672 học sinh' } },
        { id: 'c', content: { en: '692 students', vi: '692 học sinh' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '24 × 28 = 672 students!', vi: '24 × 28 = 672 học sinh!' }
    },
    {
      id: 'g4-m1-l6-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match word problems with operations', vi: 'Ghép bài toán với phép tính' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'op1', content: '15 × 6' },
        { id: 'op2', content: '23 × 12' },
        { id: 'op3', content: '45 × 8' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '15 bags, 6 candies each', vi: '15 túi, mỗi túi 6 kẹo' }, correctItemIds: ['op1'] },
        { id: 'zone2', label: { en: '23 boxes, 12 toys each', vi: '23 hộp, mỗi hộp 12 đồ chơi' }, correctItemIds: ['op2'] },
        { id: 'zone3', label: { en: '45 rows, 8 chairs each', vi: '45 hàng, mỗi hàng 8 ghế' }, correctItemIds: ['op3'] }
      ],
      explanation: { en: 'Perfect! You identified the operations!', vi: 'Hoàn hảo! Bạn đã xác định các phép tính!' }
    },
    {
      id: 'g4-m1-l6-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A factory makes 125 toys per day. How many toys in 7 days?', vi: 'Một nhà máy làm 125 đồ chơi mỗi ngày. Bao nhiêu đồ chơi trong 7 ngày?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '855 toys', vi: '855 đồ chơi' } },
        { id: 'b', content: { en: '875 toys', vi: '875 đồ chơi' } },
        { id: 'c', content: { en: '895 toys', vi: '895 đồ chơi' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '125 × 7 = 875 toys!', vi: '125 × 7 = 875 đồ chơi!' }
    },
    {
      id: 'g4-m1-l6-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A parking lot has 36 rows with 45 spaces in each row. How many parking spaces total?', vi: 'Một bãi đỗ xe có 36 hàng với 45 chỗ mỗi hàng. Tổng cộng bao nhiêu chỗ đỗ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '1600 spaces', vi: '1600 chỗ' } },
        { id: 'b', content: { en: '1620 spaces', vi: '1620 chỗ' } },
        { id: 'c', content: { en: '1640 spaces', vi: '1640 chỗ' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '36 × 45 = 1620 spaces!', vi: '36 × 45 = 1620 chỗ!' }
    },
    {
      id: 'g4-m1-l6-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A bakery makes 248 cookies per hour. They work 8 hours. Then they pack cookies in boxes of 12. How many cookies do they make in 8 hours?', vi: 'Một tiệm bánh làm 248 bánh quy mỗi giờ. Họ làm việc 8 giờ. Sau đó họ đóng gói bánh vào hộp 12 cái. Họ làm bao nhiêu bánh trong 8 giờ?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '1964 cookies', vi: '1964 bánh' } },
        { id: 'b', content: { en: '1984 cookies', vi: '1984 bánh' } },
        { id: 'c', content: { en: '2004 cookies', vi: '2004 bánh' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '248 × 8 = 1984 cookies!', vi: '248 × 8 = 1984 bánh!' }
    },
    {
      id: 'g4-m1-l6-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match word problems with answers', vi: 'Ghép bài toán với đáp án' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '18 boxes × 25 items' },
        { id: 'left2', content: '34 bags × 16 marbles' },
        { id: 'left3', content: '52 crates × 38 bottles' },
        { id: 'left4', content: '67 trucks × 45 packages' }
      ],
      rightItems: [
        { id: 'right1', content: '450' },
        { id: 'right2', content: '544' },
        { id: 'right3', content: '1976' },
        { id: 'right4', content: '3015' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You solved multi-step problems!', vi: 'Xuất sắc! Bạn đã giải bài toán nhiều bước!' }
    }
  ],
  summary: {
    title: { en: 'Problem Solver! 🧩', vi: 'Người giải bài toán! 🧩' },
    keyPoints: [
      { en: 'Read the problem carefully', vi: 'Đọc bài toán cẩn thận' },
      { en: 'Identify what to multiply', vi: 'Xác định cái gì cần nhân' },
      { en: 'Solve step by step!', vi: 'Giải từng bước!' }
    ],
    vocabularyReview: [
      { word: 'TOTAL', translation: 'Tổng cộng', example: { en: 'Find the TOTAL', vi: 'Tìm TỔNG CỘNG' } },
      { word: 'EACH', translation: 'Mỗi', example: { en: 'How many EACH?', vi: 'Bao nhiêu MỖI?' } },
      { word: 'PER', translation: 'Mỗi', example: { en: 'Items PER box', vi: 'Vật phẩm MỖI hộp' } }
    ]
  }
};

// ============================================================================
// LESSON 7: Mid-Module Review
// ============================================================================

export const LESSON_G4_M1_L7_CPA: LessonContent = {
  lessonId: 'g4-m1-l7-cpa',
  introduction: {
    title: { en: 'Mid-Module Review', vi: 'Ôn tập giữa module' },
    content: { en: 'Let\'s review what we\'ve learned!', vi: 'Hãy ôn tập những gì chúng ta đã học!' }
  },
  exercises: [
    {
      id: 'g4-m1-l7-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: What is 9 × 100?', vi: 'Ôn tập: 9 × 100 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '90', vi: '90' } },
        { id: 'b', content: { en: '900', vi: '900' } },
        { id: 'c', content: { en: '9000', vi: '9000' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '9 × 100 = 900!', vi: '9 × 100 = 900!' }
    },
    {
      id: 'g4-m1-l7-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: Calculate 56 × 4 = ?', vi: 'Ôn tập: Tính 56 × 4 = ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '214', vi: '214' } },
        { id: 'b', content: { en: '224', vi: '224' } },
        { id: 'c', content: { en: '234', vi: '234' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '56 × 4 = 224!', vi: '56 × 4 = 224!' }
    },
    {
      id: 'g4-m1-l7-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: What is 234 × 5?', vi: 'Ôn tập: 234 × 5 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '1150', vi: '1150' } },
        { id: 'b', content: { en: '1170', vi: '1170' } },
        { id: 'c', content: { en: '1190', vi: '1190' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '234 × 5 = 1170!', vi: '234 × 5 = 1170!' }
    },
    {
      id: 'g4-m1-l7-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Review: Match multiplications with products', vi: 'Ôn tập: Ghép phép nhân với tích' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'prod1', content: '360' },
        { id: 'prod2', content: '720' },
        { id: 'prod3', content: '1080' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '18 × 20', vi: '18 × 20' }, correctItemIds: ['prod1'] },
        { id: 'zone2', label: { en: '24 × 30', vi: '24 × 30' }, correctItemIds: ['prod2'] },
        { id: 'zone3', label: { en: '36 × 30', vi: '36 × 30' }, correctItemIds: ['prod3'] }
      ],
      explanation: { en: 'Great review!', vi: 'Ôn tập tuyệt vời!' }
    },
    {
      id: 'g4-m1-l7-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: Calculate 42 × 35 = ?', vi: 'Ôn tập: Tính 42 × 35 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '1450', vi: '1450' } },
        { id: 'b', content: { en: '1470', vi: '1470' } },
        { id: 'c', content: { en: '1490', vi: '1490' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '42 × 35 = 1470!', vi: '42 × 35 = 1470!' }
    },
    {
      id: 'g4-m1-l7-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: Using area model, what is 58 × 46?', vi: 'Ôn tập: Dùng mô hình diện tích, 58 × 46 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '2648', vi: '2648' } },
        { id: 'b', content: { en: '2668', vi: '2668' } },
        { id: 'c', content: { en: '2688', vi: '2688' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '58 × 46 = 2668!', vi: '58 × 46 = 2668!' }
    },
    {
      id: 'g4-m1-l7-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: A library has 48 shelves with 65 books on each shelf. How many books total?', vi: 'Ôn tập: Một thư viện có 48 kệ với 65 sách trên mỗi kệ. Tổng cộng bao nhiêu sách?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '3100 books', vi: '3100 sách' } },
        { id: 'b', content: { en: '3120 books', vi: '3120 sách' } },
        { id: 'c', content: { en: '3140 books', vi: '3140 sách' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '48 × 65 = 3120 books!', vi: '48 × 65 = 3120 sách!' }
    },
    {
      id: 'g4-m1-l7-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Review: Match all types of multiplication', vi: 'Ôn tập: Ghép tất cả loại phép nhân' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '15 × 10' },
        { id: 'left2', content: '78 × 6' },
        { id: 'left3', content: '345 × 4' },
        { id: 'left4', content: '64 × 52' }
      ],
      rightItems: [
        { id: 'right1', content: '150' },
        { id: 'right2', content: '468' },
        { id: 'right3', content: '1380' },
        { id: 'right4', content: '3328' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent review! You\'re ready for the assessment!', vi: 'Ôn tập xuất sắc! Bạn đã sẵn sàng cho bài kiểm tra!' }
    }
  ],
  summary: {
    title: { en: 'Review Complete! 📚', vi: 'Hoàn thành ôn tập! 📚' },
    keyPoints: [
      { en: 'Reviewed multiplying by 10, 100, 1000', vi: 'Đã ôn nhân với 10, 100, 1000' },
      { en: 'Reviewed 2-digit and 3-digit multiplication', vi: 'Đã ôn nhân 2 và 3 chữ số' },
      { en: 'Reviewed area models and word problems!', vi: 'Đã ôn mô hình diện tích và bài toán!' }
    ],
    vocabularyReview: [
      { word: 'REVIEW', translation: 'Ôn tập', example: { en: 'REVIEW all concepts', vi: 'ÔN TẬP tất cả khái niệm' } }
    ]
  }
};

// ============================================================================
// LESSON 8: Module Assessment
// ============================================================================

export const LESSON_G4_M1_L8_CPA: LessonContent = {
  lessonId: 'g4-m1-l8-cpa',
  introduction: {
    title: { en: 'Module Assessment', vi: 'Bài kiểm tra module' },
    content: { en: 'Show what you\'ve learned about multiplication!', vi: 'Cho thấy những gì bạn đã học về phép nhân!' }
  },
  exercises: [
    {
      id: 'g4-m1-l8-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: What is 14 × 1000?', vi: 'Kiểm tra: 14 × 1000 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '1400', vi: '1400' } },
        { id: 'b', content: { en: '14000', vi: '14000' } },
        { id: 'c', content: { en: '140000', vi: '140000' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '14 × 1000 = 14000!', vi: '14 × 1000 = 14000!' }
    },
    {
      id: 'g4-m1-l8-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: Calculate 73 × 8 = ?', vi: 'Kiểm tra: Tính 73 × 8 = ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '574', vi: '574' } },
        { id: 'b', content: { en: '584', vi: '584' } },
        { id: 'c', content: { en: '594', vi: '594' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '73 × 8 = 584!', vi: '73 × 8 = 584!' }
    },
    {
      id: 'g4-m1-l8-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: What is 456 × 7?', vi: 'Kiểm tra: 456 × 7 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '3172', vi: '3172' } },
        { id: 'b', content: { en: '3192', vi: '3192' } },
        { id: 'c', content: { en: '3212', vi: '3212' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '456 × 7 = 3192!', vi: '456 × 7 = 3192!' }
    },
    {
      id: 'g4-m1-l8-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Assessment: Match multiplications with products', vi: 'Kiểm tra: Ghép phép nhân với tích' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'prod1', content: '672' },
        { id: 'prod2', content: '1344' },
        { id: 'prod3', content: '2016' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '28 × 24', vi: '28 × 24' }, correctItemIds: ['prod1'] },
        { id: 'zone2', label: { en: '28 × 48', vi: '28 × 48' }, correctItemIds: ['prod2'] },
        { id: 'zone3', label: { en: '42 × 48', vi: '42 × 48' }, correctItemIds: ['prod3'] }
      ],
      explanation: { en: 'Excellent work!', vi: 'Làm việc xuất sắc!' }
    },
    {
      id: 'g4-m1-l8-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: Calculate 65 × 43 = ?', vi: 'Kiểm tra: Tính 65 × 43 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '2775', vi: '2775' } },
        { id: 'b', content: { en: '2795', vi: '2795' } },
        { id: 'c', content: { en: '2815', vi: '2815' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '65 × 43 = 2795!', vi: '65 × 43 = 2795!' }
    },
    {
      id: 'g4-m1-l8-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: Using area model, what is 74 × 56?', vi: 'Kiểm tra: Dùng mô hình diện tích, 74 × 56 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '4124', vi: '4124' } },
        { id: 'b', content: { en: '4144', vi: '4144' } },
        { id: 'c', content: { en: '4164', vi: '4164' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '74 × 56 = 4144!', vi: '74 × 56 = 4144!' }
    },
    {
      id: 'g4-m1-l8-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: A concert hall has 87 rows with 64 seats in each row. How many seats total?', vi: 'Kiểm tra: Một phòng hòa nhạc có 87 hàng với 64 ghế mỗi hàng. Tổng cộng bao nhiêu ghế?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '5548 seats', vi: '5548 ghế' } },
        { id: 'b', content: { en: '5568 seats', vi: '5568 ghế' } },
        { id: 'c', content: { en: '5588 seats', vi: '5588 ghế' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '87 × 64 = 5568 seats!', vi: '87 × 64 = 5568 ghế!' }
    },
    {
      id: 'g4-m1-l8-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Assessment: Match complex multiplications with products', vi: 'Kiểm tra: Ghép phép nhân phức tạp với tích' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '125 × 8' },
        { id: 'left2', content: '234 × 9' },
        { id: 'left3', content: '56 × 78' },
        { id: 'left4', content: '93 × 85' }
      ],
      rightItems: [
        { id: 'right1', content: '1000' },
        { id: 'right2', content: '2106' },
        { id: 'right3', content: '4368' },
        { id: 'right4', content: '7905' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Outstanding! You mastered Module 1!', vi: 'Xuất sắc! Bạn đã thành thạo Module 1!' }
    }
  ],
  summary: {
    title: { en: 'Module 1 Complete! 🏆', vi: 'Hoàn thành Module 1! 🏆' },
    keyPoints: [
      { en: 'Mastered multiplying by 10, 100, 1000', vi: 'Đã thành thạo nhân với 10, 100, 1000' },
      { en: 'Mastered multi-digit multiplication', vi: 'Đã thành thạo nhân nhiều chữ số' },
      { en: 'Ready for Module 2: Long Division!', vi: 'Sẵn sàng cho Module 2: Chia dài!' }
    ],
    vocabularyReview: [
      { word: 'MASTERY', translation: 'Thành thạo', example: { en: 'Achieved MASTERY', vi: 'Đạt được THÀNH THẠO' } },
      { word: 'ASSESSMENT', translation: 'Kiểm tra', example: { en: 'Complete ASSESSMENT', vi: 'Hoàn thành KIỂM TRA' } }
    ]
  }
};

// Export all 8 lessons
export const grade4Module1CPALessons = [
  LESSON_G4_M1_L1_CPA,
  LESSON_G4_M1_L2_CPA,
  LESSON_G4_M1_L3_CPA,
  LESSON_G4_M1_L4_CPA,
  LESSON_G4_M1_L5_CPA,
  LESSON_G4_M1_L6_CPA,
  LESSON_G4_M1_L7_CPA,
  LESSON_G4_M1_L8_CPA
];
