/**
 * Grade 2 - Module 2: Addition and Subtraction to 100
 * CPA-Aligned Lessons with Visual Models
 * 
 * Module Structure: 8 Lessons
 * - Lesson 1: Addition without Regrouping
 * - Lesson 2: Addition with Regrouping
 * - Lesson 3: Subtraction without Regrouping
 * - Lesson 4: Subtraction with Regrouping
 * - Lesson 5: Mental Math Strategies
 * - Lesson 6: Word Problems
 * - Lesson 7: Mid-Module Review
 * - Lesson 8: Module Assessment
 */

import { 
  LessonContent, 
  ExerciseType, 
  DifficultyLevel
} from '../../types/exercise';

// ============================================================================
// LESSON 1: Addition without Regrouping
// ============================================================================

export const LESSON_G2_M2_L1_CPA: LessonContent = {
  lessonId: 'g2-m2-l1-cpa',
  introduction: {
    title: { en: 'Addition without Regrouping', vi: 'Cộng không nhớ' },
    content: { en: 'Let\'s add 2-digit numbers!', vi: 'Hãy cộng số có 2 chữ số!' }
  },
  exercises: [
    {
      id: 'g2-m2-l1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Add: 23 + 14. Use blocks: 🟦🟦 (2 tens) + 🟦 (1 ten) = 3 tens. 🟨🟨🟨 (3 ones) + 🟨🟨🟨🟨 (4 ones) = 7 ones. What is 23 + 14?', vi: 'Cộng: 23 + 14. Dùng khối: 🟦🟦 (2 chục) + 🟦 (1 chục) = 3 chục. 🟨🟨🟨 (3 đơn vị) + 🟨🟨🟨🟨 (4 đơn vị) = 7 đơn vị. 23 + 14 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'THIRTY-FIVE', vi: 'BA MƯƠI LĂM' } },
        { id: 'b', content: { en: 'THIRTY-SEVEN', vi: 'BA MƯƠI BẢY' } },
        { id: 'c', content: { en: 'FORTY-SEVEN', vi: 'BỐN MƯƠI BẢY' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '23 + 14 = 37! Add tens, then add ones!', vi: '23 + 14 = 37! Cộng chục, sau đó cộng đơn vị!' }
    },
    {
      id: 'g2-m2-l1-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 32 + 25?', vi: '32 + 25 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 57,
      explanation: { en: '30 + 20 = 50, 2 + 5 = 7, so 32 + 25 = 57!', vi: '30 + 20 = 50, 2 + 5 = 7, vậy 32 + 25 = 57!' }
    },
    {
      id: 'g2-m2-l1-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at the place value chart: 41 + 36. Add tens: 4 + 3 = 7. Add ones: 1 + 6 = 7. What is the answer?', vi: 'Nhìn bảng giá trị vị trí: 41 + 36. Cộng chục: 4 + 3 = 7. Cộng đơn vị: 1 + 6 = 7. Đáp án là gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '67', vi: '67' } },
        { id: 'b', content: { en: '77', vi: '77' } },
        { id: 'c', content: { en: '87', vi: '87' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '41 + 36 = 77!', vi: '41 + 36 = 77!' }
    },
    {
      id: 'g2-m2-l1-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match the addition problems with answers', vi: 'Ghép bài toán cộng với đáp án' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'ans1', content: '55' },
        { id: 'ans2', content: '66' },
        { id: 'ans3', content: '88' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '22 + 33', vi: '22 + 33' }, correctItemIds: ['ans1'] },
        { id: 'zone2', label: { en: '33 + 33', vi: '33 + 33' }, correctItemIds: ['ans2'] },
        { id: 'zone3', label: { en: '44 + 44', vi: '44 + 44' }, correctItemIds: ['ans3'] }
      ],
      explanation: { en: 'Perfect! 22+33=55, 33+33=66, 44+44=88!', vi: 'Hoàn hảo! 22+33=55, 33+33=66, 44+44=88!' }
    },
    {
      id: 'g2-m2-l1-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 51 + 27?', vi: '51 + 27 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 78,
      explanation: { en: '50 + 20 = 70, 1 + 7 = 8, so 51 + 27 = 78!', vi: '50 + 20 = 70, 1 + 7 = 8, vậy 51 + 27 = 78!' }
    },
    {
      id: 'g2-m2-l1-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 62 + 15?', vi: '62 + 15 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 77,
      explanation: { en: '60 + 10 = 70, 2 + 5 = 7, so 62 + 15 = 77!', vi: '60 + 10 = 70, 2 + 5 = 7, vậy 62 + 15 = 77!' }
    },
    {
      id: 'g2-m2-l1-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Tom has 34 red marbles and 23 blue marbles. How many marbles does he have in total?', vi: 'Tom có 34 viên bi đỏ và 23 viên bi xanh. Tổng cộng anh ấy có bao nhiêu viên bi?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 57,
      unit: { en: 'marbles', vi: 'viên bi' },
      explanation: { en: '34 + 23 = 57 marbles!', vi: '34 + 23 = 57 viên bi!' }
    },
    {
      id: 'g2-m2-l1-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match addition problems with answers', vi: 'Ghép bài toán cộng với đáp án' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '21 + 34' },
        { id: 'left2', content: '42 + 25' },
        { id: 'left3', content: '31 + 46' },
        { id: 'left4', content: '52 + 13' }
      ],
      rightItems: [
        { id: 'right1', content: '55' },
        { id: 'right2', content: '67' },
        { id: 'right3', content: '77' },
        { id: 'right4', content: '65' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You can add without regrouping!', vi: 'Xuất sắc! Bạn có thể cộng không nhớ!' }
    }
  ],
  summary: {
    title: { en: 'Great Start! ➕', vi: 'Khởi đầu tuyệt vời! ➕' },
    keyPoints: [
      { en: 'You learned addition without regrouping', vi: 'Bạn đã học cộng không nhớ' },
      { en: 'Add tens first, then ones', vi: 'Cộng chục trước, sau đó đơn vị' },
      { en: 'No carrying needed!', vi: 'Không cần nhớ!' }
    ],
    vocabularyReview: [
      { word: 'ADDITION', translation: 'Phép cộng', example: { en: 'ADDITION problems', vi: 'Bài toán PHÉP CỘNG' } },
      { word: 'REGROUPING', translation: 'Nhớ', example: { en: 'Without REGROUPING', vi: 'Không NHỚ' } }
    ]
  }
};

