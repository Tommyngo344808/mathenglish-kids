/**
 * Grade 1 - Module 4: Addition and Subtraction to 20
 * CPA-Aligned Lessons with Visual Models
 * 
 * Module Structure: 8 Lessons
 * - Lesson 1: Making 10 to Add
 * - Lesson 2: Adding Teen Numbers
 * - Lesson 3: Subtracting from Teen Numbers
 * - Lesson 4: Related Addition and Subtraction Facts
 * - Lesson 5: Word Problems with Addition and Subtraction
 * - Lesson 6: Mental Math Strategies
 * - Lesson 7: Mid-Module Review
 * - Lesson 8: Module Assessment
 */

import { 
  LessonContent, 
  ExerciseType, 
  DifficultyLevel,
  CPAStage,
  VisualModelType,
  VisualModelPosition
} from '../../types/exercise';

// ============================================================================
// LESSON 1: Making 10 to Add
// ============================================================================

export const LESSON_G1_M4_L1_CPA: LessonContent = {
  lessonId: 'g1-m4-l1-cpa',
  introduction: {
    title: { en: 'Making 10 to Add', vi: 'Tạo 10 để cộng' },
    content: { en: 'Let\'s use the make 10 strategy!', vi: 'Hãy dùng chiến lược tạo 10!' }
  },
  exercises: [
    {
      id: 'g1-m4-l1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'To add 8 + 5, we can make 10 first. 8 + 2 = 10, then add 3 more. What is 8 + 5?', vi: 'Để cộng 8 + 5, chúng ta có thể tạo 10 trước. 8 + 2 = 10, sau đó cộng thêm 3. 8 + 5 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'TWELVE', vi: 'MƯỜI HAI' } },
        { id: 'b', content: { en: 'THIRTEEN', vi: 'MƯỜI BA' } },
        { id: 'c', content: { en: 'FOURTEEN', vi: 'MƯỜI BỐN' } },
        { id: 'd', content: { en: 'FIFTEEN', vi: 'MƯỜI LĂM' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '8 + 2 = 10, then 10 + 3 = 13!', vi: '8 + 2 = 10, sau đó 10 + 3 = 13!' }
    },
    {
      id: 'g1-m4-l1-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Use make 10: 9 + 4. First 9 + 1 = 10, then add 3. What is 9 + 4?', vi: 'Dùng tạo 10: 9 + 4. Trước tiên 9 + 1 = 10, sau đó cộng 3. 9 + 4 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 13,
      explanation: { en: '9 + 1 = 10, then 10 + 3 = 13!', vi: '9 + 1 = 10, sau đó 10 + 3 = 13!' }
    },
    {
      id: 'g1-m4-l1-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at the number bond. It shows 7 + 6 = ?. How can we make 10?', vi: 'Nhìn liên kết số. Nó cho thấy 7 + 6 = ?. Làm thế nào để tạo 10?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '7 + 3 = 10, then add 3', vi: '7 + 3 = 10, sau đó cộng 3' } },
        { id: 'b', content: { en: '7 + 4 = 11, then add 2', vi: '7 + 4 = 11, sau đó cộng 2' } },
        { id: 'c', content: { en: '7 + 5 = 12, then add 1', vi: '7 + 5 = 12, sau đó cộng 1' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '7 + 3 = 10, then 10 + 3 = 13!', vi: '7 + 3 = 10, sau đó 10 + 3 = 13!' }
    },
    {
      id: 'g1-m4-l1-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match the make 10 strategy', vi: 'Ghép chiến lược tạo 10' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'step1', content: '8 + 2 = 10, then + 3' },
        { id: 'step2', content: '9 + 1 = 10, then + 2' },
        { id: 'step3', content: '7 + 3 = 10, then + 4' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '8 + 5 = ?', vi: '8 + 5 = ?' }, correctItemIds: ['step1'] },
        { id: 'zone2', label: { en: '9 + 3 = ?', vi: '9 + 3 = ?' }, correctItemIds: ['step2'] },
        { id: 'zone3', label: { en: '7 + 7 = ?', vi: '7 + 7 = ?' }, correctItemIds: ['step3'] }
      ],
      explanation: { en: 'Perfect! You know make 10 strategy!', vi: 'Hoàn hảo! Bạn biết chiến lược tạo 10!' }
    },
    {
      id: 'g1-m4-l1-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 6 + 7?', vi: '6 + 7 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 13,
      explanation: { en: '6 + 4 = 10, then 10 + 3 = 13!', vi: '6 + 4 = 10, sau đó 10 + 3 = 13!' }
    },
    {
      id: 'g1-m4-l1-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 9 + 7?', vi: '9 + 7 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 16,
      explanation: { en: '9 + 1 = 10, then 10 + 6 = 16!', vi: '9 + 1 = 10, sau đó 10 + 6 = 16!' }
    },
    {
      id: 'g1-m4-l1-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Tom has 8 red marbles and 6 blue marbles. How many marbles does he have?', vi: 'Tom có 8 viên bi đỏ và 6 viên bi xanh. Tom có bao nhiêu viên bi?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 14,
      unit: { en: 'marbles', vi: 'viên bi' },
      explanation: { en: '8 + 2 = 10, then 10 + 4 = 14 marbles!', vi: '8 + 2 = 10, sau đó 10 + 4 = 14 viên bi!' }
    },
    {
      id: 'g1-m4-l1-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match problems with answers using make 10', vi: 'Ghép bài toán với đáp án dùng tạo 10' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '7 + 5' },
        { id: 'left2', content: '8 + 6' },
        { id: 'left3', content: '9 + 5' },
        { id: 'left4', content: '6 + 8' }
      ],
      rightItems: [
        { id: 'right1', content: '12' },
        { id: 'right2', content: '14' },
        { id: 'right3', content: '14' },
        { id: 'right4', content: '14' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right2' },
        { leftId: 'left4', rightId: 'right2' }
      ],
      explanation: { en: 'Great! 7+5=12, 8+6=14, 9+5=14, 6+8=14!', vi: 'Tuyệt! 7+5=12, 8+6=14, 9+5=14, 6+8=14!' }
    }
  ],
  summary: {
    title: { en: 'Excellent! 🎯', vi: 'Xuất sắc! 🎯' },
    keyPoints: [
      { en: 'You learned the make 10 strategy', vi: 'Bạn đã học chiến lược tạo 10' },
      { en: 'Making 10 first makes adding easier', vi: 'Tạo 10 trước giúp cộng dễ hơn' },
      { en: 'You can add numbers to 20!', vi: 'Bạn có thể cộng số đến 20!' }
    ],
    vocabularyReview: [
      { word: 'MAKE TEN', translation: 'Tạo 10', example: { en: 'MAKE TEN first', vi: 'TẠO 10 trước' } },
      { word: 'STRATEGY', translation: 'Chiến lược', example: { en: 'Use a STRATEGY', vi: 'Dùng CHIẾN LƯỢC' } }
    ]
  }
};

