/**
 * Grade 2 - Module 1: Numbers to 1000
 * CPA-Aligned Lessons with Visual Models
 * 
 * Module Structure: 8 Lessons
 * - Lesson 1: Understanding Hundreds
 * - Lesson 2: Place Value to 1000
 * - Lesson 3: Reading and Writing 3-Digit Numbers
 * - Lesson 4: Comparing Numbers to 1000
 * - Lesson 5: Ordering Numbers to 1000
 * - Lesson 6: Number Patterns and Skip Counting
 * - Lesson 7: Mid-Module Review
 * - Lesson 8: Module Assessment
 */

import { 
  LessonContent, 
  ExerciseType, 
  DifficultyLevel
} from '../../types/exercise';

// ============================================================================
// LESSON 1: Understanding Hundreds
// ============================================================================

export const LESSON_G2_M1_L1_CPA: LessonContent = {
  lessonId: 'g2-m1-l1-cpa',
  introduction: {
    title: { en: 'Understanding Hundreds', vi: 'Hiểu về hàng trăm' },
    content: { en: 'Let\'s learn about hundreds!', vi: 'Hãy học về hàng trăm!' }
  },
  exercises: [
    {
      id: 'g2-m1-l1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Count the blocks: 🟦🟦🟦🟦🟦🟦🟦🟦🟦🟦 (10 tens = 1 hundred). How many is this?', vi: 'Đếm các khối: 🟦🟦🟦🟦🟦🟦🟦🟦🟦🟦 (10 chục = 1 trăm). Đây là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'TEN', vi: 'MƯỜI' } },
        { id: 'b', content: { en: 'ONE HUNDRED', vi: 'MỘT TRĂM' } },
        { id: 'c', content: { en: 'ONE THOUSAND', vi: 'MỘT NGHÌN' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '10 tens = 100 = ONE HUNDRED!', vi: '10 chục = 100 = MỘT TRĂM!' }
    },
    {
      id: 'g2-m1-l1-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'How many ones are in 1 hundred?', vi: 'Có bao nhiêu đơn vị trong 1 trăm?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 100,
      explanation: { en: '1 hundred = 100 ones!', vi: '1 trăm = 100 đơn vị!' }
    },
    {
      id: 'g2-m1-l1-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at the place value chart. 2 hundreds = ?', vi: 'Nhìn bảng giá trị vị trí. 2 trăm = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '20', vi: '20' } },
        { id: 'b', content: { en: '200', vi: '200' } },
        { id: 'c', content: { en: '2000', vi: '2000' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '2 hundreds = 200!', vi: '2 trăm = 200!' }
    },
    {
      id: 'g2-m1-l1-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match the hundreds', vi: 'Ghép các hàng trăm' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'num1', content: '100' },
        { id: 'num3', content: '300' },
        { id: 'num5', content: '500' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '1 hundred', vi: '1 trăm' }, correctItemIds: ['num1'] },
        { id: 'zone2', label: { en: '3 hundreds', vi: '3 trăm' }, correctItemIds: ['num3'] },
        { id: 'zone3', label: { en: '5 hundreds', vi: '5 trăm' }, correctItemIds: ['num5'] }
      ],
      explanation: { en: 'Perfect! 1 hundred=100, 3 hundreds=300, 5 hundreds=500!', vi: 'Hoàn hảo! 1 trăm=100, 3 trăm=300, 5 trăm=500!' }
    },
    {
      id: 'g2-m1-l1-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 4 hundreds?', vi: '4 trăm bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 400,
      explanation: { en: '4 hundreds = 400!', vi: '4 trăm = 400!' }
    },
    {
      id: 'g2-m1-l1-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'How many tens are in 1 hundred?', vi: 'Có bao nhiêu chục trong 1 trăm?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 10,
      unit: { en: 'tens', vi: 'chục' },
      explanation: { en: '1 hundred = 10 tens!', vi: '1 trăm = 10 chục!' }
    },
    {
      id: 'g2-m1-l1-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A school has 3 classes. Each class has 100 students. How many students in total?', vi: 'Một trường có 3 lớp. Mỗi lớp có 100 học sinh. Tổng cộng bao nhiêu học sinh?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 300,
      unit: { en: 'students', vi: 'học sinh' },
      explanation: { en: '3 × 100 = 300 students!', vi: '3 × 100 = 300 học sinh!' }
    },
    {
      id: 'g2-m1-l1-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match numbers with words', vi: 'Ghép số với chữ' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '100' },
        { id: 'left2', content: '200' },
        { id: 'left3', content: '600' },
        { id: 'left4', content: '900' }
      ],
      rightItems: [
        { id: 'right1', content: 'One hundred' },
        { id: 'right2', content: 'Two hundred' },
        { id: 'right3', content: 'Six hundred' },
        { id: 'right4', content: 'Nine hundred' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You know hundreds!', vi: 'Xuất sắc! Bạn biết hàng trăm!' }
    }
  ],
  summary: {
    title: { en: 'Great Start! 💯', vi: 'Khởi đầu tuyệt vời! 💯' },
    keyPoints: [
      { en: 'You learned about hundreds', vi: 'Bạn đã học về hàng trăm' },
      { en: '1 hundred = 100', vi: '1 trăm = 100' },
      { en: '10 tens = 1 hundred', vi: '10 chục = 1 trăm' }
    ],
    vocabularyReview: [
      { word: 'HUNDRED', translation: 'Trăm', example: { en: 'One HUNDRED', vi: 'Một TRĂM' } },
      { word: 'HUNDREDS', translation: 'Hàng trăm', example: { en: 'Three HUNDREDS', vi: 'Ba TRĂM' } }
    ]
  }
};

