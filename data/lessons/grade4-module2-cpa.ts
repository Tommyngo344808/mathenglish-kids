/**
 * Grade 4 - Module 2: Long Division
 * CPA-Aligned Lessons with Visual Models
 * 
 * Module Structure: 8 Lessons
 * - Lesson 1: Understanding Division Concepts
 * - Lesson 2: Dividing by 1-Digit Numbers (No Remainder)
 * - Lesson 3: Dividing with Remainders
 * - Lesson 4: Long Division Algorithm
 * - Lesson 5: Dividing 3-Digit by 1-Digit Numbers
 * - Lesson 6: Division Word Problems
 * - Lesson 7: Mid-Module Review
 * - Lesson 8: Module Assessment
 */

import { 
  LessonContent, 
  ExerciseType, 
  DifficultyLevel
} from '../../types/exercise';

// ============================================================================
// LESSON 1: Understanding Division Concepts
// ============================================================================

export const LESSON_G4_M2_L1_CPA: LessonContent = {
  lessonId: 'g4-m2-l1-cpa',
  introduction: {
    title: { en: 'Understanding Division Concepts', vi: 'Hiểu khái niệm phép chia' },
    content: { en: 'Let\'s explore division as sharing equally!', vi: 'Hãy khám phá phép chia như chia đều!' }
  },
  exercises: [
    {
      id: 'g4-m2-l1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at 12 counters divided into 3 equal groups. How many in each group?', vi: 'Nhìn 12 quân cờ chia thành 3 nhóm bằng nhau. Bao nhiêu trong mỗi nhóm?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '3', vi: '3' } },
        { id: 'b', content: { en: '4', vi: '4' } },
        { id: 'c', content: { en: '5', vi: '5' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '12 ÷ 3 = 4 in each group!', vi: '12 ÷ 3 = 4 trong mỗi nhóm!' }
    },
    {
      id: 'g4-m2-l1-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Using base-10 blocks: 20 ones shared among 4 groups. How many ones per group?', vi: 'Dùng khối cơ số 10: 20 đơn vị chia cho 4 nhóm. Bao nhiêu đơn vị mỗi nhóm?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '4', vi: '4' } },
        { id: 'b', content: { en: '5', vi: '5' } },
        { id: 'c', content: { en: '6', vi: '6' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '20 ÷ 4 = 5!', vi: '20 ÷ 4 = 5!' }
    },
    {
      id: 'g4-m2-l1-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What is 24 ÷ 6?', vi: '24 ÷ 6 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '3', vi: '3' } },
        { id: 'b', content: { en: '4', vi: '4' } },
        { id: 'c', content: { en: '5', vi: '5' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '24 ÷ 6 = 4!', vi: '24 ÷ 6 = 4!' }
    },
    {
      id: 'g4-m2-l1-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match divisions with quotients', vi: 'Ghép phép chia với thương' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'quot1', content: '5' },
        { id: 'quot2', content: '6' },
        { id: 'quot3', content: '7' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '30 ÷ 6', vi: '30 ÷ 6' }, correctItemIds: ['quot1'] },
        { id: 'zone2', label: { en: '36 ÷ 6', vi: '36 ÷ 6' }, correctItemIds: ['quot2'] },
        { id: 'zone3', label: { en: '42 ÷ 6', vi: '42 ÷ 6' }, correctItemIds: ['quot3'] }
      ],
      explanation: { en: 'Perfect! You understand division!', vi: 'Hoàn hảo! Bạn hiểu phép chia!' }
    },
    {
      id: 'g4-m2-l1-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 48 ÷ 8 = ?', vi: 'Tính: 48 ÷ 8 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '5', vi: '5' } },
        { id: 'b', content: { en: '6', vi: '6' } },
        { id: 'c', content: { en: '7', vi: '7' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '48 ÷ 8 = 6!', vi: '48 ÷ 8 = 6!' }
    },
    {
      id: 'g4-m2-l1-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What is 63 ÷ 9?', vi: '63 ÷ 9 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '6', vi: '6' } },
        { id: 'b', content: { en: '7', vi: '7' } },
        { id: 'c', content: { en: '8', vi: '8' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '63 ÷ 9 = 7!', vi: '63 ÷ 9 = 7!' }
    },
    {
      id: 'g4-m2-l1-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'There are 56 cookies to share equally among 7 friends. How many cookies does each friend get?', vi: 'Có 56 bánh quy chia đều cho 7 bạn. Mỗi bạn nhận bao nhiêu bánh?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '7 cookies', vi: '7 bánh' } },
        { id: 'b', content: { en: '8 cookies', vi: '8 bánh' } },
        { id: 'c', content: { en: '9 cookies', vi: '9 bánh' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '56 ÷ 7 = 8 cookies each!', vi: '56 ÷ 7 = 8 bánh mỗi người!' }
    },
    {
      id: 'g4-m2-l1-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match divisions with quotients', vi: 'Ghép phép chia với thương' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '32 ÷ 4' },
        { id: 'left2', content: '45 ÷ 5' },
        { id: 'left3', content: '54 ÷ 6' },
        { id: 'left4', content: '72 ÷ 8' }
      ],
      rightItems: [
        { id: 'right1', content: '8' },
        { id: 'right2', content: '9' },
        { id: 'right3', content: '9' },
        { id: 'right4', content: '9' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered basic division!', vi: 'Xuất sắc! Bạn đã thành thạo phép chia cơ bản!' }
    }
  ],
  summary: {
    title: { en: 'Great Start! ➗', vi: 'Khởi đầu tuyệt vời! ➗' },
    keyPoints: [
      { en: 'Division means sharing equally', vi: 'Phép chia nghĩa là chia đều' },
      { en: 'Dividend ÷ Divisor = Quotient', vi: 'Số bị chia ÷ Số chia = Thương' },
      { en: 'Division is the opposite of multiplication!', vi: 'Phép chia là nghịch đảo của phép nhân!' }
    ],
    vocabularyReview: [
      { word: 'DIVIDE', translation: 'Chia', example: { en: 'DIVIDE equally', vi: 'CHIA đều' } },
      { word: 'QUOTIENT', translation: 'Thương', example: { en: 'The QUOTIENT is the answer', vi: 'THƯƠNG là đáp án' } },
      { word: 'DIVIDEND', translation: 'Số bị chia', example: { en: 'The DIVIDEND is divided', vi: 'SỐ BỊ CHIA được chia' } }
    ]
  }
};

// ============================================================================
// LESSON 2: Dividing by 1-Digit Numbers (No Remainder)
// ============================================================================

export const LESSON_G4_M2_L2_CPA: LessonContent = {
  lessonId: 'g4-m2-l2-cpa',
  introduction: {
    title: { en: 'Dividing by 1-Digit Numbers (No Remainder)', vi: 'Chia cho số 1 chữ số (Không dư)' },
    content: { en: 'Let\'s divide larger numbers evenly!', vi: 'Hãy chia các số lớn hơn đều!' }
  },
  exercises: [
    {
      id: 'g4-m2-l2-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at base-10 blocks: 60 ÷ 3 = ? (6 tens ÷ 3)', vi: 'Nhìn khối cơ số 10: 60 ÷ 3 = ? (6 chục ÷ 3)' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '15', vi: '15' } },
        { id: 'b', content: { en: '20', vi: '20' } },
        { id: 'c', content: { en: '25', vi: '25' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '60 ÷ 3 = 20 (2 tens)!', vi: '60 ÷ 3 = 20 (2 chục)!' }
    },
    {
      id: 'g4-m2-l2-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Using place value: 84 ÷ 4 = (80 ÷ 4) + (4 ÷ 4) = 20 + 1 = ?', vi: 'Dùng giá trị vị trí: 84 ÷ 4 = (80 ÷ 4) + (4 ÷ 4) = 20 + 1 = ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '20', vi: '20' } },
        { id: 'b', content: { en: '21', vi: '21' } },
        { id: 'c', content: { en: '22', vi: '22' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '84 ÷ 4 = 21!', vi: '84 ÷ 4 = 21!' }
    },
    {
      id: 'g4-m2-l2-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 96 ÷ 6 = ?', vi: 'Tính: 96 ÷ 6 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '14', vi: '14' } },
        { id: 'b', content: { en: '16', vi: '16' } },
        { id: 'c', content: { en: '18', vi: '18' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '96 ÷ 6 = 16!', vi: '96 ÷ 6 = 16!' }
    },
    {
      id: 'g4-m2-l2-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match divisions with quotients', vi: 'Ghép phép chia với thương' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'quot1', content: '12' },
        { id: 'quot2', content: '14' },
        { id: 'quot3', content: '16' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '72 ÷ 6', vi: '72 ÷ 6' }, correctItemIds: ['quot1'] },
        { id: 'zone2', label: { en: '84 ÷ 6', vi: '84 ÷ 6' }, correctItemIds: ['quot2'] },
        { id: 'zone3', label: { en: '96 ÷ 6', vi: '96 ÷ 6' }, correctItemIds: ['quot3'] }
      ],
      explanation: { en: 'Perfect! You can divide 2-digit numbers!', vi: 'Hoàn hảo! Bạn có thể chia số 2 chữ số!' }
    },
    {
      id: 'g4-m2-l2-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What is 144 ÷ 8?', vi: '144 ÷ 8 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '16', vi: '16' } },
        { id: 'b', content: { en: '18', vi: '18' } },
        { id: 'c', content: { en: '20', vi: '20' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '144 ÷ 8 = 18!', vi: '144 ÷ 8 = 18!' }
    },
    {
      id: 'g4-m2-l2-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 175 ÷ 7 = ?', vi: 'Tính: 175 ÷ 7 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '23', vi: '23' } },
        { id: 'b', content: { en: '25', vi: '25' } },
        { id: 'c', content: { en: '27', vi: '27' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '175 ÷ 7 = 25!', vi: '175 ÷ 7 = 25!' }
    },
    {
      id: 'g4-m2-l2-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A baker has 168 cupcakes to pack into boxes of 8. How many boxes needed?', vi: 'Một thợ làm bánh có 168 bánh nướng nhỏ để đóng vào hộp 8 cái. Cần bao nhiêu hộp?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '19 boxes', vi: '19 hộp' } },
        { id: 'b', content: { en: '21 boxes', vi: '21 hộp' } },
        { id: 'c', content: { en: '23 boxes', vi: '23 hộp' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '168 ÷ 8 = 21 boxes!', vi: '168 ÷ 8 = 21 hộp!' }
    },
    {
      id: 'g4-m2-l2-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match divisions with quotients', vi: 'Ghép phép chia với thương' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '126 ÷ 6' },
        { id: 'left2', content: '189 ÷ 9' },
        { id: 'left3', content: '224 ÷ 8' },
        { id: 'left4', content: '245 ÷ 7' }
      ],
      rightItems: [
        { id: 'right1', content: '21' },
        { id: 'right2', content: '21' },
        { id: 'right3', content: '28' },
        { id: 'right4', content: '35' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered division without remainders!', vi: 'Xuất sắc! Bạn đã thành thạo chia không dư!' }
    }
  ],
  summary: {
    title: { en: 'Well Done! 🎯', vi: 'Làm tốt lắm! 🎯' },
    keyPoints: [
      { en: 'Break numbers by place value', vi: 'Chia số theo giá trị vị trí' },
      { en: 'Divide each part separately', vi: 'Chia từng phần riêng' },
      { en: 'Add the quotients together!', vi: 'Cộng các thương lại!' }
    ],
    vocabularyReview: [
      { word: 'PLACE VALUE', translation: 'Giá trị vị trí', example: { en: 'Use PLACE VALUE', vi: 'Dùng GIÁ TRỊ VỊ TRÍ' } }
    ]
  }
};

// ============================================================================
// LESSON 3: Dividing with Remainders
// ============================================================================

export const LESSON_G4_M2_L3_CPA: LessonContent = {
  lessonId: 'g4-m2-l3-cpa',
  introduction: {
    title: { en: 'Dividing with Remainders', vi: 'Chia có số dư' },
    content: { en: 'Sometimes division has leftovers!', vi: 'Đôi khi phép chia có phần dư!' }
  },
  exercises: [
    {
      id: 'g4-m2-l3-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at 13 counters divided into 4 groups. How many in each group and how many left over?', vi: 'Nhìn 13 quân cờ chia thành 4 nhóm. Bao nhiêu trong mỗi nhóm và bao nhiêu còn lại?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '3 R1', vi: '3 dư 1' } },
        { id: 'b', content: { en: '3 R2', vi: '3 dư 2' } },
        { id: 'c', content: { en: '4 R1', vi: '4 dư 1' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '13 ÷ 4 = 3 R1!', vi: '13 ÷ 4 = 3 dư 1!' }
    },
    {
      id: 'g4-m2-l3-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Using base-10 blocks: 25 ÷ 4 = ?', vi: 'Dùng khối cơ số 10: 25 ÷ 4 = ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '5 R5', vi: '5 dư 5' } },
        { id: 'b', content: { en: '6 R1', vi: '6 dư 1' } },
        { id: 'c', content: { en: '6 R2', vi: '6 dư 2' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '25 ÷ 4 = 6 R1!', vi: '25 ÷ 4 = 6 dư 1!' }
    },
    {
      id: 'g4-m2-l3-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 38 ÷ 5 = ?', vi: 'Tính: 38 ÷ 5 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '7 R2', vi: '7 dư 2' } },
        { id: 'b', content: { en: '7 R3', vi: '7 dư 3' } },
        { id: 'c', content: { en: '8 R3', vi: '8 dư 3' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '38 ÷ 5 = 7 R3!', vi: '38 ÷ 5 = 7 dư 3!' }
    },
    {
      id: 'g4-m2-l3-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match divisions with quotients and remainders', vi: 'Ghép phép chia với thương và số dư' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'quot1', content: '8 R2' },
        { id: 'quot2', content: '9 R1' },
        { id: 'quot3', content: '9 R4' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '50 ÷ 6', vi: '50 ÷ 6' }, correctItemIds: ['quot1'] },
        { id: 'zone2', label: { en: '55 ÷ 6', vi: '55 ÷ 6' }, correctItemIds: ['quot2'] },
        { id: 'zone3', label: { en: '58 ÷ 6', vi: '58 ÷ 6' }, correctItemIds: ['quot3'] }
      ],
      explanation: { en: 'Perfect! You understand remainders!', vi: 'Hoàn hảo! Bạn hiểu số dư!' }
    },
    {
      id: 'g4-m2-l3-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What is 67 ÷ 8?', vi: '67 ÷ 8 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '8 R2', vi: '8 dư 2' } },
        { id: 'b', content: { en: '8 R3', vi: '8 dư 3' } },
        { id: 'c', content: { en: '9 R3', vi: '9 dư 3' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '67 ÷ 8 = 8 R3!', vi: '67 ÷ 8 = 8 dư 3!' }
    },
    {
      id: 'g4-m2-l3-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 95 ÷ 9 = ?', vi: 'Tính: 95 ÷ 9 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '10 R4', vi: '10 dư 4' } },
        { id: 'b', content: { en: '10 R5', vi: '10 dư 5' } },
        { id: 'c', content: { en: '11 R4', vi: '11 dư 4' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '95 ÷ 9 = 10 R5!', vi: '95 ÷ 9 = 10 dư 5!' }
    },
    {
      id: 'g4-m2-l3-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'There are 47 students going on a field trip. Each van holds 6 students. How many vans needed and how many students in the last van?', vi: 'Có 47 học sinh đi dã ngoại. Mỗi xe chở 6 học sinh. Cần bao nhiêu xe và bao nhiêu học sinh trong xe cuối?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '7 vans, 5 in last van', vi: '7 xe, 5 trong xe cuối' } },
        { id: 'b', content: { en: '8 vans, 5 in last van', vi: '8 xe, 5 trong xe cuối' } },
        { id: 'c', content: { en: '8 vans, 6 in last van', vi: '8 xe, 6 trong xe cuối' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '47 ÷ 6 = 7 R5, need 8 vans!', vi: '47 ÷ 6 = 7 dư 5, cần 8 xe!' }
    },
    {
      id: 'g4-m2-l3-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match divisions with quotients and remainders', vi: 'Ghép phép chia với thương và số dư' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '43 ÷ 5' },
        { id: 'left2', content: '59 ÷ 7' },
        { id: 'left3', content: '74 ÷ 8' },
        { id: 'left4', content: '86 ÷ 9' }
      ],
      rightItems: [
        { id: 'right1', content: '8 R3' },
        { id: 'right2', content: '8 R3' },
        { id: 'right3', content: '9 R2' },
        { id: 'right4', content: '9 R5' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered division with remainders!', vi: 'Xuất sắc! Bạn đã thành thạo chia có dư!' }
    }
  ],
  summary: {
    title: { en: 'Great Work! 🔢', vi: 'Làm việc tuyệt vời! 🔢' },
    keyPoints: [
      { en: 'Remainder is what\'s left over', vi: 'Số dư là phần còn lại' },
      { en: 'Remainder must be less than divisor', vi: 'Số dư phải nhỏ hơn số chia' },
      { en: 'Check: (quotient × divisor) + remainder = dividend!', vi: 'Kiểm tra: (thương × số chia) + số dư = số bị chia!' }
    ],
    vocabularyReview: [
      { word: 'REMAINDER', translation: 'Số dư', example: { en: 'The REMAINDER is left over', vi: 'SỐ DƯ là phần còn lại' } },
      { word: 'LEFTOVER', translation: 'Còn lại', example: { en: 'LEFTOVER items', vi: 'Vật phẩm CÒN LẠI' } }
    ]
  }
};

// ============================================================================
// LESSON 4: Long Division Algorithm
// ============================================================================

export const LESSON_G4_M2_L4_CPA: LessonContent = {
  lessonId: 'g4-m2-l4-cpa',
  introduction: {
    title: { en: 'Long Division Algorithm', vi: 'Thuật toán chia dài' },
    content: { en: 'Let\'s learn the long division steps!', vi: 'Hãy học các bước chia dài!' }
  },
  exercises: [
    {
      id: 'g4-m2-l4-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at long division: 48 ÷ 4. First step: How many 4s in 4?', vi: 'Nhìn phép chia dài: 48 ÷ 4. Bước đầu: Bao nhiêu số 4 trong 4?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '0', vi: '0' } },
        { id: 'b', content: { en: '1', vi: '1' } },
        { id: 'c', content: { en: '2', vi: '2' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '4 ÷ 4 = 1!', vi: '4 ÷ 4 = 1!' }
    },
    {
      id: 'g4-m2-l4-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Using long division steps: Divide, Multiply, Subtract, Bring down. What is 72 ÷ 6?', vi: 'Dùng các bước chia dài: Chia, Nhân, Trừ, Hạ xuống. 72 ÷ 6 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '11', vi: '11' } },
        { id: 'b', content: { en: '12', vi: '12' } },
        { id: 'c', content: { en: '13', vi: '13' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '72 ÷ 6 = 12!', vi: '72 ÷ 6 = 12!' }
    },
    {
      id: 'g4-m2-l4-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate using long division: 156 ÷ 6 = ?', vi: 'Tính dùng chia dài: 156 ÷ 6 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '24', vi: '24' } },
        { id: 'b', content: { en: '26', vi: '26' } },
        { id: 'c', content: { en: '28', vi: '28' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '156 ÷ 6 = 26!', vi: '156 ÷ 6 = 26!' }
    },
    {
      id: 'g4-m2-l4-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match long division steps in order', vi: 'Ghép các bước chia dài theo thứ tự' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'step1', content: 'Divide' },
        { id: 'step2', content: 'Multiply' },
        { id: 'step3', content: 'Subtract' },
        { id: 'step4', content: 'Bring down' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Step 1', vi: 'Bước 1' }, correctItemIds: ['step1'] },
        { id: 'zone2', label: { en: 'Step 2', vi: 'Bước 2' }, correctItemIds: ['step2'] },
        { id: 'zone3', label: { en: 'Step 3', vi: 'Bước 3' }, correctItemIds: ['step3'] },
        { id: 'zone4', label: { en: 'Step 4', vi: 'Bước 4' }, correctItemIds: ['step4'] }
      ],
      explanation: { en: 'Perfect! You know the steps!', vi: 'Hoàn hảo! Bạn biết các bước!' }
    },
    {
      id: 'g4-m2-l4-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What is 234 ÷ 9?', vi: '234 ÷ 9 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '24', vi: '24' } },
        { id: 'b', content: { en: '26', vi: '26' } },
        { id: 'c', content: { en: '28', vi: '28' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '234 ÷ 9 = 26!', vi: '234 ÷ 9 = 26!' }
    },
    {
      id: 'g4-m2-l4-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 378 ÷ 7 = ?', vi: 'Tính: 378 ÷ 7 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '52', vi: '52' } },
        { id: 'b', content: { en: '54', vi: '54' } },
        { id: 'c', content: { en: '56', vi: '56' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '378 ÷ 7 = 54!', vi: '378 ÷ 7 = 54!' }
    },
    {
      id: 'g4-m2-l4-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A factory produces 432 toys. They pack them in boxes of 8. How many boxes do they fill?', vi: 'Một nhà máy sản xuất 432 đồ chơi. Họ đóng gói vào hộp 8 cái. Họ đóng đầy bao nhiêu hộp?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '52 boxes', vi: '52 hộp' } },
        { id: 'b', content: { en: '54 boxes', vi: '54 hộp' } },
        { id: 'c', content: { en: '56 boxes', vi: '56 hộp' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '432 ÷ 8 = 54 boxes!', vi: '432 ÷ 8 = 54 hộp!' }
    },
    {
      id: 'g4-m2-l4-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match long divisions with quotients', vi: 'Ghép phép chia dài với thương' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '216 ÷ 6' },
        { id: 'left2', content: '315 ÷ 7' },
        { id: 'left3', content: '448 ÷ 8' },
        { id: 'left4', content: '567 ÷ 9' }
      ],
      rightItems: [
        { id: 'right1', content: '36' },
        { id: 'right2', content: '45' },
        { id: 'right3', content: '56' },
        { id: 'right4', content: '63' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered long division!', vi: 'Xuất sắc! Bạn đã thành thạo chia dài!' }
    }
  ],
  summary: {
    title: { en: 'Amazing! 📏', vi: 'Tuyệt vời! 📏' },
    keyPoints: [
      { en: 'Follow the steps: Divide, Multiply, Subtract, Bring down', vi: 'Theo các bước: Chia, Nhân, Trừ, Hạ xuống' },
      { en: 'Repeat until no more digits', vi: 'Lặp lại cho đến khi hết chữ số' },
      { en: 'Check your answer by multiplying!', vi: 'Kiểm tra đáp án bằng cách nhân!' }
    ],
    vocabularyReview: [
      { word: 'ALGORITHM', translation: 'Thuật toán', example: { en: 'Follow the ALGORITHM', vi: 'Theo THUẬT TOÁN' } },
      { word: 'BRING DOWN', translation: 'Hạ xuống', example: { en: 'BRING DOWN the next digit', vi: 'HẠ XUỐNG chữ số tiếp theo' } }
    ]
  }
};

// ============================================================================
// LESSON 5: Dividing 3-Digit by 1-Digit Numbers
// ============================================================================

export const LESSON_G4_M2_L5_CPA: LessonContent = {
  lessonId: 'g4-m2-l5-cpa',
  introduction: {
    title: { en: 'Dividing 3-Digit by 1-Digit Numbers', vi: 'Chia số 3 chữ số cho số 1 chữ số' },
    content: { en: 'Let\'s divide larger numbers!', vi: 'Hãy chia các số lớn hơn!' }
  },
  exercises: [
    {
      id: 'g4-m2-l5-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at place value: 246 ÷ 2 = (200 ÷ 2) + (40 ÷ 2) + (6 ÷ 2) = 100 + 20 + 3 = ?', vi: 'Nhìn giá trị vị trí: 246 ÷ 2 = (200 ÷ 2) + (40 ÷ 2) + (6 ÷ 2) = 100 + 20 + 3 = ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '113', vi: '113' } },
        { id: 'b', content: { en: '123', vi: '123' } },
        { id: 'c', content: { en: '133', vi: '133' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '246 ÷ 2 = 123!', vi: '246 ÷ 2 = 123!' }
    },
    {
      id: 'g4-m2-l5-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Using long division: 369 ÷ 3 = ?', vi: 'Dùng chia dài: 369 ÷ 3 = ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '113', vi: '113' } },
        { id: 'b', content: { en: '123', vi: '123' } },
        { id: 'c', content: { en: '133', vi: '133' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '369 ÷ 3 = 123!', vi: '369 ÷ 3 = 123!' }
    },
    {
      id: 'g4-m2-l5-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 456 ÷ 4 = ?', vi: 'Tính: 456 ÷ 4 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '112', vi: '112' } },
        { id: 'b', content: { en: '114', vi: '114' } },
        { id: 'c', content: { en: '116', vi: '116' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '456 ÷ 4 = 114!', vi: '456 ÷ 4 = 114!' }
    },
    {
      id: 'g4-m2-l5-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match divisions with quotients', vi: 'Ghép phép chia với thương' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'quot1', content: '105' },
        { id: 'quot2', content: '126' },
        { id: 'quot3', content: '147' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '525 ÷ 5', vi: '525 ÷ 5' }, correctItemIds: ['quot1'] },
        { id: 'zone2', label: { en: '756 ÷ 6', vi: '756 ÷ 6' }, correctItemIds: ['quot2'] },
        { id: 'zone3', label: { en: '735 ÷ 5', vi: '735 ÷ 5' }, correctItemIds: ['quot3'] }
      ],
      explanation: { en: 'Perfect! You can divide 3-digit numbers!', vi: 'Hoàn hảo! Bạn có thể chia số 3 chữ số!' }
    },
    {
      id: 'g4-m2-l5-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What is 672 ÷ 8?', vi: '672 ÷ 8 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '82', vi: '82' } },
        { id: 'b', content: { en: '84', vi: '84' } },
        { id: 'c', content: { en: '86', vi: '86' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '672 ÷ 8 = 84!', vi: '672 ÷ 8 = 84!' }
    },
    {
      id: 'g4-m2-l5-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 819 ÷ 9 = ?', vi: 'Tính: 819 ÷ 9 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '89', vi: '89' } },
        { id: 'b', content: { en: '91', vi: '91' } },
        { id: 'c', content: { en: '93', vi: '93' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '819 ÷ 9 = 91!', vi: '819 ÷ 9 = 91!' }
    },
    {
      id: 'g4-m2-l5-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A school library has 784 books to place on 7 shelves equally. How many books per shelf?', vi: 'Thư viện trường có 784 sách để đặt đều trên 7 kệ. Bao nhiêu sách mỗi kệ?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '110 books', vi: '110 sách' } },
        { id: 'b', content: { en: '112 books', vi: '112 sách' } },
        { id: 'c', content: { en: '114 books', vi: '114 sách' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '784 ÷ 7 = 112 books per shelf!', vi: '784 ÷ 7 = 112 sách mỗi kệ!' }
    },
    {
      id: 'g4-m2-l5-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match 3-digit divisions with quotients', vi: 'Ghép phép chia 3 chữ số với thương' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '348 ÷ 4' },
        { id: 'left2', content: '495 ÷ 5' },
        { id: 'left3', content: '648 ÷ 6' },
        { id: 'left4', content: '896 ÷ 8' }
      ],
      rightItems: [
        { id: 'right1', content: '87' },
        { id: 'right2', content: '99' },
        { id: 'right3', content: '108' },
        { id: 'right4', content: '112' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered 3-digit division!', vi: 'Xuất sắc! Bạn đã thành thạo chia 3 chữ số!' }
    }
  ],
  summary: {
    title: { en: 'Fantastic! 🎯', vi: 'Tuyệt vời! 🎯' },
    keyPoints: [
      { en: 'Work from left to right', vi: 'Làm từ trái sang phải' },
      { en: 'Divide one digit at a time', vi: 'Chia từng chữ số một' },
      { en: 'Check by multiplying back!', vi: 'Kiểm tra bằng cách nhân ngược lại!' }
    ],
    vocabularyReview: [
      { word: 'THREE-DIGIT', translation: 'Ba chữ số', example: { en: 'Divide THREE-DIGIT numbers', vi: 'Chia số BA CHỮ SỐ' } }
    ]
  }
};

// ============================================================================
// LESSON 6: Division Word Problems
// ============================================================================

export const LESSON_G4_M2_L6_CPA: LessonContent = {
  lessonId: 'g4-m2-l6-cpa',
  introduction: {
    title: { en: 'Division Word Problems', vi: 'Bài toán chia' },
    content: { en: 'Let\'s solve real-world division problems!', vi: 'Hãy giải các bài toán chia thực tế!' }
  },
  exercises: [
    {
      id: 'g4-m2-l6-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at the problem: 24 apples shared equally among 6 friends. How many apples per friend?', vi: 'Nhìn bài toán: 24 táo chia đều cho 6 bạn. Bao nhiêu táo mỗi bạn?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '3 apples', vi: '3 táo' } },
        { id: 'b', content: { en: '4 apples', vi: '4 táo' } },
        { id: 'c', content: { en: '5 apples', vi: '5 táo' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '24 ÷ 6 = 4 apples each!', vi: '24 ÷ 6 = 4 táo mỗi người!' }
    },
    {
      id: 'g4-m2-l6-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A teacher has 72 pencils to distribute equally to 8 students. How many pencils per student?', vi: 'Một giáo viên có 72 bút chì để phát đều cho 8 học sinh. Bao nhiêu bút mỗi học sinh?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '8 pencils', vi: '8 bút' } },
        { id: 'b', content: { en: '9 pencils', vi: '9 bút' } },
        { id: 'c', content: { en: '10 pencils', vi: '10 bút' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '72 ÷ 8 = 9 pencils each!', vi: '72 ÷ 8 = 9 bút mỗi người!' }
    },
    {
      id: 'g4-m2-l6-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A bakery made 156 cookies. They pack them in boxes of 12. How many boxes can they fill?', vi: 'Một tiệm bánh làm 156 bánh quy. Họ đóng gói vào hộp 12 cái. Họ có thể đóng đầy bao nhiêu hộp?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '11 boxes', vi: '11 hộp' } },
        { id: 'b', content: { en: '13 boxes', vi: '13 hộp' } },
        { id: 'c', content: { en: '15 boxes', vi: '15 hộp' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '156 ÷ 12 = 13 boxes!', vi: '156 ÷ 12 = 13 hộp!' }
    },
    {
      id: 'g4-m2-l6-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match word problems with division operations', vi: 'Ghép bài toán với phép chia' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'op1', content: '48 ÷ 6' },
        { id: 'op2', content: '84 ÷ 7' },
        { id: 'op3', content: '96 ÷ 8' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '48 students, 6 per group', vi: '48 học sinh, 6 mỗi nhóm' }, correctItemIds: ['op1'] },
        { id: 'zone2', label: { en: '84 books, 7 per shelf', vi: '84 sách, 7 mỗi kệ' }, correctItemIds: ['op2'] },
        { id: 'zone3', label: { en: '96 chairs, 8 per row', vi: '96 ghế, 8 mỗi hàng' }, correctItemIds: ['op3'] }
      ],
      explanation: { en: 'Perfect! You identified the operations!', vi: 'Hoàn hảo! Bạn đã xác định các phép tính!' }
    },
    {
      id: 'g4-m2-l6-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A farmer has 245 eggs. He packs them in cartons of 5. How many cartons does he need?', vi: 'Một nông dân có 245 trứng. Ông đóng gói vào hộp 5 quả. Ông cần bao nhiêu hộp?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '47 cartons', vi: '47 hộp' } },
        { id: 'b', content: { en: '49 cartons', vi: '49 hộp' } },
        { id: 'c', content: { en: '51 cartons', vi: '51 hộp' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '245 ÷ 5 = 49 cartons!', vi: '245 ÷ 5 = 49 hộp!' }
    },
    {
      id: 'g4-m2-l6-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A school has 432 students. They form teams of 9. How many teams can they make?', vi: 'Một trường có 432 học sinh. Họ tạo đội 9 người. Họ có thể tạo bao nhiêu đội?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '46 teams', vi: '46 đội' } },
        { id: 'b', content: { en: '48 teams', vi: '48 đội' } },
        { id: 'c', content: { en: '50 teams', vi: '50 đội' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '432 ÷ 9 = 48 teams!', vi: '432 ÷ 9 = 48 đội!' }
    },
    {
      id: 'g4-m2-l6-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A company has 567 boxes to ship. Each truck can carry 7 boxes. How many trucks are needed? (Remember: partial trucks count as full trucks!)', vi: 'Một công ty có 567 hộp để vận chuyển. Mỗi xe có thể chở 7 hộp. Cần bao nhiêu xe? (Nhớ: xe chưa đầy cũng tính là một xe!)' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '80 trucks', vi: '80 xe' } },
        { id: 'b', content: { en: '81 trucks', vi: '81 xe' } },
        { id: 'c', content: { en: '82 trucks', vi: '82 xe' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '567 ÷ 7 = 81 (no remainder), need 81 trucks!', vi: '567 ÷ 7 = 81 (không dư), cần 81 xe!' }
    },
    {
      id: 'g4-m2-l6-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match word problems with answers', vi: 'Ghép bài toán với đáp án' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '144 candies ÷ 6 bags' },
        { id: 'left2', content: '256 pages ÷ 8 chapters' },
        { id: 'left3', content: '378 students ÷ 9 buses' },
        { id: 'left4', content: '495 books ÷ 5 shelves' }
      ],
      rightItems: [
        { id: 'right1', content: '24 per bag' },
        { id: 'right2', content: '32 per chapter' },
        { id: 'right3', content: '42 per bus' },
        { id: 'right4', content: '99 per shelf' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered division word problems!', vi: 'Xuất sắc! Bạn đã thành thạo bài toán chia!' }
    }
  ],
  summary: {
    title: { en: 'Problem Solver! 🧩', vi: 'Người giải bài toán! 🧩' },
    keyPoints: [
      { en: 'Read the problem carefully', vi: 'Đọc bài toán cẩn thận' },
      { en: 'Identify what to divide', vi: 'Xác định cái gì cần chia' },
      { en: 'Check if remainder matters!', vi: 'Kiểm tra xem số dư có quan trọng không!' }
    ],
    vocabularyReview: [
      { word: 'SHARE', translation: 'Chia sẻ', example: { en: 'SHARE equally', vi: 'CHIA SẺ đều' } },
      { word: 'DISTRIBUTE', translation: 'Phân phối', example: { en: 'DISTRIBUTE items', vi: 'PHÂN PHỐI vật phẩm' } },
      { word: 'PER', translation: 'Mỗi', example: { en: 'Items PER group', vi: 'Vật phẩm MỖI nhóm' } }
    ]
  }
};

// ============================================================================
// LESSON 7: Mid-Module Review
// ============================================================================

export const LESSON_G4_M2_L7_CPA: LessonContent = {
  lessonId: 'g4-m2-l7-cpa',
  introduction: {
    title: { en: 'Mid-Module Review', vi: 'Ôn tập giữa module' },
    content: { en: 'Let\'s review division concepts!', vi: 'Hãy ôn tập các khái niệm chia!' }
  },
  exercises: [
    {
      id: 'g4-m2-l7-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: What is 36 ÷ 4?', vi: 'Ôn tập: 36 ÷ 4 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '8', vi: '8' } },
        { id: 'b', content: { en: '9', vi: '9' } },
        { id: 'c', content: { en: '10', vi: '10' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '36 ÷ 4 = 9!', vi: '36 ÷ 4 = 9!' }
    },
    {
      id: 'g4-m2-l7-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: Calculate 85 ÷ 5 = ?', vi: 'Ôn tập: Tính 85 ÷ 5 = ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '15', vi: '15' } },
        { id: 'b', content: { en: '17', vi: '17' } },
        { id: 'c', content: { en: '19', vi: '19' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '85 ÷ 5 = 17!', vi: '85 ÷ 5 = 17!' }
    },
    {
      id: 'g4-m2-l7-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: What is 73 ÷ 8?', vi: 'Ôn tập: 73 ÷ 8 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '9 R1', vi: '9 dư 1' } },
        { id: 'b', content: { en: '9 R2', vi: '9 dư 2' } },
        { id: 'c', content: { en: '10 R1', vi: '10 dư 1' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '73 ÷ 8 = 9 R1!', vi: '73 ÷ 8 = 9 dư 1!' }
    },
    {
      id: 'g4-m2-l7-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Review: Match divisions with quotients', vi: 'Ôn tập: Ghép phép chia với thương' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'quot1', content: '18' },
        { id: 'quot2', content: '24' },
        { id: 'quot3', content: '32' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '108 ÷ 6', vi: '108 ÷ 6' }, correctItemIds: ['quot1'] },
        { id: 'zone2', label: { en: '168 ÷ 7', vi: '168 ÷ 7' }, correctItemIds: ['quot2'] },
        { id: 'zone3', label: { en: '256 ÷ 8', vi: '256 ÷ 8' }, correctItemIds: ['quot3'] }
      ],
      explanation: { en: 'Great review!', vi: 'Ôn tập tuyệt vời!' }
    },
    {
      id: 'g4-m2-l7-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: Calculate 234 ÷ 6 = ?', vi: 'Ôn tập: Tính 234 ÷ 6 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '37', vi: '37' } },
        { id: 'b', content: { en: '39', vi: '39' } },
        { id: 'c', content: { en: '41', vi: '41' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '234 ÷ 6 = 39!', vi: '234 ÷ 6 = 39!' }
    },
    {
      id: 'g4-m2-l7-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: What is 567 ÷ 9?', vi: 'Ôn tập: 567 ÷ 9 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '61', vi: '61' } },
        { id: 'b', content: { en: '63', vi: '63' } },
        { id: 'c', content: { en: '65', vi: '65' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '567 ÷ 9 = 63!', vi: '567 ÷ 9 = 63!' }
    },
    {
      id: 'g4-m2-l7-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: A store has 336 items to pack in boxes of 8. How many boxes needed?', vi: 'Ôn tập: Một cửa hàng có 336 vật phẩm để đóng gói vào hộp 8 cái. Cần bao nhiêu hộp?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '40 boxes', vi: '40 hộp' } },
        { id: 'b', content: { en: '42 boxes', vi: '42 hộp' } },
        { id: 'c', content: { en: '44 boxes', vi: '44 hộp' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '336 ÷ 8 = 42 boxes!', vi: '336 ÷ 8 = 42 hộp!' }
    },
    {
      id: 'g4-m2-l7-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Review: Match all types of division', vi: 'Ôn tập: Ghép tất cả loại phép chia' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '64 ÷ 8' },
        { id: 'left2', content: '125 ÷ 5' },
        { id: 'left3', content: '89 ÷ 7' },
        { id: 'left4', content: '648 ÷ 9' }
      ],
      rightItems: [
        { id: 'right1', content: '8' },
        { id: 'right2', content: '25' },
        { id: 'right3', content: '12 R5' },
        { id: 'right4', content: '72' }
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
      { en: 'Reviewed basic division concepts', vi: 'Đã ôn các khái niệm chia cơ bản' },
      { en: 'Reviewed division with and without remainders', vi: 'Đã ôn chia có và không có dư' },
      { en: 'Reviewed long division and word problems!', vi: 'Đã ôn chia dài và bài toán!' }
    ],
    vocabularyReview: [
      { word: 'REVIEW', translation: 'Ôn tập', example: { en: 'REVIEW all concepts', vi: 'ÔN TẬP tất cả khái niệm' } }
    ]
  }
};

// ============================================================================
// LESSON 8: Module Assessment
// ============================================================================

export const LESSON_G4_M2_L8_CPA: LessonContent = {
  lessonId: 'g4-m2-l8-cpa',
  introduction: {
    title: { en: 'Module Assessment', vi: 'Bài kiểm tra module' },
    content: { en: 'Show what you\'ve learned about division!', vi: 'Cho thấy những gì bạn đã học về phép chia!' }
  },
  exercises: [
    {
      id: 'g4-m2-l8-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: What is 54 ÷ 6?', vi: 'Kiểm tra: 54 ÷ 6 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '7', vi: '7' } },
        { id: 'b', content: { en: '8', vi: '8' } },
        { id: 'c', content: { en: '9', vi: '9' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: '54 ÷ 6 = 9!', vi: '54 ÷ 6 = 9!' }
    },
    {
      id: 'g4-m2-l8-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: Calculate 144 ÷ 9 = ?', vi: 'Kiểm tra: Tính 144 ÷ 9 = ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '14', vi: '14' } },
        { id: 'b', content: { en: '16', vi: '16' } },
        { id: 'c', content: { en: '18', vi: '18' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '144 ÷ 9 = 16!', vi: '144 ÷ 9 = 16!' }
    },
    {
      id: 'g4-m2-l8-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: What is 97 ÷ 8?', vi: 'Kiểm tra: 97 ÷ 8 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '11 R9', vi: '11 dư 9' } },
        { id: 'b', content: { en: '12 R1', vi: '12 dư 1' } },
        { id: 'c', content: { en: '12 R2', vi: '12 dư 2' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '97 ÷ 8 = 12 R1!', vi: '97 ÷ 8 = 12 dư 1!' }
    },
    {
      id: 'g4-m2-l8-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Assessment: Match divisions with quotients', vi: 'Kiểm tra: Ghép phép chia với thương' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'quot1', content: '27' },
        { id: 'quot2', content: '36' },
        { id: 'quot3', content: '45' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '189 ÷ 7', vi: '189 ÷ 7' }, correctItemIds: ['quot1'] },
        { id: 'zone2', label: { en: '288 ÷ 8', vi: '288 ÷ 8' }, correctItemIds: ['quot2'] },
        { id: 'zone3', label: { en: '405 ÷ 9', vi: '405 ÷ 9' }, correctItemIds: ['quot3'] }
      ],
      explanation: { en: 'Excellent work!', vi: 'Làm việc xuất sắc!' }
    },
    {
      id: 'g4-m2-l8-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: Calculate 456 ÷ 8 = ?', vi: 'Kiểm tra: Tính 456 ÷ 8 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '55', vi: '55' } },
        { id: 'b', content: { en: '57', vi: '57' } },
        { id: 'c', content: { en: '59', vi: '59' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '456 ÷ 8 = 57!', vi: '456 ÷ 8 = 57!' }
    },
    {
      id: 'g4-m2-l8-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: What is 735 ÷ 7?', vi: 'Kiểm tra: 735 ÷ 7 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '103', vi: '103' } },
        { id: 'b', content: { en: '105', vi: '105' } },
        { id: 'c', content: { en: '107', vi: '107' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '735 ÷ 7 = 105!', vi: '735 ÷ 7 = 105!' }
    },
    {
      id: 'g4-m2-l8-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: A warehouse has 864 boxes to load onto trucks. Each truck holds 9 boxes. How many trucks are needed?', vi: 'Kiểm tra: Một kho có 864 hộp để chất lên xe tải. Mỗi xe chở 9 hộp. Cần bao nhiêu xe?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '94 trucks', vi: '94 xe' } },
        { id: 'b', content: { en: '96 trucks', vi: '96 xe' } },
        { id: 'c', content: { en: '98 trucks', vi: '98 xe' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '864 ÷ 9 = 96 trucks!', vi: '864 ÷ 9 = 96 xe!' }
    },
    {
      id: 'g4-m2-l8-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Assessment: Match complex divisions with quotients', vi: 'Kiểm tra: Ghép phép chia phức tạp với thương' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '216 ÷ 8' },
        { id: 'left2', content: '378 ÷ 6' },
        { id: 'left3', content: '125 ÷ 7' },
        { id: 'left4', content: '896 ÷ 9' }
      ],
      rightItems: [
        { id: 'right1', content: '27' },
        { id: 'right2', content: '63' },
        { id: 'right3', content: '17 R6' },
        { id: 'right4', content: '99 R5' }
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
      { en: 'Mastered division concepts', vi: 'Đã thành thạo các khái niệm chia' },
      { en: 'Mastered long division algorithm', vi: 'Đã thành thạo thuật toán chia dài' },
      { en: 'Ready for Module 3: Fraction Operations!', vi: 'Sẵn sàng cho Module 3: Phép tính phân số!' }
    ],
    vocabularyReview: [
      { word: 'MASTERY', translation: 'Thành thạo', example: { en: 'Achieved MASTERY', vi: 'Đạt được THÀNH THẠO' } },
      { word: 'ASSESSMENT', translation: 'Kiểm tra', example: { en: 'Complete ASSESSMENT', vi: 'Hoàn thành KIỂM TRA' } }
    ]
  }
};

// Export all 8 lessons
export const grade4Module2CPALessons = [
  LESSON_G4_M2_L1_CPA,
  LESSON_G4_M2_L2_CPA,
  LESSON_G4_M2_L3_CPA,
  LESSON_G4_M2_L4_CPA,
  LESSON_G4_M2_L5_CPA,
  LESSON_G4_M2_L6_CPA,
  LESSON_G4_M2_L7_CPA,
  LESSON_G4_M2_L8_CPA
];
