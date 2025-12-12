/**
 * Grade 5 - Module 1: Advanced Multiplication and Division
 * CPA-Aligned Lessons with Visual Models
 * 
 * Module Structure: 8 Lessons
 * - Lesson 1: Multiplying Multi-Digit Numbers
 * - Lesson 2: Dividing Multi-Digit Numbers
 * - Lesson 3: Order of Operations (PEMDAS)
 * - Lesson 4: Expressions and Variables
 * - Lesson 5: Problem Solving with Operations
 * - Lesson 6: Patterns and Sequences
 * - Lesson 7: Mid-Module Review
 * - Lesson 8: Module Assessment
 */

import { 
  LessonContent, 
  ExerciseType, 
  DifficultyLevel
} from '../../types/exercise';

// ============================================================================
// LESSON 1: Multiplying Multi-Digit Numbers
// ============================================================================

export const LESSON_G5_M1_L1_CPA: LessonContent = {
  lessonId: 'g5-m1-l1-cpa',
  introduction: {
    title: { en: 'Multiplying Multi-Digit Numbers', vi: 'Nhân số nhiều chữ số' },
    content: { en: 'Let\'s master multi-digit multiplication!', vi: 'Hãy thành thạo phép nhân nhiều chữ số!' }
  },
  exercises: [
    {
      id: 'g5-m1-l1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at the area model: 23 × 15. Break it into (20+3) × (10+5). What is 20 × 10?', vi: 'Nhìn mô hình diện tích: 23 × 15. Chia thành (20+3) × (10+5). 20 × 10 là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '200', vi: '200' } },
        { id: 'b', content: { en: '100', vi: '100' } },
        { id: 'c', content: { en: '300', vi: '300' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '20 × 10 = 200!', vi: '20 × 10 = 200!' }
    },
    {
      id: 'g5-m1-l1-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Using the same area model, what is 3 × 5?', vi: 'Dùng cùng mô hình diện tích, 3 × 5 là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '8', vi: '8' } },
        { id: 'b', content: { en: '15', vi: '15' } },
        { id: 'c', content: { en: '35', vi: '35' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '3 × 5 = 15!', vi: '3 × 5 = 15!' }
    },
    {
      id: 'g5-m1-l1-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 34 × 12 using the standard algorithm', vi: 'Tính: 34 × 12 dùng thuật toán chuẩn' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '408', vi: '408' } },
        { id: 'b', content: { en: '368', vi: '368' } },
        { id: 'c', content: { en: '348', vi: '348' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '34 × 12 = 34 × 10 + 34 × 2 = 340 + 68 = 408!', vi: '34 × 12 = 34 × 10 + 34 × 2 = 340 + 68 = 408!' }
    },
    {
      id: 'g5-m1-l1-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match multiplication problems with their products', vi: 'Ghép phép nhân với tích' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'prod1', content: '456' },
        { id: 'prod2', content: '720' },
        { id: 'prod3', content: '1,200' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '24 × 19', vi: '24 × 19' }, correctItemIds: ['prod1'] },
        { id: 'zone2', label: { en: '36 × 20', vi: '36 × 20' }, correctItemIds: ['prod2'] },
        { id: 'zone3', label: { en: '48 × 25', vi: '48 × 25' }, correctItemIds: ['prod3'] }
      ],
      explanation: { en: 'Perfect multiplication!', vi: 'Nhân hoàn hảo!' }
    },
    {
      id: 'g5-m1-l1-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What is 125 × 16?', vi: '125 × 16 là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '1,800', vi: '1.800' } },
        { id: 'b', content: { en: '2,000', vi: '2.000' } },
        { id: 'c', content: { en: '2,200', vi: '2.200' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '125 × 16 = 125 × 8 × 2 = 1,000 × 2 = 2,000!', vi: '125 × 16 = 125 × 8 × 2 = 1.000 × 2 = 2.000!' }
    },
    {
      id: 'g5-m1-l1-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 237 × 45', vi: 'Tính: 237 × 45' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '10,665', vi: '10.665' } },
        { id: 'b', content: { en: '9,480', vi: '9.480' } },
        { id: 'c', content: { en: '11,850', vi: '11.850' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '237 × 45 = 237 × 40 + 237 × 5 = 9,480 + 1,185 = 10,665!', vi: '237 × 45 = 237 × 40 + 237 × 5 = 9.480 + 1.185 = 10.665!' }
    },
    {
      id: 'g5-m1-l1-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A factory produces 156 toys per hour. How many toys in 24 hours?', vi: 'Một nhà máy sản xuất 156 đồ chơi mỗi giờ. Bao nhiêu đồ chơi trong 24 giờ?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '3,744 toys', vi: '3.744 đồ chơi' } },
        { id: 'b', content: { en: '3,120 toys', vi: '3.120 đồ chơi' } },
        { id: 'c', content: { en: '4,368 toys', vi: '4.368 đồ chơi' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '156 × 24 = 3,744 toys!', vi: '156 × 24 = 3.744 đồ chơi!' }
    },
    {
      id: 'g5-m1-l1-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match multiplication strategies with examples', vi: 'Ghép chiến lược nhân với ví dụ' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Area model' },
        { id: 'left2', content: 'Partial products' },
        { id: 'left3', content: 'Standard algorithm' },
        { id: 'left4', content: 'Mental math' }
      ],
      rightItems: [
        { id: 'right1', content: 'Break into rectangles' },
        { id: 'right2', content: 'Add parts separately' },
        { id: 'right3', content: 'Multiply column by column' },
        { id: 'right4', content: 'Use number properties' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You know multiplication strategies!', vi: 'Xuất sắc! Bạn biết các chiến lược nhân!' }
    }
  ],
  summary: {
    title: { en: 'Great Start! ✖️', vi: 'Khởi đầu tuyệt vời! ✖️' },
    keyPoints: [
      { en: 'Use area models to visualize', vi: 'Dùng mô hình diện tích để hình dung' },
      { en: 'Break into partial products', vi: 'Chia thành tích riêng phần' },
      { en: 'Master the standard algorithm!', vi: 'Thành thạo thuật toán chuẩn!' }
    ],
    vocabularyReview: [
      { word: 'PRODUCT', translation: 'Tích', example: { en: 'The PRODUCT of 23 × 15', vi: 'TÍCH của 23 × 15' } },
      { word: 'PARTIAL PRODUCTS', translation: 'Tích riêng phần', example: { en: 'Add PARTIAL PRODUCTS', vi: 'Cộng TÍCH RIÊNG PHẦN' } },
      { word: 'ALGORITHM', translation: 'Thuật toán', example: { en: 'Standard ALGORITHM', vi: 'THUẬT TOÁN chuẩn' } }
    ]
  }
};