// ============================================================================
// LESSON 2: Adding Teen Numbers
// ============================================================================

export const LESSON_G1_M4_L2_CPA: LessonContent = {
  lessonId: 'g1-m4-l2-cpa',
  introduction: {
    title: { en: 'Adding Teen Numbers', vi: 'Cộng số tuổi teen' },
    content: { en: 'Let\'s add teen numbers!', vi: 'Hãy cộng các số tuổi teen!' }
  },
  exercises: [
    {
      id: 'g1-m4-l2-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Use counters: 🔵🔵🔵🔵🔵🔵🔵🔵🔵🔵🔵🔵🔵 (13) + 🔵🔵🔵 (3). How many total?', vi: 'Dùng quân cờ: 🔵🔵🔵🔵🔵🔵🔵🔵🔵🔵🔵🔵🔵 (13) + 🔵🔵🔵 (3). Tổng cộng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'FOURTEEN', vi: 'MƯỜI BỐN' } },
        { id: 'b', content: { en: 'FIFTEEN', vi: 'MƯỜI LĂM' } },
        { id: 'c', content: { en: 'SIXTEEN', vi: 'MƯỜI SÁU' } },
        { id: 'd', content: { en: 'SEVENTEEN', vi: 'MƯỜI BẢY' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: '13 + 3 = 16. SIXTEEN!', vi: '13 + 3 = 16. MƯỜI SÁU!' }
    },
    {
      id: 'g1-m4-l2-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Count: 14 + 5 = ?', vi: 'Đếm: 14 + 5 = ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 19,
      explanation: { en: '14 + 5 = 19!', vi: '14 + 5 = 19!' }
    },
    {
      id: 'g1-m4-l2-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at the ten frame showing 12 + 4. What is the answer?', vi: 'Nhìn khung mười cho thấy 12 + 4. Đáp án là gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '15', vi: '15' } },
        { id: 'b', content: { en: '16', vi: '16' } },
        { id: 'c', content: { en: '17', vi: '17' } },
        { id: 'd', content: { en: '18', vi: '18' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '12 + 4 = 16!', vi: '12 + 4 = 16!' }
    },
    {
      id: 'g1-m4-l2-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match the teen addition problems', vi: 'Ghép các bài toán cộng số teen' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'ans15', content: '15' },
        { id: 'ans17', content: '17' },
        { id: 'ans19', content: '19' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '11 + 4 = ?', vi: '11 + 4 = ?' }, correctItemIds: ['ans15'] },
        { id: 'zone2', label: { en: '13 + 4 = ?', vi: '13 + 4 = ?' }, correctItemIds: ['ans17'] },
        { id: 'zone3', label: { en: '15 + 4 = ?', vi: '15 + 4 = ?' }, correctItemIds: ['ans19'] }
      ],
      explanation: { en: 'Perfect! 11+4=15, 13+4=17, 15+4=19!', vi: 'Hoàn hảo! 11+4=15, 13+4=17, 15+4=19!' }
    },
    {
      id: 'g1-m4-l2-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 16 + 3?', vi: '16 + 3 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 19,
      explanation: { en: '16 + 3 = 19!', vi: '16 + 3 = 19!' }
    },
    {
      id: 'g1-m4-l2-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 17 + 2?', vi: '17 + 2 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 19,
      explanation: { en: '17 + 2 = 19!', vi: '17 + 2 = 19!' }
    },
    {
      id: 'g1-m4-l2-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Sarah has 14 crayons. Her friend gives her 5 more. How many crayons does Sarah have now?', vi: 'Sarah có 14 bút màu. Bạn cô ấy cho thêm 5 bút. Sarah có bao nhiêu bút màu bây giờ?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 19,
      unit: { en: 'crayons', vi: 'bút màu' },
      explanation: { en: '14 + 5 = 19 crayons!', vi: '14 + 5 = 19 bút màu!' }
    },
    {
      id: 'g1-m4-l2-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match teen addition problems with answers', vi: 'Ghép bài toán cộng teen với đáp án' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '12 + 3' },
        { id: 'left2', content: '15 + 2' },
        { id: 'left3', content: '11 + 6' },
        { id: 'left4', content: '18 + 1' }
      ],
      rightItems: [
        { id: 'right1', content: '15' },
        { id: 'right2', content: '17' },
        { id: 'right3', content: '17' },
        { id: 'right4', content: '19' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right2' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Great! 12+3=15, 15+2=17, 11+6=17, 18+1=19!', vi: 'Tuyệt! 12+3=15, 15+2=17, 11+6=17, 18+1=19!' }
    }
  ],
  summary: {
    title: { en: 'Well Done! 🎯', vi: 'Làm tốt lắm! 🎯' },
    keyPoints: [
      { en: 'You learned to add teen numbers', vi: 'Bạn đã học cộng số teen' },
      { en: 'Teen numbers are 11-19', vi: 'Số teen là 11-19' },
      { en: 'You can add to teen numbers!', vi: 'Bạn có thể cộng vào số teen!' }
    ],
    vocabularyReview: [
      { word: 'TEEN NUMBER', translation: 'Số tuổi teen', example: { en: 'THIRTEEN is a TEEN NUMBER', vi: 'MƯỜI BA là SỐ TUỔI TEEN' } },
      { word: 'ADD', translation: 'Cộng', example: { en: 'ADD numbers', vi: 'CỘNG các số' } }
    ]
  }
};