// ============================================================================
// LESSON 2: Place Value to 1000
// ============================================================================

export const LESSON_G2_M1_L2_CPA: LessonContent = {
  lessonId: 'g2-m1-l2-cpa',
  introduction: {
    title: { en: 'Place Value to 1000', vi: 'Giá trị vị trí đến 1000' },
    content: { en: 'Let\'s learn place value with big numbers!', vi: 'Hãy học giá trị vị trí với số lớn!' }
  },
  exercises: [
    {
      id: 'g2-m1-l2-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'In 235, the 2 is in which place?', vi: 'Trong 235, số 2 ở vị trí nào?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'ONES place', vi: 'Hàng ĐƠN VỊ' } },
        { id: 'b', content: { en: 'TENS place', vi: 'Hàng CHỤC' } },
        { id: 'c', content: { en: 'HUNDREDS place', vi: 'Hàng TRĂM' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: 'The 2 is in the HUNDREDS place! 235 = 2 hundreds, 3 tens, 5 ones', vi: 'Số 2 ở hàng TRĂM! 235 = 2 trăm, 3 chục, 5 đơn vị' }
    },
    {
      id: 'g2-m1-l2-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is the value of 4 in 456?', vi: 'Giá trị của 4 trong 456 là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 400,
      explanation: { en: '4 is in hundreds place = 400!', vi: '4 ở hàng trăm = 400!' }
    },
    {
      id: 'g2-m1-l2-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at the place value chart: 3 hundreds, 2 tens, 7 ones. What number?', vi: 'Nhìn bảng giá trị vị trí: 3 trăm, 2 chục, 7 đơn vị. Số nào?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '237', vi: '237' } },
        { id: 'b', content: { en: '327', vi: '327' } },
        { id: 'c', content: { en: '372', vi: '372' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '3 hundreds + 2 tens + 7 ones = 327!', vi: '3 trăm + 2 chục + 7 đơn vị = 327!' }
    },
    {
      id: 'g2-m1-l2-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match the digit with its place value', vi: 'Ghép chữ số với giá trị vị trí' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'val1', content: '500' },
        { id: 'val2', content: '60' },
        { id: 'val3', content: '8' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '5 in 568', vi: '5 trong 568' }, correctItemIds: ['val1'] },
        { id: 'zone2', label: { en: '6 in 568', vi: '6 trong 568' }, correctItemIds: ['val2'] },
        { id: 'zone3', label: { en: '8 in 568', vi: '8 trong 568' }, correctItemIds: ['val3'] }
      ],
      explanation: { en: 'Perfect! 5=500, 6=60, 8=8!', vi: 'Hoàn hảo! 5=500, 6=60, 8=8!' }
    },
    {
      id: 'g2-m1-l2-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Write the number: 6 hundreds, 0 tens, 9 ones', vi: 'Viết số: 6 trăm, 0 chục, 9 đơn vị' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 609,
      explanation: { en: '600 + 0 + 9 = 609!', vi: '600 + 0 + 9 = 609!' }
    },
    {
      id: 'g2-m1-l2-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'In 742, what is the value of the 7?', vi: 'Trong 742, giá trị của 7 là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 700,
      explanation: { en: '7 is in hundreds place = 700!', vi: '7 ở hàng trăm = 700!' }
    },
    {
      id: 'g2-m1-l2-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A number has 5 hundreds, 3 tens, and 2 ones. Then we add 1 ten. What is the new number?', vi: 'Một số có 5 trăm, 3 chục và 2 đơn vị. Sau đó chúng ta thêm 1 chục. Số mới là gì?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '532', vi: '532' } },
        { id: 'b', content: { en: '533', vi: '533' } },
        { id: 'c', content: { en: '542', vi: '542' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: '532 + 10 = 542!', vi: '532 + 10 = 542!' }
    },
    {
      id: 'g2-m1-l2-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match numbers with expanded form', vi: 'Ghép số với dạng khai triển' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '234' },
        { id: 'left2', content: '567' },
        { id: 'left3', content: '890' },
        { id: 'left4', content: '405' }
      ],
      rightItems: [
        { id: 'right1', content: '200+30+4' },
        { id: 'right2', content: '500+60+7' },
        { id: 'right3', content: '800+90+0' },
        { id: 'right4', content: '400+0+5' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You understand place value!', vi: 'Xuất sắc! Bạn hiểu giá trị vị trí!' }
    }
  ],
  summary: {
    title: { en: 'Well Done! 🎯', vi: 'Làm tốt lắm! 🎯' },
    keyPoints: [
      { en: 'You learned place value to 1000', vi: 'Bạn đã học giá trị vị trí đến 1000' },
      { en: 'Hundreds, tens, ones places', vi: 'Hàng trăm, chục, đơn vị' },
      { en: 'Each digit has a value', vi: 'Mỗi chữ số có một giá trị' }
    ],
    vocabularyReview: [
      { word: 'PLACE VALUE', translation: 'Giá trị vị trí', example: { en: 'PLACE VALUE of digits', vi: 'GIÁ TRỊ VỊ TRÍ của chữ số' } },
      { word: 'DIGIT', translation: 'Chữ số', example: { en: 'Each DIGIT', vi: 'Mỗi CHỮ SỐ' } }
    ]
  }
};