// ============================================================================
// LESSON 2: Dividing Multi-Digit Numbers
// ============================================================================

export const LESSON_G5_M1_L2_CPA: LessonContent = {
  lessonId: 'g5-m1-l2-cpa',
  introduction: {
    title: { en: 'Dividing Multi-Digit Numbers', vi: 'Chia số nhiều chữ số' },
    content: { en: 'Let\'s master long division!', vi: 'Hãy thành thạo phép chia dài!' }
  },
  exercises: [
    {
      id: 'g5-m1-l2-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at 144 ÷ 12. How many groups of 12 are in 144?', vi: 'Nhìn 144 ÷ 12. Có bao nhiêu nhóm 12 trong 144?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '10 groups', vi: '10 nhóm' } },
        { id: 'b', content: { en: '12 groups', vi: '12 nhóm' } },
        { id: 'c', content: { en: '14 groups', vi: '14 nhóm' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '144 ÷ 12 = 12 groups!', vi: '144 ÷ 12 = 12 nhóm!' }
    },
    {
      id: 'g5-m1-l2-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What is 156 ÷ 13?', vi: '156 ÷ 13 là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '11', vi: '11' } },
        { id: 'b', content: { en: '12', vi: '12' } },
        { id: 'c', content: { en: '13', vi: '13' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '156 ÷ 13 = 12!', vi: '156 ÷ 13 = 12!' }
    },
    {
      id: 'g5-m1-l2-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 456 ÷ 24', vi: 'Tính: 456 ÷ 24' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '18', vi: '18' } },
        { id: 'b', content: { en: '19', vi: '19' } },
        { id: 'c', content: { en: '20', vi: '20' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '456 ÷ 24 = 19!', vi: '456 ÷ 24 = 19!' }
    },
    {
      id: 'g5-m1-l2-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match division problems with quotients', vi: 'Ghép phép chia với thương' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'quot1', content: '15' },
        { id: 'quot2', content: '18' },
        { id: 'quot3', content: '24' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '225 ÷ 15', vi: '225 ÷ 15' }, correctItemIds: ['quot1'] },
        { id: 'zone2', label: { en: '324 ÷ 18', vi: '324 ÷ 18' }, correctItemIds: ['quot2'] },
        { id: 'zone3', label: { en: '576 ÷ 24', vi: '576 ÷ 24' }, correctItemIds: ['quot3'] }
      ],
      explanation: { en: 'Perfect division!', vi: 'Chia hoàn hảo!' }
    },
    {
      id: 'g5-m1-l2-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What is 1,248 ÷ 32?', vi: '1.248 ÷ 32 là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '36', vi: '36' } },
        { id: 'b', content: { en: '38', vi: '38' } },
        { id: 'c', content: { en: '39', vi: '39' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: '1,248 ÷ 32 = 39!', vi: '1.248 ÷ 32 = 39!' }
    },
    {
      id: 'g5-m1-l2-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 2,835 ÷ 45', vi: 'Tính: 2.835 ÷ 45' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '61', vi: '61' } },
        { id: 'b', content: { en: '63', vi: '63' } },
        { id: 'c', content: { en: '65', vi: '65' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '2,835 ÷ 45 = 63!', vi: '2.835 ÷ 45 = 63!' }
    },
    {
      id: 'g5-m1-l2-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A school has 1,440 students divided equally into 36 classes. How many students per class?', vi: 'Một trường có 1.440 học sinh chia đều vào 36 lớp. Bao nhiêu học sinh mỗi lớp?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '38 students', vi: '38 học sinh' } },
        { id: 'b', content: { en: '40 students', vi: '40 học sinh' } },
        { id: 'c', content: { en: '42 students', vi: '42 học sinh' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '1,440 ÷ 36 = 40 students per class!', vi: '1.440 ÷ 36 = 40 học sinh mỗi lớp!' }
    },
    {
      id: 'g5-m1-l2-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match division concepts with descriptions', vi: 'Ghép khái niệm chia với mô tả' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Dividend' },
        { id: 'left2', content: 'Divisor' },
        { id: 'left3', content: 'Quotient' },
        { id: 'left4', content: 'Remainder' }
      ],
      rightItems: [
        { id: 'right1', content: 'Number being divided' },
        { id: 'right2', content: 'Number dividing by' },
        { id: 'right3', content: 'Answer to division' },
        { id: 'right4', content: 'Amount left over' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You know division terms!', vi: 'Xuất sắc! Bạn biết các thuật ngữ chia!' }
    }
  ],
  summary: {
    title: { en: 'Well Done! ➗', vi: 'Làm tốt lắm! ➗' },
    keyPoints: [
      { en: 'Use long division algorithm', vi: 'Dùng thuật toán chia dài' },
      { en: 'Estimate to check answers', vi: 'Ước lượng để kiểm tra đáp án' },
      { en: 'Practice makes perfect!', vi: 'Luyện tập tạo nên hoàn hảo!' }
    ],
    vocabularyReview: [
      { word: 'QUOTIENT', translation: 'Thương', example: { en: 'The QUOTIENT of 144 ÷ 12', vi: 'THƯƠNG của 144 ÷ 12' } },
      { word: 'DIVIDEND', translation: 'Số bị chia', example: { en: 'DIVIDEND is divided', vi: 'SỐ BỊ CHIA được chia' } },
      { word: 'DIVISOR', translation: 'Số chia', example: { en: 'DIVISOR divides', vi: 'SỐ CHIA thực hiện chia' } }
    ]
  }
};

