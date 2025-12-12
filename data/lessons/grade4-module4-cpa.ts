/**
 * Grade 4 - Module 4: Decimals Introduction
 * CPA-Aligned Lessons with Visual Models
 * 
 * Module Structure: 8 Lessons
 * - Lesson 1: Understanding Tenths
 * - Lesson 2: Understanding Hundredths
 * - Lesson 3: Reading and Writing Decimals
 * - Lesson 4: Comparing Decimals
 * - Lesson 5: Adding Decimals
 * - Lesson 6: Subtracting Decimals
 * - Lesson 7: Mid-Module Review
 * - Lesson 8: Module Assessment
 */

import { 
  LessonContent, 
  ExerciseType, 
  DifficultyLevel
} from '../../types/exercise';

// ============================================================================
// LESSON 1: Understanding Tenths
// ============================================================================

export const LESSON_G4_M4_L1_CPA: LessonContent = {
  lessonId: 'g4-m4-l1-cpa',
  introduction: {
    title: { en: 'Understanding Tenths', vi: 'Hiểu phần mười' },
    content: { en: 'Let\'s explore decimals with tenths!', vi: 'Hãy khám phá số thập phân với phần mười!' }
  },
  exercises: [
    {
      id: 'g4-m4-l1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at the decimal grid: 3 out of 10 parts shaded. What decimal is this?', vi: 'Nhìn lưới thập phân: 3 trong 10 phần được tô. Đây là số thập phân nào?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '0.3', vi: '0,3' } },
        { id: 'b', content: { en: '0.03', vi: '0,03' } },
        { id: 'c', content: { en: '3.0', vi: '3,0' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '3 tenths = 0.3!', vi: '3 phần mười = 0,3!' }
    },
    {
      id: 'g4-m4-l1-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Using base-10 blocks: 1 whole and 5 tenths = ?', vi: 'Dùng khối cơ số 10: 1 nguyên và 5 phần mười = ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '1.5', vi: '1,5' } },
        { id: 'b', content: { en: '0.15', vi: '0,15' } },
        { id: 'c', content: { en: '15', vi: '15' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '1 whole + 5 tenths = 1.5!', vi: '1 nguyên + 5 phần mười = 1,5!' }
    },
    {
      id: 'g4-m4-l1-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Write as a decimal: 7 tenths', vi: 'Viết dưới dạng thập phân: 7 phần mười' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '0.7', vi: '0,7' } },
        { id: 'b', content: { en: '0.07', vi: '0,07' } },
        { id: 'c', content: { en: '7.0', vi: '7,0' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '7 tenths = 0.7!', vi: '7 phần mười = 0,7!' }
    },
    {
      id: 'g4-m4-l1-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match fractions with decimals', vi: 'Ghép phân số với số thập phân' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'dec1', content: '0.1' },
        { id: 'dec2', content: '0.5' },
        { id: 'dec3', content: '0.9' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '1/10', vi: '1/10' }, correctItemIds: ['dec1'] },
        { id: 'zone2', label: { en: '5/10', vi: '5/10' }, correctItemIds: ['dec2'] },
        { id: 'zone3', label: { en: '9/10', vi: '9/10' }, correctItemIds: ['dec3'] }
      ],
      explanation: { en: 'Perfect! You understand tenths!', vi: 'Hoàn hảo! Bạn hiểu phần mười!' }
    },
    {
      id: 'g4-m4-l1-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What is 2.4 in words?', vi: '2,4 bằng lời là gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Two and four tenths', vi: 'Hai và bốn phần mười' } },
        { id: 'b', content: { en: 'Twenty-four', vi: 'Hai mươi bốn' } },
        { id: 'c', content: { en: 'Two point forty', vi: 'Hai phẩy bốn mươi' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '2.4 = two and four tenths!', vi: '2,4 = hai và bốn phần mười!' }
    },
    {
      id: 'g4-m4-l1-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Convert to decimal: 3 6/10', vi: 'Chuyển thành thập phân: 3 6/10' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '3.6', vi: '3,6' } },
        { id: 'b', content: { en: '0.36', vi: '0,36' } },
        { id: 'c', content: { en: '36', vi: '36' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '3 6/10 = 3.6!', vi: '3 6/10 = 3,6!' }
    },
    {
      id: 'g4-m4-l1-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A runner completed 4.8 kilometers. How many tenths of a kilometer is that?', vi: 'Một vận động viên hoàn thành 4,8 kilômét. Đó là bao nhiêu phần mười kilômét?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '48 tenths', vi: '48 phần mười' } },
        { id: 'b', content: { en: '4.8 tenths', vi: '4,8 phần mười' } },
        { id: 'c', content: { en: '480 tenths', vi: '480 phần mười' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '4.8 = 48 tenths (4×10 + 8)!', vi: '4,8 = 48 phần mười (4×10 + 8)!' }
    },
    {
      id: 'g4-m4-l1-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match representations of tenths', vi: 'Ghép các biểu diễn phần mười' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '2/10' },
        { id: 'left2', content: '4/10' },
        { id: 'left3', content: '6/10' },
        { id: 'left4', content: '8/10' }
      ],
      rightItems: [
        { id: 'right1', content: '0.2' },
        { id: 'right2', content: '0.4' },
        { id: 'right3', content: '0.6' },
        { id: 'right4', content: '0.8' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered tenths!', vi: 'Xuất sắc! Bạn đã thành thạo phần mười!' }
    }
  ],
  summary: {
    title: { en: 'Great Start! 🔟', vi: 'Khởi đầu tuyệt vời! 🔟' },
    keyPoints: [
      { en: 'Tenths are parts of 10', vi: 'Phần mười là các phần của 10' },
      { en: 'One place after decimal point', vi: 'Một vị trí sau dấu thập phân' },
      { en: 'Can convert between fractions and decimals!', vi: 'Có thể chuyển đổi giữa phân số và thập phân!' }
    ],
    vocabularyReview: [
      { word: 'DECIMAL', translation: 'Thập phân', example: { en: 'DECIMAL number', vi: 'Số THẬP PHÂN' } },
      { word: 'TENTHS', translation: 'Phần mười', example: { en: 'TENTHS place', vi: 'Vị trí PHẦN MƯỜI' } },
      { word: 'DECIMAL POINT', translation: 'Dấu thập phân', example: { en: 'DECIMAL POINT separates', vi: 'DẤU THẬP PHÂN phân cách' } }
    ]
  }
};