// ============================================================================
// LESSON 2: Addition with Regrouping
// ============================================================================

export const LESSON_G2_M2_L2_CPA: LessonContent = {
  lessonId: 'g2-m2-l2-cpa',
  introduction: {
    title: { en: 'Addition with Regrouping', vi: 'Cộng có nhớ' },
    content: { en: 'Let\'s learn to regroup when adding!', vi: 'Hãy học nhớ khi cộng!' }
  },
  exercises: [
    {
      id: 'g2-m2-l2-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Add: 27 + 15. Ones: 7 + 5 = 12 (regroup 10 ones as 1 ten). Tens: 2 + 1 + 1 = 4. What is 27 + 15?', vi: 'Cộng: 27 + 15. Đơn vị: 7 + 5 = 12 (nhớ 10 đơn vị thành 1 chục). Chục: 2 + 1 + 1 = 4. 27 + 15 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'THIRTY-TWO', vi: 'BA MƯƠI HAI' } },
        { id: 'b', content: { en: 'FORTY-TWO', vi: 'BỐN MƯƠI HAI' } },
        { id: 'c', content: { en: 'FIFTY-TWO', vi: 'NĂM MƯƠI HAI' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '27 + 15 = 42! Remember to regroup!', vi: '27 + 15 = 42! Nhớ phải nhớ!' }
    },
    {
      id: 'g2-m2-l2-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 38 + 24?', vi: '38 + 24 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 62,
      explanation: { en: '8 + 4 = 12 (regroup), 3 + 2 + 1 = 6, so 38 + 24 = 62!', vi: '8 + 4 = 12 (nhớ), 3 + 2 + 1 = 6, vậy 38 + 24 = 62!' }
    },
    {
      id: 'g2-m2-l2-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Add 46 + 37. Do we need to regroup?', vi: 'Cộng 46 + 37. Có cần nhớ không?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Yes, 6 + 7 = 13', vi: 'Có, 6 + 7 = 13' } },
        { id: 'b', content: { en: 'No regrouping needed', vi: 'Không cần nhớ' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Yes! 6 + 7 = 13, so we regroup. 46 + 37 = 83!', vi: 'Có! 6 + 7 = 13, nên chúng ta nhớ. 46 + 37 = 83!' }
    },
    {
      id: 'g2-m2-l2-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match problems that need regrouping', vi: 'Ghép bài toán cần nhớ' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'ans1', content: '54' },
        { id: 'ans2', content: '71' },
        { id: 'ans3', content: '93' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '28 + 26', vi: '28 + 26' }, correctItemIds: ['ans1'] },
        { id: 'zone2', label: { en: '35 + 36', vi: '35 + 36' }, correctItemIds: ['ans2'] },
        { id: 'zone3', label: { en: '47 + 46', vi: '47 + 46' }, correctItemIds: ['ans3'] }
      ],
      explanation: { en: 'Perfect! All need regrouping!', vi: 'Hoàn hảo! Tất cả đều cần nhớ!' }
    },
    {
      id: 'g2-m2-l2-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 59 + 23?', vi: '59 + 23 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 82,
      explanation: { en: '9 + 3 = 12 (regroup), 5 + 2 + 1 = 8, so 59 + 23 = 82!', vi: '9 + 3 = 12 (nhớ), 5 + 2 + 1 = 8, vậy 59 + 23 = 82!' }
    },
    {
      id: 'g2-m2-l2-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 67 + 28?', vi: '67 + 28 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 95,
      explanation: { en: '7 + 8 = 15 (regroup), 6 + 2 + 1 = 9, so 67 + 28 = 95!', vi: '7 + 8 = 15 (nhớ), 6 + 2 + 1 = 9, vậy 67 + 28 = 95!' }
    },
    {
      id: 'g2-m2-l2-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A store sold 48 toys on Monday and 35 toys on Tuesday. How many toys did they sell in total?', vi: 'Một cửa hàng bán 48 đồ chơi vào thứ Hai và 35 đồ chơi vào thứ Ba. Họ bán tổng cộng bao nhiêu đồ chơi?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 83,
      unit: { en: 'toys', vi: 'đồ chơi' },
      explanation: { en: '48 + 35 = 83 toys!', vi: '48 + 35 = 83 đồ chơi!' }
    },
    {
      id: 'g2-m2-l2-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match addition with regrouping', vi: 'Ghép phép cộng có nhớ' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '29 + 34' },
        { id: 'left2', content: '56 + 27' },
        { id: 'left3', content: '38 + 45' },
        { id: 'left4', content: '49 + 36' }
      ],
      rightItems: [
        { id: 'right1', content: '63' },
        { id: 'right2', content: '83' },
        { id: 'right3', content: '83' },
        { id: 'right4', content: '85' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right2' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You master regrouping!', vi: 'Xuất sắc! Bạn thành thạo nhớ!' }
    }
  ],
  summary: {
    title: { en: 'Well Done! ➕', vi: 'Làm tốt lắm! ➕' },
    keyPoints: [
      { en: 'You learned addition with regrouping', vi: 'Bạn đã học cộng có nhớ' },
      { en: '10 ones = 1 ten', vi: '10 đơn vị = 1 chục' },
      { en: 'Regroup when ones add to 10 or more!', vi: 'Nhớ khi đơn vị cộng lại từ 10 trở lên!' }
    ],
    vocabularyReview: [
      { word: 'REGROUP', translation: 'Nhớ', example: { en: 'REGROUP 10 ones', vi: 'NHỚ 10 đơn vị' } },
      { word: 'CARRY', translation: 'Nhớ', example: { en: 'CARRY to tens', vi: 'NHỚ sang chục' } }
    ]
  }
};