// ============================================================================
// LESSON 3: Order of Operations (PEMDAS)
// ============================================================================

export const LESSON_G5_M1_L3_CPA: LessonContent = {
  lessonId: 'g5-m1-l3-cpa',
  introduction: {
    title: { en: 'Order of Operations (PEMDAS)', vi: 'Thứ tự phép tính (PEMDAS)' },
    content: { en: 'Let\'s learn the correct order!', vi: 'Hãy học thứ tự đúng!' }
  },
  exercises: [
    {
      id: 'g5-m1-l3-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at: 5 + 3 × 2. Which operation do you do first?', vi: 'Nhìn: 5 + 3 × 2. Phép tính nào làm trước?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'Addition (5 + 3)', vi: 'Cộng (5 + 3)' } },
        { id: 'b', content: { en: 'Multiplication (3 × 2)', vi: 'Nhân (3 × 2)' } },
        { id: 'c', content: { en: 'Either one', vi: 'Cái nào cũng được' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Multiplication before addition! 3 × 2 = 6, then 5 + 6 = 11!', vi: 'Nhân trước cộng! 3 × 2 = 6, rồi 5 + 6 = 11!' }
    },
    {
      id: 'g5-m1-l3-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'PEMDAS stands for what order?', vi: 'PEMDAS là viết tắt của thứ tự gì?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'Parentheses, Exponents, Multiply/Divide, Add/Subtract', vi: 'Ngoặc, Lũy thừa, Nhân/Chia, Cộng/Trừ' } },
        { id: 'b', content: { en: 'Plus, Equals, Minus, Divide, Add, Subtract', vi: 'Cộng, Bằng, Trừ, Chia, Cộng, Trừ' } },
        { id: 'c', content: { en: 'Please Excuse My Dear Aunt Sally', vi: 'Xin lỗi dì Sally thân yêu' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'PEMDAS: Parentheses, Exponents, Multiply/Divide, Add/Subtract!', vi: 'PEMDAS: Ngoặc, Lũy thừa, Nhân/Chia, Cộng/Trừ!' }
    },
    {
      id: 'g5-m1-l3-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: (8 + 2) × 5', vi: 'Tính: (8 + 2) × 5' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '18', vi: '18' } },
        { id: 'b', content: { en: '50', vi: '50' } },
        { id: 'c', content: { en: '42', vi: '42' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Parentheses first: (8 + 2) = 10, then 10 × 5 = 50!', vi: 'Ngoặc trước: (8 + 2) = 10, rồi 10 × 5 = 50!' }
    },
    {
      id: 'g5-m1-l3-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match expressions with correct answers', vi: 'Ghép biểu thức với đáp án đúng' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'ans1', content: '14' },
        { id: 'ans2', content: '20' },
        { id: 'ans3', content: '11' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '12 ÷ 3 + 10', vi: '12 ÷ 3 + 10' }, correctItemIds: ['ans1'] },
        { id: 'zone2', label: { en: '4 × (2 + 3)', vi: '4 × (2 + 3)' }, correctItemIds: ['ans2'] },
        { id: 'zone3', label: { en: '5 + 3 × 2', vi: '5 + 3 × 2' }, correctItemIds: ['ans3'] }
      ],
      explanation: { en: 'Perfect! You know PEMDAS!', vi: 'Hoàn hảo! Bạn biết PEMDAS!' }
    },
    {
      id: 'g5-m1-l3-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 18 - 6 ÷ 2', vi: 'Tính: 18 - 6 ÷ 2' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '6', vi: '6' } },
        { id: 'b', content: { en: '15', vi: '15' } },
        { id: 'c', content: { en: '12', vi: '12' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Division first: 6 ÷ 2 = 3, then 18 - 3 = 15!', vi: 'Chia trước: 6 ÷ 2 = 3, rồi 18 - 3 = 15!' }
    },
    {
      id: 'g5-m1-l3-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 24 ÷ (4 + 2) × 3', vi: 'Tính: 24 ÷ (4 + 2) × 3' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '12', vi: '12' } },
        { id: 'b', content: { en: '18', vi: '18' } },
        { id: 'c', content: { en: '4', vi: '4' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Parentheses: (4 + 2) = 6, then 24 ÷ 6 = 4, then 4 × 3 = 12!', vi: 'Ngoặc: (4 + 2) = 6, rồi 24 ÷ 6 = 4, rồi 4 × 3 = 12!' }
    },
    {
      id: 'g5-m1-l3-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A student calculates: 10 + 5 × 2 = 30. What mistake did they make?', vi: 'Một học sinh tính: 10 + 5 × 2 = 30. Họ đã sai ở đâu?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: 'Added before multiplying (should be 20)', vi: 'Cộng trước khi nhân (phải là 20)' } },
        { id: 'b', content: { en: 'Multiplied wrong', vi: 'Nhân sai' } },
        { id: 'c', content: { en: 'No mistake', vi: 'Không sai' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Must multiply first! 5 × 2 = 10, then 10 + 10 = 20!', vi: 'Phải nhân trước! 5 × 2 = 10, rồi 10 + 10 = 20!' }
    },
    {
      id: 'g5-m1-l3-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match PEMDAS steps with operations', vi: 'Ghép bước PEMDAS với phép tính' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Step 1' },
        { id: 'left2', content: 'Step 2' },
        { id: 'left3', content: 'Step 3' },
        { id: 'left4', content: 'Step 4' }
      ],
      rightItems: [
        { id: 'right1', content: 'Parentheses' },
        { id: 'right2', content: 'Exponents' },
        { id: 'right3', content: 'Multiply/Divide (left to right)' },
        { id: 'right4', content: 'Add/Subtract (left to right)' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered PEMDAS!', vi: 'Xuất sắc! Bạn đã thành thạo PEMDAS!' }
    }
  ],
  summary: {
    title: { en: 'Outstanding! 🔢', vi: 'Xuất sắc! 🔢' },
    keyPoints: [
      { en: 'P: Parentheses first', vi: 'P: Ngoặc trước' },
      { en: 'E: Exponents second', vi: 'E: Lũy thừa thứ hai' },
      { en: 'MD: Multiply/Divide, AS: Add/Subtract!', vi: 'MD: Nhân/Chia, AS: Cộng/Trừ!' }
    ],
    vocabularyReview: [
      { word: 'PEMDAS', translation: 'Thứ tự phép tính', example: { en: 'Follow PEMDAS order', vi: 'Theo thứ tự PEMDAS' } },
      { word: 'PARENTHESES', translation: 'Ngoặc đơn', example: { en: 'PARENTHESES first', vi: 'NGOẶC ĐƠN trước' } },
      { word: 'EXPRESSION', translation: 'Biểu thức', example: { en: 'Evaluate EXPRESSION', vi: 'Tính giá trị BIỂU THỨC' } }
    ]
  }
};

// ============================================================================
// LESSON 4: Expressions and Variables
// ============================================================================

export const LESSON_G5_M1_L4_CPA: LessonContent = {
  lessonId: 'g5-m1-l4-cpa',
  introduction: {
    title: { en: 'Expressions and Variables', vi: 'Biểu thức và biến số' },
    content: { en: 'Let\'s explore algebraic thinking!', vi: 'Hãy khám phá tư duy đại số!' }
  },
  exercises: [
    {
      id: 'g5-m1-l4-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at: n + 5. If n = 7, what is the value?', vi: 'Nhìn: n + 5. Nếu n = 7, giá trị là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '12', vi: '12' } },
        { id: 'b', content: { en: '10', vi: '10' } },
        { id: 'c', content: { en: '35', vi: '35' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'n + 5 = 7 + 5 = 12!', vi: 'n + 5 = 7 + 5 = 12!' }
    },
    {
      id: 'g5-m1-l4-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A variable is a letter that represents a number. True or false?', vi: 'Biến số là chữ cái đại diện cho một số. Đúng hay sai?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'True', vi: 'Đúng' } },
        { id: 'b', content: { en: 'False', vi: 'Sai' } },
        { id: 'c', content: { en: 'Sometimes', vi: 'Đôi khi' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'True! A variable represents a number!', vi: 'Đúng! Biến số đại diện cho một số!' }
    },
    {
      id: 'g5-m1-l4-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Evaluate: 3x when x = 8', vi: 'Tính: 3x khi x = 8' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '11', vi: '11' } },
        { id: 'b', content: { en: '24', vi: '24' } },
        { id: 'c', content: { en: '38', vi: '38' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '3x = 3 × 8 = 24!', vi: '3x = 3 × 8 = 24!' }
    },
    {
      id: 'g5-m1-l4-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match expressions with their values when x = 5', vi: 'Ghép biểu thức với giá trị khi x = 5' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'val1', content: '9' },
        { id: 'val2', content: '15' },
        { id: 'val3', content: '25' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'x + 4', vi: 'x + 4' }, correctItemIds: ['val1'] },
        { id: 'zone2', label: { en: '3x', vi: '3x' }, correctItemIds: ['val2'] },
        { id: 'zone3', label: { en: 'x × x', vi: 'x × x' }, correctItemIds: ['val3'] }
      ],
      explanation: { en: 'Perfect! You can evaluate expressions!', vi: 'Hoàn hảo! Bạn có thể tính biểu thức!' }
    },
    {
      id: 'g5-m1-l4-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Evaluate: 2y + 7 when y = 6', vi: 'Tính: 2y + 7 khi y = 6' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '15', vi: '15' } },
        { id: 'b', content: { en: '19', vi: '19' } },
        { id: 'c', content: { en: '20', vi: '20' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '2y + 7 = 2 × 6 + 7 = 12 + 7 = 19!', vi: '2y + 7 = 2 × 6 + 7 = 12 + 7 = 19!' }
    },
    {
      id: 'g5-m1-l4-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Write an expression: "5 more than a number n"', vi: 'Viết biểu thức: "5 nhiều hơn số n"' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'n + 5', vi: 'n + 5' } },
        { id: 'b', content: { en: '5 - n', vi: '5 - n' } },
        { id: 'c', content: { en: '5n', vi: '5n' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '"5 more than n" means n + 5!', vi: '"5 nhiều hơn n" nghĩa là n + 5!' }
    },
    {
      id: 'g5-m1-l4-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A book costs $12. Write an expression for the cost of n books.', vi: 'Một cuốn sách giá $12. Viết biểu thức cho giá của n cuốn sách.' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '12 + n', vi: '12 + n' } },
        { id: 'b', content: { en: '12n', vi: '12n' } },
        { id: 'c', content: { en: 'n ÷ 12', vi: 'n ÷ 12' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Cost of n books = 12 × n = 12n!', vi: 'Giá n cuốn sách = 12 × n = 12n!' }
    },
    {
      id: 'g5-m1-l4-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match word phrases with expressions', vi: 'Ghép cụm từ với biểu thức' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'x increased by 8' },
        { id: 'left2', content: 'The product of 4 and y' },
        { id: 'left3', content: 'z divided by 3' },
        { id: 'left4', content: '10 less than m' }
      ],
      rightItems: [
        { id: 'right1', content: 'x + 8' },
        { id: 'right2', content: '4y' },
        { id: 'right3', content: 'z ÷ 3' },
        { id: 'right4', content: 'm - 10' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You can write expressions!', vi: 'Xuất sắc! Bạn có thể viết biểu thức!' }
    }
  ],
  summary: {
    title: { en: 'Great Work! 📝', vi: 'Làm việc tuyệt vời! 📝' },
    keyPoints: [
      { en: 'Variables represent unknown numbers', vi: 'Biến số đại diện cho số chưa biết' },
      { en: 'Substitute values to evaluate', vi: 'Thay giá trị để tính' },
      { en: 'Write expressions from words!', vi: 'Viết biểu thức từ lời!' }
    ],
    vocabularyReview: [
      { word: 'VARIABLE', translation: 'Biến số', example: { en: 'VARIABLE represents a number', vi: 'BIẾN SỐ đại diện cho số' } },
      { word: 'EXPRESSION', translation: 'Biểu thức', example: { en: 'Evaluate EXPRESSION', vi: 'Tính giá trị BIỂU THỨC' } },
      { word: 'EVALUATE', translation: 'Tính giá trị', example: { en: 'EVALUATE when x = 5', vi: 'TÍNH GIÁ TRỊ khi x = 5' } }
    ]
  }
};