// ============================================================================
// LESSON 2: Understanding Hundredths
// ============================================================================

export const LESSON_G4_M4_L2_CPA: LessonContent = {
  lessonId: 'g4-m4-l2-cpa',
  introduction: {
    title: { en: 'Understanding Hundredths', vi: 'Hiểu phần trăm' },
    content: { en: 'Let\'s explore smaller decimal parts!', vi: 'Hãy khám phá các phần thập phân nhỏ hơn!' }
  },
  exercises: [
    {
      id: 'g4-m4-l2-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at 100-grid: 25 out of 100 squares shaded. What decimal?', vi: 'Nhìn lưới 100: 25 trong 100 ô được tô. Số thập phân nào?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '0.25', vi: '0,25' } },
        { id: 'b', content: { en: '2.5', vi: '2,5' } },
        { id: 'c', content: { en: '25', vi: '25' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '25 hundredths = 0.25!', vi: '25 phần trăm = 0,25!' }
    },
    {
      id: 'g4-m4-l2-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Using models: 1 whole and 45 hundredths = ?', vi: 'Dùng mô hình: 1 nguyên và 45 phần trăm = ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '1.45', vi: '1,45' } },
        { id: 'b', content: { en: '0.145', vi: '0,145' } },
        { id: 'c', content: { en: '145', vi: '145' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '1 whole + 45 hundredths = 1.45!', vi: '1 nguyên + 45 phần trăm = 1,45!' }
    },
    {
      id: 'g4-m4-l2-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Write as decimal: 8 hundredths', vi: 'Viết dưới dạng thập phân: 8 phần trăm' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '0.8', vi: '0,8' } },
        { id: 'b', content: { en: '0.08', vi: '0,08' } },
        { id: 'c', content: { en: '8.0', vi: '8,0' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '8 hundredths = 0.08!', vi: '8 phần trăm = 0,08!' }
    },
    {
      id: 'g4-m4-l2-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match fractions with decimals', vi: 'Ghép phân số với số thập phân' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'dec1', content: '0.05' },
        { id: 'dec2', content: '0.50' },
        { id: 'dec3', content: '0.75' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '5/100', vi: '5/100' }, correctItemIds: ['dec1'] },
        { id: 'zone2', label: { en: '50/100', vi: '50/100' }, correctItemIds: ['dec2'] },
        { id: 'zone3', label: { en: '75/100', vi: '75/100' }, correctItemIds: ['dec3'] }
      ],
      explanation: { en: 'Perfect! You understand hundredths!', vi: 'Hoàn hảo! Bạn hiểu phần trăm!' }
    },
    {
      id: 'g4-m4-l2-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What is 3.67 in words?', vi: '3,67 bằng lời là gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Three and sixty-seven hundredths', vi: 'Ba và sáu mươi bảy phần trăm' } },
        { id: 'b', content: { en: 'Three point six seven', vi: 'Ba phẩy sáu bảy' } },
        { id: 'c', content: { en: 'Three hundred sixty-seven', vi: 'Ba trăm sáu mươi bảy' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '3.67 = three and sixty-seven hundredths!', vi: '3,67 = ba và sáu mươi bảy phần trăm!' }
    },
    {
      id: 'g4-m4-l2-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Convert: 2 34/100 = ?', vi: 'Chuyển: 2 34/100 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '2.34', vi: '2,34' } },
        { id: 'b', content: { en: '0.234', vi: '0,234' } },
        { id: 'c', content: { en: '234', vi: '234' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '2 34/100 = 2.34!', vi: '2 34/100 = 2,34!' }
    },
    {
      id: 'g4-m4-l2-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A coin is worth $0.25. How many hundredths of a dollar is that?', vi: 'Một đồng xu trị giá $0,25. Đó là bao nhiêu phần trăm đô la?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '2.5 hundredths', vi: '2,5 phần trăm' } },
        { id: 'b', content: { en: '25 hundredths', vi: '25 phần trăm' } },
        { id: 'c', content: { en: '250 hundredths', vi: '250 phần trăm' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '$0.25 = 25 hundredths of a dollar!', vi: '$0,25 = 25 phần trăm đô la!' }
    },
    {
      id: 'g4-m4-l2-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match decimal representations', vi: 'Ghép các biểu diễn thập phân' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '12/100' },
        { id: 'left2', content: '34/100' },
        { id: 'left3', content: '56/100' },
        { id: 'left4', content: '89/100' }
      ],
      rightItems: [
        { id: 'right1', content: '0.12' },
        { id: 'right2', content: '0.34' },
        { id: 'right3', content: '0.56' },
        { id: 'right4', content: '0.89' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered hundredths!', vi: 'Xuất sắc! Bạn đã thành thạo phần trăm!' }
    }
  ],
  summary: {
    title: { en: 'Well Done! 💯', vi: 'Làm tốt lắm! 💯' },
    keyPoints: [
      { en: 'Hundredths are parts of 100', vi: 'Phần trăm là các phần của 100' },
      { en: 'Two places after decimal point', vi: 'Hai vị trí sau dấu thập phân' },
      { en: 'Smaller than tenths!', vi: 'Nhỏ hơn phần mười!' }
    ],
    vocabularyReview: [
      { word: 'HUNDREDTHS', translation: 'Phần trăm', example: { en: 'HUNDREDTHS place', vi: 'Vị trí PHẦN TRĂM' } },
      { word: 'PLACE VALUE', translation: 'Giá trị vị trí', example: { en: 'PLACE VALUE in decimals', vi: 'GIÁ TRỊ VỊ TRÍ trong thập phân' } }
    ]
  }
};