// ============================================================================
// LESSON 3: Subtracting from Teen Numbers
// ============================================================================

export const LESSON_G1_M4_L3_CPA: LessonContent = {
  lessonId: 'g1-m4-l3-cpa',
  introduction: {
    title: { en: 'Subtracting from Teen Numbers', vi: 'Trừ từ số teen' },
    content: { en: 'Let\'s subtract from teen numbers!', vi: 'Hãy trừ từ số teen!' }
  },
  exercises: [
    {
      id: 'g1-m4-l3-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'I have 15 blocks: 🟦🟦🟦🟦🟦🟦🟦🟦🟦🟦🟦🟦🟦🟦🟦. I take away 3. How many left?', vi: 'Tôi có 15 khối: 🟦🟦🟦🟦🟦🟦🟦🟦🟦🟦🟦🟦🟦🟦🟦. Tôi lấy đi 3. Còn lại bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'TEN', vi: 'MƯỜI' } },
        { id: 'b', content: { en: 'ELEVEN', vi: 'MƯỜI MỘT' } },
        { id: 'c', content: { en: 'TWELVE', vi: 'MƯỜI HAI' } },
        { id: 'd', content: { en: 'THIRTEEN', vi: 'MƯỜI BA' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: '15 - 3 = 12. TWELVE left!', vi: '15 - 3 = 12. Còn MƯỜI HAI!' }
    },
    {
      id: 'g1-m4-l3-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 17 - 5?', vi: '17 - 5 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 12,
      explanation: { en: '17 - 5 = 12!', vi: '17 - 5 = 12!' }
    },
    {
      id: 'g1-m4-l3-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at the ten frame showing 14 - 6. What is the answer?', vi: 'Nhìn khung mười cho thấy 14 - 6. Đáp án là gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '6', vi: '6' } },
        { id: 'b', content: { en: '7', vi: '7' } },
        { id: 'c', content: { en: '8', vi: '8' } },
        { id: 'd', content: { en: '9', vi: '9' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: '14 - 6 = 8!', vi: '14 - 6 = 8!' }
    },
    {
      id: 'g1-m4-l3-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match the subtraction problems', vi: 'Ghép các bài toán trừ' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'ans9', content: '9' },
        { id: 'ans10', content: '10' },
        { id: 'ans11', content: '11' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '16 - 7 = ?', vi: '16 - 7 = ?' }, correctItemIds: ['ans9'] },
        { id: 'zone2', label: { en: '18 - 8 = ?', vi: '18 - 8 = ?' }, correctItemIds: ['ans10'] },
        { id: 'zone3', label: { en: '19 - 8 = ?', vi: '19 - 8 = ?' }, correctItemIds: ['ans11'] }
      ],
      explanation: { en: 'Perfect! 16-7=9, 18-8=10, 19-8=11!', vi: 'Hoàn hảo! 16-7=9, 18-8=10, 19-8=11!' }
    },
    {
      id: 'g1-m4-l3-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 13 - 4?', vi: '13 - 4 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 9,
      explanation: { en: '13 - 4 = 9!', vi: '13 - 4 = 9!' }
    },
    {
      id: 'g1-m4-l3-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 20 - 8?', vi: '20 - 8 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 12,
      explanation: { en: '20 - 8 = 12!', vi: '20 - 8 = 12!' }
    },
    {
      id: 'g1-m4-l3-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Mike had 18 stickers. He gave 9 to his sister. How many stickers does Mike have left?', vi: 'Mike có 18 nhãn dán. Anh ấy cho em gái 9 cái. Mike còn lại bao nhiêu nhãn dán?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 9,
      unit: { en: 'stickers', vi: 'nhãn dán' },
      explanation: { en: '18 - 9 = 9 stickers left!', vi: '18 - 9 = 9 nhãn dán còn lại!' }
    },
    {
      id: 'g1-m4-l3-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match subtraction problems with answers', vi: 'Ghép bài toán trừ với đáp án' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '15 - 6' },
        { id: 'left2', content: '17 - 8' },
        { id: 'left3', content: '14 - 5' },
        { id: 'left4', content: '19 - 10' }
      ],
      rightItems: [
        { id: 'right1', content: '9' },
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
      explanation: { en: 'Excellent! All equal 9!', vi: 'Xuất sắc! Tất cả đều bằng 9!' }
    }
  ],
  summary: {
    title: { en: 'Great Work! 🎯', vi: 'Làm tốt lắm! 🎯' },
    keyPoints: [
      { en: 'You learned to subtract from teen numbers', vi: 'Bạn đã học trừ từ số teen' },
      { en: 'Subtraction means taking away', vi: 'Trừ có nghĩa là lấy đi' },
      { en: 'You can subtract from 20!', vi: 'Bạn có thể trừ từ 20!' }
    ],
    vocabularyReview: [
      { word: 'SUBTRACT', translation: 'Trừ', example: { en: 'SUBTRACT numbers', vi: 'TRỪ các số' } },
      { word: 'TAKE AWAY', translation: 'Lấy đi', example: { en: 'TAKE AWAY some', vi: 'LẤY ĐI một số' } }
    ]
  }
};