// ============================================================================
// LESSON 3: Subtraction without Regrouping
// ============================================================================

export const LESSON_G2_M2_L3_CPA: LessonContent = {
  lessonId: 'g2-m2-l3-cpa',
  introduction: {
    title: { en: 'Subtraction without Regrouping', vi: 'Trừ không mượn' },
    content: { en: 'Let\'s subtract 2-digit numbers!', vi: 'Hãy trừ số có 2 chữ số!' }
  },
  exercises: [
    {
      id: 'g2-m2-l3-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Subtract: 48 - 23. Tens: 4 - 2 = 2. Ones: 8 - 3 = 5. What is 48 - 23?', vi: 'Trừ: 48 - 23. Chục: 4 - 2 = 2. Đơn vị: 8 - 3 = 5. 48 - 23 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'TWENTY-FIVE', vi: 'HAI MƯƠI LĂM' } },
        { id: 'b', content: { en: 'THIRTY-FIVE', vi: 'BA MƯƠI LĂM' } },
        { id: 'c', content: { en: 'FORTY-FIVE', vi: 'BỐN MƯƠI LĂM' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '48 - 23 = 25!', vi: '48 - 23 = 25!' }
    },
    {
      id: 'g2-m2-l3-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 67 - 34?', vi: '67 - 34 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 33,
      explanation: { en: '60 - 30 = 30, 7 - 4 = 3, so 67 - 34 = 33!', vi: '60 - 30 = 30, 7 - 4 = 3, vậy 67 - 34 = 33!' }
    },
    {
      id: 'g2-m2-l3-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Subtract: 89 - 56. What is the answer?', vi: 'Trừ: 89 - 56. Đáp án là gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '23', vi: '23' } },
        { id: 'b', content: { en: '33', vi: '33' } },
        { id: 'c', content: { en: '43', vi: '43' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '89 - 56 = 33!', vi: '89 - 56 = 33!' }
    },
    {
      id: 'g2-m2-l3-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match subtraction problems', vi: 'Ghép bài toán trừ' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'ans1', content: '22' },
        { id: 'ans2', content: '33' },
        { id: 'ans3', content: '44' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '55 - 33', vi: '55 - 33' }, correctItemIds: ['ans1'] },
        { id: 'zone2', label: { en: '66 - 33', vi: '66 - 33' }, correctItemIds: ['ans2'] },
        { id: 'zone3', label: { en: '88 - 44', vi: '88 - 44' }, correctItemIds: ['ans3'] }
      ],
      explanation: { en: 'Perfect!', vi: 'Hoàn hảo!' }
    },
    {
      id: 'g2-m2-l3-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 78 - 45?', vi: '78 - 45 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 33,
      explanation: { en: '78 - 45 = 33!', vi: '78 - 45 = 33!' }
    },
    {
      id: 'g2-m2-l3-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 96 - 52?', vi: '96 - 52 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 44,
      explanation: { en: '96 - 52 = 44!', vi: '96 - 52 = 44!' }
    },
    {
      id: 'g2-m2-l3-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Sarah had 79 stickers. She gave 35 to her friend. How many stickers does Sarah have left?', vi: 'Sarah có 79 nhãn dán. Cô ấy cho bạn 35 cái. Sarah còn lại bao nhiêu nhãn dán?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 44,
      unit: { en: 'stickers', vi: 'nhãn dán' },
      explanation: { en: '79 - 35 = 44 stickers!', vi: '79 - 35 = 44 nhãn dán!' }
    },
    {
      id: 'g2-m2-l3-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match subtraction problems', vi: 'Ghép bài toán trừ' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '87 - 54' },
        { id: 'left2', content: '69 - 36' },
        { id: 'left3', content: '98 - 65' },
        { id: 'left4', content: '76 - 43' }
      ],
      rightItems: [
        { id: 'right1', content: '33' },
        { id: 'right2', content: '33' },
        { id: 'right3', content: '33' },
        { id: 'right4', content: '33' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'All equal 33!', vi: 'Tất cả đều bằng 33!' }
    }
  ],
  summary: {
    title: { en: 'Great Work! ➖', vi: 'Làm tốt lắm! ➖' },
    keyPoints: [
      { en: 'You learned subtraction without regrouping', vi: 'Bạn đã học trừ không mượn' },
      { en: 'Subtract tens, then ones', vi: 'Trừ chục, sau đó đơn vị' },
      { en: 'No borrowing needed!', vi: 'Không cần mượn!' }
    ],
    vocabularyReview: [
      { word: 'SUBTRACTION', translation: 'Phép trừ', example: { en: 'SUBTRACTION problems', vi: 'Bài toán PHÉP TRỪ' } }
    ]
  }
};

