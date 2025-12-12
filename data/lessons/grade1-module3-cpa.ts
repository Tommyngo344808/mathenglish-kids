/**
 * Grade 1 - Module 3: Place Value and Comparison
 * CPA-Aligned Lessons with Visual Models
 * 
 * Module Structure: 8 Lessons
 * - Lesson 1: Understanding Tens and Ones
 * - Lesson 2: Representing Numbers with Base-10 Blocks
 * - Lesson 3: Comparing Two-Digit Numbers
 * - Lesson 4: Ordering Numbers to 100
 * - Lesson 5: Skip Counting by 2s, 5s, 10s
 * - Lesson 6: Number Patterns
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
// LESSON 1: Understanding Tens and Ones
// ============================================================================

export const LESSON_G1_M3_L1_CPA: LessonContent = {
  lessonId: 'g1-m3-l1-cpa',
  introduction: {
    title: { en: 'Understanding Tens and Ones', vi: 'Hiểu về Chục và Đơn vị' },
    content: { en: 'Let\'s learn about tens and ones!', vi: 'Hãy học về chục và đơn vị!' }
  },
  exercises: [
    {
      id: 'g1-m3-l1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at the groups: 🟦🟦🟦🟦🟦🟦🟦🟦🟦🟦 (one group of 10) and 🟦🟦🟦 (3 ones). How many total?', vi: 'Nhìn các nhóm: 🟦🟦🟦🟦🟦🟦🟦🟦🟦🟦 (một nhóm 10) và 🟦🟦🟦 (3 đơn vị). Tổng cộng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'TEN', vi: 'MƯỜI' } },
        { id: 'b', content: { en: 'TWELVE', vi: 'MƯỜI HAI' } },
        { id: 'c', content: { en: 'THIRTEEN', vi: 'MƯỜI BA' } },
        { id: 'd', content: { en: 'FOURTEEN', vi: 'MƯỜI BỐN' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: '1 ten and 3 ones = 13. THIRTEEN!', vi: '1 chục và 3 đơn vị = 13. MƯỜI BA!' },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['place-value', 'tens-ones', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 1']
      }
    },
    {
      id: 'g1-m3-l1-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Count: 🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨 (1 ten) and 🟨🟨🟨🟨🟨 (5 ones). How many?', vi: 'Đếm: 🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨 (1 chục) và 🟨🟨🟨🟨🟨 (5 đơn vị). Bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 15,
      explanation: { en: '1 ten + 5 ones = 15!', vi: '1 chục + 5 đơn vị = 15!' },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['place-value', 'tens-ones', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 1']
      }
    },
    {
      id: 'g1-m3-l1-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'The ten frame shows a number. How many tens and ones?', vi: 'Khung mười cho thấy một số. Có bao nhiêu chục và đơn vị?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '1 ten, 2 ones', vi: '1 chục, 2 đơn vị' } },
        { id: 'b', content: { en: '1 ten, 3 ones', vi: '1 chục, 3 đơn vị' } },
        { id: 'c', content: { en: '1 ten, 4 ones', vi: '1 chục, 4 đơn vị' } },
        { id: 'd', content: { en: '1 ten, 5 ones', vi: '1 chục, 5 đơn vị' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: 'The number is 14 = 1 ten and 4 ones!', vi: 'Số đó là 14 = 1 chục và 4 đơn vị!' },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        visualModels: [{ type: VisualModelType.TEN_FRAME, position: VisualModelPosition.QUESTION, data: { count: 14, showNumbers: false } }],
        conceptTags: ['place-value', 'ten-frame', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 1']
      }
    },
    {
      id: 'g1-m3-l1-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match the numbers with tens and ones', vi: 'Ghép các số với chục và đơn vị' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'num11', content: '11' },
        { id: 'num16', content: '16' },
        { id: 'num19', content: '19' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '1 ten, 1 one', vi: '1 chục, 1 đơn vị' }, correctItemIds: ['num11'] },
        { id: 'zone2', label: { en: '1 ten, 6 ones', vi: '1 chục, 6 đơn vị' }, correctItemIds: ['num16'] },
        { id: 'zone3', label: { en: '1 ten, 9 ones', vi: '1 chục, 9 đơn vị' }, correctItemIds: ['num19'] }
      ],
      explanation: { en: 'Perfect! 11=1 ten+1 one, 16=1 ten+6 ones, 19=1 ten+9 ones!', vi: 'Hoàn hảo! 11=1 chục+1 đơn vị, 16=1 chục+6 đơn vị, 19=1 chục+9 đơn vị!' },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['place-value', 'tens-ones', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 1']
      }
    },
    {
      id: 'g1-m3-l1-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What number has 1 ten and 7 ones?', vi: 'Số nào có 1 chục và 7 đơn vị?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 17,
      explanation: { en: '1 ten + 7 ones = 17', vi: '1 chục + 7 đơn vị = 17' },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['place-value', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 1']
      }
    },
    {
      id: 'g1-m3-l1-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'In the number 18, what does the 1 represent?', vi: 'Trong số 18, số 1 đại diện cho gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '1 one', vi: '1 đơn vị' } },
        { id: 'b', content: { en: '1 ten', vi: '1 chục' } },
        { id: 'c', content: { en: '1 hundred', vi: '1 trăm' } },
        { id: 'd', content: { en: '18 ones', vi: '18 đơn vị' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'The 1 in 18 means 1 ten! 18 = 1 ten + 8 ones', vi: 'Số 1 trong 18 có nghĩa là 1 chục! 18 = 1 chục + 8 đơn vị' },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['place-value', 'digit-value', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 1']
      }
    },
    {
      id: 'g1-m3-l1-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A box has 1 bag of 10 marbles and 4 loose marbles. How many marbles in total?', vi: 'Một hộp có 1 túi 10 viên bi và 4 viên bi rời. Tổng cộng có bao nhiêu viên bi?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 14,
      unit: { en: 'marbles', vi: 'viên bi' },
      explanation: { en: '1 ten + 4 ones = 14 marbles!', vi: '1 chục + 4 đơn vị = 14 viên bi!' },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.HARD,
        conceptTags: ['word-problem', 'place-value'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 1']
      }
    },
    {
      id: 'g1-m3-l1-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match numbers with their place value', vi: 'Ghép số với giá trị vị trí' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '12' },
        { id: 'left2', content: '15' },
        { id: 'left3', content: '18' },
        { id: 'left4', content: '20' }
      ],
      rightItems: [
        { id: 'right1', content: '1 ten, 2 ones' },
        { id: 'right2', content: '1 ten, 5 ones' },
        { id: 'right3', content: '1 ten, 8 ones' },
        { id: 'right4', content: '2 tens, 0 ones' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You understand tens and ones!', vi: 'Xuất sắc! Bạn hiểu về chục và đơn vị!' },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.HARD,
        conceptTags: ['review', 'place-value'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 1']
      }
    }
  ],
  summary: {
    title: { en: 'Great Job! 🎯', vi: 'Làm tốt lắm! 🎯' },
    keyPoints: [
      { en: 'You learned about tens and ones', vi: 'Bạn đã học về chục và đơn vị' },
      { en: '10 ones make 1 ten', vi: '10 đơn vị tạo thành 1 chục' },
      { en: 'Numbers have place value', vi: 'Các số có giá trị vị trí' }
    ],
    vocabularyReview: [
      { word: 'TEN', translation: 'Chục', example: { en: 'One TEN', vi: 'Một CHỤC' } },
      { word: 'ONES', translation: 'Đơn vị', example: { en: 'Five ONES', vi: 'Năm ĐƠN VỊ' } },
      { word: 'PLACE VALUE', translation: 'Giá trị vị trí', example: { en: 'PLACE VALUE of digits', vi: 'GIÁ TRỊ VỊ TRÍ của các chữ số' } }
    ]
  }
};

// ============================================================================
// LESSON 2: Representing Numbers with Base-10 Blocks
// ============================================================================

export const LESSON_G1_M3_L2_CPA: LessonContent = {
  lessonId: 'g1-m3-l2-cpa',
  introduction: {
    title: { en: 'Base-10 Blocks', vi: 'Khối cơ số 10' },
    content: { en: 'Let\'s use blocks to show numbers!', vi: 'Hãy dùng khối để biểu diễn số!' }
  },
  exercises: [
    {
      id: 'g1-m3-l2-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'I have 2 ten-rods 🟫🟫 and 3 unit cubes 🟦🟦🟦. What number?', vi: 'Tôi có 2 thanh chục 🟫🟫 và 3 khối đơn vị 🟦🟦🟦. Số nào?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'TWENTY', vi: 'HAI MƯƠI' } },
        { id: 'b', content: { en: 'TWENTY-TWO', vi: 'HAI MƯƠI HAI' } },
        { id: 'c', content: { en: 'TWENTY-THREE', vi: 'HAI MƯƠI BA' } },
        { id: 'd', content: { en: 'TWENTY-FIVE', vi: 'HAI MƯƠI LĂM' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: '2 tens + 3 ones = 23!', vi: '2 chục + 3 đơn vị = 23!' },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['base-10', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 2']
      }
    },
    {
      id: 'g1-m3-l2-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Count: 🟫🟫🟫 (3 tens) and 🟦🟦🟦🟦🟦 (5 ones). Total?', vi: 'Đếm: 🟫🟫🟫 (3 chục) và 🟦🟦🟦🟦🟦 (5 đơn vị). Tổng?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 35,
      explanation: { en: '3 tens + 5 ones = 35!', vi: '3 chục + 5 đơn vị = 35!' },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['base-10', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 2']
      }
    },
    {
      id: 'g1-m3-l2-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which shows 27?', vi: 'Cái nào biểu diễn 27?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '2 tens, 5 ones', vi: '2 chục, 5 đơn vị' } },
        { id: 'b', content: { en: '2 tens, 7 ones', vi: '2 chục, 7 đơn vị' } },
        { id: 'c', content: { en: '7 tens, 2 ones', vi: '7 chục, 2 đơn vị' } },
        { id: 'd', content: { en: '1 ten, 17 ones', vi: '1 chục, 17 đơn vị' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '27 = 2 tens + 7 ones!', vi: '27 = 2 chục + 7 đơn vị!' },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['base-10', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 2']
      }
    },
    {
      id: 'g1-m3-l2-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match numbers with base-10 blocks', vi: 'Ghép số với khối cơ số 10' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'num21', content: '21' },
        { id: 'num34', content: '34' },
        { id: 'num40', content: '40' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '2 tens, 1 one', vi: '2 chục, 1 đơn vị' }, correctItemIds: ['num21'] },
        { id: 'zone2', label: { en: '3 tens, 4 ones', vi: '3 chục, 4 đơn vị' }, correctItemIds: ['num34'] },
        { id: 'zone3', label: { en: '4 tens, 0 ones', vi: '4 chục, 0 đơn vị' }, correctItemIds: ['num40'] }
      ],
      explanation: { en: 'Perfect! You can represent numbers!', vi: 'Hoàn hảo! Bạn có thể biểu diễn số!' },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['base-10', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 2']
      }
    },
    {
      id: 'g1-m3-l2-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What number has 4 tens and 2 ones?', vi: 'Số nào có 4 chục và 2 đơn vị?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 42,
      explanation: { en: '4 tens + 2 ones = 42', vi: '4 chục + 2 đơn vị = 42' },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['place-value', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 2']
      }
    },
    {
      id: 'g1-m3-l2-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'In 56, how many tens?', vi: 'Trong 56, có bao nhiêu chục?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '5 tens', vi: '5 chục' } },
        { id: 'b', content: { en: '6 tens', vi: '6 chục' } },
        { id: 'c', content: { en: '56 tens', vi: '56 chục' } },
        { id: 'd', content: { en: '50 tens', vi: '50 chục' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '56 = 5 tens + 6 ones. There are 5 tens!', vi: '56 = 5 chục + 6 đơn vị. Có 5 chục!' },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['place-value', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 2']
      }
    },
    {
      id: 'g1-m3-l2-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A store has 3 boxes of 10 pencils and 7 loose pencils. How many pencils total?', vi: 'Một cửa hàng có 3 hộp 10 bút chì và 7 bút chì rời. Tổng cộng bao nhiêu bút chì?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 37,
      unit: { en: 'pencils', vi: 'bút chì' },
      explanation: { en: '3 tens + 7 ones = 37 pencils!', vi: '3 chục + 7 đơn vị = 37 bút chì!' },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.HARD,
        conceptTags: ['word-problem', 'base-10'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 2']
      }
    },
    {
      id: 'g1-m3-l2-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match numbers with representations', vi: 'Ghép số với cách biểu diễn' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '25' },
        { id: 'left2', content: '32' },
        { id: 'left3', content: '48' },
        { id: 'left4', content: '50' }
      ],
      rightItems: [
        { id: 'right1', content: '2 tens, 5 ones' },
        { id: 'right2', content: '3 tens, 2 ones' },
        { id: 'right3', content: '4 tens, 8 ones' },
        { id: 'right4', content: '5 tens, 0 ones' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You master base-10 blocks!', vi: 'Xuất sắc! Bạn thành thạo khối cơ số 10!' },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.HARD,
        conceptTags: ['review', 'base-10'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 2']
      }
    }
  ],
  summary: {
    title: { en: 'Well Done! 🏗️', vi: 'Làm tốt lắm! 🏗️' },
    keyPoints: [
      { en: 'You learned to use base-10 blocks', vi: 'Bạn đã học dùng khối cơ số 10' },
      { en: 'Ten-rods show tens', vi: 'Thanh chục biểu diễn chục' },
      { en: 'Unit cubes show ones', vi: 'Khối đơn vị biểu diễn đơn vị' }
    ],
    vocabularyReview: [
      { word: 'BASE-10', translation: 'Cơ số 10', example: { en: 'BASE-10 blocks', vi: 'Khối CƠ SỐ 10' } },
      { word: 'REPRESENT', translation: 'Biểu diễn', example: { en: 'REPRESENT numbers', vi: 'BIỂU DIỄN số' } }
    ]
  }
};

// ============================================================================
// LESSON 3: Comparing Two-Digit Numbers
// ============================================================================

export const LESSON_G1_M3_L3_CPA: LessonContent = {
  lessonId: 'g1-m3-l3-cpa',
  introduction: {
    title: { en: 'Comparing Two-Digit Numbers', vi: 'So sánh số có hai chữ số' },
    content: { en: 'Let\'s compare bigger numbers!', vi: 'Hãy so sánh các số lớn hơn!' }
  },
  exercises: [
    {
      id: 'g1-m3-l3-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which is greater: 23 or 19?', vi: 'Số nào lớn hơn: 23 hay 19?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '23 is greater', vi: '23 lớn hơn' } },
        { id: 'b', content: { en: '19 is greater', vi: '19 lớn hơn' } },
        { id: 'c', content: { en: 'They are equal', vi: 'Chúng bằng nhau' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '23 > 19. TWENTY-THREE is greater!', vi: '23 > 19. HAI MƯƠI BA lớn hơn!' },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['comparison', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 3']
      }
    },
    {
      id: 'g1-m3-l3-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Compare: 🟫🟫🟫 (3 tens) vs 🟫🟫 (2 tens). Which is more?', vi: 'So sánh: 🟫🟫🟫 (3 chục) vs 🟫🟫 (2 chục). Cái nào nhiều hơn?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '3 tens is more', vi: '3 chục nhiều hơn' } },
        { id: 'b', content: { en: '2 tens is more', vi: '2 chục nhiều hơn' } },
        { id: 'c', content: { en: 'Same', vi: 'Bằng nhau' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '30 > 20. 3 tens is more!', vi: '30 > 20. 3 chục nhiều hơn!' },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['comparison', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 3']
      }
    },
    {
      id: 'g1-m3-l3-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at bar models. Which number is greater?', vi: 'Nhìn mô hình thanh. Số nào lớn hơn?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '34 is greater', vi: '34 lớn hơn' } },
        { id: 'b', content: { en: '28 is greater', vi: '28 lớn hơn' } },
        { id: 'c', content: { en: 'Equal', vi: 'Bằng nhau' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '34 > 28. The longer bar shows the bigger number!', vi: '34 > 28. Thanh dài hơn cho thấy số lớn hơn!' },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        visualModels: [{
          type: VisualModelType.BAR_MODEL,
          position: VisualModelPosition.QUESTION,
          data: {
            type: 'comparison',
            bars: [
              { value: 34, label: '34', color: '#3b82f6' },
              { value: 28, label: '28', color: '#ec4899' }
            ]
          }
        }],
        conceptTags: ['comparison', 'bar-model', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 3']
      }
    },
    {
      id: 'g1-m3-l3-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Drag the correct symbol', vi: 'Kéo ký hiệu đúng' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'gt', content: '>' },
        { id: 'lt', content: '<' },
        { id: 'eq', content: '=' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '45 ___ 32', vi: '45 ___ 32' }, correctItemIds: ['gt'] },
        { id: 'zone2', label: { en: '27 ___ 39', vi: '27 ___ 39' }, correctItemIds: ['lt'] },
        { id: 'zone3', label: { en: '50 ___ 50', vi: '50 ___ 50' }, correctItemIds: ['eq'] }
      ],
      explanation: { en: 'Perfect! 45>32, 27<39, 50=50!', vi: 'Hoàn hảo! 45>32, 27<39, 50=50!' },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['comparison', 'symbols', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 3']
      }
    },
    {
      id: 'g1-m3-l3-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which symbol is correct? 56 ___ 48', vi: 'Ký hiệu nào đúng? 56 ___ 48' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '56 > 48', vi: '56 > 48' } },
        { id: 'b', content: { en: '56 < 48', vi: '56 < 48' } },
        { id: 'c', content: { en: '56 = 48', vi: '56 = 48' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '56 > 48. FIFTY-SIX is greater than FORTY-EIGHT!', vi: '56 > 48. NĂM MƯƠI SÁU lớn hơn BỐN MƯƠI TÁM!' },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['comparison', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 3']
      }
    },
    {
      id: 'g1-m3-l3-ex6',
      type: ExerciseType.TRUE_FALSE,
      question: { en: 'Is this correct?', vi: 'Điều này có đúng không?' },
      statement: { en: '62 < 59', vi: '62 < 59' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: false,
      explanation: { en: 'NO! 62 > 59. 62 is greater than 59!', vi: 'KHÔNG! 62 > 59. 62 lớn hơn 59!' },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['comparison', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 3']
      }
    },
    {
      id: 'g1-m3-l3-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Tom has 35 stickers. Lisa has 42 stickers. Who has more stickers?', vi: 'Tom có 35 nhãn dán. Lisa có 42 nhãn dán. Ai có nhiều nhãn dán hơn?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: 'Tom has more', vi: 'Tom có nhiều hơn' } },
        { id: 'b', content: { en: 'Lisa has more', vi: 'Lisa có nhiều hơn' } },
        { id: 'c', content: { en: 'Same amount', vi: 'Số lượng bằng nhau' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Lisa has more! 42 > 35!', vi: 'Lisa có nhiều hơn! 42 > 35!' },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.HARD,
        conceptTags: ['word-problem', 'comparison'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 3']
      }
    },
    {
      id: 'g1-m3-l3-ex8',
      type: ExerciseType.SORTING,
      question: { en: 'Sort these numbers from smallest to largest', vi: 'Sắp xếp các số từ nhỏ đến lớn' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      items: [
        { id: 'num47', content: '47' },
        { id: 'num23', content: '23' },
        { id: 'num65', content: '65' },
        { id: 'num31', content: '31' }
      ],
      correctOrder: ['num23', 'num31', 'num47', 'num65'],
      sortCriteria: { en: 'Smallest to Largest', vi: 'Từ nhỏ đến lớn' },
      explanation: { en: 'Perfect! 23, 31, 47, 65!', vi: 'Hoàn hảo! 23, 31, 47, 65!' },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.HARD,
        conceptTags: ['review', 'ordering', 'comparison'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 3']
      }
    }
  ],
  summary: {
    title: { en: 'Excellent! 📊', vi: 'Xuất sắc! 📊' },
    keyPoints: [
      { en: 'You learned to compare two-digit numbers', vi: 'Bạn đã học so sánh số có hai chữ số' },
      { en: 'Compare tens first, then ones', vi: 'So sánh chục trước, sau đó đơn vị' },
      { en: 'You can use >, <, = symbols', vi: 'Bạn có thể dùng ký hiệu >, <, =' }
    ],
    vocabularyReview: [
      { word: 'GREATER', translation: 'Lớn hơn', example: { en: '50 is GREATER than 30', vi: '50 LỚN HƠN 30' } },
      { word: 'LESS', translation: 'Nhỏ hơn', example: { en: '20 is LESS than 40', vi: '20 NHỎ HƠN 40' } }
    ]
  }
};

// ============================================================================
// LESSON 4: Ordering Numbers to 100
// ============================================================================

export const LESSON_G1_M3_L4_CPA: LessonContent = {
  lessonId: 'g1-m3-l4-cpa',
  introduction: {
    title: { en: 'Ordering Numbers to 100', vi: 'Sắp xếp số đến 100' },
    content: { en: 'Let\'s put numbers in order!', vi: 'Hãy sắp xếp số theo thứ tự!' }
  },
  exercises: [
    {
      id: 'g1-m3-l4-ex1',
      type: ExerciseType.SORTING,
      question: { en: 'Put these numbers in order from smallest to largest', vi: 'Sắp xếp các số từ nhỏ đến lớn' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      items: [
        { id: 'num15', content: '15' },
        { id: 'num8', content: '8' },
        { id: 'num22', content: '22' }
      ],
      correctOrder: ['num8', 'num15', 'num22'],
      sortCriteria: { en: 'Smallest to Largest', vi: 'Từ nhỏ đến lớn' },
      explanation: { en: 'Perfect! 8, 15, 22!', vi: 'Hoàn hảo! 8, 15, 22!' },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['ordering', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 4']
      }
    },
    {
      id: 'g1-m3-l4-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What number comes BETWEEN 34 and 36?', vi: 'Số nào nằm GIỮA 34 và 36?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'THIRTY-THREE', vi: 'BA MƯƠI BA' } },
        { id: 'b', content: { en: 'THIRTY-FIVE', vi: 'BA MƯƠI LĂM' } },
        { id: 'c', content: { en: 'THIRTY-SEVEN', vi: 'BA MƯƠI BẢY' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '35 comes between 34 and 36!', vi: '35 nằm giữa 34 và 36!' },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['ordering', 'between', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 4']
      }
    },
    {
      id: 'g1-m3-l4-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What number comes AFTER 49?', vi: 'Số nào đến SAU 49?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'FORTY-EIGHT', vi: 'BỐN MƯƠI TÁM' } },
        { id: 'b', content: { en: 'FIFTY', vi: 'NĂM MƯƠI' } },
        { id: 'c', content: { en: 'FIFTY-ONE', vi: 'NĂM MƯƠI MỘT' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '50 comes after 49!', vi: '50 đến sau 49!' },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['ordering', 'after', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 4']
      }
    },
    {
      id: 'g1-m3-l4-ex4',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Fill in: 57, 58, ___, 60', vi: 'Điền vào: 57, 58, ___, 60' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 59,
      explanation: { en: '59 comes between 58 and 60!', vi: '59 nằm giữa 58 và 60!' },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['ordering', 'sequence', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 4']
      }
    },
    {
      id: 'g1-m3-l4-ex5',
      type: ExerciseType.SORTING,
      question: { en: 'Sort from smallest to largest', vi: 'Sắp xếp từ nhỏ đến lớn' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      items: [
        { id: 'num72', content: '72' },
        { id: 'num45', content: '45' },
        { id: 'num89', content: '89' },
        { id: 'num56', content: '56' }
      ],
      correctOrder: ['num45', 'num56', 'num72', 'num89'],
      sortCriteria: { en: 'Smallest to Largest', vi: 'Từ nhỏ đến lớn' },
      explanation: { en: 'Excellent! 45, 56, 72, 89!', vi: 'Xuất sắc! 45, 56, 72, 89!' },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['ordering', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 4']
      }
    },
    {
      id: 'g1-m3-l4-ex6',
      type: ExerciseType.SORTING,
      question: { en: 'Sort from largest to smallest (countdown!)', vi: 'Sắp xếp từ lớn đến nhỏ (đếm ngược!)' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      items: [
        { id: 'num30', content: '30' },
        { id: 'num60', content: '60' },
        { id: 'num90', content: '90' }
      ],
      correctOrder: ['num90', 'num60', 'num30'],
      sortCriteria: { en: 'Largest to Smallest', vi: 'Từ lớn đến nhỏ' },
      explanation: { en: 'Perfect countdown! 90, 60, 30!', vi: 'Đếm ngược hoàn hảo! 90, 60, 30!' },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['ordering', 'descending', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 4']
      }
    },
    {
      id: 'g1-m3-l4-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Three friends ran a race. Anna: 45 seconds, Ben: 38 seconds, Cara: 52 seconds. Who was fastest?', vi: 'Ba người bạn chạy đua. Anna: 45 giây, Ben: 38 giây, Cara: 52 giây. Ai nhanh nhất?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: 'Anna', vi: 'Anna' } },
        { id: 'b', content: { en: 'Ben', vi: 'Ben' } },
        { id: 'c', content: { en: 'Cara', vi: 'Cara' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Ben was fastest! 38 seconds is the smallest time!', vi: 'Ben nhanh nhất! 38 giây là thời gian nhỏ nhất!' },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.HARD,
        conceptTags: ['word-problem', 'ordering'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 4']
      }
    },
    {
      id: 'g1-m3-l4-ex8',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is the missing number? 75, 80, 85, ___, 95', vi: 'Số còn thiếu là gì? 75, 80, 85, ___, 95' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 90,
      explanation: { en: '90! The pattern goes up by 5!', vi: '90! Quy luật tăng thêm 5!' },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.HARD,
        conceptTags: ['review', 'ordering', 'patterns'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 4']
      }
    }
  ],
  summary: {
    title: { en: 'Fantastic! 🎯', vi: 'Tuyệt vời! 🎯' },
    keyPoints: [
      { en: 'You learned to order numbers to 100', vi: 'Bạn đã học sắp xếp số đến 100' },
      { en: 'You know before, after, between', vi: 'Bạn biết trước, sau, giữa' },
      { en: 'You can find patterns', vi: 'Bạn có thể tìm quy luật' }
    ],
    vocabularyReview: [
      { word: 'BEFORE', translation: 'Trước', example: { en: '49 comes BEFORE 50', vi: '49 đến TRƯỚC 50' } },
      { word: 'AFTER', translation: 'Sau', example: { en: '51 comes AFTER 50', vi: '51 đến SAU 50' } },
      { word: 'BETWEEN', translation: 'Giữa', example: { en: '50 is BETWEEN 49 and 51', vi: '50 nằm GIỮA 49 và 51' } }
    ]
  }
};

// ============================================================================
// LESSON 5: Skip Counting by 2s, 5s, 10s
// ============================================================================

export const LESSON_G1_M3_L5_CPA: LessonContent = {
  lessonId: 'g1-m3-l5-cpa',
  introduction: {
    title: { en: 'Skip Counting', vi: 'Đếm nhảy' },
    content: { en: 'Let\'s skip count by 2s, 5s, and 10s!', vi: 'Hãy đếm nhảy theo 2, 5 và 10!' }
  },
  exercises: [
    {
      id: 'g1-m3-l5-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Count by 2s: 👟👟 👟👟 👟👟 👟👟. How many shoes?', vi: 'Đếm theo 2: 👟👟 👟👟 👟👟 👟👟. Bao nhiêu giày?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'SIX', vi: 'SÁU' } },
        { id: 'b', content: { en: 'SEVEN', vi: 'BẢY' } },
        { id: 'c', content: { en: 'EIGHT', vi: 'TÁM' } },
        { id: 'd', content: { en: 'TEN', vi: 'MƯỜI' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: 'Count by 2s: 2, 4, 6, 8!', vi: 'Đếm theo 2: 2, 4, 6, 8!' },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['skip-counting', 'by-2s', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 5']
      }
    },
    {
      id: 'g1-m3-l5-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Count by 5s: 🖐️🖐️🖐️ (3 hands). How many fingers?', vi: 'Đếm theo 5: 🖐️🖐️🖐️ (3 bàn tay). Bao nhiêu ngón tay?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 15,
      unit: { en: 'fingers', vi: 'ngón tay' },
      explanation: { en: 'Count by 5s: 5, 10, 15!', vi: 'Đếm theo 5: 5, 10, 15!' },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['skip-counting', 'by-5s', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 5']
      }
    },
    {
      id: 'g1-m3-l5-ex3',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Skip count by 2s. What comes next? 2, 4, 6, ___', vi: 'Đếm nhảy theo 2. Số tiếp theo là gì? 2, 4, 6, ___' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 8,
      explanation: { en: '8 comes next! 2, 4, 6, 8!', vi: '8 là số tiếp theo! 2, 4, 6, 8!' },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['skip-counting', 'by-2s', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 5']
      }
    },
    {
      id: 'g1-m3-l5-ex4',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Skip count by 5s. Fill in: 5, 10, ___, 20', vi: 'Đếm nhảy theo 5. Điền vào: 5, 10, ___, 20' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 15,
      explanation: { en: '15! Count by 5s: 5, 10, 15, 20!', vi: '15! Đếm theo 5: 5, 10, 15, 20!' },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['skip-counting', 'by-5s', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 5']
      }
    },
    {
      id: 'g1-m3-l5-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Skip count by 10s. What comes next? 10, 20, 30, ___', vi: 'Đếm nhảy theo 10. Số tiếp theo là gì? 10, 20, 30, ___' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 40,
      explanation: { en: '40! Count by 10s: 10, 20, 30, 40!', vi: '40! Đếm theo 10: 10, 20, 30, 40!' },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['skip-counting', 'by-10s', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 5']
      }
    },
    {
      id: 'g1-m3-l5-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which pattern shows skip counting by 2s?', vi: 'Quy luật nào cho thấy đếm nhảy theo 2?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '2, 4, 6, 8', vi: '2, 4, 6, 8' } },
        { id: 'b', content: { en: '5, 10, 15, 20', vi: '5, 10, 15, 20' } },
        { id: 'c', content: { en: '10, 20, 30, 40', vi: '10, 20, 30, 40' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '2, 4, 6, 8 shows skip counting by 2s!', vi: '2, 4, 6, 8 cho thấy đếm nhảy theo 2!' },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['skip-counting', 'patterns', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 5']
      }
    },
    {
      id: 'g1-m3-l5-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A store has bags of 10 candies. If you buy 5 bags, how many candies?', vi: 'Một cửa hàng có túi 10 kẹo. Nếu bạn mua 5 túi, có bao nhiêu kẹo?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 50,
      unit: { en: 'candies', vi: 'kẹo' },
      explanation: { en: 'Count by 10s: 10, 20, 30, 40, 50!', vi: 'Đếm theo 10: 10, 20, 30, 40, 50!' },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.HARD,
        conceptTags: ['word-problem', 'skip-counting'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 5']
      }
    },
    {
      id: 'g1-m3-l5-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match skip counting patterns', vi: 'Ghép các quy luật đếm nhảy' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'By 2s' },
        { id: 'left2', content: 'By 5s' },
        { id: 'left3', content: 'By 10s' }
      ],
      rightItems: [
        { id: 'right1', content: '2, 4, 6, 8' },
        { id: 'right2', content: '5, 10, 15, 20' },
        { id: 'right3', content: '10, 20, 30, 40' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' }
      ],
      explanation: { en: 'Perfect! You know all skip counting patterns!', vi: 'Hoàn hảo! Bạn biết tất cả quy luật đếm nhảy!' },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.HARD,
        conceptTags: ['review', 'skip-counting'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 5']
      }
    }
  ],
  summary: {
    title: { en: 'Amazing! 🚀', vi: 'Tuyệt vời! 🚀' },
    keyPoints: [
      { en: 'You learned skip counting', vi: 'Bạn đã học đếm nhảy' },
      { en: 'You can count by 2s, 5s, and 10s', vi: 'Bạn có thể đếm theo 2, 5 và 10' },
      { en: 'Skip counting is faster!', vi: 'Đếm nhảy nhanh hơn!' }
    ],
    vocabularyReview: [
      { word: 'SKIP COUNT', translation: 'Đếm nhảy', example: { en: 'SKIP COUNT by 2s', vi: 'ĐẾM NHẢY theo 2' } },
      { word: 'PATTERN', translation: 'Quy luật', example: { en: 'Find the PATTERN', vi: 'Tìm QUY LUẬT' } }
    ]
  }
};

// ============================================================================
// LESSON 6: Number Patterns
// ============================================================================

export const LESSON_G1_M3_L6_CPA: LessonContent = {
  lessonId: 'g1-m3-l6-cpa',
  introduction: {
    title: { en: 'Number Patterns', vi: 'Quy luật số' },
    content: { en: 'Let\'s find and create patterns!', vi: 'Hãy tìm và tạo quy luật!' }
  },
  exercises: [
    {
      id: 'g1-m3-l6-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What pattern do you see? 🔴🔵🔴🔵🔴___', vi: 'Bạn thấy quy luật gì? 🔴🔵🔴🔵🔴___' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '🔴 Red', vi: '🔴 Đỏ' } },
        { id: 'b', content: { en: '🔵 Blue', vi: '🔵 Xanh' } },
        { id: 'c', content: { en: '🟢 Green', vi: '🟢 Xanh lá' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Blue! The pattern is red, blue, red, blue!', vi: 'Xanh! Quy luật là đỏ, xanh, đỏ, xanh!' },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['patterns', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 6']
      }
    },
    {
      id: 'g1-m3-l6-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Find the pattern: 3, 6, 9, ___. What comes next?', vi: 'Tìm quy luật: 3, 6, 9, ___. Số tiếp theo là gì?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 12,
      explanation: { en: '12! The pattern adds 3 each time!', vi: '12! Quy luật cộng thêm 3 mỗi lần!' },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['patterns', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 6']
      }
    },
    {
      id: 'g1-m3-l6-ex3',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Pattern: 10, 15, 20, ___. What\'s next?', vi: 'Quy luật: 10, 15, 20, ___. Số tiếp theo?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 25,
      explanation: { en: '25! Pattern adds 5!', vi: '25! Quy luật cộng 5!' },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['patterns', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 6']
      }
    },
    {
      id: 'g1-m3-l6-ex4',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which shows a growing pattern?', vi: 'Cái nào cho thấy quy luật tăng?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '5, 5, 5, 5', vi: '5, 5, 5, 5' } },
        { id: 'b', content: { en: '2, 4, 6, 8', vi: '2, 4, 6, 8' } },
        { id: 'c', content: { en: '10, 5, 10, 5', vi: '10, 5, 10, 5' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '2, 4, 6, 8 grows by 2!', vi: '2, 4, 6, 8 tăng thêm 2!' },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['patterns', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 6']
      }
    },
    {
      id: 'g1-m3-l6-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Pattern: 20, 18, 16, ___. What\'s next?', vi: 'Quy luật: 20, 18, 16, ___. Số tiếp theo?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 14,
      explanation: { en: '14! Pattern subtracts 2!', vi: '14! Quy luật trừ 2!' },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['patterns', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 6']
      }
    },
    {
      id: 'g1-m3-l6-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What rule makes this pattern? 5, 10, 15, 20', vi: 'Quy tắc nào tạo quy luật này? 5, 10, 15, 20' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Add 5', vi: 'Cộng 5' } },
        { id: 'b', content: { en: 'Add 10', vi: 'Cộng 10' } },
        { id: 'c', content: { en: 'Subtract 5', vi: 'Trừ 5' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Add 5! Each number is 5 more!', vi: 'Cộng 5! Mỗi số tăng thêm 5!' },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['patterns', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 6']
      }
    },
    {
      id: 'g1-m3-l6-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A plant grows 2 cm each week. Week 1: 5cm, Week 2: 7cm, Week 3: 9cm. How tall in Week 4?', vi: 'Một cây mọc 2cm mỗi tuần. Tuần 1: 5cm, Tuần 2: 7cm, Tuần 3: 9cm. Cao bao nhiêu ở Tuần 4?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 11,
      unit: { en: 'cm', vi: 'cm' },
      explanation: { en: '11 cm! Pattern adds 2 each week!', vi: '11 cm! Quy luật cộng 2 mỗi tuần!' },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.HARD,
        conceptTags: ['word-problem', 'patterns'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 6']
      }
    },
    {
      id: 'g1-m3-l6-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match patterns with rules', vi: 'Ghép quy luật với quy tắc' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '2, 4, 6, 8' },
        { id: 'left2', content: '5, 10, 15, 20' },
        { id: 'left3', content: '10, 20, 30, 40' }
      ],
      rightItems: [
        { id: 'right1', content: 'Add 2' },
        { id: 'right2', content: 'Add 5' },
        { id: 'right3', content: 'Add 10' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' }
      ],
      explanation: { en: 'Perfect! You understand patterns!', vi: 'Hoàn hảo! Bạn hiểu quy luật!' },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.HARD,
        conceptTags: ['review', 'patterns'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Lesson 6']
      }
    }
  ],
  summary: {
    title: { en: 'Excellent! 🎨', vi: 'Xuất sắc! 🎨' },
    keyPoints: [
      { en: 'You learned about number patterns', vi: 'Bạn đã học về quy luật số' },
      { en: 'Patterns can grow or shrink', vi: 'Quy luật có thể tăng hoặc giảm' },
      { en: 'You can find the rule!', vi: 'Bạn có thể tìm quy tắc!' }
    ],
    vocabularyReview: [
      { word: 'PATTERN', translation: 'Quy luật', example: { en: 'Find the PATTERN', vi: 'Tìm QUY LUẬT' } },
      { word: 'RULE', translation: 'Quy tắc', example: { en: 'The RULE is add 2', vi: 'QUY TẮC là cộng 2' } }
    ]
  }
};

// ============================================================================
// LESSON 7: Mid-Module Review
// ============================================================================

export const LESSON_G1_M3_L7_CPA: LessonContent = {
  lessonId: 'g1-m3-l7-cpa',
  introduction: {
    title: { en: 'Mid-Module Review', vi: 'Ôn tập giữa Module' },
    content: { en: 'Let\'s review place value!', vi: 'Hãy ôn tập giá trị vị trí!' }
  },
  exercises: [
    {
      id: 'g1-m3-l7-ex1',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What number has 3 tens and 7 ones?', vi: 'Số nào có 3 chục và 7 đơn vị?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 37,
      explanation: { en: '3 tens + 7 ones = 37!', vi: '3 chục + 7 đơn vị = 37!' },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['review', 'place-value', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Review']
      }
    },
    {
      id: 'g1-m3-l7-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'In 64, how many tens?', vi: 'Trong 64, có bao nhiêu chục?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '4 tens', vi: '4 chục' } },
        { id: 'b', content: { en: '6 tens', vi: '6 chục' } },
        { id: 'c', content: { en: '64 tens', vi: '64 chục' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '6 tens! 64 = 6 tens + 4 ones!', vi: '6 chục! 64 = 6 chục + 4 đơn vị!' },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['review', 'place-value', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Review']
      }
    },
    {
      id: 'g1-m3-l7-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which is greater: 52 or 48?', vi: 'Số nào lớn hơn: 52 hay 48?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '52 is greater', vi: '52 lớn hơn' } },
        { id: 'b', content: { en: '48 is greater', vi: '48 lớn hơn' } },
        { id: 'c', content: { en: 'Equal', vi: 'Bằng nhau' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '52 > 48!', vi: '52 > 48!' },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['review', 'comparison', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Review']
      }
    },
    {
      id: 'g1-m3-l7-ex4',
      type: ExerciseType.SORTING,
      question: { en: 'Sort from smallest to largest', vi: 'Sắp xếp từ nhỏ đến lớn' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      items: [
        { id: 'num68', content: '68' },
        { id: 'num41', content: '41' },
        { id: 'num85', content: '85' }
      ],
      correctOrder: ['num41', 'num68', 'num85'],
      sortCriteria: { en: 'Smallest to Largest', vi: 'Từ nhỏ đến lớn' },
      explanation: { en: 'Perfect! 41, 68, 85!', vi: 'Hoàn hảo! 41, 68, 85!' },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['review', 'ordering', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Review']
      }
    },
    {
      id: 'g1-m3-l7-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Skip count by 5s: 25, 30, ___, 40', vi: 'Đếm nhảy theo 5: 25, 30, ___, 40' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 35,
      explanation: { en: '35! Count by 5s!', vi: '35! Đếm theo 5!' },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['review', 'skip-counting', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Review']
      }
    },
    {
      id: 'g1-m3-l7-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Pattern: 12, 14, 16, ___. What\'s next?', vi: 'Quy luật: 12, 14, 16, ___. Số tiếp theo?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 18,
      explanation: { en: '18! Pattern adds 2!', vi: '18! Quy luật cộng 2!' },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['review', 'patterns', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Review']
      }
    },
    {
      id: 'g1-m3-l7-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A box has 4 bags of 10 marbles and 6 loose marbles. How many marbles total?', vi: 'Một hộp có 4 túi 10 viên bi và 6 viên bi rời. Tổng cộng bao nhiêu viên bi?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 46,
      unit: { en: 'marbles', vi: 'viên bi' },
      explanation: { en: '4 tens + 6 ones = 46 marbles!', vi: '4 chục + 6 đơn vị = 46 viên bi!' },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.HARD,
        conceptTags: ['review', 'word-problem'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Review']
      }
    },
    {
      id: 'g1-m3-l7-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match numbers with place value', vi: 'Ghép số với giá trị vị trí' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '29' },
        { id: 'left2', content: '53' },
        { id: 'left3', content: '70' }
      ],
      rightItems: [
        { id: 'right1', content: '2 tens, 9 ones' },
        { id: 'right2', content: '5 tens, 3 ones' },
        { id: 'right3', content: '7 tens, 0 ones' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' }
      ],
      explanation: { en: 'Excellent review!', vi: 'Ôn tập xuất sắc!' },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.HARD,
        conceptTags: ['review', 'place-value'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Review']
      }
    }
  ],
  summary: {
    title: { en: 'Great Review! 🎊', vi: 'Ôn tập tuyệt vời! 🎊' },
    keyPoints: [
      { en: 'You reviewed place value', vi: 'Bạn đã ôn tập giá trị vị trí' },
      { en: 'You practiced comparing and ordering', vi: 'Bạn đã luyện so sánh và sắp xếp' },
      { en: 'You are ready for assessment!', vi: 'Bạn đã sẵn sàng cho bài kiểm tra!' }
    ],
    vocabularyReview: []
  }
};

// ============================================================================
// LESSON 8: Module Assessment
// ============================================================================

export const LESSON_G1_M3_L8_CPA: LessonContent = {
  lessonId: 'g1-m3-l8-cpa',
  introduction: {
    title: { en: 'Module 3 Assessment 🏆', vi: 'Đánh giá Module 3 🏆' },
    content: { en: 'Show what you learned about place value!', vi: 'Thể hiện những gì bạn đã học về giá trị vị trí!' }
  },
  exercises: [
    {
      id: 'g1-m3-l8-ex1',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What number has 5 tens and 8 ones?', vi: 'Số nào có 5 chục và 8 đơn vị?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 58,
      explanation: { en: '5 tens + 8 ones = 58!', vi: '5 chục + 8 đơn vị = 58!' },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['assessment', 'place-value', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Assessment']
      }
    },
    {
      id: 'g1-m3-l8-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'In 73, what does the 7 represent?', vi: 'Trong 73, số 7 đại diện cho gì?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '7 ones', vi: '7 đơn vị' } },
        { id: 'b', content: { en: '7 tens', vi: '7 chục' } },
        { id: 'c', content: { en: '7 hundreds', vi: '7 trăm' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '7 tens! 73 = 7 tens + 3 ones!', vi: '7 chục! 73 = 7 chục + 3 đơn vị!' },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['assessment', 'place-value', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Assessment']
      }
    },
    {
      id: 'g1-m3-l8-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which symbol is correct? 67 ___ 76', vi: 'Ký hiệu nào đúng? 67 ___ 76' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '67 > 76', vi: '67 > 76' } },
        { id: 'b', content: { en: '67 < 76', vi: '67 < 76' } },
        { id: 'c', content: { en: '67 = 76', vi: '67 = 76' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '67 < 76. SIXTY-SEVEN is less than SEVENTY-SIX!', vi: '67 < 76. SÁU MƯƠI BẢY nhỏ hơn BẢY MƯƠI SÁU!' },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['assessment', 'comparison', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Assessment']
      }
    },
    {
      id: 'g1-m3-l8-ex4',
      type: ExerciseType.SORTING,
      question: { en: 'Sort these numbers from smallest to largest', vi: 'Sắp xếp các số từ nhỏ đến lớn' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      items: [
        { id: 'num92', content: '92' },
        { id: 'num37', content: '37' },
        { id: 'num65', content: '65' },
        { id: 'num54', content: '54' }
      ],
      correctOrder: ['num37', 'num54', 'num65', 'num92'],
      sortCriteria: { en: 'Smallest to Largest', vi: 'Từ nhỏ đến lớn' },
      explanation: { en: 'Perfect! 37, 54, 65, 92!', vi: 'Hoàn hảo! 37, 54, 65, 92!' },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['assessment', 'ordering', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Assessment']
      }
    },
    {
      id: 'g1-m3-l8-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Skip count by 10s: 30, 40, 50, ___', vi: 'Đếm nhảy theo 10: 30, 40, 50, ___' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 60,
      explanation: { en: '60! Count by 10s!', vi: '60! Đếm theo 10!' },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['assessment', 'skip-counting', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Assessment']
      }
    },
    {
      id: 'g1-m3-l8-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Pattern: 15, 20, 25, ___. What\'s next?', vi: 'Quy luật: 15, 20, 25, ___. Số tiếp theo?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 30,
      explanation: { en: '30! Pattern adds 5!', vi: '30! Quy luật cộng 5!' },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['assessment', 'patterns', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Assessment']
      }
    },
    {
      id: 'g1-m3-l8-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A store has 6 boxes of 10 crayons and 4 loose crayons. How many crayons total?', vi: 'Một cửa hàng có 6 hộp 10 bút màu và 4 bút màu rời. Tổng cộng bao nhiêu bút màu?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 64,
      unit: { en: 'crayons', vi: 'bút màu' },
      explanation: { en: '6 tens + 4 ones = 64 crayons!', vi: '6 chục + 4 đơn vị = 64 bút màu!' },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.HARD,
        conceptTags: ['assessment', 'word-problem'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Assessment']
      }
    },
    {
      id: 'g1-m3-l8-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Final Challenge! Match numbers with place value', vi: 'Thử thách cuối! Ghép số với giá trị vị trí' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '43' },
        { id: 'left2', content: '80' },
        { id: 'left3', content: '97' }
      ],
      rightItems: [
        { id: 'right1', content: '4 tens, 3 ones' },
        { id: 'right2', content: '8 tens, 0 ones' },
        { id: 'right3', content: '9 tens, 7 ones' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' }
      ],
      explanation: { en: 'PERFECT! You are a place value master!', vi: 'HOÀN HẢO! Bạn là bậc thầy về giá trị vị trí!' },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.HARD,
        conceptTags: ['assessment', 'place-value', 'mastery'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 3 Assessment']
      }
    }
  ],
  summary: {
    title: { en: 'YOU DID IT! 🏆👑🎉', vi: 'BẠN ĐÃ LÀM ĐƯỢC! 🏆👑🎉' },
    keyPoints: [
      { en: 'You completed Module 3: Place Value!', vi: 'Bạn đã hoàn thành Module 3: Giá trị vị trí!' },
      { en: 'You understand tens and ones', vi: 'Bạn hiểu về chục và đơn vị' },
      { en: 'You can compare and order numbers', vi: 'Bạn có thể so sánh và sắp xếp số' },
      { en: 'You are ready for Module 4!', vi: 'Bạn đã sẵn sàng cho Module 4!' }
    ],
    vocabularyReview: []
  }
};

// ============================================================================
// EXPORT ALL LESSONS
// ============================================================================

export const grade1Module3CPALessons = [
  LESSON_G1_M3_L1_CPA,
  LESSON_G1_M3_L2_CPA,
  LESSON_G1_M3_L3_CPA,
  LESSON_G1_M3_L4_CPA,
  LESSON_G1_M3_L5_CPA,
  LESSON_G1_M3_L6_CPA,
  LESSON_G1_M3_L7_CPA,
  LESSON_G1_M3_L8_CPA
];

export default grade1Module3CPALessons;