// ============================================================================
// LESSON 4: Related Addition and Subtraction Facts
// ============================================================================

export const LESSON_G1_M4_L4_CPA: LessonContent = {
  lessonId: 'g1-m4-l4-cpa',
  introduction: {
    title: { en: 'Related Facts', vi: 'Các phép tính liên quan' },
    content: { en: 'Let\'s learn fact families!', vi: 'Hãy học họ phép tính!' }
  },
  exercises: [
    {
      id: 'g1-m4-l4-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'If 8 + 7 = 15, then what is 15 - 7?', vi: 'Nếu 8 + 7 = 15, thì 15 - 7 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'SIX', vi: 'SÁU' } },
        { id: 'b', content: { en: 'SEVEN', vi: 'BẢY' } },
        { id: 'c', content: { en: 'EIGHT', vi: 'TÁM' } },
        { id: 'd', content: { en: 'NINE', vi: 'CHÍN' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: '15 - 7 = 8. They are related facts!', vi: '15 - 7 = 8. Chúng là phép tính liên quan!' }
    },
    {
      id: 'g1-m4-l4-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'If 9 + 6 = 15, what is 15 - 9?', vi: 'Nếu 9 + 6 = 15, thì 15 - 9 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 6,
      explanation: { en: '15 - 9 = 6!', vi: '15 - 9 = 6!' }
    },
    {
      id: 'g1-m4-l4-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at the number bond: 13 = 7 + 6. Which subtraction fact matches?', vi: 'Nhìn liên kết số: 13 = 7 + 6. Phép trừ nào khớp?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '13 - 6 = 7', vi: '13 - 6 = 7' } },
        { id: 'b', content: { en: '13 - 5 = 8', vi: '13 - 5 = 8' } },
        { id: 'c', content: { en: '13 - 4 = 9', vi: '13 - 4 = 9' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '13 - 6 = 7 is the related fact!', vi: '13 - 6 = 7 là phép tính liên quan!' }
    },
    {
      id: 'g1-m4-l4-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match related facts', vi: 'Ghép các phép tính liên quan' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'sub1', content: '14 - 8 = 6' },
        { id: 'sub2', content: '16 - 9 = 7' },
        { id: 'sub3', content: '18 - 9 = 9' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '8 + 6 = 14', vi: '8 + 6 = 14' }, correctItemIds: ['sub1'] },
        { id: 'zone2', label: { en: '9 + 7 = 16', vi: '9 + 7 = 16' }, correctItemIds: ['sub2'] },
        { id: 'zone3', label: { en: '9 + 9 = 18', vi: '9 + 9 = 18' }, correctItemIds: ['sub3'] }
      ],
      explanation: { en: 'Perfect! You understand fact families!', vi: 'Hoàn hảo! Bạn hiểu họ phép tính!' }
    },
    {
      id: 'g1-m4-l4-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Complete the fact family: 7 + 8 = 15, 8 + 7 = 15, 15 - 7 = 8, 15 - 8 = ?', vi: 'Hoàn thành họ phép tính: 7 + 8 = 15, 8 + 7 = 15, 15 - 7 = 8, 15 - 8 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 7,
      explanation: { en: '15 - 8 = 7!', vi: '15 - 8 = 7!' }
    },
    {
      id: 'g1-m4-l4-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'If 12 - 5 = 7, what is 5 + 7?', vi: 'Nếu 12 - 5 = 7, thì 5 + 7 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 12,
      explanation: { en: '5 + 7 = 12!', vi: '5 + 7 = 12!' }
    },
    {
      id: 'g1-m4-l4-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Emma knows that 6 + 9 = 15. She needs to solve 15 - 6. What is the answer?', vi: 'Emma biết rằng 6 + 9 = 15. Cô ấy cần giải 15 - 6. Đáp án là gì?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '7', vi: '7' } },
        { id: 'b', content: { en: '8', vi: '8' } },
        { id: 'c', content: { en: '9', vi: '9' } },
        { id: 'd', content: { en: '10', vi: '10' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: '15 - 6 = 9. Related to 6 + 9 = 15!', vi: '15 - 6 = 9. Liên quan đến 6 + 9 = 15!' }
    },
    {
      id: 'g1-m4-l4-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match addition and subtraction fact families', vi: 'Ghép họ phép cộng và trừ' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '8 + 9 = 17' },
        { id: 'left2', content: '7 + 6 = 13' },
        { id: 'left3', content: '9 + 5 = 14' },
        { id: 'left4', content: '8 + 7 = 15' }
      ],
      rightItems: [
        { id: 'right1', content: '17 - 9 = 8' },
        { id: 'right2', content: '13 - 6 = 7' },
        { id: 'right3', content: '14 - 5 = 9' },
        { id: 'right4', content: '15 - 7 = 8' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You master fact families!', vi: 'Xuất sắc! Bạn thành thạo họ phép tính!' }
    }
  ],
  summary: {
    title: { en: 'Fantastic! 🎯', vi: 'Tuyệt vời! 🎯' },
    keyPoints: [
      { en: 'You learned about fact families', vi: 'Bạn đã học về họ phép tính' },
      { en: 'Addition and subtraction are related', vi: 'Cộng và trừ có liên quan' },
      { en: 'You can use one fact to find another!', vi: 'Bạn có thể dùng một phép tính để tìm phép khác!' }
    ],
    vocabularyReview: [
      { word: 'FACT FAMILY', translation: 'Họ phép tính', example: { en: 'FACT FAMILY for 15', vi: 'HỌ PHÉP TÍNH cho 15' } },
      { word: 'RELATED', translation: 'Liên quan', example: { en: 'RELATED facts', vi: 'Phép tính LIÊN QUAN' } }
    ]
  }
};

