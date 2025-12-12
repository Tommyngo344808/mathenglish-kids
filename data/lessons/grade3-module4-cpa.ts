/**
 * Grade 3 - Module 4: Multi-Digit Addition and Subtraction
 * CPA-Aligned Lessons with Visual Models
 * 
 * Module Structure: 8 Lessons
 * - Lesson 1: Adding 3-Digit Numbers (No Regrouping)
 * - Lesson 2: Adding 3-Digit Numbers (With Regrouping)
 * - Lesson 3: Subtracting 3-Digit Numbers (No Regrouping)
 * - Lesson 4: Subtracting 3-Digit Numbers (With Regrouping)
 * - Lesson 5: Addition and Subtraction Word Problems
 * - Lesson 6: Estimation and Rounding
 * - Lesson 7: Mid-Module Review
 * - Lesson 8: Module Assessment
 */

import { 
  LessonContent, 
  ExerciseType, 
  DifficultyLevel
} from '../../types/exercise';

// ============================================================================
// LESSON 1: Adding 3-Digit Numbers (No Regrouping)
// ============================================================================

export const LESSON_G3_M4_L1_CPA: LessonContent = {
  lessonId: 'g3-m4-l1-cpa',
  introduction: {
    title: { en: 'Adding 3-Digit Numbers (No Regrouping)', vi: 'Cộng số có 3 chữ số (Không nhớ)' },
    content: { en: 'Let\'s add larger numbers!', vi: 'Hãy cộng các số lớn hơn!' }
  },
  exercises: [
    {
      id: 'g3-m4-l1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at base-10 blocks: 200 + 100 (2 hundreds + 1 hundred). What is the sum?', vi: 'Nhìn khối cơ số 10: 200 + 100 (2 trăm + 1 trăm). Tổng là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '200', vi: '200' } },
        { id: 'b', content: { en: '300', vi: '300' } },
        { id: 'c', content: { en: '400', vi: '400' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '200 + 100 = 300!', vi: '200 + 100 = 300!' }
    },
    {
      id: 'g3-m4-l1-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Using place value: 321 + 145. Add ones: 1+5=6, tens: 2+4=6, hundreds: 3+1=4. What is the sum?', vi: 'Dùng giá trị vị trí: 321 + 145. Cộng đơn vị: 1+5=6, chục: 2+4=6, trăm: 3+1=4. Tổng là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '456', vi: '456' } },
        { id: 'b', content: { en: '466', vi: '466' } },
        { id: 'c', content: { en: '566', vi: '566' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '321 + 145 = 466!', vi: '321 + 145 = 466!' }
    },
    {
      id: 'g3-m4-l1-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A picture shows: 234 + 152 in columns. What is the sum?', vi: 'Một hình cho thấy: 234 + 152 theo cột. Tổng là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '386', vi: '386' } },
        { id: 'b', content: { en: '486', vi: '486' } },
        { id: 'c', content: { en: '586', vi: '586' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '234 + 152 = 386 (4+2=6, 3+5=8, 2+1=3)!', vi: '234 + 152 = 386 (4+2=6, 3+5=8, 2+1=3)!' }
    },
    {
      id: 'g3-m4-l1-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match additions with sums', vi: 'Ghép phép cộng với tổng' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'sum1', content: '555' },
        { id: 'sum2', content: '777' },
        { id: 'sum3', content: '999' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '222 + 333', vi: '222 + 333' }, correctItemIds: ['sum1'] },
        { id: 'zone2', label: { en: '444 + 333', vi: '444 + 333' }, correctItemIds: ['sum2'] },
        { id: 'zone3', label: { en: '666 + 333', vi: '666 + 333' }, correctItemIds: ['sum3'] }
      ],
      explanation: { en: 'Perfect! You can add 3-digit numbers!', vi: 'Hoàn hảo! Bạn có thể cộng số 3 chữ số!' }
    },
    {
      id: 'g3-m4-l1-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 412 + 326 = ?', vi: 'Tính: 412 + 326 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '638', vi: '638' } },
        { id: 'b', content: { en: '738', vi: '738' } },
        { id: 'c', content: { en: '838', vi: '838' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '412 + 326 = 738!', vi: '412 + 326 = 738!' }
    },
    {
      id: 'g3-m4-l1-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What is 531 + 247?', vi: '531 + 247 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '678', vi: '678' } },
        { id: 'b', content: { en: '778', vi: '778' } },
        { id: 'c', content: { en: '878', vi: '878' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '531 + 247 = 778!', vi: '531 + 247 = 778!' }
    },
    {
      id: 'g3-m4-l1-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A school has 342 students in the morning session and 215 students in the afternoon. How many students in total?', vi: 'Một trường có 342 học sinh buổi sáng và 215 học sinh buổi chiều. Tổng cộng bao nhiêu học sinh?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '457 students', vi: '457 học sinh' } },
        { id: 'b', content: { en: '557 students', vi: '557 học sinh' } },
        { id: 'c', content: { en: '657 students', vi: '657 học sinh' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '342 + 215 = 557 students!', vi: '342 + 215 = 557 học sinh!' }
    },
    {
      id: 'g3-m4-l1-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match additions with sums', vi: 'Ghép phép cộng với tổng' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '123 + 456' },
        { id: 'left2', content: '234 + 321' },
        { id: 'left3', content: '145 + 243' },
        { id: 'left4', content: '362 + 125' }
      ],
      rightItems: [
        { id: 'right1', content: '579' },
        { id: 'right2', content: '555' },
        { id: 'right3', content: '388' },
        { id: 'right4', content: '487' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered 3-digit addition!', vi: 'Xuất sắc! Bạn đã thành thạo cộng 3 chữ số!' }
    }
  ],
  summary: {
    title: { en: 'Great Start! 🔢', vi: 'Khởi đầu tuyệt vời! 🔢' },
    keyPoints: [
      { en: 'Add ones, then tens, then hundreds', vi: 'Cộng đơn vị, rồi chục, rồi trăm' },
      { en: 'Line up place values in columns', vi: 'Sắp xếp giá trị vị trí theo cột' },
      { en: 'No regrouping needed when sums < 10!', vi: 'Không cần nhớ khi tổng < 10!' }
    ],
    vocabularyReview: [
      { word: 'ADDITION', translation: 'Phép cộng', example: { en: 'ADDITION combines numbers', vi: 'PHÉP CỘNG kết hợp các số' } },
      { word: 'SUM', translation: 'Tổng', example: { en: 'The SUM is the answer', vi: 'TỔNG là đáp án' } }
    ]
  }
};

// ============================================================================
// LESSON 2: Adding 3-Digit Numbers (With Regrouping)
// ============================================================================

export const LESSON_G3_M4_L2_CPA: LessonContent = {
  lessonId: 'g3-m4-l2-cpa',
  introduction: {
    title: { en: 'Adding 3-Digit Numbers (With Regrouping)', vi: 'Cộng số có 3 chữ số (Có nhớ)' },
    content: { en: 'Let\'s add with regrouping!', vi: 'Hãy cộng có nhớ!' }
  },
  exercises: [
    {
      id: 'g3-m4-l2-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at blocks: 15 ones = 1 ten + 5 ones. So 127 + 8 needs regrouping. What is the sum?', vi: 'Nhìn khối: 15 đơn vị = 1 chục + 5 đơn vị. Vậy 127 + 8 cần nhớ. Tổng là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '125', vi: '125' } },
        { id: 'b', content: { en: '135', vi: '135' } },
        { id: 'c', content: { en: '145', vi: '145' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '127 + 8 = 135 (7+8=15, regroup to 1 ten 5 ones)!', vi: '127 + 8 = 135 (7+8=15, nhớ thành 1 chục 5 đơn vị)!' }
    },
    {
      id: 'g3-m4-l2-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Using regrouping: 156 + 78. Ones: 6+8=14 (write 4, carry 1). Tens: 5+7+1=13 (write 3, carry 1). Hundreds: 1+1=2. Sum?', vi: 'Dùng nhớ: 156 + 78. Đơn vị: 6+8=14 (viết 4, nhớ 1). Chục: 5+7+1=13 (viết 3, nhớ 1). Trăm: 1+1=2. Tổng?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '224', vi: '224' } },
        { id: 'b', content: { en: '234', vi: '234' } },
        { id: 'c', content: { en: '244', vi: '244' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '156 + 78 = 234!', vi: '156 + 78 = 234!' }
    },
    {
      id: 'g3-m4-l2-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A picture shows: 267 + 185 with regrouping marks. What is the sum?', vi: 'Một hình cho thấy: 267 + 185 với dấu nhớ. Tổng là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '442', vi: '442' } },
        { id: 'b', content: { en: '452', vi: '452' } },
        { id: 'c', content: { en: '462', vi: '462' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '267 + 185 = 452 (7+5=12, 6+8+1=15, 2+1+1=4)!', vi: '267 + 185 = 452 (7+5=12, 6+8+1=15, 2+1+1=4)!' }
    },
    {
      id: 'g3-m4-l2-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match additions (with regrouping) to sums', vi: 'Ghép phép cộng (có nhớ) với tổng' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'sum1', content: '400' },
        { id: 'sum2', content: '500' },
        { id: 'sum3', content: '600' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '175 + 225', vi: '175 + 225' }, correctItemIds: ['sum1'] },
        { id: 'zone2', label: { en: '275 + 225', vi: '275 + 225' }, correctItemIds: ['sum2'] },
        { id: 'zone3', label: { en: '375 + 225', vi: '375 + 225' }, correctItemIds: ['sum3'] }
      ],
      explanation: { en: 'Perfect! You can add with regrouping!', vi: 'Hoàn hảo! Bạn có thể cộng có nhớ!' }
    },
    {
      id: 'g3-m4-l2-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 348 + 276 = ?', vi: 'Tính: 348 + 276 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '614', vi: '614' } },
        { id: 'b', content: { en: '624', vi: '624' } },
        { id: 'c', content: { en: '634', vi: '634' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '348 + 276 = 624!', vi: '348 + 276 = 624!' }
    },
    {
      id: 'g3-m4-l2-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What is 487 + 365?', vi: '487 + 365 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '752', vi: '752' } },
        { id: 'b', content: { en: '852', vi: '852' } },
        { id: 'c', content: { en: '952', vi: '952' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '487 + 365 = 852!', vi: '487 + 365 = 852!' }
    },
    {
      id: 'g3-m4-l2-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A library has 378 books on the first floor and 456 books on the second floor. How many books in total?', vi: 'Một thư viện có 378 sách ở tầng 1 và 456 sách ở tầng 2. Tổng cộng bao nhiêu sách?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '724 books', vi: '724 sách' } },
        { id: 'b', content: { en: '834 books', vi: '834 sách' } },
        { id: 'c', content: { en: '934 books', vi: '934 sách' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '378 + 456 = 834 books!', vi: '378 + 456 = 834 sách!' }
    },
    {
      id: 'g3-m4-l2-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match additions (with regrouping) to sums', vi: 'Ghép phép cộng (có nhớ) với tổng' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '189 + 234' },
        { id: 'left2', content: '276 + 358' },
        { id: 'left3', content: '495 + 287' },
        { id: 'left4', content: '568 + 376' }
      ],
      rightItems: [
        { id: 'right1', content: '423' },
        { id: 'right2', content: '634' },
        { id: 'right3', content: '782' },
        { id: 'right4', content: '944' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered regrouping!', vi: 'Xuất sắc! Bạn đã thành thạo nhớ!' }
    }
  ],
  summary: {
    title: { en: 'Well Done! ➕', vi: 'Làm tốt lắm! ➕' },
    keyPoints: [
      { en: 'When sum ≥ 10, regroup to next place', vi: 'Khi tổng ≥ 10, nhớ sang hàng tiếp theo' },
      { en: 'Carry the extra to the next column', vi: 'Chuyển phần thừa sang cột tiếp theo' },
      { en: 'Add the carried number too!', vi: 'Cộng cả số nhớ nữa!' }
    ],
    vocabularyReview: [
      { word: 'REGROUPING', translation: 'Nhớ', example: { en: 'REGROUPING when sum ≥ 10', vi: 'NHỚ khi tổng ≥ 10' } },
      { word: 'CARRY', translation: 'Chuyển', example: { en: 'CARRY to next place', vi: 'CHUYỂN sang hàng tiếp' } }
    ]
  }
};

// ============================================================================
// LESSON 3: Subtracting 3-Digit Numbers (No Regrouping)
// ============================================================================

export const LESSON_G3_M4_L3_CPA: LessonContent = {
  lessonId: 'g3-m4-l3-cpa',
  introduction: {
    title: { en: 'Subtracting 3-Digit Numbers (No Regrouping)', vi: 'Trừ số có 3 chữ số (Không mượn)' },
    content: { en: 'Let\'s subtract larger numbers!', vi: 'Hãy trừ các số lớn hơn!' }
  },
  exercises: [
    {
      id: 'g3-m4-l3-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at blocks: 500 - 200 (5 hundreds - 2 hundreds). What is the difference?', vi: 'Nhìn khối: 500 - 200 (5 trăm - 2 trăm). Hiệu là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '200', vi: '200' } },
        { id: 'b', content: { en: '300', vi: '300' } },
        { id: 'c', content: { en: '400', vi: '400' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '500 - 200 = 300!', vi: '500 - 200 = 300!' }
    },
    {
      id: 'g3-m4-l3-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Using place value: 789 - 456. Ones: 9-6=3, tens: 8-5=3, hundreds: 7-4=3. What is the difference?', vi: 'Dùng giá trị vị trí: 789 - 456. Đơn vị: 9-6=3, chục: 8-5=3, trăm: 7-4=3. Hiệu là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '233', vi: '233' } },
        { id: 'b', content: { en: '323', vi: '323' } },
        { id: 'c', content: { en: '333', vi: '333' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: '789 - 456 = 333!', vi: '789 - 456 = 333!' }
    },
    {
      id: 'g3-m4-l3-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A picture shows: 598 - 234 in columns. What is the difference?', vi: 'Một hình cho thấy: 598 - 234 theo cột. Hiệu là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '264', vi: '264' } },
        { id: 'b', content: { en: '364', vi: '364' } },
        { id: 'c', content: { en: '464', vi: '464' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '598 - 234 = 364 (8-4=4, 9-3=6, 5-2=3)!', vi: '598 - 234 = 364 (8-4=4, 9-3=6, 5-2=3)!' }
    },
    {
      id: 'g3-m4-l3-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match subtractions with differences', vi: 'Ghép phép trừ với hiệu' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'diff1', content: '111' },
        { id: 'diff2', content: '222' },
        { id: 'diff3', content: '333' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '555 - 444', vi: '555 - 444' }, correctItemIds: ['diff1'] },
        { id: 'zone2', label: { en: '666 - 444', vi: '666 - 444' }, correctItemIds: ['diff2'] },
        { id: 'zone3', label: { en: '777 - 444', vi: '777 - 444' }, correctItemIds: ['diff3'] }
      ],
      explanation: { en: 'Perfect! You can subtract 3-digit numbers!', vi: 'Hoàn hảo! Bạn có thể trừ số 3 chữ số!' }
    },
    {
      id: 'g3-m4-l3-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 876 - 543 = ?', vi: 'Tính: 876 - 543 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '233', vi: '233' } },
        { id: 'b', content: { en: '333', vi: '333' } },
        { id: 'c', content: { en: '433', vi: '433' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '876 - 543 = 333!', vi: '876 - 543 = 333!' }
    },
    {
      id: 'g3-m4-l3-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What is 697 - 452?', vi: '697 - 452 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '145', vi: '145' } },
        { id: 'b', content: { en: '245', vi: '245' } },
        { id: 'c', content: { en: '345', vi: '345' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '697 - 452 = 245!', vi: '697 - 452 = 245!' }
    },
    {
      id: 'g3-m4-l3-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A store had 589 items. They sold 324 items. How many items are left?', vi: 'Một cửa hàng có 589 món hàng. Họ bán 324 món. Còn lại bao nhiêu món?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '165 items', vi: '165 món' } },
        { id: 'b', content: { en: '265 items', vi: '265 món' } },
        { id: 'c', content: { en: '365 items', vi: '365 món' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '589 - 324 = 265 items left!', vi: '589 - 324 = 265 món còn lại!' }
    },
    {
      id: 'g3-m4-l3-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match subtractions with differences', vi: 'Ghép phép trừ với hiệu' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '987 - 654' },
        { id: 'left2', content: '876 - 432' },
        { id: 'left3', content: '765 - 321' },
        { id: 'left4', content: '898 - 567' }
      ],
      rightItems: [
        { id: 'right1', content: '333' },
        { id: 'right2', content: '444' },
        { id: 'right3', content: '444' },
        { id: 'right4', content: '331' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered 3-digit subtraction!', vi: 'Xuất sắc! Bạn đã thành thạo trừ 3 chữ số!' }
    }
  ],
  summary: {
    title: { en: 'Amazing! ➖', vi: 'Tuyệt vời! ➖' },
    keyPoints: [
      { en: 'Subtract ones, then tens, then hundreds', vi: 'Trừ đơn vị, rồi chục, rồi trăm' },
      { en: 'Line up place values in columns', vi: 'Sắp xếp giá trị vị trí theo cột' },
      { en: 'No borrowing needed when top ≥ bottom!', vi: 'Không cần mượn khi trên ≥ dưới!' }
    ],
    vocabularyReview: [
      { word: 'SUBTRACTION', translation: 'Phép trừ', example: { en: 'SUBTRACTION finds difference', vi: 'PHÉP TRỪ tìm hiệu' } },
      { word: 'DIFFERENCE', translation: 'Hiệu', example: { en: 'The DIFFERENCE is the answer', vi: 'HIỆU là đáp án' } }
    ]
  }
};

// ============================================================================
// LESSON 4: Subtracting 3-Digit Numbers (With Regrouping)
// ============================================================================

export const LESSON_G3_M4_L4_CPA: LessonContent = {
  lessonId: 'g3-m4-l4-cpa',
  introduction: {
    title: { en: 'Subtracting 3-Digit Numbers (With Regrouping)', vi: 'Trừ số có 3 chữ số (Có mượn)' },
    content: { en: 'Let\'s subtract with borrowing!', vi: 'Hãy trừ có mượn!' }
  },
  exercises: [
    {
      id: 'g3-m4-l4-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at blocks: 132 - 8. Can\'t take 8 from 2, so borrow 1 ten (12-8=4). What is the difference?', vi: 'Nhìn khối: 132 - 8. Không thể lấy 8 từ 2, nên mượn 1 chục (12-8=4). Hiệu là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '114', vi: '114' } },
        { id: 'b', content: { en: '124', vi: '124' } },
        { id: 'c', content: { en: '134', vi: '134' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '132 - 8 = 124 (borrow 1 ten, 12-8=4)!', vi: '132 - 8 = 124 (mượn 1 chục, 12-8=4)!' }
    },
    {
      id: 'g3-m4-l4-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Using borrowing: 523 - 167. Ones: can\'t do 3-7, borrow (13-7=6). Tens: 1-6 can\'t, borrow (11-6=5). Hundreds: 4-1=3. Difference?', vi: 'Dùng mượn: 523 - 167. Đơn vị: không thể 3-7, mượn (13-7=6). Chục: 1-6 không được, mượn (11-6=5). Trăm: 4-1=3. Hiệu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '346', vi: '346' } },
        { id: 'b', content: { en: '356', vi: '356' } },
        { id: 'c', content: { en: '366', vi: '366' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '523 - 167 = 356!', vi: '523 - 167 = 356!' }
    },
    {
      id: 'g3-m4-l4-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A picture shows: 634 - 278 with borrowing marks. What is the difference?', vi: 'Một hình cho thấy: 634 - 278 với dấu mượn. Hiệu là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '346', vi: '346' } },
        { id: 'b', content: { en: '356', vi: '356' } },
        { id: 'c', content: { en: '366', vi: '366' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '634 - 278 = 356!', vi: '634 - 278 = 356!' }
    },
    {
      id: 'g3-m4-l4-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match subtractions (with borrowing) to differences', vi: 'Ghép phép trừ (có mượn) với hiệu' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'diff1', content: '200' },
        { id: 'diff2', content: '300' },
        { id: 'diff3', content: '400' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '425 - 225', vi: '425 - 225' }, correctItemIds: ['diff1'] },
        { id: 'zone2', label: { en: '525 - 225', vi: '525 - 225' }, correctItemIds: ['diff2'] },
        { id: 'zone3', label: { en: '625 - 225', vi: '625 - 225' }, correctItemIds: ['diff3'] }
      ],
      explanation: { en: 'Perfect! You can subtract with borrowing!', vi: 'Hoàn hảo! Bạn có thể trừ có mượn!' }
    },
    {
      id: 'g3-m4-l4-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 712 - 458 = ?', vi: 'Tính: 712 - 458 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '244', vi: '244' } },
        { id: 'b', content: { en: '254', vi: '254' } },
        { id: 'c', content: { en: '264', vi: '264' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '712 - 458 = 254!', vi: '712 - 458 = 254!' }
    },
    {
      id: 'g3-m4-l4-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What is 831 - 567?', vi: '831 - 567 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '164', vi: '164' } },
        { id: 'b', content: { en: '264', vi: '264' } },
        { id: 'c', content: { en: '364', vi: '364' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '831 - 567 = 264!', vi: '831 - 567 = 264!' }
    },
    {
      id: 'g3-m4-l4-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A farmer had 642 apples. He sold 378 apples. How many apples are left?', vi: 'Một nông dân có 642 quả táo. Ông bán 378 quả. Còn lại bao nhiêu quả táo?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '164 apples', vi: '164 quả' } },
        { id: 'b', content: { en: '264 apples', vi: '264 quả' } },
        { id: 'c', content: { en: '364 apples', vi: '364 quả' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '642 - 378 = 264 apples left!', vi: '642 - 378 = 264 quả còn lại!' }
    },
    {
      id: 'g3-m4-l4-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match subtractions (with borrowing) to differences', vi: 'Ghép phép trừ (có mượn) với hiệu' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '543 - 278' },
        { id: 'left2', content: '721 - 456' },
        { id: 'left3', content: '834 - 567' },
        { id: 'left4', content: '912 - 648' }
      ],
      rightItems: [
        { id: 'right1', content: '265' },
        { id: 'right2', content: '265' },
        { id: 'right3', content: '267' },
        { id: 'right4', content: '264' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered borrowing!', vi: 'Xuất sắc! Bạn đã thành thạo mượn!' }
    }
  ],
  summary: {
    title: { en: 'Fantastic! 🎯', vi: 'Tuyệt vời! 🎯' },
    keyPoints: [
      { en: 'When top < bottom, borrow from next place', vi: 'Khi trên < dưới, mượn từ hàng tiếp theo' },
      { en: 'Borrow 1 from tens = 10 ones', vi: 'Mượn 1 từ chục = 10 đơn vị' },
      { en: 'Remember to reduce the borrowed place!', vi: 'Nhớ giảm hàng đã mượn!' }
    ],
    vocabularyReview: [
      { word: 'BORROWING', translation: 'Mượn', example: { en: 'BORROWING when top < bottom', vi: 'MƯỢN khi trên < dưới' } },
      { word: 'REGROUP', translation: 'Nhóm lại', example: { en: 'REGROUP to subtract', vi: 'NHÓM LẠI để trừ' } }
    ]
  }
};

// ============================================================================
// LESSON 5: Addition and Subtraction Word Problems
// ============================================================================

export const LESSON_G3_M4_L5_CPA: LessonContent = {
  lessonId: 'g3-m4-l5-cpa',
  introduction: {
    title: { en: 'Addition and Subtraction Word Problems', vi: 'Bài toán cộng và trừ' },
    content: { en: 'Let\'s solve real-world problems!', vi: 'Hãy giải bài toán thực tế!' }
  },
  exercises: [
    {
      id: 'g3-m4-l5-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at a picture: 125 red apples + 234 green apples. How many apples in total?', vi: 'Nhìn hình: 125 táo đỏ + 234 táo xanh. Tổng cộng bao nhiêu táo?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '259 apples', vi: '259 táo' } },
        { id: 'b', content: { en: '359 apples', vi: '359 táo' } },
        { id: 'c', content: { en: '459 apples', vi: '459 táo' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '125 + 234 = 359 apples!', vi: '125 + 234 = 359 táo!' }
    },
    {
      id: 'g3-m4-l5-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A picture shows: 456 students, 189 went home. How many students are left?', vi: 'Một hình cho thấy: 456 học sinh, 189 về nhà. Còn lại bao nhiêu học sinh?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '167 students', vi: '167 học sinh' } },
        { id: 'b', content: { en: '267 students', vi: '267 học sinh' } },
        { id: 'c', content: { en: '367 students', vi: '367 học sinh' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '456 - 189 = 267 students left!', vi: '456 - 189 = 267 học sinh còn lại!' }
    },
    {
      id: 'g3-m4-l5-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A store had 523 toys. They received 289 more toys. How many toys do they have now?', vi: 'Một cửa hàng có 523 đồ chơi. Họ nhận thêm 289 đồ chơi. Bây giờ họ có bao nhiêu đồ chơi?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '712 toys', vi: '712 đồ chơi' } },
        { id: 'b', content: { en: '812 toys', vi: '812 đồ chơi' } },
        { id: 'c', content: { en: '912 toys', vi: '912 đồ chơi' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '523 + 289 = 812 toys!', vi: '523 + 289 = 812 đồ chơi!' }
    },
    {
      id: 'g3-m4-l5-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match word problems with operations', vi: 'Ghép bài toán với phép tính' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'op1', content: 'Addition (+)' },
        { id: 'op2', content: 'Subtraction (-)' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Combine two groups', vi: 'Kết hợp hai nhóm' }, correctItemIds: ['op1'] },
        { id: 'zone2', label: { en: 'Take away from total', vi: 'Lấy đi từ tổng' }, correctItemIds: ['op2'] },
        { id: 'zone3', label: { en: 'Find how many more', vi: 'Tìm thêm bao nhiêu' }, correctItemIds: ['op1'] }
      ],
      explanation: { en: 'Perfect! You know when to add or subtract!', vi: 'Hoàn hảo! Bạn biết khi nào cộng hay trừ!' }
    },
    {
      id: 'g3-m4-l5-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A library has 678 books. They gave away 295 books. How many books are left?', vi: 'Một thư viện có 678 sách. Họ cho đi 295 sách. Còn lại bao nhiêu sách?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '283 books', vi: '283 sách' } },
        { id: 'b', content: { en: '383 books', vi: '383 sách' } },
        { id: 'c', content: { en: '483 books', vi: '483 sách' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '678 - 295 = 383 books left!', vi: '678 - 295 = 383 sách còn lại!' }
    },
    {
      id: 'g3-m4-l5-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'In the morning, 347 people visited the zoo. In the afternoon, 428 people visited. How many people visited in total?', vi: 'Buổi sáng, 347 người đến thăm sở thú. Buổi chiều, 428 người đến. Tổng cộng bao nhiêu người đã đến?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '675 people', vi: '675 người' } },
        { id: 'b', content: { en: '775 people', vi: '775 người' } },
        { id: 'c', content: { en: '875 people', vi: '875 người' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '347 + 428 = 775 people!', vi: '347 + 428 = 775 người!' }
    },
    {
      id: 'g3-m4-l5-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A bakery made 834 cookies. They sold 567 cookies in the morning and 189 cookies in the afternoon. How many cookies are left?', vi: 'Một tiệm bánh làm 834 bánh quy. Họ bán 567 bánh buổi sáng và 189 bánh buổi chiều. Còn lại bao nhiêu bánh?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '78 cookies', vi: '78 bánh' } },
        { id: 'b', content: { en: '88 cookies', vi: '88 bánh' } },
        { id: 'c', content: { en: '98 cookies', vi: '98 bánh' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '834 - 567 - 189 = 78 cookies left!', vi: '834 - 567 - 189 = 78 bánh còn lại!' }
    },
    {
      id: 'g3-m4-l5-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match word problems with answers', vi: 'Ghép bài toán với đáp án' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '456 + 278' },
        { id: 'left2', content: '723 - 456' },
        { id: 'left3', content: '589 + 345' },
        { id: 'left4', content: '812 - 567' }
      ],
      rightItems: [
        { id: 'right1', content: '734' },
        { id: 'right2', content: '267' },
        { id: 'right3', content: '934' },
        { id: 'right4', content: '245' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Outstanding! You can solve word problems!', vi: 'Xuất sắc! Bạn có thể giải bài toán!' }
    }
  ],
  summary: {
    title: { en: 'Superb! 📝', vi: 'Tuyệt hảo! 📝' },
    keyPoints: [
      { en: 'Read the problem carefully', vi: 'Đọc bài toán cẩn thận' },
      { en: 'Decide: add or subtract?', vi: 'Quyết định: cộng hay trừ?' },
      { en: 'Solve and check your answer!', vi: 'Giải và kiểm tra đáp án!' }
    ],
    vocabularyReview: [
      { word: 'TOTAL', translation: 'Tổng cộng', example: { en: 'Find the TOTAL', vi: 'Tìm TỔNG CỘNG' } },
      { word: 'LEFT', translation: 'Còn lại', example: { en: 'How many LEFT?', vi: 'Còn lại bao nhiêu?' } }
    ]
  }
};

// ============================================================================
// LESSON 6: Estimation and Rounding
// ============================================================================

export const LESSON_G3_M4_L6_CPA: LessonContent = {
  lessonId: 'g3-m4-l6-cpa',
  introduction: {
    title: { en: 'Estimation and Rounding', vi: 'Ước lượng và làm tròn' },
    content: { en: 'Let\'s estimate and round numbers!', vi: 'Hãy ước lượng và làm tròn số!' }
  },
  exercises: [
    {
      id: 'g3-m4-l6-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at a number line: 234 is between 200 and 300. Which is it closer to?', vi: 'Nhìn trục số: 234 nằm giữa 200 và 300. Nó gần cái nào hơn?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '200', vi: '200' } },
        { id: 'b', content: { en: '250', vi: '250' } },
        { id: 'c', content: { en: '300', vi: '300' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '234 is closer to 200 (rounds down)!', vi: '234 gần 200 hơn (làm tròn xuống)!' }
    },
    {
      id: 'g3-m4-l6-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Round 478 to the nearest hundred. Is it closer to 400 or 500?', vi: 'Làm tròn 478 đến hàng trăm gần nhất. Nó gần 400 hay 500?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '400', vi: '400' } },
        { id: 'b', content: { en: '450', vi: '450' } },
        { id: 'c', content: { en: '500', vi: '500' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: '478 rounds to 500 (78 ≥ 50, round up)!', vi: '478 làm tròn thành 500 (78 ≥ 50, làm tròn lên)!' }
    },
    {
      id: 'g3-m4-l6-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Estimate: 342 + 289. Round both to nearest hundred, then add. What is the estimate?', vi: 'Ước lượng: 342 + 289. Làm tròn cả hai đến hàng trăm, rồi cộng. Ước lượng là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '500', vi: '500' } },
        { id: 'b', content: { en: '600', vi: '600' } },
        { id: 'c', content: { en: '700', vi: '700' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '300 + 300 = 600 (estimate)!', vi: '300 + 300 = 600 (ước lượng)!' }
    },
    {
      id: 'g3-m4-l6-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match numbers with rounded values (to nearest hundred)', vi: 'Ghép số với giá trị làm tròn (đến hàng trăm)' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'round1', content: '300' },
        { id: 'round2', content: '400' },
        { id: 'round3', content: '500' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '267', vi: '267' }, correctItemIds: ['round1'] },
        { id: 'zone2', label: { en: '423', vi: '423' }, correctItemIds: ['round2'] },
        { id: 'zone3', label: { en: '548', vi: '548' }, correctItemIds: ['round3'] }
      ],
      explanation: { en: 'Perfect! You can round numbers!', vi: 'Hoàn hảo! Bạn có thể làm tròn số!' }
    },
    {
      id: 'g3-m4-l6-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What is the rule for rounding to nearest hundred?', vi: 'Quy tắc làm tròn đến hàng trăm là gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'If tens ≥ 50, round up', vi: 'Nếu chục ≥ 50, làm tròn lên' } },
        { id: 'b', content: { en: 'If tens < 50, round up', vi: 'Nếu chục < 50, làm tròn lên' } },
        { id: 'c', content: { en: 'Always round down', vi: 'Luôn làm tròn xuống' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'If tens ≥ 50, round up; if < 50, round down!', vi: 'Nếu chục ≥ 50, làm tròn lên; nếu < 50, làm tròn xuống!' }
    },
    {
      id: 'g3-m4-l6-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Estimate: 678 - 234. Round to nearest hundred, then subtract.', vi: 'Ước lượng: 678 - 234. Làm tròn đến hàng trăm, rồi trừ.' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '300', vi: '300' } },
        { id: 'b', content: { en: '400', vi: '400' } },
        { id: 'c', content: { en: '500', vi: '500' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '700 - 300 = 400 (estimate)!', vi: '700 - 300 = 400 (ước lượng)!' }
    },
    {
      id: 'g3-m4-l6-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A store has about 567 items. About how many items is this when rounded to the nearest hundred?', vi: 'Một cửa hàng có khoảng 567 món hàng. Khoảng bao nhiêu món khi làm tròn đến hàng trăm?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: 'About 500 items', vi: 'Khoảng 500 món' } },
        { id: 'b', content: { en: 'About 600 items', vi: 'Khoảng 600 món' } },
        { id: 'c', content: { en: 'About 700 items', vi: 'Khoảng 700 món' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '567 rounds to 600!', vi: '567 làm tròn thành 600!' }
    },
    {
      id: 'g3-m4-l6-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match numbers with rounded values', vi: 'Ghép số với giá trị làm tròn' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '123' },
        { id: 'left2', content: '456' },
        { id: 'left3', content: '789' },
        { id: 'left4', content: '851' }
      ],
      rightItems: [
        { id: 'right1', content: '100' },
        { id: 'right2', content: '500' },
        { id: 'right3', content: '800' },
        { id: 'right4', content: '900' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered rounding!', vi: 'Xuất sắc! Bạn đã thành thạo làm tròn!' }
    }
  ],
  summary: {
    title: { en: 'Outstanding! 🎯', vi: 'Xuất sắc! 🎯' },
    keyPoints: [
      { en: 'Round to nearest hundred for estimates', vi: 'Làm tròn đến hàng trăm để ước lượng' },
      { en: 'If tens ≥ 50, round up', vi: 'Nếu chục ≥ 50, làm tròn lên' },
      { en: 'If tens < 50, round down!', vi: 'Nếu chục < 50, làm tròn xuống!' }
    ],
    vocabularyReview: [
      { word: 'ESTIMATE', translation: 'Ước lượng', example: { en: 'ESTIMATE the answer', vi: 'ƯỚC LƯỢNG đáp án' } },
      { word: 'ROUND', translation: 'Làm tròn', example: { en: 'ROUND to nearest hundred', vi: 'LÀM TRÒN đến hàng trăm' } }
    ]
  }
};

// ============================================================================
// LESSON 7: Mid-Module Review
// ============================================================================

export const LESSON_G3_M4_L7_CPA: LessonContent = {
  lessonId: 'g3-m4-l7-cpa',
  introduction: {
    title: { en: 'Mid-Module Review', vi: 'Ôn tập giữa module' },
    content: { en: 'Let\'s review addition and subtraction!', vi: 'Hãy ôn lại cộng và trừ!' }
  },
  exercises: [
    {
      id: 'g3-m4-l7-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 234 + 321 = ?', vi: 'Tính: 234 + 321 = ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '455', vi: '455' } },
        { id: 'b', content: { en: '555', vi: '555' } },
        { id: 'c', content: { en: '655', vi: '655' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '234 + 321 = 555!', vi: '234 + 321 = 555!' }
    },
    {
      id: 'g3-m4-l7-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 567 - 234 = ?', vi: 'Tính: 567 - 234 = ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '233', vi: '233' } },
        { id: 'b', content: { en: '333', vi: '333' } },
        { id: 'c', content: { en: '433', vi: '433' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '567 - 234 = 333!', vi: '567 - 234 = 333!' }
    },
    {
      id: 'g3-m4-l7-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'With regrouping: 456 + 378 = ?', vi: 'Có nhớ: 456 + 378 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '734', vi: '734' } },
        { id: 'b', content: { en: '834', vi: '834' } },
        { id: 'c', content: { en: '934', vi: '934' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '456 + 378 = 834!', vi: '456 + 378 = 834!' }
    },
    {
      id: 'g3-m4-l7-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Sort: Addition or Subtraction?', vi: 'Sắp xếp: Cộng hay Trừ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'item1', content: 'Find total' },
        { id: 'item2', content: 'Find difference' },
        { id: 'item3', content: 'Combine groups' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Addition', vi: 'Cộng' }, correctItemIds: ['item1', 'item3'] },
        { id: 'zone2', label: { en: 'Subtraction', vi: 'Trừ' }, correctItemIds: ['item2'] }
      ],
      explanation: { en: 'Perfect! You know the operations!', vi: 'Hoàn hảo! Bạn biết các phép tính!' }
    },
    {
      id: 'g3-m4-l7-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'With borrowing: 723 - 456 = ?', vi: 'Có mượn: 723 - 456 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '167', vi: '167' } },
        { id: 'b', content: { en: '267', vi: '267' } },
        { id: 'c', content: { en: '367', vi: '367' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '723 - 456 = 267!', vi: '723 - 456 = 267!' }
    },
    {
      id: 'g3-m4-l7-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Round 567 to the nearest hundred.', vi: 'Làm tròn 567 đến hàng trăm.' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '500', vi: '500' } },
        { id: 'b', content: { en: '600', vi: '600' } },
        { id: 'c', content: { en: '700', vi: '700' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '567 rounds to 600!', vi: '567 làm tròn thành 600!' }
    },
    {
      id: 'g3-m4-l7-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A school has 456 students. 189 are boys. How many are girls?', vi: 'Một trường có 456 học sinh. 189 là nam. Bao nhiêu là nữ?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '167 girls', vi: '167 nữ' } },
        { id: 'b', content: { en: '267 girls', vi: '267 nữ' } },
        { id: 'c', content: { en: '367 girls', vi: '367 nữ' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '456 - 189 = 267 girls!', vi: '456 - 189 = 267 nữ!' }
    },
    {
      id: 'g3-m4-l7-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Review: Match all concepts', vi: 'Ôn tập: Ghép tất cả khái niệm' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Regrouping' },
        { id: 'left2', content: 'Borrowing' },
        { id: 'left3', content: 'Rounding' },
        { id: 'left4', content: 'Estimating' }
      ],
      rightItems: [
        { id: 'right1', content: 'Addition carry' },
        { id: 'right2', content: 'Subtraction take' },
        { id: 'right3', content: 'Nearest hundred' },
        { id: 'right4', content: 'About answer' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent review! Ready for assessment!', vi: 'Ôn tập xuất sắc! Sẵn sàng đánh giá!' }
    }
  ],
  summary: {
    title: { en: 'Great Review! 📚', vi: 'Ôn tập tuyệt vời! 📚' },
    keyPoints: [
      { en: 'Add and subtract 3-digit numbers', vi: 'Cộng và trừ số 3 chữ số' },
      { en: 'Use regrouping and borrowing', vi: 'Dùng nhớ và mượn' },
      { en: 'Round and estimate answers!', vi: 'Làm tròn và ước lượng đáp án!' }
    ],
    vocabularyReview: [
      { word: 'REVIEW', translation: 'Ôn tập', example: { en: 'REVIEW all skills', vi: 'ÔN TẬP tất cả kỹ năng' } }
    ]
  }
};

// ============================================================================
// LESSON 8: Module Assessment
// ============================================================================

export const LESSON_G3_M4_L8_CPA: LessonContent = {
  lessonId: 'g3-m4-l8-cpa',
  introduction: {
    title: { en: 'Module 4 Assessment', vi: 'Đánh giá Module 4' },
    content: { en: 'Show what you learned!', vi: 'Cho thấy những gì bạn đã học!' }
  },
  exercises: [
    {
      id: 'g3-m4-l8-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 345 + 432 = ?', vi: 'Tính: 345 + 432 = ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '677', vi: '677' } },
        { id: 'b', content: { en: '777', vi: '777' } },
        { id: 'c', content: { en: '877', vi: '877' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '345 + 432 = 777!', vi: '345 + 432 = 777!' }
    },
    {
      id: 'g3-m4-l8-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 689 - 345 = ?', vi: 'Tính: 689 - 345 = ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '244', vi: '244' } },
        { id: 'b', content: { en: '344', vi: '344' } },
        { id: 'c', content: { en: '444', vi: '444' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '689 - 345 = 344!', vi: '689 - 345 = 344!' }
    },
    {
      id: 'g3-m4-l8-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'With regrouping: 567 + 289 = ?', vi: 'Có nhớ: 567 + 289 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '756', vi: '756' } },
        { id: 'b', content: { en: '856', vi: '856' } },
        { id: 'c', content: { en: '956', vi: '956' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '567 + 289 = 856!', vi: '567 + 289 = 856!' }
    },
    {
      id: 'g3-m4-l8-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match operations with results', vi: 'Ghép phép tính với kết quả' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'res1', content: '600' },
        { id: 'res2', content: '700' },
        { id: 'res3', content: '800' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '234 + 366', vi: '234 + 366' }, correctItemIds: ['res1'] },
        { id: 'zone2', label: { en: '345 + 355', vi: '345 + 355' }, correctItemIds: ['res2'] },
        { id: 'zone3', label: { en: '456 + 344', vi: '456 + 344' }, correctItemIds: ['res3'] }
      ],
      explanation: { en: 'Perfect! You mastered all operations!', vi: 'Hoàn hảo! Bạn đã thành thạo tất cả phép tính!' }
    },
    {
      id: 'g3-m4-l8-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'With borrowing: 834 - 567 = ?', vi: 'Có mượn: 834 - 567 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '167', vi: '167' } },
        { id: 'b', content: { en: '267', vi: '267' } },
        { id: 'c', content: { en: '367', vi: '367' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '834 - 567 = 267!', vi: '834 - 567 = 267!' }
    },
    {
      id: 'g3-m4-l8-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Estimate: 478 + 523 (round to nearest hundred first).', vi: 'Ước lượng: 478 + 523 (làm tròn đến hàng trăm trước).' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '900', vi: '900' } },
        { id: 'b', content: { en: '1000', vi: '1000' } },
        { id: 'c', content: { en: '1100', vi: '1100' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '500 + 500 = 1000 (estimate)!', vi: '500 + 500 = 1000 (ước lượng)!' }
    },
    {
      id: 'g3-m4-l8-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A factory produced 678 toys on Monday and 456 toys on Tuesday. On Wednesday, they shipped 589 toys. How many toys are left?', vi: 'Một nhà máy sản xuất 678 đồ chơi thứ Hai và 456 đồ chơi thứ Ba. Thứ Tư, họ gửi đi 589 đồ chơi. Còn lại bao nhiêu đồ chơi?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '445 toys', vi: '445 đồ chơi' } },
        { id: 'b', content: { en: '545 toys', vi: '545 đồ chơi' } },
        { id: 'c', content: { en: '645 toys', vi: '645 đồ chơi' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '678 + 456 - 589 = 545 toys!', vi: '678 + 456 - 589 = 545 đồ chơi!' }
    },
    {
      id: 'g3-m4-l8-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Final Assessment: Match all operations', vi: 'Đánh giá cuối: Ghép tất cả phép tính' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '456 + 378' },
        { id: 'left2', content: '723 - 456' },
        { id: 'left3', content: '589 + 267' },
        { id: 'left4', content: '912 - 648' }
      ],
      rightItems: [
        { id: 'right1', content: '834' },
        { id: 'right2', content: '267' },
        { id: 'right3', content: '856' },
        { id: 'right4', content: '264' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Outstanding! You mastered multi-digit operations!', vi: 'Xuất sắc! Bạn đã thành thạo phép tính nhiều chữ số!' }
    }
  ],
  summary: {
    title: { en: 'Module 4 Complete! 🎉', vi: 'Hoàn thành Module 4! 🎉' },
    keyPoints: [
      { en: 'You can add and subtract 3-digit numbers', vi: 'Bạn có thể cộng và trừ số 3 chữ số' },
      { en: 'You mastered regrouping and borrowing', vi: 'Bạn đã thành thạo nhớ và mượn' },
      { en: 'You can estimate and solve problems!', vi: 'Bạn có thể ước lượng và giải bài toán!' }
    ],
    vocabularyReview: [
      { word: 'MASTERY', translation: 'Thành thạo', example: { en: 'You achieved MASTERY!', vi: 'Bạn đã đạt được SỰ THÀNH THẠO!' } }
    ]
  }
};

// ============================================================================
// EXPORT ALL LESSONS
// ============================================================================

export const grade3Module4CPALessons = [
  LESSON_G3_M4_L1_CPA,
  LESSON_G3_M4_L2_CPA,
  LESSON_G3_M4_L3_CPA,
  LESSON_G3_M4_L4_CPA,
  LESSON_G3_M4_L5_CPA,
  LESSON_G3_M4_L6_CPA,
  LESSON_G3_M4_L7_CPA,
  LESSON_G3_M4_L8_CPA
];