// ============================================================================
// LESSON 3: Reading and Writing Decimals
// ============================================================================

export const LESSON_G4_M4_L3_CPA: LessonContent = {
  lessonId: 'g4-m4-l3-cpa',
  introduction: {
    title: { en: 'Reading and Writing Decimals', vi: 'Đọc và viết số thập phân' },
    content: { en: 'Let\'s practice reading and writing decimals!', vi: 'Hãy luyện tập đọc và viết số thập phân!' }
  },
  exercises: [
    {
      id: 'g4-m4-l3-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at place value chart: 4 ones, 3 tenths, 2 hundredths. Write the decimal.', vi: 'Nhìn bảng giá trị vị trí: 4 đơn vị, 3 phần mười, 2 phần trăm. Viết số thập phân.' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '4.32', vi: '4,32' } },
        { id: 'b', content: { en: '43.2', vi: '43,2' } },
        { id: 'c', content: { en: '432', vi: '432' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '4 ones + 3 tenths + 2 hundredths = 4.32!', vi: '4 đơn vị + 3 phần mười + 2 phần trăm = 4,32!' }
    },
    {
      id: 'g4-m4-l3-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Read: "Five and twenty-three hundredths". Write as decimal.', vi: 'Đọc: "Năm và hai mươi ba phần trăm". Viết dưới dạng thập phân.' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '5.23', vi: '5,23' } },
        { id: 'b', content: { en: '5.023', vi: '5,023' } },
        { id: 'c', content: { en: '523', vi: '523' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Five and twenty-three hundredths = 5.23!', vi: 'Năm và hai mươi ba phần trăm = 5,23!' }
    },
    {
      id: 'g4-m4-l3-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Write in words: 6.78', vi: 'Viết bằng lời: 6,78' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Six and seventy-eight hundredths', vi: 'Sáu và bảy mươi tám phần trăm' } },
        { id: 'b', content: { en: 'Six point seven eight', vi: 'Sáu phẩy bảy tám' } },
        { id: 'c', content: { en: 'Sixty-seven point eight', vi: 'Sáu mươi bảy phẩy tám' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '6.78 = six and seventy-eight hundredths!', vi: '6,78 = sáu và bảy mươi tám phần trăm!' }
    },
    {
      id: 'g4-m4-l3-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match decimals with word forms', vi: 'Ghép số thập phân với dạng chữ' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'word1', content: 'One and five tenths' },
        { id: 'word2', content: 'Two and thirty-four hundredths' },
        { id: 'word3', content: 'Three and seven tenths' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '1.5', vi: '1,5' }, correctItemIds: ['word1'] },
        { id: 'zone2', label: { en: '2.34', vi: '2,34' }, correctItemIds: ['word2'] },
        { id: 'zone3', label: { en: '3.7', vi: '3,7' }, correctItemIds: ['word3'] }
      ],
      explanation: { en: 'Perfect! You can read decimals!', vi: 'Hoàn hảo! Bạn có thể đọc số thập phân!' }
    },
    {
      id: 'g4-m4-l3-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What is the value of 7 in 12.75?', vi: 'Giá trị của 7 trong 12,75 là gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '7 tenths (0.7)', vi: '7 phần mười (0,7)' } },
        { id: 'b', content: { en: '7 hundredths (0.07)', vi: '7 phần trăm (0,07)' } },
        { id: 'c', content: { en: '7 ones', vi: '7 đơn vị' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '7 is in tenths place = 0.7!', vi: '7 ở vị trí phần mười = 0,7!' }
    },
    {
      id: 'g4-m4-l3-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Write as decimal: 8 + 0.4 + 0.09', vi: 'Viết dưới dạng thập phân: 8 + 0,4 + 0,09' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '8.49', vi: '8,49' } },
        { id: 'b', content: { en: '8.409', vi: '8,409' } },
        { id: 'c', content: { en: '84.9', vi: '84,9' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '8 + 0.4 + 0.09 = 8.49!', vi: '8 + 0,4 + 0,09 = 8,49!' }
    },
    {
      id: 'g4-m4-l3-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A thermometer reads "twenty-three and six tenths degrees". Write this as a decimal.', vi: 'Nhiệt kế đọc "hai mươi ba và sáu phần mười độ". Viết dưới dạng thập phân.' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '23.6°', vi: '23,6°' } },
        { id: 'b', content: { en: '23.06°', vi: '23,06°' } },
        { id: 'c', content: { en: '236°', vi: '236°' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Twenty-three and six tenths = 23.6°!', vi: 'Hai mươi ba và sáu phần mười = 23,6°!' }
    },
    {
      id: 'g4-m4-l3-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match expanded form with standard form', vi: 'Ghép dạng khai triển với dạng chuẩn' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '5 + 0.2 + 0.03' },
        { id: 'left2', content: '7 + 0.6 + 0.08' },
        { id: 'left3', content: '9 + 0.1 + 0.04' },
        { id: 'left4', content: '4 + 0.5 + 0.09' }
      ],
      rightItems: [
        { id: 'right1', content: '5.23' },
        { id: 'right2', content: '7.68' },
        { id: 'right3', content: '9.14' },
        { id: 'right4', content: '4.59' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered reading and writing decimals!', vi: 'Xuất sắc! Bạn đã thành thạo đọc và viết số thập phân!' }
    }
  ],
  summary: {
    title: { en: 'Great Work! 📝', vi: 'Làm việc tuyệt vời! 📝' },
    keyPoints: [
      { en: 'Read decimals using place value', vi: 'Đọc số thập phân dùng giá trị vị trí' },
      { en: 'Write decimals from words', vi: 'Viết số thập phân từ chữ' },
      { en: 'Understand expanded form!', vi: 'Hiểu dạng khai triển!' }
    ],
    vocabularyReview: [
      { word: 'STANDARD FORM', translation: 'Dạng chuẩn', example: { en: 'STANDARD FORM: 3.45', vi: 'DẠNG CHUẨN: 3,45' } },
      { word: 'EXPANDED FORM', translation: 'Dạng khai triển', example: { en: 'EXPANDED FORM: 3 + 0.4 + 0.05', vi: 'DẠNG KHAI TRIỂN: 3 + 0,4 + 0,05' } }
    ]
  }
};