// ============================================================================
// LESSON 4: Subtraction with Regrouping
// ============================================================================

export const LESSON_G2_M2_L4_CPA: LessonContent = {
  lessonId: 'g2-m2-l4-cpa',
  introduction: {
    title: { en: 'Subtraction with Regrouping', vi: 'Trừ có mượn' },
    content: { en: 'Let\'s learn to borrow when subtracting!', vi: 'Hãy học mượn khi trừ!' }
  },
  exercises: [
    {
      id: 'g2-m2-l4-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Subtract: 42 - 17. Can\'t do 2 - 7, so borrow 1 ten. 12 - 7 = 5. 3 - 1 = 2. What is 42 - 17?', vi: 'Trừ: 42 - 17. Không thể làm 2 - 7, nên mượn 1 chục. 12 - 7 = 5. 3 - 1 = 2. 42 - 17 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'FIFTEEN', vi: 'MƯỜI LĂM' } },
        { id: 'b', content: { en: 'TWENTY-FIVE', vi: 'HAI MƯƠI LĂM' } },
        { id: 'c', content: { en: 'THIRTY-FIVE', vi: 'BA MƯƠI LĂM' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '42 - 17 = 25! Remember to borrow!', vi: '42 - 17 = 25! Nhớ phải mượn!' }
    },
    {
      id: 'g2-m2-l4-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 53 - 28?', vi: '53 - 28 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 25,
      explanation: { en: 'Borrow: 13 - 8 = 5, 4 - 2 = 2, so 53 - 28 = 25!', vi: 'Mượn: 13 - 8 = 5, 4 - 2 = 2, vậy 53 - 28 = 25!' }
    },
    {
      id: 'g2-m2-l4-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Subtract 61 - 34. Do we need to borrow?', vi: 'Trừ 61 - 34. Có cần mượn không?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Yes, 1 < 4', vi: 'Có, 1 < 4' } },
        { id: 'b', content: { en: 'No borrowing needed', vi: 'Không cần mượn' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Yes! 1 < 4, so we borrow. 61 - 34 = 27!', vi: 'Có! 1 < 4, nên chúng ta mượn. 61 - 34 = 27!' }
    },
    {
      id: 'g2-m2-l4-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match problems that need borrowing', vi: 'Ghép bài toán cần mượn' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'ans1', content: '18' },
        { id: 'ans2', content: '27' },
        { id: 'ans3', content: '36' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '42 - 24', vi: '42 - 24' }, correctItemIds: ['ans1'] },
        { id: 'zone2', label: { en: '51 - 24', vi: '51 - 24' }, correctItemIds: ['ans2'] },
        { id: 'zone3', label: { en: '60 - 24', vi: '60 - 24' }, correctItemIds: ['ans3'] }
      ],
      explanation: { en: 'Perfect! All need borrowing!', vi: 'Hoàn hảo! Tất cả đều cần mượn!' }
    },
    {
      id: 'g2-m2-l4-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 72 - 45?', vi: '72 - 45 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 27,
      explanation: { en: 'Borrow: 12 - 5 = 7, 6 - 4 = 2, so 72 - 45 = 27!', vi: 'Mượn: 12 - 5 = 7, 6 - 4 = 2, vậy 72 - 45 = 27!' }
    },
    {
      id: 'g2-m2-l4-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 85 - 38?', vi: '85 - 38 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 47,
      explanation: { en: 'Borrow: 15 - 8 = 7, 7 - 3 = 4, so 85 - 38 = 47!', vi: 'Mượn: 15 - 8 = 7, 7 - 3 = 4, vậy 85 - 38 = 47!' }
    },
    {
      id: 'g2-m2-l4-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A library had 64 books. 27 books were borrowed. How many books are left in the library?', vi: 'Một thư viện có 64 quyển sách. 27 quyển được mượn. Còn lại bao nhiêu quyển sách trong thư viện?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 37,
      unit: { en: 'books', vi: 'quyển sách' },
      explanation: { en: '64 - 27 = 37 books!', vi: '64 - 27 = 37 quyển sách!' }
    },
    {
      id: 'g2-m2-l4-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match subtraction with borrowing', vi: 'Ghép phép trừ có mượn' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '50 - 23' },
        { id: 'left2', content: '63 - 36' },
        { id: 'left3', content: '74 - 47' },
        { id: 'left4', content: '91 - 64' }
      ],
      rightItems: [
        { id: 'right1', content: '27' },
        { id: 'right2', content: '27' },
        { id: 'right3', content: '27' },
        { id: 'right4', content: '27' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! All equal 27!', vi: 'Xuất sắc! Tất cả đều bằng 27!' }
    }
  ],
  summary: {
    title: { en: 'Fantastic! ➖', vi: 'Tuyệt vời! ➖' },
    keyPoints: [
      { en: 'You learned subtraction with regrouping', vi: 'Bạn đã học trừ có mượn' },
      { en: 'Borrow 1 ten when needed', vi: 'Mượn 1 chục khi cần' },
      { en: '1 ten = 10 ones!', vi: '1 chục = 10 đơn vị!' }
    ],
    vocabularyReview: [
      { word: 'BORROW', translation: 'Mượn', example: { en: 'BORROW from tens', vi: 'MƯỢN từ chục' } },
      { word: 'REGROUP', translation: 'Mượn', example: { en: 'REGROUP to subtract', vi: 'MƯỢN để trừ' } }
    ]
  }
};