// ============================================================================
// LESSON 5: Word Problems with Addition and Subtraction
// ============================================================================

export const LESSON_G1_M4_L5_CPA: LessonContent = {
  lessonId: 'g1-m4-l5-cpa',
  introduction: {
    title: { en: 'Word Problems', vi: 'Bài toán có lời văn' },
    content: { en: 'Let\'s solve word problems!', vi: 'Hãy giải bài toán có lời văn!' }
  },
  exercises: [
    {
      id: 'g1-m4-l5-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'There are 8 red apples 🍎 and 7 green apples 🍏. How many apples in total?', vi: 'Có 8 quả táo đỏ 🍎 và 7 quả táo xanh 🍏. Tổng cộng bao nhiêu quả táo?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'THIRTEEN', vi: 'MƯỜI BA' } },
        { id: 'b', content: { en: 'FOURTEEN', vi: 'MƯỜI BỐN' } },
        { id: 'c', content: { en: 'FIFTEEN', vi: 'MƯỜI LĂM' } },
        { id: 'd', content: { en: 'SIXTEEN', vi: 'MƯỜI SÁU' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: '8 + 7 = 15 apples!', vi: '8 + 7 = 15 quả táo!' }
    },
    {
      id: 'g1-m4-l5-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Ben has 12 toy cars. He gets 6 more for his birthday. How many toy cars does Ben have now?', vi: 'Ben có 12 xe đồ chơi. Anh ấy nhận thêm 6 chiếc vào sinh nhật. Ben có bao nhiêu xe đồ chơi bây giờ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 18,
      unit: { en: 'toy cars', vi: 'xe đồ chơi' },
      explanation: { en: '12 + 6 = 18 toy cars!', vi: '12 + 6 = 18 xe đồ chơi!' }
    },
    {
      id: 'g1-m4-l5-ex3',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Look at the bar model. There are 16 birds. 9 fly away. How many birds are left?', vi: 'Nhìn mô hình thanh. Có 16 con chim. 9 con bay đi. Còn lại bao nhiêu con chim?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 7,
      unit: { en: 'birds', vi: 'con chim' },
      explanation: { en: '16 - 9 = 7 birds left!', vi: '16 - 9 = 7 con chim còn lại!' }
    },
    {
      id: 'g1-m4-l5-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match the word problem with the correct operation', vi: 'Ghép bài toán với phép tính đúng' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'add', content: 'Addition (+)' },
        { id: 'sub', content: 'Subtraction (-)' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Tom has 9 books. He gets 5 more.', vi: 'Tom có 9 quyển sách. Anh ấy nhận thêm 5 quyển.' }, correctItemIds: ['add'] },
        { id: 'zone2', label: { en: 'Lisa has 14 candies. She eats 6.', vi: 'Lisa có 14 viên kẹo. Cô ấy ăn 6 viên.' }, correctItemIds: ['sub'] },
        { id: 'zone3', label: { en: 'There are 7 cats and 8 dogs.', vi: 'Có 7 con mèo và 8 con chó.' }, correctItemIds: ['add'] }
      ],
      explanation: { en: 'Perfect! You know when to add or subtract!', vi: 'Hoàn hảo! Bạn biết khi nào cộng hoặc trừ!' }
    },
    {
      id: 'g1-m4-l5-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Anna has 15 flowers. She gives 8 to her mom. How many flowers does Anna have left?', vi: 'Anna có 15 bông hoa. Cô ấy tặng 8 bông cho mẹ. Anna còn lại bao nhiêu bông hoa?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 7,
      unit: { en: 'flowers', vi: 'bông hoa' },
      explanation: { en: '15 - 8 = 7 flowers left!', vi: '15 - 8 = 7 bông hoa còn lại!' }
    },
    {
      id: 'g1-m4-l5-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'There are 9 boys and 8 girls in the class. How many students in total?', vi: 'Có 9 bạn nam và 8 bạn nữ trong lớp. Tổng cộng bao nhiêu học sinh?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 17,
      unit: { en: 'students', vi: 'học sinh' },
      explanation: { en: '9 + 8 = 17 students!', vi: '9 + 8 = 17 học sinh!' }
    },
    {
      id: 'g1-m4-l5-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Jack has 13 stickers. He uses 5 stickers to decorate his notebook. Then his friend gives him 4 more stickers. How many stickers does Jack have now?', vi: 'Jack có 13 nhãn dán. Anh ấy dùng 5 nhãn dán để trang trí sổ tay. Sau đó bạn anh ấy cho thêm 4 nhãn dán. Jack có bao nhiêu nhãn dán bây giờ?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 12,
      unit: { en: 'stickers', vi: 'nhãn dán' },
      explanation: { en: '13 - 5 = 8, then 8 + 4 = 12 stickers!', vi: '13 - 5 = 8, sau đó 8 + 4 = 12 nhãn dán!' }
    },
    {
      id: 'g1-m4-l5-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match word problems with answers', vi: 'Ghép bài toán với đáp án' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '7 red + 9 blue = ?' },
        { id: 'left2', content: '18 total - 9 gone = ?' },
        { id: 'left3', content: '8 here + 6 more = ?' },
        { id: 'left4', content: '20 start - 5 used = ?' }
      ],
      rightItems: [
        { id: 'right1', content: '16' },
        { id: 'right2', content: '9' },
        { id: 'right3', content: '14' },
        { id: 'right4', content: '15' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Great! 7+9=16, 18-9=9, 8+6=14, 20-5=15!', vi: 'Tuyệt! 7+9=16, 18-9=9, 8+6=14, 20-5=15!' }
    }
  ],
  summary: {
    title: { en: 'Excellent! 📖', vi: 'Xuất sắc! 📖' },
    keyPoints: [
      { en: 'You learned to solve word problems', vi: 'Bạn đã học giải bài toán có lời văn' },
      { en: 'Read carefully to understand the problem', vi: 'Đọc kỹ để hiểu bài toán' },
      { en: 'Choose addition or subtraction!', vi: 'Chọn cộng hoặc trừ!' }
    ],
    vocabularyReview: [
      { word: 'WORD PROBLEM', translation: 'Bài toán có lời văn', example: { en: 'Solve a WORD PROBLEM', vi: 'Giải BÀI TOÁN CÓ LỜI VĂN' } },
      { word: 'TOTAL', translation: 'Tổng cộng', example: { en: 'Find the TOTAL', vi: 'Tìm TỔNG CỘNG' } }
    ]
  }
};