// ============================================================================
// LESSON 3: Reading and Writing 3-Digit Numbers
// ============================================================================

export const LESSON_G2_M1_L3_CPA: LessonContent = {
  lessonId: 'g2-m1-l3-cpa',
  introduction: {
    title: { en: 'Reading and Writing 3-Digit Numbers', vi: 'Đọc và viết số có 3 chữ số' },
    content: { en: 'Let\'s read and write big numbers!', vi: 'Hãy đọc và viết số lớn!' }
  },
  exercises: [
    {
      id: 'g2-m1-l3-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'How do we read 345?', vi: 'Chúng ta đọc 345 như thế nào?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'THREE HUNDRED FORTY-FIVE', vi: 'BA TRĂM BỐN MƯƠI LĂM' } },
        { id: 'b', content: { en: 'THIRTY-FOUR FIVE', vi: 'BA MƯƠI BỐN NĂM' } },
        { id: 'c', content: { en: 'THREE FOUR FIVE', vi: 'BA BỐN NĂM' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '345 = THREE HUNDRED FORTY-FIVE!', vi: '345 = BA TRĂM BỐN MƯƠI LĂM!' }
    },
    {
      id: 'g2-m1-l3-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Write in numbers: Two hundred thirty-six', vi: 'Viết bằng số: Hai trăm ba mươi sáu' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 236,
      explanation: { en: 'Two hundred thirty-six = 236!', vi: 'Hai trăm ba mươi sáu = 236!' }
    },
    {
      id: 'g2-m1-l3-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which number is "Five hundred twelve"?', vi: 'Số nào là "Năm trăm mười hai"?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '512', vi: '512' } },
        { id: 'b', content: { en: '521', vi: '521' } },
        { id: 'c', content: { en: '502', vi: '502' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Five hundred twelve = 512!', vi: 'Năm trăm mười hai = 512!' }
    },
    {
      id: 'g2-m1-l3-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match numbers with words', vi: 'Ghép số với chữ' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'word1', content: 'Four hundred twenty' },
        { id: 'word2', content: 'Six hundred fifty-three' },
        { id: 'word3', content: 'Eight hundred nine' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '420', vi: '420' }, correctItemIds: ['word1'] },
        { id: 'zone2', label: { en: '653', vi: '653' }, correctItemIds: ['word2'] },
        { id: 'zone3', label: { en: '809', vi: '809' }, correctItemIds: ['word3'] }
      ],
      explanation: { en: 'Perfect! You can match numbers and words!', vi: 'Hoàn hảo! Bạn có thể ghép số và chữ!' }
    },
    {
      id: 'g2-m1-l3-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Write: Seven hundred ninety-one', vi: 'Viết: Bảy trăm chín mươi mốt' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 791,
      explanation: { en: 'Seven hundred ninety-one = 791!', vi: 'Bảy trăm chín mươi mốt = 791!' }
    },
    {
      id: 'g2-m1-l3-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'How do we write 608 in words?', vi: 'Chúng ta viết 608 bằng chữ như thế nào?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Six hundred eight', vi: 'Sáu trăm lẻ tám' } },
        { id: 'b', content: { en: 'Six hundred eighty', vi: 'Sáu trăm tám mươi' } },
        { id: 'c', content: { en: 'Sixty-eight', vi: 'Sáu mươi tám' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '608 = Six hundred eight!', vi: '608 = Sáu trăm lẻ tám!' }
    },
    {
      id: 'g2-m1-l3-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A library has three hundred forty-two books on the first shelf and one hundred twenty-five books on the second shelf. Write the total number of books.', vi: 'Một thư viện có ba trăm bốn mươi hai quyển sách trên kệ thứ nhất và một trăm hai mươi lăm quyển sách trên kệ thứ hai. Viết tổng số sách.' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 467,
      unit: { en: 'books', vi: 'quyển sách' },
      explanation: { en: '342 + 125 = 467 books!', vi: '342 + 125 = 467 quyển sách!' }
    },
    {
      id: 'g2-m1-l3-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match all numbers with words', vi: 'Ghép tất cả số với chữ' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '123' },
        { id: 'left2', content: '456' },
        { id: 'left3', content: '789' },
        { id: 'left4', content: '900' }
      ],
      rightItems: [
        { id: 'right1', content: 'One hundred twenty-three' },
        { id: 'right2', content: 'Four hundred fifty-six' },
        { id: 'right3', content: 'Seven hundred eighty-nine' },
        { id: 'right4', content: 'Nine hundred' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You can read and write 3-digit numbers!', vi: 'Xuất sắc! Bạn có thể đọc và viết số 3 chữ số!' }
    }
  ],
  summary: {
    title: { en: 'Amazing! 📝', vi: 'Tuyệt vời! 📝' },
    keyPoints: [
      { en: 'You learned to read 3-digit numbers', vi: 'Bạn đã học đọc số 3 chữ số' },
      { en: 'You learned to write 3-digit numbers', vi: 'Bạn đã học viết số 3 chữ số' },
      { en: 'Numbers and words match!', vi: 'Số và chữ khớp nhau!' }
    ],
    vocabularyReview: [
      { word: 'READ', translation: 'Đọc', example: { en: 'READ numbers', vi: 'ĐỌC số' } },
      { word: 'WRITE', translation: 'Viết', example: { en: 'WRITE numbers', vi: 'VIẾT số' } }
    ]
  }
};