// ============================================================================
// LESSON 5: Mental Math Strategies
// ============================================================================

export const LESSON_G2_M2_L5_CPA: LessonContent = {
  lessonId: 'g2-m2-l5-cpa',
  introduction: {
    title: { en: 'Mental Math Strategies', vi: 'Chiến lược tính nhẩm' },
    content: { en: 'Let\'s learn quick mental math!', vi: 'Hãy học tính nhẩm nhanh!' }
  },
  exercises: [
    {
      id: 'g2-m2-l5-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'To add 29 + 15, think: 30 + 15 = 45, then subtract 1 = 44. What is 29 + 15?', vi: 'Để cộng 29 + 15, nghĩ: 30 + 15 = 45, sau đó trừ 1 = 44. 29 + 15 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '43', vi: '43' } },
        { id: 'b', content: { en: '44', vi: '44' } },
        { id: 'c', content: { en: '45', vi: '45' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '29 + 15 = 44! Round to 30 strategy!', vi: '29 + 15 = 44! Chiến lược làm tròn 30!' }
    },
    {
      id: 'g2-m2-l5-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Quick! 50 + 25 = ?', vi: 'Nhanh! 50 + 25 = ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 75,
      explanation: { en: '50 + 25 = 75!', vi: '50 + 25 = 75!' }
    },
    {
      id: 'g2-m2-l5-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'To subtract 52 - 19, think: 52 - 20 = 32, then add 1 = 33. What is 52 - 19?', vi: 'Để trừ 52 - 19, nghĩ: 52 - 20 = 32, sau đó cộng 1 = 33. 52 - 19 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '32', vi: '32' } },
        { id: 'b', content: { en: '33', vi: '33' } },
        { id: 'c', content: { en: '34', vi: '34' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '52 - 19 = 33! Round to 20 strategy!', vi: '52 - 19 = 33! Chiến lược làm tròn 20!' }
    },
    {
      id: 'g2-m2-l5-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match the strategy', vi: 'Ghép chiến lược' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'strat1', content: 'Round up' },
        { id: 'strat2', content: 'Use tens' },
        { id: 'strat3', content: 'Break apart' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '39 + 21 → 40 + 20', vi: '39 + 21 → 40 + 20' }, correctItemIds: ['strat1'] },
        { id: 'zone2', label: { en: '45 + 30', vi: '45 + 30' }, correctItemIds: ['strat2'] },
        { id: 'zone3', label: { en: '34 + 25 → 30+20, 4+5', vi: '34 + 25 → 30+20, 4+5' }, correctItemIds: ['strat3'] }
      ],
      explanation: { en: 'Perfect! You know strategies!', vi: 'Hoàn hảo! Bạn biết chiến lược!' }
    },
    {
      id: 'g2-m2-l5-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Use mental math: 48 + 22 = ?', vi: 'Dùng tính nhẩm: 48 + 22 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 70,
      explanation: { en: '48 + 22 = 70! Think: 50 + 20!', vi: '48 + 22 = 70! Nghĩ: 50 + 20!' }
    },
    {
      id: 'g2-m2-l5-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Quick! 75 - 25 = ?', vi: 'Nhanh! 75 - 25 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 50,
      explanation: { en: '75 - 25 = 50!', vi: '75 - 25 = 50!' }
    },
    {
      id: 'g2-m2-l5-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Emma needs to add 38 + 27 quickly in her head. What strategy should she use? What is the answer?', vi: 'Emma cần cộng 38 + 27 nhanh trong đầu. Cô ấy nên dùng chiến lược nào? Đáp án là gì?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 65,
      explanation: { en: '38 + 27 = 65! Think: 40 + 25!', vi: '38 + 27 = 65! Nghĩ: 40 + 25!' }
    },
    {
      id: 'g2-m2-l5-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match mental math problems', vi: 'Ghép bài toán tính nhẩm' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '49 + 21' },
        { id: 'left2', content: '60 - 15' },
        { id: 'left3', content: '35 + 35' },
        { id: 'left4', content: '80 - 30' }
      ],
      rightItems: [
        { id: 'right1', content: '70' },
        { id: 'right2', content: '45' },
        { id: 'right3', content: '70' },
        { id: 'right4', content: '50' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right1' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent mental math!', vi: 'Tính nhẩm xuất sắc!' }
    }
  ],
  summary: {
    title: { en: 'Amazing! 🧠', vi: 'Tuyệt vời! 🧠' },
    keyPoints: [
      { en: 'You learned mental math strategies', vi: 'Bạn đã học chiến lược tính nhẩm' },
      { en: 'Round numbers to make it easier', vi: 'Làm tròn số để dễ hơn' },
      { en: 'Use tens and friendly numbers!', vi: 'Dùng chục và số thân thiện!' }
    ],
    vocabularyReview: [
      { word: 'MENTAL MATH', translation: 'Tính nhẩm', example: { en: 'MENTAL MATH strategies', vi: 'Chiến lược TÍNH NHẨM' } },
      { word: 'STRATEGY', translation: 'Chiến lược', example: { en: 'Use a STRATEGY', vi: 'Dùng CHIẾN LƯỢC' } }
    ]
  }
};