// ============================================================================
// LESSON 6: Mental Math Strategies
// ============================================================================

export const LESSON_G1_M4_L6_CPA: LessonContent = {
  lessonId: 'g1-m4-l6-cpa',
  introduction: {
    title: { en: 'Mental Math Strategies', vi: 'Chiến lược tính nhẩm' },
    content: { en: 'Let\'s learn to calculate in our heads!', vi: 'Hãy học tính trong đầu!' }
  },
  exercises: [
    {
      id: 'g1-m4-l6-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'To add 9 + 7, you can think: 9 + 1 = 10, then 10 + 6 = 16. What is 9 + 7?', vi: 'Để cộng 9 + 7, bạn có thể nghĩ: 9 + 1 = 10, sau đó 10 + 6 = 16. 9 + 7 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'FOURTEEN', vi: 'MƯỜI BỐN' } },
        { id: 'b', content: { en: 'FIFTEEN', vi: 'MƯỜI LĂM' } },
        { id: 'c', content: { en: 'SIXTEEN', vi: 'MƯỜI SÁU' } },
        { id: 'd', content: { en: 'SEVENTEEN', vi: 'MƯỜI BẢY' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: '9 + 7 = 16. Make 10 strategy!', vi: '9 + 7 = 16. Chiến lược tạo 10!' }
    },
    {
      id: 'g1-m4-l6-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Use doubles: 8 + 8 = 16, so 8 + 9 = ?', vi: 'Dùng số đôi: 8 + 8 = 16, vậy 8 + 9 = ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 17,
      explanation: { en: '8 + 9 = 17. One more than 8 + 8!', vi: '8 + 9 = 17. Nhiều hơn 8 + 8 một!' }
    },
    {
      id: 'g1-m4-l6-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which strategy helps solve 7 + 8?', vi: 'Chiến lược nào giúp giải 7 + 8?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Make 10: 7+3=10, 10+5=15', vi: 'Tạo 10: 7+3=10, 10+5=15' } },
        { id: 'b', content: { en: 'Doubles: 7+7=14, add 1 more=15', vi: 'Số đôi: 7+7=14, cộng thêm 1=15' } },
        { id: 'c', content: { en: 'Both strategies work!', vi: 'Cả hai chiến lược đều được!' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: 'Both strategies work! 7 + 8 = 15!', vi: 'Cả hai chiến lược đều được! 7 + 8 = 15!' }
    },
    {
      id: 'g1-m4-l6-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match the mental math strategy', vi: 'Ghép chiến lược tính nhẩm' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'make10', content: 'Make 10' },
        { id: 'doubles', content: 'Doubles' },
        { id: 'count', content: 'Count On' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '9 + 5: 9+1=10, 10+4=14', vi: '9 + 5: 9+1=10, 10+4=14' }, correctItemIds: ['make10'] },
        { id: 'zone2', label: { en: '6 + 7: 6+6=12, add 1=13', vi: '6 + 7: 6+6=12, cộng 1=13' }, correctItemIds: ['doubles'] },
        { id: 'zone3', label: { en: '12 + 3: 12, 13, 14, 15', vi: '12 + 3: 12, 13, 14, 15' }, correctItemIds: ['count'] }
      ],
      explanation: { en: 'Perfect! You know different strategies!', vi: 'Hoàn hảo! Bạn biết các chiến lược khác nhau!' }
    },
    {
      id: 'g1-m4-l6-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Use any strategy: What is 6 + 9?', vi: 'Dùng chiến lược bất kỳ: 6 + 9 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 15,
      explanation: { en: '6 + 9 = 15. Many strategies work!', vi: '6 + 9 = 15. Nhiều chiến lược được!' }
    },
    {
      id: 'g1-m4-l6-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Quick! What is 7 + 7?', vi: 'Nhanh lên! 7 + 7 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 14,
      explanation: { en: '7 + 7 = 14. Doubles fact!', vi: '7 + 7 = 14. Phép tính số đôi!' }
    },
    {
      id: 'g1-m4-l6-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Maya needs to solve 8 + 6 quickly. She thinks: 8 + 2 = 10, then 10 + 4 = 14. What is 8 + 6?', vi: 'Maya cần giải 8 + 6 nhanh. Cô ấy nghĩ: 8 + 2 = 10, sau đó 10 + 4 = 14. 8 + 6 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 14,
      explanation: { en: '8 + 6 = 14. Great mental math!', vi: '8 + 6 = 14. Tính nhẩm tuyệt vời!' }
    },
    {
      id: 'g1-m4-l6-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match problems with the best strategy', vi: 'Ghép bài toán với chiến lược tốt nhất' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '9 + 8' },
        { id: 'left2', content: '6 + 6' },
        { id: 'left3', content: '15 + 2' },
        { id: 'left4', content: '8 + 7' }
      ],
      rightItems: [
        { id: 'right1', content: 'Make 10' },
        { id: 'right2', content: 'Doubles' },
        { id: 'right3', content: 'Count On' },
        { id: 'right4', content: 'Near Doubles' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You choose the best strategy!', vi: 'Xuất sắc! Bạn chọn chiến lược tốt nhất!' }
    }
  ],
  summary: {
    title: { en: 'Amazing! 🧠', vi: 'Tuyệt vời! 🧠' },
    keyPoints: [
      { en: 'You learned mental math strategies', vi: 'Bạn đã học chiến lược tính nhẩm' },
      { en: 'Make 10, doubles, count on all work', vi: 'Tạo 10, số đôi, đếm tiếp đều được' },
      { en: 'Choose the strategy that works best for you!', vi: 'Chọn chiến lược phù hợp nhất với bạn!' }
    ],
    vocabularyReview: [
      { word: 'MENTAL MATH', translation: 'Tính nhẩm', example: { en: 'Use MENTAL MATH', vi: 'Dùng TÍNH NHẨM' } },
      { word: 'STRATEGY', translation: 'Chiến lược', example: { en: 'Choose a STRATEGY', vi: 'Chọn CHIẾN LƯỢC' } }
    ]
  }
};