// ============================================================================
// LESSON 4: Comparing Decimals
// ============================================================================

export const LESSON_G4_M4_L4_CPA: LessonContent = {
  lessonId: 'g4-m4-l4-cpa',
  introduction: {
    title: { en: 'Comparing Decimals', vi: 'So sánh số thập phân' },
    content: { en: 'Let\'s compare decimal numbers!', vi: 'Hãy so sánh các số thập phân!' }
  },
  exercises: [
    {
      id: 'g4-m4-l4-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at decimal grids: Which is greater, 0.3 or 0.5?', vi: 'Nhìn lưới thập phân: Cái nào lớn hơn, 0,3 hay 0,5?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '0.3', vi: '0,3' } },
        { id: 'b', content: { en: '0.5', vi: '0,5' } },
        { id: 'c', content: { en: 'Equal', vi: 'Bằng nhau' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '0.5 > 0.3 (5 tenths > 3 tenths)!', vi: '0,5 > 0,3 (5 phần mười > 3 phần mười)!' }
    },
    {
      id: 'g4-m4-l4-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Compare: 0.45 __ 0.54', vi: 'So sánh: 0,45 __ 0,54' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '>', vi: '>' } },
        { id: 'b', content: { en: '<', vi: '<' } },
        { id: 'c', content: { en: '=', vi: '=' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '0.45 < 0.54 (45 hundredths < 54 hundredths)!', vi: '0,45 < 0,54 (45 phần trăm < 54 phần trăm)!' }
    },
    {
      id: 'g4-m4-l4-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which is greatest: 2.3, 2.03, or 2.33?', vi: 'Cái nào lớn nhất: 2,3, 2,03, hay 2,33?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '2.3', vi: '2,3' } },
        { id: 'b', content: { en: '2.03', vi: '2,03' } },
        { id: 'c', content: { en: '2.33', vi: '2,33' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: '2.33 is greatest!', vi: '2,33 là lớn nhất!' }
    },
    {
      id: 'g4-m4-l4-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Order from smallest to largest', vi: 'Sắp xếp từ nhỏ đến lớn' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'num1', content: '1.2' },
        { id: 'num2', content: '1.5' },
        { id: 'num3', content: '1.8' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Smallest', vi: 'Nhỏ nhất' }, correctItemIds: ['num1'] },
        { id: 'zone2', label: { en: 'Middle', vi: 'Giữa' }, correctItemIds: ['num2'] },
        { id: 'zone3', label: { en: 'Largest', vi: 'Lớn nhất' }, correctItemIds: ['num3'] }
      ],
      explanation: { en: 'Perfect! 1.2 < 1.5 < 1.8!', vi: 'Hoàn hảo! 1,2 < 1,5 < 1,8!' }
    },
    {
      id: 'g4-m4-l4-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Compare: 3.7 __ 3.70', vi: 'So sánh: 3,7 __ 3,70' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '>', vi: '>' } },
        { id: 'b', content: { en: '<', vi: '<' } },
        { id: 'c', content: { en: '= (equal)', vi: '= (bằng nhau)' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: '3.7 = 3.70 (same value)!', vi: '3,7 = 3,70 (cùng giá trị)!' }
    },
    {
      id: 'g4-m4-l4-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which is smallest: 4.56, 4.65, or 4.6?', vi: 'Cái nào nhỏ nhất: 4,56, 4,65, hay 4,6?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '4.56', vi: '4,56' } },
        { id: 'b', content: { en: '4.65', vi: '4,65' } },
        { id: 'c', content: { en: '4.6', vi: '4,6' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '4.56 is smallest!', vi: '4,56 là nhỏ nhất!' }
    },
    {
      id: 'g4-m4-l4-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Sarah ran 5.67 km. Tom ran 5.76 km. Who ran farther?', vi: 'Sarah chạy 5,67 km. Tom chạy 5,76 km. Ai chạy xa hơn?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: 'Sarah', vi: 'Sarah' } },
        { id: 'b', content: { en: 'Tom (5.76 > 5.67)', vi: 'Tom (5,76 > 5,67)' } },
        { id: 'c', content: { en: 'Same distance', vi: 'Cùng khoảng cách' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Tom ran farther: 5.76 > 5.67!', vi: 'Tom chạy xa hơn: 5,76 > 5,67!' }
    },
    {
      id: 'g4-m4-l4-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match comparisons correctly', vi: 'Ghép so sánh đúng' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '0.8 __ 0.08' },
        { id: 'left2', content: '1.5 __ 1.50' },
        { id: 'left3', content: '2.34 __ 2.43' },
        { id: 'left4', content: '3.9 __ 3.09' }
      ],
      rightItems: [
        { id: 'right1', content: '>' },
        { id: 'right2', content: '=' },
        { id: 'right3', content: '<' },
        { id: 'right4', content: '>' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered comparing decimals!', vi: 'Xuất sắc! Bạn đã thành thạo so sánh số thập phân!' }
    }
  ],
  summary: {
    title: { en: 'Fantastic! 📊', vi: 'Tuyệt vời! 📊' },
    keyPoints: [
      { en: 'Compare place by place from left', vi: 'So sánh từng vị trí từ trái' },
      { en: 'Line up decimal points', vi: 'Căn chỉnh dấu thập phân' },
      { en: 'Zeros at end don\'t change value!', vi: 'Số 0 ở cuối không thay đổi giá trị!' }
    ],
    vocabularyReview: [
      { word: 'GREATER', translation: 'Lớn hơn', example: { en: '0.8 is GREATER than 0.3', vi: '0,8 LỚN HƠN 0,3' } },
      { word: 'LESS', translation: 'Nhỏ hơn', example: { en: '0.2 is LESS than 0.5', vi: '0,2 NHỎ HƠN 0,5' } }
    ]
  }
};

// ============================================================================
// LESSON 5: Adding Decimals
// ============================================================================

export const LESSON_G4_M4_L5_CPA: LessonContent = {
  lessonId: 'g4-m4-l5-cpa',
  introduction: {
    title: { en: 'Adding Decimals', vi: 'Cộng số thập phân' },
    content: { en: 'Let\'s add decimal numbers!', vi: 'Hãy cộng các số thập phân!' }
  },
  exercises: [
    {
      id: 'g4-m4-l5-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at models: 0.3 + 0.4 = ?', vi: 'Nhìn mô hình: 0,3 + 0,4 = ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '0.7', vi: '0,7' } },
        { id: 'b', content: { en: '0.07', vi: '0,07' } },
        { id: 'c', content: { en: '7', vi: '7' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '0.3 + 0.4 = 0.7!', vi: '0,3 + 0,4 = 0,7!' }
    },
    {
      id: 'g4-m4-l5-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Add: 0.25 + 0.34 = ?', vi: 'Cộng: 0,25 + 0,34 = ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '0.59', vi: '0,59' } },
        { id: 'b', content: { en: '0.69', vi: '0,69' } },
        { id: 'c', content: { en: '5.9', vi: '5,9' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '0.25 + 0.34 = 0.59!', vi: '0,25 + 0,34 = 0,59!' }
    },
    {
      id: 'g4-m4-l5-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 1.5 + 2.3 = ?', vi: 'Tính: 1,5 + 2,3 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '3.7', vi: '3,7' } },
        { id: 'b', content: { en: '3.8', vi: '3,8' } },
        { id: 'c', content: { en: '4.8', vi: '4,8' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '1.5 + 2.3 = 3.8!', vi: '1,5 + 2,3 = 3,8!' }
    },
    {
      id: 'g4-m4-l5-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match additions with sums', vi: 'Ghép phép cộng với tổng' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'sum1', content: '1.2' },
        { id: 'sum2', content: '2.4' },
        { id: 'sum3', content: '3.6' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '0.7 + 0.5', vi: '0,7 + 0,5' }, correctItemIds: ['sum1'] },
        { id: 'zone2', label: { en: '1.2 + 1.2', vi: '1,2 + 1,2' }, correctItemIds: ['sum2'] },
        { id: 'zone3', label: { en: '1.8 + 1.8', vi: '1,8 + 1,8' }, correctItemIds: ['sum3'] }
      ],
      explanation: { en: 'Perfect! You can add decimals!', vi: 'Hoàn hảo! Bạn có thể cộng số thập phân!' }
    },
    {
      id: 'g4-m4-l5-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Add: 3.45 + 2.38 = ?', vi: 'Cộng: 3,45 + 2,38 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '5.73', vi: '5,73' } },
        { id: 'b', content: { en: '5.83', vi: '5,83' } },
        { id: 'c', content: { en: '6.83', vi: '6,83' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '3.45 + 2.38 = 5.83!', vi: '3,45 + 2,38 = 5,83!' }
    },
    {
      id: 'g4-m4-l5-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 4.7 + 3.8 = ?', vi: 'Tính: 4,7 + 3,8 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '7.5', vi: '7,5' } },
        { id: 'b', content: { en: '8.5', vi: '8,5' } },
        { id: 'c', content: { en: '8.15', vi: '8,15' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '4.7 + 3.8 = 8.5!', vi: '4,7 + 3,8 = 8,5!' }
    },
    {
      id: 'g4-m4-l5-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Maria bought items for $3.75 and $2.48. How much total?', vi: 'Maria mua đồ với giá $3,75 và $2,48. Tổng cộng bao nhiêu?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '$6.13', vi: '$6,13' } },
        { id: 'b', content: { en: '$6.23', vi: '$6,23' } },
        { id: 'c', content: { en: '$6.33', vi: '$6,33' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '$3.75 + $2.48 = $6.23!', vi: '$3,75 + $2,48 = $6,23!' }
    },
    {
      id: 'g4-m4-l5-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match decimal additions with sums', vi: 'Ghép phép cộng thập phân với tổng' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '2.34 + 1.25' },
        { id: 'left2', content: '3.67 + 2.18' },
        { id: 'left3', content: '4.56 + 3.29' },
        { id: 'left4', content: '5.78 + 4.47' }
      ],
      rightItems: [
        { id: 'right1', content: '3.59' },
        { id: 'right2', content: '5.85' },
        { id: 'right3', content: '7.85' },
        { id: 'right4', content: '10.25' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered adding decimals!', vi: 'Xuất sắc! Bạn đã thành thạo cộng số thập phân!' }
    }
  ],
  summary: {
    title: { en: 'Great Work! ➕', vi: 'Làm việc tuyệt vời! ➕' },
    keyPoints: [
      { en: 'Line up decimal points', vi: 'Căn chỉnh dấu thập phân' },
      { en: 'Add like whole numbers', vi: 'Cộng như số nguyên' },
      { en: 'Bring down decimal point!', vi: 'Hạ dấu thập phân xuống!' }
    ],
    vocabularyReview: [
      { word: 'SUM', translation: 'Tổng', example: { en: 'Find the SUM', vi: 'Tìm TỔNG' } },
      { word: 'ALIGN', translation: 'Căn chỉnh', example: { en: 'ALIGN decimal points', vi: 'CĂN CHỈNH dấu thập phân' } }
    ]
  }
};

// ============================================================================
// LESSON 6: Subtracting Decimals
// ============================================================================

export const LESSON_G4_M4_L6_CPA: LessonContent = {
  lessonId: 'g4-m4-l6-cpa',
  introduction: {
    title: { en: 'Subtracting Decimals', vi: 'Trừ số thập phân' },
    content: { en: 'Let\'s subtract decimal numbers!', vi: 'Hãy trừ các số thập phân!' }
  },
  exercises: [
    {
      id: 'g4-m4-l6-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at models: 0.8 - 0.3 = ?', vi: 'Nhìn mô hình: 0,8 - 0,3 = ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '0.5', vi: '0,5' } },
        { id: 'b', content: { en: '0.6', vi: '0,6' } },
        { id: 'c', content: { en: '1.1', vi: '1,1' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '0.8 - 0.3 = 0.5!', vi: '0,8 - 0,3 = 0,5!' }
    },
    {
      id: 'g4-m4-l6-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Subtract: 0.67 - 0.24 = ?', vi: 'Trừ: 0,67 - 0,24 = ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '0.43', vi: '0,43' } },
        { id: 'b', content: { en: '0.53', vi: '0,53' } },
        { id: 'c', content: { en: '0.91', vi: '0,91' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '0.67 - 0.24 = 0.43!', vi: '0,67 - 0,24 = 0,43!' }
    },
    {
      id: 'g4-m4-l6-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 3.8 - 1.5 = ?', vi: 'Tính: 3,8 - 1,5 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '2.2', vi: '2,2' } },
        { id: 'b', content: { en: '2.3', vi: '2,3' } },
        { id: 'c', content: { en: '2.4', vi: '2,4' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '3.8 - 1.5 = 2.3!', vi: '3,8 - 1,5 = 2,3!' }
    },
    {
      id: 'g4-m4-l6-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match subtractions with differences', vi: 'Ghép phép trừ với hiệu' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'diff1', content: '0.4' },
        { id: 'diff2', content: '1.2' },
        { id: 'diff3', content: '2.5' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '1.0 - 0.6', vi: '1,0 - 0,6' }, correctItemIds: ['diff1'] },
        { id: 'zone2', label: { en: '2.5 - 1.3', vi: '2,5 - 1,3' }, correctItemIds: ['diff2'] },
        { id: 'zone3', label: { en: '4.8 - 2.3', vi: '4,8 - 2,3' }, correctItemIds: ['diff3'] }
      ],
      explanation: { en: 'Perfect! You can subtract decimals!', vi: 'Hoàn hảo! Bạn có thể trừ số thập phân!' }
    },
    {
      id: 'g4-m4-l6-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Subtract: 5.67 - 2.34 = ?', vi: 'Trừ: 5,67 - 2,34 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '3.23', vi: '3,23' } },
        { id: 'b', content: { en: '3.33', vi: '3,33' } },
        { id: 'c', content: { en: '3.43', vi: '3,43' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '5.67 - 2.34 = 3.33!', vi: '5,67 - 2,34 = 3,33!' }
    },
    {
      id: 'g4-m4-l6-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 7.2 - 3.8 = ?', vi: 'Tính: 7,2 - 3,8 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '3.4', vi: '3,4' } },
        { id: 'b', content: { en: '3.5', vi: '3,5' } },
        { id: 'c', content: { en: '4.4', vi: '4,4' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '7.2 - 3.8 = 3.4!', vi: '7,2 - 3,8 = 3,4!' }
    },
    {
      id: 'g4-m4-l6-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Tom had $10.00. He spent $6.75. How much money left?', vi: 'Tom có $10,00. Anh ấy tiêu $6,75. Còn lại bao nhiêu tiền?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '$3.15', vi: '$3,15' } },
        { id: 'b', content: { en: '$3.25', vi: '$3,25' } },
        { id: 'c', content: { en: '$3.35', vi: '$3,35' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '$10.00 - $6.75 = $3.25!', vi: '$10,00 - $6,75 = $3,25!' }
    },
    {
      id: 'g4-m4-l6-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match decimal subtractions with differences', vi: 'Ghép phép trừ thập phân với hiệu' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '4.56 - 1.23' },
        { id: 'left2', content: '6.78 - 2.45' },
        { id: 'left3', content: '8.90 - 3.67' },
        { id: 'left4', content: '9.45 - 4.28' }
      ],
      rightItems: [
        { id: 'right1', content: '3.33' },
        { id: 'right2', content: '4.33' },
        { id: 'right3', content: '5.23' },
        { id: 'right4', content: '5.17' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered subtracting decimals!', vi: 'Xuất sắc! Bạn đã thành thạo trừ số thập phân!' }
    }
  ],
  summary: {
    title: { en: 'Fantastic! ➖', vi: 'Tuyệt vời! ➖' },
    keyPoints: [
      { en: 'Line up decimal points', vi: 'Căn chỉnh dấu thập phân' },
      { en: 'Subtract like whole numbers', vi: 'Trừ như số nguyên' },
      { en: 'Bring down decimal point!', vi: 'Hạ dấu thập phân xuống!' }
    ],
    vocabularyReview: [
      { word: 'DIFFERENCE', translation: 'Hiệu', example: { en: 'Find the DIFFERENCE', vi: 'Tìm HIỆU' } },
      { word: 'REGROUP', translation: 'Nhóm lại', example: { en: 'REGROUP when needed', vi: 'NHÓM LẠI khi cần' } }
    ]
  }
};

// ============================================================================
// LESSON 7: Mid-Module Review
// ============================================================================

export const LESSON_G4_M4_L7_CPA: LessonContent = {
  lessonId: 'g4-m4-l7-cpa',
  introduction: {
    title: { en: 'Mid-Module Review', vi: 'Ôn tập giữa module' },
    content: { en: 'Let\'s review decimals!', vi: 'Hãy ôn tập số thập phân!' }
  },
  exercises: [
    {
      id: 'g4-m4-l7-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: Write as decimal: 6 tenths', vi: 'Ôn tập: Viết dưới dạng thập phân: 6 phần mười' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '0.6', vi: '0,6' } },
        { id: 'b', content: { en: '0.06', vi: '0,06' } },
        { id: 'c', content: { en: '6.0', vi: '6,0' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '6 tenths = 0.6!', vi: '6 phần mười = 0,6!' }
    },
    {
      id: 'g4-m4-l7-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: Write as decimal: 45 hundredths', vi: 'Ôn tập: Viết dưới dạng thập phân: 45 phần trăm' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '0.45', vi: '0,45' } },
        { id: 'b', content: { en: '4.5', vi: '4,5' } },
        { id: 'c', content: { en: '45', vi: '45' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '45 hundredths = 0.45!', vi: '45 phần trăm = 0,45!' }
    },
    {
      id: 'g4-m4-l7-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: Compare: 2.5 __ 2.05', vi: 'Ôn tập: So sánh: 2,5 __ 2,05' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '>', vi: '>' } },
        { id: 'b', content: { en: '<', vi: '<' } },
        { id: 'c', content: { en: '=', vi: '=' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '2.5 > 2.05!', vi: '2,5 > 2,05!' }
    },
    {
      id: 'g4-m4-l7-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Review: Match operations with answers', vi: 'Ôn tập: Ghép phép tính với đáp án' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'ans1', content: '1.8' },
        { id: 'ans2', content: '2.4' },
        { id: 'ans3', content: '1.2' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '0.9 + 0.9', vi: '0,9 + 0,9' }, correctItemIds: ['ans1'] },
        { id: 'zone2', label: { en: '1.5 + 0.9', vi: '1,5 + 0,9' }, correctItemIds: ['ans2'] },
        { id: 'zone3', label: { en: '2.0 - 0.8', vi: '2,0 - 0,8' }, correctItemIds: ['ans3'] }
      ],
      explanation: { en: 'Great review!', vi: 'Ôn tập tuyệt vời!' }
    },
    {
      id: 'g4-m4-l7-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: Add: 3.45 + 2.67 = ?', vi: 'Ôn tập: Cộng: 3,45 + 2,67 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '6.02', vi: '6,02' } },
        { id: 'b', content: { en: '6.12', vi: '6,12' } },
        { id: 'c', content: { en: '6.22', vi: '6,22' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '3.45 + 2.67 = 6.12!', vi: '3,45 + 2,67 = 6,12!' }
    },
    {
      id: 'g4-m4-l7-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: Subtract: 8.5 - 3.7 = ?', vi: 'Ôn tập: Trừ: 8,5 - 3,7 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '4.7', vi: '4,7' } },
        { id: 'b', content: { en: '4.8', vi: '4,8' } },
        { id: 'c', content: { en: '5.8', vi: '5,8' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '8.5 - 3.7 = 4.8!', vi: '8,5 - 3,7 = 4,8!' }
    },
    {
      id: 'g4-m4-l7-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: A book costs $12.50. Tax is $0.75. What is total?', vi: 'Ôn tập: Một cuốn sách giá $12,50. Thuế là $0,75. Tổng cộng là bao nhiêu?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '$13.15', vi: '$13,15' } },
        { id: 'b', content: { en: '$13.25', vi: '$13,25' } },
        { id: 'c', content: { en: '$13.35', vi: '$13,35' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '$12.50 + $0.75 = $13.25!', vi: '$12,50 + $0,75 = $13,25!' }
    },
    {
      id: 'g4-m4-l7-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Review: Match all decimal concepts', vi: 'Ôn tập: Ghép tất cả khái niệm thập phân' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '3/10' },
        { id: 'left2', content: '1.5 + 2.3' },
        { id: 'left3', content: '5.0 - 2.4' },
        { id: 'left4', content: 'Compare: 0.8 __ 0.08' }
      ],
      rightItems: [
        { id: 'right1', content: '0.3' },
        { id: 'right2', content: '3.8' },
        { id: 'right3', content: '2.6' },
        { id: 'right4', content: '>' }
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
      { en: 'Reviewed tenths and hundredths', vi: 'Đã ôn phần mười và phần trăm' },
      { en: 'Reviewed comparing decimals', vi: 'Đã ôn so sánh số thập phân' },
      { en: 'Reviewed adding and subtracting decimals!', vi: 'Đã ôn cộng và trừ số thập phân!' }
    ],
    vocabularyReview: [
      { word: 'REVIEW', translation: 'Ôn tập', example: { en: 'REVIEW all concepts', vi: 'ÔN TẬP tất cả khái niệm' } }
    ]
  }
};

// ============================================================================
// LESSON 8: Module Assessment
// ============================================================================

export const LESSON_G4_M4_L8_CPA: LessonContent = {
  lessonId: 'g4-m4-l8-cpa',
  introduction: {
    title: { en: 'Module Assessment', vi: 'Bài kiểm tra module' },
    content: { en: 'Show what you\'ve learned about decimals!', vi: 'Cho thấy những gì bạn đã học về số thập phân!' }
  },
  exercises: [
    {
      id: 'g4-m4-l8-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: Write as decimal: 8 tenths', vi: 'Kiểm tra: Viết dưới dạng thập phân: 8 phần mười' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '0.8', vi: '0,8' } },
        { id: 'b', content: { en: '0.08', vi: '0,08' } },
        { id: 'c', content: { en: '8.0', vi: '8,0' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '8 tenths = 0.8!', vi: '8 phần mười = 0,8!' }
    },
    {
      id: 'g4-m4-l8-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: Write in words: 4.67', vi: 'Kiểm tra: Viết bằng lời: 4,67' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'Four and sixty-seven hundredths', vi: 'Bốn và sáu mươi bảy phần trăm' } },
        { id: 'b', content: { en: 'Four point six seven', vi: 'Bốn phẩy sáu bảy' } },
        { id: 'c', content: { en: 'Forty-six point seven', vi: 'Bốn mươi sáu phẩy bảy' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '4.67 = four and sixty-seven hundredths!', vi: '4,67 = bốn và sáu mươi bảy phần trăm!' }
    },
    {
      id: 'g4-m4-l8-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: Which is greatest: 3.4, 3.04, or 3.44?', vi: 'Kiểm tra: Cái nào lớn nhất: 3,4, 3,04, hay 3,44?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '3.4', vi: '3,4' } },
        { id: 'b', content: { en: '3.04', vi: '3,04' } },
        { id: 'c', content: { en: '3.44', vi: '3,44' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: '3.44 is greatest!', vi: '3,44 là lớn nhất!' }
    },
    {
      id: 'g4-m4-l8-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Assessment: Match operations with answers', vi: 'Kiểm tra: Ghép phép tính với đáp án' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'ans1', content: '5.8' },
        { id: 'ans2', content: '3.2' },
        { id: 'ans3', content: '4.5' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '2.9 + 2.9', vi: '2,9 + 2,9' }, correctItemIds: ['ans1'] },
        { id: 'zone2', label: { en: '6.0 - 2.8', vi: '6,0 - 2,8' }, correctItemIds: ['ans2'] },
        { id: 'zone3', label: { en: '2.3 + 2.2', vi: '2,3 + 2,2' }, correctItemIds: ['ans3'] }
      ],
      explanation: { en: 'Excellent work!', vi: 'Làm việc xuất sắc!' }
    },
    {
      id: 'g4-m4-l8-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: Add: 4.56 + 3.78 = ?', vi: 'Kiểm tra: Cộng: 4,56 + 3,78 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '8.24', vi: '8,24' } },
        { id: 'b', content: { en: '8.34', vi: '8,34' } },
        { id: 'c', content: { en: '8.44', vi: '8,44' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '4.56 + 3.78 = 8.34!', vi: '4,56 + 3,78 = 8,34!' }
    },
    {
      id: 'g4-m4-l8-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: Subtract: 9.3 - 4.7 = ?', vi: 'Kiểm tra: Trừ: 9,3 - 4,7 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '4.5', vi: '4,5' } },
        { id: 'b', content: { en: '4.6', vi: '4,6' } },
        { id: 'c', content: { en: '5.6', vi: '5,6' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '9.3 - 4.7 = 4.6!', vi: '9,3 - 4,7 = 4,6!' }
    },
    {
      id: 'g4-m4-l8-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: Sarah has $20.00. She buys a toy for $12.75 and a book for $5.50. How much money left?', vi: 'Kiểm tra: Sarah có $20,00. Cô ấy mua đồ chơi với giá $12,75 và sách với giá $5,50. Còn lại bao nhiêu tiền?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '$1.65', vi: '$1,65' } },
        { id: 'b', content: { en: '$1.75', vi: '$1,75' } },
        { id: 'c', content: { en: '$1.85', vi: '$1,85' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '$20.00 - $12.75 - $5.50 = $1.75!', vi: '$20,00 - $12,75 - $5,50 = $1,75!' }
    },
    {
      id: 'g4-m4-l8-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Assessment: Match complex decimal problems', vi: 'Kiểm tra: Ghép bài toán thập phân phức tạp' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '56/100' },
        { id: 'left2', content: '3.45 + 2.89' },
        { id: 'left3', content: '7.50 - 3.25' },
        { id: 'left4', content: 'Order: 2.5, 2.05, 2.55' }
      ],
      rightItems: [
        { id: 'right1', content: '0.56' },
        { id: 'right2', content: '6.34' },
        { id: 'right3', content: '4.25' },
        { id: 'right4', content: '2.05, 2.5, 2.55' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Outstanding! You mastered Module 4!', vi: 'Xuất sắc! Bạn đã thành thạo Module 4!' }
    }
  ],
  summary: {
    title: { en: 'Module 4 Complete! 🏆', vi: 'Hoàn thành Module 4! 🏆' },
    keyPoints: [
      { en: 'Mastered tenths and hundredths', vi: 'Đã thành thạo phần mười và phần trăm' },
      { en: 'Mastered decimal operations', vi: 'Đã thành thạo phép tính thập phân' },
      { en: 'Ready for Module 5: Geometry!', vi: 'Sẵn sàng cho Module 5: Hình học!' }
    ],
    vocabularyReview: [
      { word: 'MASTERY', translation: 'Thành thạo', example: { en: 'Achieved MASTERY', vi: 'Đạt được THÀNH THẠO' } },
      { word: 'ASSESSMENT', translation: 'Kiểm tra', example: { en: 'Complete ASSESSMENT', vi: 'Hoàn thành KIỂM TRA' } }
    ]
  }
};

// Export all 8 lessons
export const grade4Module4CPALessons = [
  LESSON_G4_M4_L1_CPA,
  LESSON_G4_M4_L2_CPA,
  LESSON_G4_M4_L3_CPA,
  LESSON_G4_M4_L4_CPA,
  LESSON_G4_M4_L5_CPA,
  LESSON_G4_M4_L6_CPA,
  LESSON_G4_M4_L7_CPA,
  LESSON_G4_M4_L8_CPA
];