// ============================================================================
// LESSON 6: Word Problems
// ============================================================================

export const LESSON_G2_M2_L6_CPA: LessonContent = {
  lessonId: 'g2-m2-l6-cpa',
  introduction: {
    title: { en: 'Word Problems', vi: 'Bài toán có lời văn' },
    content: { en: 'Let\'s solve real-world problems!', vi: 'Hãy giải bài toán thực tế!' }
  },
  exercises: [
    {
      id: 'g2-m2-l6-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'There are 25 red apples and 18 green apples. How many apples in total?', vi: 'Có 25 quả táo đỏ và 18 quả táo xanh. Tổng cộng bao nhiêu quả táo?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '33 apples', vi: '33 quả táo' } },
        { id: 'b', content: { en: '43 apples', vi: '43 quả táo' } },
        { id: 'c', content: { en: '53 apples', vi: '53 quả táo' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '25 + 18 = 43 apples!', vi: '25 + 18 = 43 quả táo!' }
    },
    {
      id: 'g2-m2-l6-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A store had 67 toys. They sold 29 toys. How many toys are left?', vi: 'Một cửa hàng có 67 đồ chơi. Họ bán 29 đồ chơi. Còn lại bao nhiêu đồ chơi?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 38,
      unit: { en: 'toys', vi: 'đồ chơi' },
      explanation: { en: '67 - 29 = 38 toys!', vi: '67 - 29 = 38 đồ chơi!' }
    },
    {
      id: 'g2-m2-l6-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Tom has 34 marbles. His friend gives him 28 more. How many marbles does Tom have now?', vi: 'Tom có 34 viên bi. Bạn anh ấy cho thêm 28 viên. Tom có bao nhiêu viên bi bây giờ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '52 marbles', vi: '52 viên bi' } },
        { id: 'b', content: { en: '62 marbles', vi: '62 viên bi' } },
        { id: 'c', content: { en: '72 marbles', vi: '72 viên bi' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '34 + 28 = 62 marbles!', vi: '34 + 28 = 62 viên bi!' }
    },
    {
      id: 'g2-m2-l6-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match the word problem with the operation', vi: 'Ghép bài toán với phép tính' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'add', content: 'Addition' },
        { id: 'sub', content: 'Subtraction' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Combine two groups', vi: 'Gộp hai nhóm' }, correctItemIds: ['add'] },
        { id: 'zone2', label: { en: 'Take away some', vi: 'Lấy đi một số' }, correctItemIds: ['sub'] },
        { id: 'zone3', label: { en: 'Find how many more', vi: 'Tìm thêm bao nhiêu' }, correctItemIds: ['add'] }
      ],
      explanation: { en: 'Perfect! You know when to add or subtract!', vi: 'Hoàn hảo! Bạn biết khi nào cộng hoặc trừ!' }
    },
    {
      id: 'g2-m2-l6-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A library has 85 books. 37 books are checked out. How many books are still in the library?', vi: 'Một thư viện có 85 quyển sách. 37 quyển được mượn. Còn lại bao nhiêu quyển sách trong thư viện?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 48,
      unit: { en: 'books', vi: 'quyển sách' },
      explanation: { en: '85 - 37 = 48 books!', vi: '85 - 37 = 48 quyển sách!' }
    },
    {
      id: 'g2-m2-l6-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Sarah collected 46 shells on Monday and 35 shells on Tuesday. How many shells did she collect in total?', vi: 'Sarah thu thập 46 vỏ sò vào thứ Hai và 35 vỏ sò vào thứ Ba. Cô ấy thu thập tổng cộng bao nhiêu vỏ sò?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 81,
      unit: { en: 'shells', vi: 'vỏ sò' },
      explanation: { en: '46 + 35 = 81 shells!', vi: '46 + 35 = 81 vỏ sò!' }
    },
    {
      id: 'g2-m2-l6-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A school has 72 students in Grade 1 and 68 students in Grade 2. Grade 1 has 15 students absent today. How many Grade 1 students are at school today?', vi: 'Một trường có 72 học sinh lớp 1 và 68 học sinh lớp 2. Lớp 1 có 15 học sinh vắng mặt hôm nay. Có bao nhiêu học sinh lớp 1 ở trường hôm nay?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 57,
      unit: { en: 'students', vi: 'học sinh' },
      explanation: { en: '72 - 15 = 57 students!', vi: '72 - 15 = 57 học sinh!' }
    },
    {
      id: 'g2-m2-l6-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match word problems with answers', vi: 'Ghép bài toán với đáp án' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '45 + 27' },
        { id: 'left2', content: '83 - 36' },
        { id: 'left3', content: '56 + 28' },
        { id: 'left4', content: '91 - 44' }
      ],
      rightItems: [
        { id: 'right1', content: '72' },
        { id: 'right2', content: '47' },
        { id: 'right3', content: '84' },
        { id: 'right4', content: '47' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right2' }
      ],
      explanation: { en: 'Great problem solving!', vi: 'Giải bài toán tuyệt vời!' }
    }
  ],
  summary: {
    title: { en: 'Excellent! 📖', vi: 'Xuất sắc! 📖' },
    keyPoints: [
      { en: 'You learned to solve word problems', vi: 'Bạn đã học giải bài toán có lời văn' },
      { en: 'Read carefully to understand', vi: 'Đọc kỹ để hiểu' },
      { en: 'Choose the right operation!', vi: 'Chọn phép tính đúng!' }
    ],
    vocabularyReview: [
      { word: 'WORD PROBLEM', translation: 'Bài toán có lời văn', example: { en: 'Solve WORD PROBLEMS', vi: 'Giải BÀI TOÁN CÓ LỜI VĂN' } },
      { word: 'OPERATION', translation: 'Phép tính', example: { en: 'Choose an OPERATION', vi: 'Chọn PHÉP TÍNH' } }
    ]
  }
};