// ============================================================================
// LESSON 7: Mid-Module Review
// ============================================================================

export const LESSON_G1_M4_L7_CPA: LessonContent = {
  lessonId: 'g1-m4-l7-cpa',
  introduction: {
    title: { en: 'Mid-Module Review', vi: 'Ôn tập giữa module' },
    content: { en: 'Let\'s review what we learned!', vi: 'Hãy ôn tập những gì đã học!' }
  },
  exercises: [
    {
      id: 'g1-m4-l7-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Use make 10: What is 8 + 6?', vi: 'Dùng tạo 10: 8 + 6 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'TWELVE', vi: 'MƯỜI HAI' } },
        { id: 'b', content: { en: 'THIRTEEN', vi: 'MƯỜI BA' } },
        { id: 'c', content: { en: 'FOURTEEN', vi: 'MƯỜI BỐN' } },
        { id: 'd', content: { en: 'FIFTEEN', vi: 'MƯỜI LĂM' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: '8 + 2 = 10, then 10 + 4 = 14!', vi: '8 + 2 = 10, sau đó 10 + 4 = 14!' }
    },
    {
      id: 'g1-m4-l7-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 16 - 7?', vi: '16 - 7 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 9,
      explanation: { en: '16 - 7 = 9!', vi: '16 - 7 = 9!' }
    },
    {
      id: 'g1-m4-l7-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'If 7 + 9 = 16, what is 16 - 9?', vi: 'Nếu 7 + 9 = 16, thì 16 - 9 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '6', vi: '6' } },
        { id: 'b', content: { en: '7', vi: '7' } },
        { id: 'c', content: { en: '8', vi: '8' } },
        { id: 'd', content: { en: '9', vi: '9' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '16 - 9 = 7. Related facts!', vi: '16 - 9 = 7. Phép tính liên quan!' }
    },
    {
      id: 'g1-m4-l7-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Sort by operation type', vi: 'Sắp xếp theo loại phép tính' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'prob1', content: '9 + 8' },
        { id: 'prob2', content: '15 - 6' },
        { id: 'prob3', content: '7 + 7' },
        { id: 'prob4', content: '18 - 9' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Addition', vi: 'Phép cộng' }, correctItemIds: ['prob1', 'prob3'] },
        { id: 'zone2', label: { en: 'Subtraction', vi: 'Phép trừ' }, correctItemIds: ['prob2', 'prob4'] }
      ],
      explanation: { en: 'Perfect! You know addition and subtraction!', vi: 'Hoàn hảo! Bạn biết phép cộng và trừ!' }
    },
    {
      id: 'g1-m4-l7-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 13 + 5?', vi: '13 + 5 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 18,
      explanation: { en: '13 + 5 = 18!', vi: '13 + 5 = 18!' }
    },
    {
      id: 'g1-m4-l7-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 20 - 7?', vi: '20 - 7 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 13,
      explanation: { en: '20 - 7 = 13!', vi: '20 - 7 = 13!' }
    },
    {
      id: 'g1-m4-l7-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'There are 11 red balloons and 7 blue balloons. How many balloons in total?', vi: 'Có 11 quả bóng đỏ và 7 quả bóng xanh. Tổng cộng bao nhiêu quả bóng?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 18,
      unit: { en: 'balloons', vi: 'quả bóng' },
      explanation: { en: '11 + 7 = 18 balloons!', vi: '11 + 7 = 18 quả bóng!' }
    },
    {
      id: 'g1-m4-l7-ex8',
      type: ExerciseType.SORTING,
      question: { en: 'Sort these answers from smallest to largest', vi: 'Sắp xếp các đáp án từ nhỏ đến lớn' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      items: [
        { id: 'ans1', content: '9+8=17' },
        { id: 'ans2', content: '7+6=13' },
        { id: 'ans3', content: '8+7=15' },
        { id: 'ans4', content: '9+9=18' }
      ],
      correctOrder: ['ans2', 'ans3', 'ans1', 'ans4'],
      sortCriteria: { en: 'Smallest to Largest', vi: 'Từ nhỏ đến lớn' },
      explanation: { en: 'Perfect! 13, 15, 17, 18!', vi: 'Hoàn hảo! 13, 15, 17, 18!' }
    }
  ],
  summary: {
    title: { en: 'Great Review! 🎯', vi: 'Ôn tập tốt! 🎯' },
    keyPoints: [
      { en: 'You reviewed addition to 20', vi: 'Bạn đã ôn tập cộng đến 20' },
      { en: 'You reviewed subtraction from 20', vi: 'Bạn đã ôn tập trừ từ 20' },
      { en: 'You know fact families and strategies!', vi: 'Bạn biết họ phép tính và chiến lược!' }
    ],
    vocabularyReview: [
      { word: 'REVIEW', translation: 'Ôn tập', example: { en: 'REVIEW what you learned', vi: 'ÔN TẬP những gì đã học' } }
    ]
  }
};