// ============================================================================
// LESSON 4: Comparing Numbers to 1000
// ============================================================================

export const LESSON_G2_M1_L4_CPA: LessonContent = {
  lessonId: 'g2-m1-l4-cpa',
  introduction: {
    title: { en: 'Comparing Numbers to 1000', vi: 'So sánh số đến 1000' },
    content: { en: 'Let\'s compare big numbers!', vi: 'Hãy so sánh số lớn!' }
  },
  exercises: [
    {
      id: 'g2-m1-l4-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which is greater: 234 or 189?', vi: 'Số nào lớn hơn: 234 hay 189?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '234 is greater', vi: '234 lớn hơn' } },
        { id: 'b', content: { en: '189 is greater', vi: '189 lớn hơn' } },
        { id: 'c', content: { en: 'Equal', vi: 'Bằng nhau' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '234 > 189. Compare hundreds first!', vi: '234 > 189. So sánh hàng trăm trước!' }
    },
    {
      id: 'g2-m1-l4-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Compare: 567 ___ 543', vi: 'So sánh: 567 ___ 543' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '>', vi: '>' } },
        { id: 'b', content: { en: '<', vi: '<' } },
        { id: 'c', content: { en: '=', vi: '=' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '567 > 543!', vi: '567 > 543!' }
    },
    {
      id: 'g2-m1-l4-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which number is the smallest: 456, 465, 446?', vi: 'Số nào nhỏ nhất: 456, 465, 446?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '456', vi: '456' } },
        { id: 'b', content: { en: '465', vi: '465' } },
        { id: 'c', content: { en: '446', vi: '446' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: '446 is smallest!', vi: '446 nhỏ nhất!' }
    },
    {
      id: 'g2-m1-l4-ex4',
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
        { id: 'zone1', label: { en: '678 ___ 876', vi: '678 ___ 876' }, correctItemIds: ['lt'] },
        { id: 'zone2', label: { en: '555 ___ 555', vi: '555 ___ 555' }, correctItemIds: ['eq'] },
        { id: 'zone3', label: { en: '789 ___ 678', vi: '789 ___ 678' }, correctItemIds: ['gt'] }
      ],
      explanation: { en: 'Perfect! 678<876, 555=555, 789>678!', vi: 'Hoàn hảo! 678<876, 555=555, 789>678!' }
    },
    {
      id: 'g2-m1-l4-ex5',
      type: ExerciseType.TRUE_FALSE,
      question: { en: 'Is this correct?', vi: 'Điều này có đúng không?' },
      statement: { en: '345 > 354', vi: '345 > 354' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: false,
      explanation: { en: 'NO! 345 < 354!', vi: 'KHÔNG! 345 < 354!' }
    },
    {
      id: 'g2-m1-l4-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which symbol makes this true? 432 ___ 423', vi: 'Ký hiệu nào làm cho điều này đúng? 432 ___ 423' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '>', vi: '>' } },
        { id: 'b', content: { en: '<', vi: '<' } },
        { id: 'c', content: { en: '=', vi: '=' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '432 > 423!', vi: '432 > 423!' }
    },
    {
      id: 'g2-m1-l4-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'School A has 456 students. School B has 465 students. Which school has more students?', vi: 'Trường A có 456 học sinh. Trường B có 465 học sinh. Trường nào có nhiều học sinh hơn?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: 'School A', vi: 'Trường A' } },
        { id: 'b', content: { en: 'School B', vi: 'Trường B' } },
        { id: 'c', content: { en: 'Same', vi: 'Bằng nhau' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'School B has more! 465 > 456!', vi: 'Trường B có nhiều hơn! 465 > 456!' }
    },
    {
      id: 'g2-m1-l4-ex8',
      type: ExerciseType.SORTING,
      question: { en: 'Sort from smallest to largest', vi: 'Sắp xếp từ nhỏ đến lớn' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      items: [
        { id: 'num1', content: '789' },
        { id: 'num2', content: '234' },
        { id: 'num3', content: '567' },
        { id: 'num4', content: '345' }
      ],
      correctOrder: ['num2', 'num4', 'num3', 'num1'],
      sortCriteria: { en: 'Smallest to Largest', vi: 'Nhỏ nhất đến lớn nhất' },
      explanation: { en: 'Perfect! 234, 345, 567, 789!', vi: 'Hoàn hảo! 234, 345, 567, 789!' }
    }
  ],
  summary: {
    title: { en: 'Excellent! 📊', vi: 'Xuất sắc! 📊' },
    keyPoints: [
      { en: 'You learned to compare 3-digit numbers', vi: 'Bạn đã học so sánh số 3 chữ số' },
      { en: 'Compare hundreds first', vi: 'So sánh hàng trăm trước' },
      { en: 'Use >, <, = symbols', vi: 'Dùng ký hiệu >, <, =' }
    ],
    vocabularyReview: [
      { word: 'GREATER', translation: 'Lớn hơn', example: { en: 'GREATER than', vi: 'LỚN HƠN' } },
      { word: 'LESS', translation: 'Nhỏ hơn', example: { en: 'LESS than', vi: 'NHỎ HƠN' } }
    ]
  }
};