// ============================================================================
// LESSON 7: Mid-Module Review
// ============================================================================

export const LESSON_G2_M2_L7_CPA: LessonContent = {
  lessonId: 'g2-m2-l7-cpa',
  introduction: {
    title: { en: 'Mid-Module Review', vi: 'Ôn tập giữa module' },
    content: { en: 'Let\'s review addition and subtraction!', vi: 'Hãy ôn tập cộng và trừ!' }
  },
  exercises: [
    {
      id: 'g2-m2-l7-ex1',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 34 + 25?', vi: '34 + 25 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 59,
      explanation: { en: '34 + 25 = 59!', vi: '34 + 25 = 59!' }
    },
    {
      id: 'g2-m2-l7-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 67 - 32?', vi: '67 - 32 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 35,
      explanation: { en: '67 - 32 = 35!', vi: '67 - 32 = 35!' }
    },
    {
      id: 'g2-m2-l7-ex3',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Add with regrouping: 48 + 36', vi: 'Cộng có nhớ: 48 + 36' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 84,
      explanation: { en: '48 + 36 = 84!', vi: '48 + 36 = 84!' }
    },
    {
      id: 'g2-m2-l7-ex4',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Subtract with borrowing: 52 - 27', vi: 'Trừ có mượn: 52 - 27' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 25,
      explanation: { en: '52 - 27 = 25!', vi: '52 - 27 = 25!' }
    },
    {
      id: 'g2-m2-l7-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Mental math: 50 + 35', vi: 'Tính nhẩm: 50 + 35' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 85,
      explanation: { en: '50 + 35 = 85!', vi: '50 + 35 = 85!' }
    },
    {
      id: 'g2-m2-l7-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Mental math: 70 - 25', vi: 'Tính nhẩm: 70 - 25' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 45,
      explanation: { en: '70 - 25 = 45!', vi: '70 - 25 = 45!' }
    },
    {
      id: 'g2-m2-l7-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Word problem: A farmer has 56 chickens and 38 ducks. How many birds in total?', vi: 'Bài toán: Một nông dân có 56 con gà và 38 con vịt. Tổng cộng bao nhiêu con chim?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 94,
      unit: { en: 'birds', vi: 'con chim' },
      explanation: { en: '56 + 38 = 94 birds!', vi: '56 + 38 = 94 con chim!' }
    },
    {
      id: 'g2-m2-l7-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Review: Match all concepts', vi: 'Ôn tập: Ghép tất cả khái niệm' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Addition without regrouping' },
        { id: 'left2', content: 'Addition with regrouping' },
        { id: 'left3', content: 'Subtraction without borrowing' },
        { id: 'left4', content: 'Subtraction with borrowing' }
      ],
      rightItems: [
        { id: 'right1', content: '23 + 45' },
        { id: 'right2', content: '38 + 27' },
        { id: 'right3', content: '67 - 34' },
        { id: 'right4', content: '52 - 28' }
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
      { en: 'You reviewed all addition and subtraction', vi: 'Bạn đã ôn tập tất cả cộng và trừ' },
      { en: 'With and without regrouping', vi: 'Có và không có nhớ/mượn' },
      { en: 'Ready for assessment!', vi: 'Sẵn sàng cho đánh giá!' }
    ],
    vocabularyReview: [
      { word: 'REVIEW', translation: 'Ôn tập', example: { en: 'REVIEW skills', vi: 'ÔN TẬP kỹ năng' } }
    ]
  }
};