// ============================================================================
// LESSON 5: Problem Solving with Operations
// ============================================================================

export const LESSON_G5_M1_L5_CPA: LessonContent = {
  lessonId: 'g5-m1-l5-cpa',
  introduction: {
    title: { en: 'Problem Solving with Operations', vi: 'Giải toán với các phép tính' },
    content: { en: 'Let\'s solve real-world problems!', vi: 'Hãy giải các bài toán thực tế!' }
  },
  exercises: [
    {
      id: 'g5-m1-l5-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at: A store has 12 boxes with 24 apples each. How many apples total?', vi: 'Nhìn: Một cửa hàng có 12 hộp, mỗi hộp 24 táo. Tổng cộng bao nhiêu táo?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '36 apples', vi: '36 táo' } },
        { id: 'b', content: { en: '288 apples', vi: '288 táo' } },
        { id: 'c', content: { en: '240 apples', vi: '240 táo' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '12 × 24 = 288 apples!', vi: '12 × 24 = 288 táo!' }
    },
    {
      id: 'g5-m1-l5-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A ribbon is 360 cm long. Cut into 15 equal pieces. How long is each piece?', vi: 'Một dải ruy băng dài 360 cm. Cắt thành 15 phần bằng nhau. Mỗi phần dài bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '20 cm', vi: '20 cm' } },
        { id: 'b', content: { en: '24 cm', vi: '24 cm' } },
        { id: 'c', content: { en: '30 cm', vi: '30 cm' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '360 ÷ 15 = 24 cm each!', vi: '360 ÷ 15 = 24 cm mỗi phần!' }
    },
    {
      id: 'g5-m1-l5-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A school bought 45 calculators at $18 each. What is the total cost?', vi: 'Một trường mua 45 máy tính với giá $18 mỗi cái. Tổng chi phí là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '$720', vi: '$720' } },
        { id: 'b', content: { en: '$810', vi: '$810' } },
        { id: 'c', content: { en: '$900', vi: '$900' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '45 × $18 = $810!', vi: '45 × $18 = $810!' }
    },
    {
      id: 'g5-m1-l5-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match word problems with operations needed', vi: 'Ghép bài toán với phép tính cần dùng' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'op1', content: 'Multiplication' },
        { id: 'op2', content: 'Division' },
        { id: 'op3', content: 'Addition then Multiplication' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '15 bags with 8 items each', vi: '15 túi, mỗi túi 8 món' }, correctItemIds: ['op1'] },
        { id: 'zone2', label: { en: '144 students in 12 groups', vi: '144 học sinh chia 12 nhóm' }, correctItemIds: ['op2'] },
        { id: 'zone3', label: { en: '5 boxes of 10, then triple', vi: '5 hộp 10 món, rồi gấp 3' }, correctItemIds: ['op3'] }
      ],
      explanation: { en: 'Perfect! You identify operations!', vi: 'Hoàn hảo! Bạn nhận biết phép tính!' }
    },
    {
      id: 'g5-m1-l5-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A farmer harvests 1,680 kg of rice. Packs into 35 kg bags. How many bags?', vi: 'Một nông dân thu hoạch 1.680 kg gạo. Đóng vào túi 35 kg. Bao nhiêu túi?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '46 bags', vi: '46 túi' } },
        { id: 'b', content: { en: '48 bags', vi: '48 túi' } },
        { id: 'c', content: { en: '50 bags', vi: '50 túi' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '1,680 ÷ 35 = 48 bags!', vi: '1.680 ÷ 35 = 48 túi!' }
    },
    {
      id: 'g5-m1-l5-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A bakery makes 156 cookies per hour for 8 hours. How many cookies total?', vi: 'Một tiệm bánh làm 156 bánh quy mỗi giờ trong 8 giờ. Tổng cộng bao nhiêu bánh?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '1,248 cookies', vi: '1.248 bánh' } },
        { id: 'b', content: { en: '1,168 cookies', vi: '1.168 bánh' } },
        { id: 'c', content: { en: '1,328 cookies', vi: '1.328 bánh' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '156 × 8 = 1,248 cookies!', vi: '156 × 8 = 1.248 bánh!' }
    },
    {
      id: 'g5-m1-l5-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A company has $12,600 to divide equally among 42 employees. How much does each get?', vi: 'Một công ty có $12.600 chia đều cho 42 nhân viên. Mỗi người nhận bao nhiêu?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '$280', vi: '$280' } },
        { id: 'b', content: { en: '$300', vi: '$300' } },
        { id: 'c', content: { en: '$320', vi: '$320' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '$12,600 ÷ 42 = $300 each!', vi: '$12.600 ÷ 42 = $300 mỗi người!' }
    },
    {
      id: 'g5-m1-l5-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match multi-step problems with solutions', vi: 'Ghép bài toán nhiều bước với lời giải' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '15 boxes × 12 items, then ÷ 6' },
        { id: 'left2', content: '240 ÷ 8, then × 5' },
        { id: 'left3', content: '(20 + 10) × 4' },
        { id: 'left4', content: '100 - 25, then × 3' }
      ],
      rightItems: [
        { id: 'right1', content: '30' },
        { id: 'right2', content: '150' },
        { id: 'right3', content: '120' },
        { id: 'right4', content: '225' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You solve multi-step problems!', vi: 'Xuất sắc! Bạn giải bài toán nhiều bước!' }
    }
  ],
  summary: {
    title: { en: 'Fantastic! 🎯', vi: 'Tuyệt vời! 🎯' },
    keyPoints: [
      { en: 'Read problems carefully', vi: 'Đọc đề cẩn thận' },
      { en: 'Identify operations needed', vi: 'Nhận biết phép tính cần dùng' },
      { en: 'Solve step by step!', vi: 'Giải từng bước!' }
    ],
    vocabularyReview: [
      { word: 'MULTI-STEP', translation: 'Nhiều bước', example: { en: 'MULTI-STEP problem', vi: 'Bài toán NHIỀU BƯỚC' } },
      { word: 'STRATEGY', translation: 'Chiến lược', example: { en: 'Problem-solving STRATEGY', vi: 'CHIẾN LƯỢC giải toán' } },
      { word: 'SOLUTION', translation: 'Lời giải', example: { en: 'Find the SOLUTION', vi: 'Tìm LỜI GIẢI' } }
    ]
  }
};

// ============================================================================
// LESSON 6: Patterns and Sequences
// ============================================================================

export const LESSON_G5_M1_L6_CPA: LessonContent = {
  lessonId: 'g5-m1-l6-cpa',
  introduction: {
    title: { en: 'Patterns and Sequences', vi: 'Quy luật và dãy số' },
    content: { en: 'Let\'s discover number patterns!', vi: 'Hãy khám phá quy luật số!' }
  },
  exercises: [
    {
      id: 'g5-m1-l6-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at the pattern: 5, 10, 15, 20, ___. What comes next?', vi: 'Nhìn quy luật: 5, 10, 15, 20, ___. Số tiếp theo là gì?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '22', vi: '22' } },
        { id: 'b', content: { en: '25', vi: '25' } },
        { id: 'c', content: { en: '30', vi: '30' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Add 5 each time: 20 + 5 = 25!', vi: 'Cộng 5 mỗi lần: 20 + 5 = 25!' }
    },
    {
      id: 'g5-m1-l6-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Pattern: 3, 6, 12, 24, ___. What is the rule?', vi: 'Quy luật: 3, 6, 12, 24, ___. Quy tắc là gì?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'Add 3', vi: 'Cộng 3' } },
        { id: 'b', content: { en: 'Multiply by 2', vi: 'Nhân 2' } },
        { id: 'c', content: { en: 'Add 6', vi: 'Cộng 6' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Each number is multiplied by 2!', vi: 'Mỗi số được nhân với 2!' }
    },
    {
      id: 'g5-m1-l6-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Pattern: 100, 90, 80, 70, ___. What comes next?', vi: 'Quy luật: 100, 90, 80, 70, ___. Số tiếp theo là gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '65', vi: '65' } },
        { id: 'b', content: { en: '60', vi: '60' } },
        { id: 'c', content: { en: '50', vi: '50' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Subtract 10 each time: 70 - 10 = 60!', vi: 'Trừ 10 mỗi lần: 70 - 10 = 60!' }
    },
    {
      id: 'g5-m1-l6-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match patterns with their rules', vi: 'Ghép quy luật với quy tắc' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'rule1', content: 'Add 7' },
        { id: 'rule2', content: 'Multiply by 3' },
        { id: 'rule3', content: 'Subtract 5' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '2, 9, 16, 23', vi: '2, 9, 16, 23' }, correctItemIds: ['rule1'] },
        { id: 'zone2', label: { en: '2, 6, 18, 54', vi: '2, 6, 18, 54' }, correctItemIds: ['rule2'] },
        { id: 'zone3', label: { en: '50, 45, 40, 35', vi: '50, 45, 40, 35' }, correctItemIds: ['rule3'] }
      ],
      explanation: { en: 'Perfect! You found the rules!', vi: 'Hoàn hảo! Bạn tìm ra quy tắc!' }
    },
    {
      id: 'g5-m1-l6-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Pattern: 1, 4, 9, 16, 25, ___. What comes next?', vi: 'Quy luật: 1, 4, 9, 16, 25, ___. Số tiếp theo là gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '30', vi: '30' } },
        { id: 'b', content: { en: '35', vi: '35' } },
        { id: 'c', content: { en: '36', vi: '36' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: 'Square numbers: 1², 2², 3², 4², 5², 6² = 36!', vi: 'Số chính phương: 1², 2², 3², 4², 5², 6² = 36!' }
    },
    {
      id: 'g5-m1-l6-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Pattern: 2, 5, 11, 23, ___. What is the rule?', vi: 'Quy luật: 2, 5, 11, 23, ___. Quy tắc là gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Multiply by 2, then add 1', vi: 'Nhân 2, rồi cộng 1' } },
        { id: 'b', content: { en: 'Add 3', vi: 'Cộng 3' } },
        { id: 'c', content: { en: 'Multiply by 3', vi: 'Nhân 3' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '2×2+1=5, 5×2+1=11, 11×2+1=23, 23×2+1=47!', vi: '2×2+1=5, 5×2+1=11, 11×2+1=23, 23×2+1=47!' }
    },
    {
      id: 'g5-m1-l6-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A sequence starts at 5 and adds 8 each time. What is the 5th term?', vi: 'Một dãy số bắt đầu từ 5 và cộng 8 mỗi lần. Số hạng thứ 5 là gì?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '37', vi: '37' } },
        { id: 'b', content: { en: '40', vi: '40' } },
        { id: 'c', content: { en: '45', vi: '45' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '5, 13, 21, 29, 37. The 5th term is 37!', vi: '5, 13, 21, 29, 37. Số hạng thứ 5 là 37!' }
    },
    {
      id: 'g5-m1-l6-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match sequences with their types', vi: 'Ghép dãy số với loại của chúng' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '2, 4, 6, 8, 10' },
        { id: 'left2', content: '1, 1, 2, 3, 5, 8' },
        { id: 'left3', content: '1, 4, 9, 16, 25' },
        { id: 'left4', content: '5, 10, 20, 40, 80' }
      ],
      rightItems: [
        { id: 'right1', content: 'Even numbers' },
        { id: 'right2', content: 'Fibonacci sequence' },
        { id: 'right3', content: 'Square numbers' },
        { id: 'right4', content: 'Doubling pattern' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You recognize pattern types!', vi: 'Xuất sắc! Bạn nhận biết loại quy luật!' }
    }
  ],
  summary: {
    title: { en: 'Amazing! 🔢', vi: 'Tuyệt vời! 🔢' },
    keyPoints: [
      { en: 'Look for the rule in patterns', vi: 'Tìm quy tắc trong quy luật' },
      { en: 'Patterns can add, subtract, multiply, or divide', vi: 'Quy luật có thể cộng, trừ, nhân hoặc chia' },
      { en: 'Use the rule to find next terms!', vi: 'Dùng quy tắc để tìm số hạng tiếp theo!' }
    ],
    vocabularyReview: [
      { word: 'PATTERN', translation: 'Quy luật', example: { en: 'Number PATTERN', vi: 'QUY LUẬT số' } },
      { word: 'SEQUENCE', translation: 'Dãy số', example: { en: 'SEQUENCE of numbers', vi: 'DÃY SỐ' } },
      { word: 'TERM', translation: 'Số hạng', example: { en: 'Next TERM in sequence', vi: 'SỐ HẠNG tiếp theo trong dãy' } }
    ]
  }
};

// ============================================================================
// LESSON 7: Mid-Module Review
// ============================================================================

export const LESSON_G5_M1_L7_CPA: LessonContent = {
  lessonId: 'g5-m1-l7-cpa',
  introduction: {
    title: { en: 'Mid-Module Review', vi: 'Ôn tập giữa module' },
    content: { en: 'Let\'s review all operations!', vi: 'Hãy ôn tập tất cả phép tính!' }
  },
  exercises: [
    {
      id: 'g5-m1-l7-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: 45 × 23 = ?', vi: 'Ôn tập: 45 × 23 = ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '1,035', vi: '1.035' } },
        { id: 'b', content: { en: '1,125', vi: '1.125' } },
        { id: 'c', content: { en: '945', vi: '945' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '45 × 23 = 1,035!', vi: '45 × 23 = 1.035!' }
    },
    {
      id: 'g5-m1-l7-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: 672 ÷ 24 = ?', vi: 'Ôn tập: 672 ÷ 24 = ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '26', vi: '26' } },
        { id: 'b', content: { en: '28', vi: '28' } },
        { id: 'c', content: { en: '30', vi: '30' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '672 ÷ 24 = 28!', vi: '672 ÷ 24 = 28!' }
    },
    {
      id: 'g5-m1-l7-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: 8 + 4 × 3 = ?', vi: 'Ôn tập: 8 + 4 × 3 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '36', vi: '36' } },
        { id: 'b', content: { en: '20', vi: '20' } },
        { id: 'c', content: { en: '15', vi: '15' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Multiply first: 4 × 3 = 12, then 8 + 12 = 20!', vi: 'Nhân trước: 4 × 3 = 12, rồi 8 + 12 = 20!' }
    },
    {
      id: 'g5-m1-l7-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Review: Match expressions with values when x = 6', vi: 'Ôn tập: Ghép biểu thức với giá trị khi x = 6' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'val1', content: '11' },
        { id: 'val2', content: '18' },
        { id: 'val3', content: '36' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'x + 5', vi: 'x + 5' }, correctItemIds: ['val1'] },
        { id: 'zone2', label: { en: '3x', vi: '3x' }, correctItemIds: ['val2'] },
        { id: 'zone3', label: { en: 'x × x', vi: 'x × x' }, correctItemIds: ['val3'] }
      ],
      explanation: { en: 'Great review!', vi: 'Ôn tập tuyệt vời!' }
    },
    {
      id: 'g5-m1-l7-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: A store has 36 boxes with 48 items each. Total items?', vi: 'Ôn tập: Một cửa hàng có 36 hộp, mỗi hộp 48 món. Tổng số món?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '1,628 items', vi: '1.628 món' } },
        { id: 'b', content: { en: '1,728 items', vi: '1.728 món' } },
        { id: 'c', content: { en: '1,828 items', vi: '1.828 món' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '36 × 48 = 1,728 items!', vi: '36 × 48 = 1.728 món!' }
    },
    {
      id: 'g5-m1-l7-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: Pattern 7, 14, 28, 56, ___. Next number?', vi: 'Ôn tập: Quy luật 7, 14, 28, 56, ___. Số tiếp theo?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '84', vi: '84' } },
        { id: 'b', content: { en: '112', vi: '112' } },
        { id: 'c', content: { en: '128', vi: '128' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Multiply by 2: 56 × 2 = 112!', vi: 'Nhân 2: 56 × 2 = 112!' }
    },
    {
      id: 'g5-m1-l7-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: (15 + 5) × 6 - 10 = ?', vi: 'Ôn tập: (15 + 5) × 6 - 10 = ?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '100', vi: '100' } },
        { id: 'b', content: { en: '110', vi: '110' } },
        { id: 'c', content: { en: '120', vi: '120' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '(15 + 5) = 20, 20 × 6 = 120, 120 - 10 = 110!', vi: '(15 + 5) = 20, 20 × 6 = 120, 120 - 10 = 110!' }
    },
    {
      id: 'g5-m1-l7-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Review: Match all concepts', vi: 'Ôn tập: Ghép tất cả khái niệm' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '234 × 56' },
        { id: 'left2', content: '1,440 ÷ 32' },
        { id: 'left3', content: '5x when x = 9' },
        { id: 'left4', content: 'Pattern: 4, 8, 16, 32' }
      ],
      rightItems: [
        { id: 'right1', content: '13,104' },
        { id: 'right2', content: '45' },
        { id: 'right3', content: '45' },
        { id: 'right4', content: 'Multiply by 2' }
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
      { en: 'Reviewed multiplication and division', vi: 'Đã ôn nhân và chia' },
      { en: 'Reviewed PEMDAS and expressions', vi: 'Đã ôn PEMDAS và biểu thức' },
      { en: 'Reviewed patterns and problem solving!', vi: 'Đã ôn quy luật và giải toán!' }
    ],
    vocabularyReview: [
      { word: 'REVIEW', translation: 'Ôn tập', example: { en: 'REVIEW all concepts', vi: 'ÔN TẬP tất cả khái niệm' } }
    ]
  }
};

// ============================================================================
// LESSON 8: Module Assessment
// ============================================================================

export const LESSON_G5_M1_L8_CPA: LessonContent = {
  lessonId: 'g5-m1-l8-cpa',
  introduction: {
    title: { en: 'Module Assessment', vi: 'Bài kiểm tra module' },
    content: { en: 'Show what you\'ve learned!', vi: 'Cho thấy những gì bạn đã học!' }
  },
  exercises: [
    {
      id: 'g5-m1-l8-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: 127 × 34 = ?', vi: 'Kiểm tra: 127 × 34 = ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '4,218', vi: '4.218' } },
        { id: 'b', content: { en: '4,318', vi: '4.318' } },
        { id: 'c', content: { en: '4,418', vi: '4.418' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '127 × 34 = 4,318!', vi: '127 × 34 = 4.318!' }
    },
    {
      id: 'g5-m1-l8-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: 2,016 ÷ 42 = ?', vi: 'Kiểm tra: 2.016 ÷ 42 = ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '46', vi: '46' } },
        { id: 'b', content: { en: '48', vi: '48' } },
        { id: 'c', content: { en: '50', vi: '50' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '2,016 ÷ 42 = 48!', vi: '2.016 ÷ 42 = 48!' }
    },
    {
      id: 'g5-m1-l8-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: 36 ÷ (3 + 3) × 2 = ?', vi: 'Kiểm tra: 36 ÷ (3 + 3) × 2 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '6', vi: '6' } },
        { id: 'b', content: { en: '12', vi: '12' } },
        { id: 'c', content: { en: '18', vi: '18' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '(3 + 3) = 6, 36 ÷ 6 = 6, 6 × 2 = 12!', vi: '(3 + 3) = 6, 36 ÷ 6 = 6, 6 × 2 = 12!' }
    },
    {
      id: 'g5-m1-l8-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Assessment: Match operations with results', vi: 'Kiểm tra: Ghép phép tính với kết quả' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'res1', content: '2,400' },
        { id: 'res2', content: '35' },
        { id: 'res3', content: '72' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '48 × 50', vi: '48 × 50' }, correctItemIds: ['res1'] },
        { id: 'zone2', label: { en: '1,225 ÷ 35', vi: '1.225 ÷ 35' }, correctItemIds: ['res2'] },
        { id: 'zone3', label: { en: '8y when y = 9', vi: '8y khi y = 9' }, correctItemIds: ['res3'] }
      ],
      explanation: { en: 'Excellent work!', vi: 'Làm việc xuất sắc!' }
    },
    {
      id: 'g5-m1-l8-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: Evaluate 4n + 12 when n = 7', vi: 'Kiểm tra: Tính 4n + 12 khi n = 7' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '36', vi: '36' } },
        { id: 'b', content: { en: '40', vi: '40' } },
        { id: 'c', content: { en: '44', vi: '44' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '4n + 12 = 4 × 7 + 12 = 28 + 12 = 40!', vi: '4n + 12 = 4 × 7 + 12 = 28 + 12 = 40!' }
    },
    {
      id: 'g5-m1-l8-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: Pattern 5, 15, 45, 135, ___. Next number?', vi: 'Kiểm tra: Quy luật 5, 15, 45, 135, ___. Số tiếp theo?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '270', vi: '270' } },
        { id: 'b', content: { en: '405', vi: '405' } },
        { id: 'c', content: { en: '540', vi: '540' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Multiply by 3: 135 × 3 = 405!', vi: 'Nhân 3: 135 × 3 = 405!' }
    },
    {
      id: 'g5-m1-l8-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: A factory produces 248 items per hour for 16 hours. Total items?', vi: 'Kiểm tra: Một nhà máy sản xuất 248 món mỗi giờ trong 16 giờ. Tổng số món?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '3,768 items', vi: '3.768 món' } },
        { id: 'b', content: { en: '3,968 items', vi: '3.968 món' } },
        { id: 'c', content: { en: '4,168 items', vi: '4.168 món' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '248 × 16 = 3,968 items!', vi: '248 × 16 = 3.968 món!' }
    },
    {
      id: 'g5-m1-l8-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Assessment: Match all advanced concepts', vi: 'Kiểm tra: Ghép tất cả khái niệm nâng cao' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'PEMDAS first step' },
        { id: 'left2', content: 'Variable x = 10' },
        { id: 'left3', content: 'Multi-step: 20 × 5 ÷ 4' },
        { id: 'left4', content: 'Pattern rule: ×2 +1' }
      ],
      rightItems: [
        { id: 'right1', content: 'Parentheses' },
        { id: 'right2', content: 'Represents a number' },
        { id: 'right3', content: '25' },
        { id: 'right4', content: 'Multiply then add' }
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
      { en: 'Mastered multi-digit operations', vi: 'Đã thành thạo phép tính nhiều chữ số' },
      { en: 'Mastered PEMDAS and expressions', vi: 'Đã thành thạo PEMDAS và biểu thức' },
      { en: 'Ready for Module 2!', vi: 'Sẵn sàng cho Module 2!' }
    ],
    vocabularyReview: [
      { word: 'MASTERY', translation: 'Thành thạo', example: { en: 'Achieved MASTERY', vi: 'Đạt được THÀNH THẠO' } },
      { word: 'ASSESSMENT', translation: 'Kiểm tra', example: { en: 'Complete ASSESSMENT', vi: 'Hoàn thành KIỂM TRA' } }
    ]
  }
};

// Export all 8 lessons
export const grade5Module1CPALessons = [
  LESSON_G5_M1_L1_CPA,
  LESSON_G5_M1_L2_CPA,
  LESSON_G5_M1_L3_CPA,
  LESSON_G5_M1_L4_CPA,
  LESSON_G5_M1_L5_CPA,
  LESSON_G5_M1_L6_CPA,
  LESSON_G5_M1_L7_CPA,
  LESSON_G5_M1_L8_CPA
];