// ============================================================================
// LESSON 5: Ordering Numbers to 1000
// ============================================================================

export const LESSON_G2_M1_L5_CPA: LessonContent = {
  lessonId: 'g2-m1-l5-cpa',
  introduction: {
    title: { en: 'Ordering Numbers to 1000', vi: 'Sắp xếp số đến 1000' },
    content: { en: 'Let\'s put numbers in order!', vi: 'Hãy sắp xếp số theo thứ tự!' }
  },
  exercises: [
    {
      id: 'g2-m1-l5-ex1',
      type: ExerciseType.SORTING,
      question: { en: 'Put in order from smallest to largest', vi: 'Sắp xếp từ nhỏ đến lớn' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      items: [
        { id: 'n1', content: '150' },
        { id: 'n2', content: '100' },
        { id: 'n3', content: '200' }
      ],
      correctOrder: ['n2', 'n1', 'n3'],
      sortCriteria: { en: 'Smallest to Largest', vi: 'Nhỏ nhất đến lớn nhất' },
      explanation: { en: '100, 150, 200!', vi: '100, 150, 200!' }
    },
    {
      id: 'g2-m1-l5-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What number comes between 345 and 347?', vi: 'Số nào nằm giữa 345 và 347?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 346,
      explanation: { en: '346 comes between 345 and 347!', vi: '346 nằm giữa 345 và 347!' }
    },
    {
      id: 'g2-m1-l5-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which number comes AFTER 499?', vi: 'Số nào đến SAU 499?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '498', vi: '498' } },
        { id: 'b', content: { en: '500', vi: '500' } },
        { id: 'c', content: { en: '501', vi: '501' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '500 comes after 499!', vi: '500 đến sau 499!' }
    },
    {
      id: 'g2-m1-l5-ex4',
      type: ExerciseType.SORTING,
      question: { en: 'Order these numbers', vi: 'Sắp xếp các số này' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      items: [
        { id: 'n1', content: '456' },
        { id: 'n2', content: '654' },
        { id: 'n3', content: '546' },
        { id: 'n4', content: '465' }
      ],
      correctOrder: ['n1', 'n4', 'n3', 'n2'],
      sortCriteria: { en: 'Smallest to Largest', vi: 'Nhỏ nhất đến lớn nhất' },
      explanation: { en: '456, 465, 546, 654!', vi: '456, 465, 546, 654!' }
    },
    {
      id: 'g2-m1-l5-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Fill in: 678, 679, ___, 681', vi: 'Điền vào: 678, 679, ___, 681' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 680,
      explanation: { en: '680 comes between 679 and 681!', vi: '680 nằm giữa 679 và 681!' }
    },
    {
      id: 'g2-m1-l5-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What number comes BEFORE 800?', vi: 'Số nào đến TRƯỚC 800?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '799', vi: '799' } },
        { id: 'b', content: { en: '800', vi: '800' } },
        { id: 'c', content: { en: '801', vi: '801' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '799 comes before 800!', vi: '799 đến trước 800!' }
    },
    {
      id: 'g2-m1-l5-ex7',
      type: ExerciseType.SORTING,
      question: { en: 'Three friends collected stamps. Anna: 234, Ben: 342, Cara: 243. Who collected the most? Order from least to most.', vi: 'Ba bạn sưu tập tem. Anna: 234, Ben: 342, Cara: 243. Ai sưu tập nhiều nhất? Sắp xếp từ ít đến nhiều.' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      items: [
        { id: 'anna', content: 'Anna: 234' },
        { id: 'cara', content: 'Cara: 243' },
        { id: 'ben', content: 'Ben: 342' }
      ],
      correctOrder: ['anna', 'cara', 'ben'],
      sortCriteria: { en: 'Least to Most', vi: 'Ít nhất đến nhiều nhất' },
      explanation: { en: 'Anna 234, Cara 243, Ben 342! Ben has most!', vi: 'Anna 234, Cara 243, Ben 342! Ben có nhiều nhất!' }
    },
    {
      id: 'g2-m1-l5-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match position words', vi: 'Ghép từ vị trí' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Before 500' },
        { id: 'left2', content: 'After 500' },
        { id: 'left3', content: 'Between 500 and 502' },
        { id: 'left4', content: 'Equal to 500' }
      ],
      rightItems: [
        { id: 'right1', content: '499' },
        { id: 'right2', content: '501' },
        { id: 'right3', content: '501' },
        { id: 'right4', content: '500' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right2' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Great! You understand ordering!', vi: 'Tuyệt! Bạn hiểu về sắp xếp!' }
    }
  ],
  summary: {
    title: { en: 'Fantastic! 🎯', vi: 'Tuyệt vời! 🎯' },
    keyPoints: [
      { en: 'You learned to order numbers to 1000', vi: 'Bạn đã học sắp xếp số đến 1000' },
      { en: 'Before, after, between', vi: 'Trước, sau, giữa' },
      { en: 'Numbers have an order!', vi: 'Các số có thứ tự!' }
    ],
    vocabularyReview: [
      { word: 'BEFORE', translation: 'Trước', example: { en: 'BEFORE 500', vi: 'TRƯỚC 500' } },
      { word: 'AFTER', translation: 'Sau', example: { en: 'AFTER 500', vi: 'SAU 500' } },
      { word: 'BETWEEN', translation: 'Giữa', example: { en: 'BETWEEN numbers', vi: 'GIỮA các số' } }
    ]
  }
};

// ============================================================================
// LESSON 6: Number Patterns and Skip Counting
// ============================================================================

export const LESSON_G2_M1_L6_CPA: LessonContent = {
  lessonId: 'g2-m1-l6-cpa',
  introduction: {
    title: { en: 'Number Patterns and Skip Counting', vi: 'Quy luật số và đếm nhảy' },
    content: { en: 'Let\'s find patterns in big numbers!', vi: 'Hãy tìm quy luật trong số lớn!' }
  },
  exercises: [
    {
      id: 'g2-m1-l6-ex1',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Skip count by 10: 100, 110, 120, ___', vi: 'Đếm nhảy 10: 100, 110, 120, ___' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 130,
      explanation: { en: '130! Count by 10s!', vi: '130! Đếm nhảy 10!' }
    },
    {
      id: 'g2-m1-l6-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Skip count by 100: 200, 300, 400, ___', vi: 'Đếm nhảy 100: 200, 300, 400, ___' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 500,
      explanation: { en: '500! Count by 100s!', vi: '500! Đếm nhảy 100!' }
    },
    {
      id: 'g2-m1-l6-ex3',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What comes next? 345, 350, 355, ___', vi: 'Số tiếp theo là gì? 345, 350, 355, ___' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 360,
      explanation: { en: '360! Pattern: +5 each time!', vi: '360! Quy luật: +5 mỗi lần!' }
    },
    {
      id: 'g2-m1-l6-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match the pattern', vi: 'Ghép quy luật' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'pat1', content: '+10' },
        { id: 'pat2', content: '+100' },
        { id: 'pat3', content: '+5' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '200, 210, 220', vi: '200, 210, 220' }, correctItemIds: ['pat1'] },
        { id: 'zone2', label: { en: '100, 200, 300', vi: '100, 200, 300' }, correctItemIds: ['pat2'] },
        { id: 'zone3', label: { en: '450, 455, 460', vi: '450, 455, 460' }, correctItemIds: ['pat3'] }
      ],
      explanation: { en: 'Perfect! You found the patterns!', vi: 'Hoàn hảo! Bạn tìm ra quy luật!' }
    },
    {
      id: 'g2-m1-l6-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Fill in: 567, 577, 587, ___', vi: 'Điền vào: 567, 577, 587, ___' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 597,
      explanation: { en: '597! Pattern: +10!', vi: '597! Quy luật: +10!' }
    },
    {
      id: 'g2-m1-l6-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What\'s the pattern? 800, 700, 600, ___', vi: 'Quy luật là gì? 800, 700, 600, ___' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 500,
      explanation: { en: '500! Pattern: -100!', vi: '500! Quy luật: -100!' }
    },
    {
      id: 'g2-m1-l6-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A machine counts by 50s starting from 100. It shows: 100, 150, 200, 250. What number comes next?', vi: 'Một máy đếm nhảy 50 bắt đầu từ 100. Nó hiển thị: 100, 150, 200, 250. Số tiếp theo là gì?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 300,
      explanation: { en: '300! Pattern: +50!', vi: '300! Quy luật: +50!' }
    },
    {
      id: 'g2-m1-l6-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match patterns with next numbers', vi: 'Ghép quy luật với số tiếp theo' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '100, 200, 300, ___' },
        { id: 'left2', content: '456, 466, 476, ___' },
        { id: 'left3', content: '900, 800, 700, ___' },
        { id: 'left4', content: '555, 560, 565, ___' }
      ],
      rightItems: [
        { id: 'right1', content: '400' },
        { id: 'right2', content: '486' },
        { id: 'right3', content: '600' },
        { id: 'right4', content: '570' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You master patterns!', vi: 'Xuất sắc! Bạn thành thạo quy luật!' }
    }
  ],
  summary: {
    title: { en: 'Amazing! 🔢', vi: 'Tuyệt vời! 🔢' },
    keyPoints: [
      { en: 'You learned number patterns', vi: 'Bạn đã học quy luật số' },
      { en: 'Skip counting by 5s, 10s, 100s', vi: 'Đếm nhảy 5, 10, 100' },
      { en: 'Patterns help us predict!', vi: 'Quy luật giúp chúng ta dự đoán!' }
    ],
    vocabularyReview: [
      { word: 'PATTERN', translation: 'Quy luật', example: { en: 'Find the PATTERN', vi: 'Tìm QUY LUẬT' } },
      { word: 'SKIP COUNT', translation: 'Đếm nhảy', example: { en: 'SKIP COUNT by 10', vi: 'ĐẾM NHẢY 10' } }
    ]
  }
};

// ============================================================================
// LESSON 7: Mid-Module Review
// ============================================================================

export const LESSON_G2_M1_L7_CPA: LessonContent = {
  lessonId: 'g2-m1-l7-cpa',
  introduction: {
    title: { en: 'Mid-Module Review', vi: 'Ôn tập giữa module' },
    content: { en: 'Let\'s review numbers to 1000!', vi: 'Hãy ôn tập số đến 1000!' }
  },
  exercises: [
    {
      id: 'g2-m1-l7-ex1',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'How many tens in 1 hundred?', vi: 'Có bao nhiêu chục trong 1 trăm?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 10,
      explanation: { en: '10 tens = 1 hundred!', vi: '10 chục = 1 trăm!' }
    },
    {
      id: 'g2-m1-l7-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Write: 4 hundreds, 5 tens, 6 ones', vi: 'Viết: 4 trăm, 5 chục, 6 đơn vị' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 456,
      explanation: { en: '456!', vi: '456!' }
    },
    {
      id: 'g2-m1-l7-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Compare: 567 ___ 576', vi: 'So sánh: 567 ___ 576' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '>', vi: '>' } },
        { id: 'b', content: { en: '<', vi: '<' } },
        { id: 'c', content: { en: '=', vi: '=' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '567 < 576!', vi: '567 < 576!' }
    },
    {
      id: 'g2-m1-l7-ex4',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What comes between 789 and 791?', vi: 'Số nào nằm giữa 789 và 791?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 790,
      explanation: { en: '790!', vi: '790!' }
    },
    {
      id: 'g2-m1-l7-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Skip count: 300, 400, 500, ___', vi: 'Đếm nhảy: 300, 400, 500, ___' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 600,
      explanation: { en: '600! +100 pattern!', vi: '600! Quy luật +100!' }
    },
    {
      id: 'g2-m1-l7-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What is the value of 8 in 834?', vi: 'Giá trị của 8 trong 834 là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '8', vi: '8' } },
        { id: 'b', content: { en: '80', vi: '80' } },
        { id: 'c', content: { en: '800', vi: '800' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: '8 in hundreds place = 800!', vi: '8 ở hàng trăm = 800!' }
    },
    {
      id: 'g2-m1-l7-ex7',
      type: ExerciseType.SORTING,
      question: { en: 'Order from smallest to largest: 678, 876, 687, 768', vi: 'Sắp xếp từ nhỏ đến lớn: 678, 876, 687, 768' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      items: [
        { id: 'n1', content: '678' },
        { id: 'n2', content: '876' },
        { id: 'n3', content: '687' },
        { id: 'n4', content: '768' }
      ],
      correctOrder: ['n1', 'n3', 'n4', 'n2'],
      sortCriteria: { en: 'Smallest to Largest', vi: 'Nhỏ nhất đến lớn nhất' },
      explanation: { en: '678, 687, 768, 876!', vi: '678, 687, 768, 876!' }
    },
    {
      id: 'g2-m1-l7-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Review: Match concepts', vi: 'Ôn tập: Ghép khái niệm' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Place value' },
        { id: 'left2', content: 'Comparing' },
        { id: 'left3', content: 'Ordering' },
        { id: 'left4', content: 'Patterns' }
      ],
      rightItems: [
        { id: 'right1', content: 'Hundreds, tens, ones' },
        { id: 'right2', content: 'Using >, <, =' },
        { id: 'right3', content: 'Before, after, between' },
        { id: 'right4', content: 'Skip counting' }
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
      { en: 'You reviewed all concepts', vi: 'Bạn đã ôn tập tất cả khái niệm' },
      { en: 'Place value, comparing, ordering', vi: 'Giá trị vị trí, so sánh, sắp xếp' },
      { en: 'Ready for assessment!', vi: 'Sẵn sàng cho đánh giá!' }
    ],
    vocabularyReview: [
      { word: 'REVIEW', translation: 'Ôn tập', example: { en: 'REVIEW concepts', vi: 'ÔN TẬP khái niệm' } }
    ]
  }
};

// ============================================================================
// LESSON 8: Module Assessment
// ============================================================================

export const LESSON_G2_M1_L8_CPA: LessonContent = {
  lessonId: 'g2-m1-l8-cpa',
  introduction: {
    title: { en: 'Module Assessment', vi: 'Đánh giá module' },
    content: { en: 'Show what you learned!', vi: 'Cho thấy những gì bạn đã học!' }
  },
  exercises: [
    {
      id: 'g2-m1-l8-ex1',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 3 hundreds?', vi: '3 trăm bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 300,
      explanation: { en: '3 hundreds = 300!', vi: '3 trăm = 300!' }
    },
    {
      id: 'g2-m1-l8-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Write: 7 hundreds, 2 tens, 9 ones', vi: 'Viết: 7 trăm, 2 chục, 9 đơn vị' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 729,
      explanation: { en: '729!', vi: '729!' }
    },
    {
      id: 'g2-m1-l8-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which is greater: 456 or 465?', vi: 'Số nào lớn hơn: 456 hay 465?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '456', vi: '456' } },
        { id: 'b', content: { en: '465', vi: '465' } },
        { id: 'c', content: { en: 'Equal', vi: 'Bằng nhau' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '465 > 456!', vi: '465 > 456!' }
    },
    {
      id: 'g2-m1-l8-ex4',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What number comes after 899?', vi: 'Số nào đến sau 899?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 900,
      explanation: { en: '900 comes after 899!', vi: '900 đến sau 899!' }
    },
    {
      id: 'g2-m1-l8-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Pattern: 200, 300, 400, ___', vi: 'Quy luật: 200, 300, 400, ___' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 500,
      explanation: { en: '500! +100 pattern!', vi: '500! Quy luật +100!' }
    },
    {
      id: 'g2-m1-l8-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is the value of 5 in 567?', vi: 'Giá trị của 5 trong 567 là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 500,
      explanation: { en: '5 in hundreds place = 500!', vi: '5 ở hàng trăm = 500!' }
    },
    {
      id: 'g2-m1-l8-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A store sold 345 toys in January and 354 toys in February. In which month did they sell more toys?', vi: 'Một cửa hàng bán 345 đồ chơi trong tháng Một và 354 đồ chơi trong tháng Hai. Tháng nào họ bán nhiều đồ chơi hơn?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: 'January', vi: 'Tháng Một' } },
        { id: 'b', content: { en: 'February', vi: 'Tháng Hai' } },
        { id: 'c', content: { en: 'Same', vi: 'Bằng nhau' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'February! 354 > 345!', vi: 'Tháng Hai! 354 > 345!' }
    },
    {
      id: 'g2-m1-l8-ex8',
      type: ExerciseType.SORTING,
      question: { en: 'Final challenge: Order these numbers from smallest to largest', vi: 'Thử thách cuối: Sắp xếp các số từ nhỏ đến lớn' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      items: [
        { id: 'n1', content: '987' },
        { id: 'n2', content: '789' },
        { id: 'n3', content: '897' },
        { id: 'n4', content: '798' }
      ],
      correctOrder: ['n2', 'n4', 'n3', 'n1'],
      sortCriteria: { en: 'Smallest to Largest', vi: 'Nhỏ nhất đến lớn nhất' },
      explanation: { en: 'Perfect! 789, 798, 897, 987!', vi: 'Hoàn hảo! 789, 798, 897, 987!' }
    }
  ],
  summary: {
    title: { en: 'Module Complete! 🏆', vi: 'Hoàn thành module! 🏆' },
    keyPoints: [
      { en: 'You mastered numbers to 1000!', vi: 'Bạn đã thành thạo số đến 1000!' },
      { en: 'Place value, comparing, ordering', vi: 'Giá trị vị trí, so sánh, sắp xếp' },
      { en: 'Ready for Module 2!', vi: 'Sẵn sàng cho Module 2!' }
    ],
    vocabularyReview: [
      { word: 'MASTERY', translation: 'Thành thạo', example: { en: 'Achieved MASTERY', vi: 'Đạt được SỰ THÀNH THẠO' } },
      { word: 'COMPLETE', translation: 'Hoàn thành', example: { en: 'Module COMPLETE', vi: 'Module HOÀN THÀNH' } }
    ]
  }
};

// Export all lessons
export const grade2Module1CPALessons = [
  LESSON_G2_M1_L1_CPA,
  LESSON_G2_M1_L2_CPA,
  LESSON_G2_M1_L3_CPA,
  LESSON_G2_M1_L4_CPA,
  LESSON_G2_M1_L5_CPA,
  LESSON_G2_M1_L6_CPA,
  LESSON_G2_M1_L7_CPA,
  LESSON_G2_M1_L8_CPA
];