// ============================================================================
// LESSON 8: Module Assessment
// ============================================================================

export const LESSON_G2_M2_L8_CPA: LessonContent = {
  lessonId: 'g2-m2-l8-cpa',
  introduction: {
    title: { en: 'Module Assessment', vi: 'Đánh giá module' },
    content: { en: 'Show what you learned!', vi: 'Cho thấy những gì bạn đã học!' }
  },
  exercises: [
    {
      id: 'g2-m2-l8-ex1',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 42 + 36?', vi: '42 + 36 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 78,
      explanation: { en: '42 + 36 = 78!', vi: '42 + 36 = 78!' }
    },
    {
      id: 'g2-m2-l8-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 85 - 42?', vi: '85 - 42 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 43,
      explanation: { en: '85 - 42 = 43!', vi: '85 - 42 = 43!' }
    },
    {
      id: 'g2-m2-l8-ex3',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Add: 57 + 28', vi: 'Cộng: 57 + 28' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 85,
      explanation: { en: '57 + 28 = 85!', vi: '57 + 28 = 85!' }
    },
    {
      id: 'g2-m2-l8-ex4',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Subtract: 73 - 36', vi: 'Trừ: 73 - 36' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 37,
      explanation: { en: '73 - 36 = 37!', vi: '73 - 36 = 37!' }
    },
    {
      id: 'g2-m2-l8-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 64 + 29?', vi: '64 + 29 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 93,
      explanation: { en: '64 + 29 = 93!', vi: '64 + 29 = 93!' }
    },
    {
      id: 'g2-m2-l8-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 90 - 47?', vi: '90 - 47 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 43,
      explanation: { en: '90 - 47 = 43!', vi: '90 - 47 = 43!' }
    },
    {
      id: 'g2-m2-l8-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Final challenge: A school collected 68 books in Week 1 and 47 books in Week 2. They gave away 35 books to another school. How many books do they have now?', vi: 'Thử thách cuối: Một trường thu thập 68 quyển sách trong Tuần 1 và 47 quyển sách trong Tuần 2. Họ tặng 35 quyển sách cho trường khác. Họ còn lại bao nhiêu quyển sách?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 80,
      unit: { en: 'books', vi: 'quyển sách' },
      explanation: { en: '68 + 47 = 115, then 115 - 35 = 80 books!', vi: '68 + 47 = 115, sau đó 115 - 35 = 80 quyển sách!' }
    },
    {
      id: 'g2-m2-l8-ex8',
      type: ExerciseType.SORTING,
      question: { en: 'Sort these answers from smallest to largest', vi: 'Sắp xếp các đáp án từ nhỏ đến lớn' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      items: [
        { id: 'ans1', content: '45+38=83' },
        { id: 'ans2', content: '90-35=55' },
        { id: 'ans3', content: '56+28=84' },
        { id: 'ans4', content: '72-18=54' }
      ],
      correctOrder: ['ans2', 'ans4', 'ans1', 'ans3'],
      sortCriteria: { en: 'Smallest to Largest', vi: 'Nhỏ nhất đến lớn nhất' },
      explanation: { en: 'Perfect! 54, 55, 83, 84!', vi: 'Hoàn hảo! 54, 55, 83, 84!' }
    }
  ],
  summary: {
    title: { en: 'Module Complete! 🏆', vi: 'Hoàn thành module! 🏆' },
    keyPoints: [
      { en: 'You mastered addition and subtraction to 100!', vi: 'Bạn đã thành thạo cộng và trừ đến 100!' },
      { en: 'With and without regrouping', vi: 'Có và không có nhớ/mượn' },
      { en: 'Ready for Module 3!', vi: 'Sẵn sàng cho Module 3!' }
    ],
    vocabularyReview: [
      { word: 'MASTERY', translation: 'Thành thạo', example: { en: 'Achieved MASTERY', vi: 'Đạt được SỰ THÀNH THẠO' } },
      { word: 'COMPLETE', translation: 'Hoàn thành', example: { en: 'Module COMPLETE', vi: 'Module HOÀN THÀNH' } }
    ]
  }
};

// Export all lessons
export const grade2Module2CPALessons = [
  LESSON_G2_M2_L1_CPA,
  LESSON_G2_M2_L2_CPA,
  LESSON_G2_M2_L3_CPA,
  LESSON_G2_M2_L4_CPA,
  LESSON_G2_M2_L5_CPA,
  LESSON_G2_M2_L6_CPA,
  LESSON_G2_M2_L7_CPA,
  LESSON_G2_M2_L8_CPA
];