// ============================================================================
// LESSON 8: Module Assessment
// ============================================================================

export const LESSON_G1_M4_L8_CPA: LessonContent = {
  lessonId: 'g1-m4-l8-cpa',
  introduction: {
    title: { en: 'Module Assessment', vi: 'Đánh giá module' },
    content: { en: 'Show what you learned!', vi: 'Cho thấy những gì bạn đã học!' }
  },
  exercises: [
    {
      id: 'g1-m4-l8-ex1',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 9 + 6?', vi: '9 + 6 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 15,
      explanation: { en: '9 + 6 = 15!', vi: '9 + 6 = 15!' }
    },
    {
      id: 'g1-m4-l8-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 14 - 6?', vi: '14 - 6 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 8,
      explanation: { en: '14 - 6 = 8!', vi: '14 - 6 = 8!' }
    },
    {
      id: 'g1-m4-l8-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which fact is related to 8 + 9 = 17?', vi: 'Phép tính nào liên quan đến 8 + 9 = 17?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '17 - 8 = 9', vi: '17 - 8 = 9' } },
        { id: 'b', content: { en: '17 - 7 = 10', vi: '17 - 7 = 10' } },
        { id: 'c', content: { en: '17 - 6 = 11', vi: '17 - 6 = 11' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '17 - 8 = 9 is the related fact!', vi: '17 - 8 = 9 là phép tính liên quan!' }
    },
    {
      id: 'g1-m4-l8-ex4',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Use any strategy: What is 7 + 8?', vi: 'Dùng chiến lược bất kỳ: 7 + 8 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 15,
      explanation: { en: '7 + 8 = 15. Great work!', vi: '7 + 8 = 15. Làm tốt lắm!' }
    },
    {
      id: 'g1-m4-l8-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 18 - 9?', vi: '18 - 9 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 9,
      explanation: { en: '18 - 9 = 9!', vi: '18 - 9 = 9!' }
    },
    {
      id: 'g1-m4-l8-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 12 + 7?', vi: '12 + 7 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 19,
      explanation: { en: '12 + 7 = 19!', vi: '12 + 7 = 19!' }
    },
    {
      id: 'g1-m4-l8-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A basket has 13 apples. Mom adds 6 more apples. Then the family eats 5 apples. How many apples are left in the basket?', vi: 'Một giỏ có 13 quả táo. Mẹ thêm 6 quả táo nữa. Sau đó gia đình ăn 5 quả táo. Còn lại bao nhiêu quả táo trong giỏ?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 14,
      unit: { en: 'apples', vi: 'quả táo' },
      explanation: { en: '13 + 6 = 19, then 19 - 5 = 14 apples!', vi: '13 + 6 = 19, sau đó 19 - 5 = 14 quả táo!' }
    },
    {
      id: 'g1-m4-l8-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Final challenge: Match all problems with answers', vi: 'Thử thách cuối: Ghép tất cả bài toán với đáp án' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '9 + 9' },
        { id: 'left2', content: '20 - 4' },
        { id: 'left3', content: '8 + 7' },
        { id: 'left4', content: '17 - 9' }
      ],
      rightItems: [
        { id: 'right1', content: '18' },
        { id: 'right2', content: '16' },
        { id: 'right3', content: '15' },
        { id: 'right4', content: '8' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Perfect! 9+9=18, 20-4=16, 8+7=15, 17-9=8!', vi: 'Hoàn hảo! 9+9=18, 20-4=16, 8+7=15, 17-9=8!' }
    }
  ],
  summary: {
    title: { en: 'Module Complete! 🏆', vi: 'Hoàn thành module! 🏆' },
    keyPoints: [
      { en: 'You mastered addition to 20', vi: 'Bạn đã thành thạo cộng đến 20' },
      { en: 'You mastered subtraction from 20', vi: 'Bạn đã thành thạo trừ từ 20' },
      { en: 'You can solve word problems and use strategies!', vi: 'Bạn có thể giải bài toán và dùng chiến lược!' }
    ],
    vocabularyReview: [
      { word: 'MASTERY', translation: 'Thành thạo', example: { en: 'You achieved MASTERY', vi: 'Bạn đã đạt được SỰ THÀNH THẠO' } },
      { word: 'COMPLETE', translation: 'Hoàn thành', example: { en: 'Module COMPLETE', vi: 'Module HOÀN THÀNH' } }
    ]
  }
};

// Export all lessons
export const grade1Module4CPALessons = [
  LESSON_G1_M4_L1_CPA,
  LESSON_G1_M4_L2_CPA,
  LESSON_G1_M4_L3_CPA,
  LESSON_G1_M4_L4_CPA,
  LESSON_G1_M4_L5_CPA,
  LESSON_G1_M4_L6_CPA,
  LESSON_G1_M4_L7_CPA,
  LESSON_G1_M4_L8_CPA
];
