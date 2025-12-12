/**
 * Grade 5 - Module 3: Ratios and Percentages
 * CPA-Aligned Lessons with Visual Models
 * 
 * Module Structure: 8 Lessons
 * - Lesson 1: Understanding Ratios
 * - Lesson 2: Equivalent Ratios
 * - Lesson 3: Ratio Tables and Graphs
 * - Lesson 4: Understanding Percentages
 * - Lesson 5: Converting Between Fractions, Decimals, and Percentages
 * - Lesson 6: Finding Percentages of Numbers
 * - Lesson 7: Mid-Module Review
 * - Lesson 8: Module Assessment
 */

import { 
  LessonContent, 
  ExerciseType, 
  DifficultyLevel
} from '../../types/exercise';

// ============================================================================
// LESSON 1: Understanding Ratios
// ============================================================================

export const LESSON_G5_M3_L1_CPA: LessonContent = {
  lessonId: 'g5-m3-l1-cpa',
  introduction: {
    title: { en: 'Understanding Ratios', vi: 'Hiểu về tỉ lệ' },
    content: { en: 'Let\'s explore ratios!', vi: 'Hãy khám phá tỉ lệ!' }
  },
  exercises: [
    {
      id: 'g5-m3-l1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at 3 red balls and 2 blue balls. What is the ratio of red to blue?', vi: 'Nhìn 3 quả bóng đỏ và 2 quả bóng xanh. Tỉ lệ đỏ so với xanh là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '3:2 or 3 to 2', vi: '3:2 hoặc 3 so với 2' } },
        { id: 'b', content: { en: '2:3', vi: '2:3' } },
        { id: 'c', content: { en: '5:3', vi: '5:3' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Ratio of red to blue is 3:2!', vi: 'Tỉ lệ đỏ so với xanh là 3:2!' }
    },
    {
      id: 'g5-m3-l1-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A ratio compares two quantities. True or false?', vi: 'Tỉ lệ so sánh hai đại lượng. Đúng hay sai?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'True', vi: 'Đúng' } },
        { id: 'b', content: { en: 'False', vi: 'Sai' } },
        { id: 'c', content: { en: 'Sometimes', vi: 'Đôi khi' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'True! A ratio compares two quantities!', vi: 'Đúng! Tỉ lệ so sánh hai đại lượng!' }
    },
    {
      id: 'g5-m3-l1-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'In a class of 12 boys and 15 girls, what is the ratio of boys to girls?', vi: 'Trong lớp có 12 nam và 15 nữ, tỉ lệ nam so với nữ là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '12:15 or 4:5', vi: '12:15 hoặc 4:5' } },
        { id: 'b', content: { en: '15:12', vi: '15:12' } },
        { id: 'c', content: { en: '27:12', vi: '27:12' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Boys to girls = 12:15 = 4:5 (simplified)!', vi: 'Nam so với nữ = 12:15 = 4:5 (rút gọn)!' }
    },
    {
      id: 'g5-m3-l1-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match situations with ratios', vi: 'Ghép tình huống với tỉ lệ' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'ratio1', content: '2:3' },
        { id: 'ratio2', content: '5:1' },
        { id: 'ratio3', content: '3:4' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '4 cats, 6 dogs', vi: '4 mèo, 6 chó' }, correctItemIds: ['ratio1'] },
        { id: 'zone2', label: { en: '10 apples, 2 oranges', vi: '10 táo, 2 cam' }, correctItemIds: ['ratio2'] },
        { id: 'zone3', label: { en: '6 red, 8 blue', vi: '6 đỏ, 8 xanh' }, correctItemIds: ['ratio3'] }
      ],
      explanation: { en: 'Perfect! You understand ratios!', vi: 'Hoàn hảo! Bạn hiểu về tỉ lệ!' }
    },
    {
      id: 'g5-m3-l1-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What is the ratio of 8 to 12 in simplest form?', vi: 'Tỉ lệ 8 so với 12 ở dạng tối giản là gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '2:3', vi: '2:3' } },
        { id: 'b', content: { en: '4:6', vi: '4:6' } },
        { id: 'c', content: { en: '8:12', vi: '8:12' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '8:12 = 2:3 (divide both by 4)!', vi: '8:12 = 2:3 (chia cả hai cho 4)!' }
    },
    {
      id: 'g5-m3-l1-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Simplify the ratio 15:20', vi: 'Rút gọn tỉ lệ 15:20' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '3:4', vi: '3:4' } },
        { id: 'b', content: { en: '5:10', vi: '5:10' } },
        { id: 'c', content: { en: '15:20', vi: '15:20' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '15:20 = 3:4 (divide both by 5)!', vi: '15:20 = 3:4 (chia cả hai cho 5)!' }
    },
    {
      id: 'g5-m3-l1-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A recipe uses 2 cups flour to 3 cups sugar. What is the ratio of flour to sugar?', vi: 'Một công thức dùng 2 cốc bột so với 3 cốc đường. Tỉ lệ bột so với đường là bao nhiêu?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '2:3', vi: '2:3' } },
        { id: 'b', content: { en: '3:2', vi: '3:2' } },
        { id: 'c', content: { en: '5:2', vi: '5:2' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Flour to sugar = 2:3!', vi: 'Bột so với đường = 2:3!' }
    },
    {
      id: 'g5-m3-l1-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match ratios with their simplified forms', vi: 'Ghép tỉ lệ với dạng rút gọn' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '6:9' },
        { id: 'left2', content: '10:15' },
        { id: 'left3', content: '12:16' },
        { id: 'left4', content: '20:25' }
      ],
      rightItems: [
        { id: 'right1', content: '2:3' },
        { id: 'right2', content: '2:3' },
        { id: 'right3', content: '3:4' },
        { id: 'right4', content: '4:5' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You can simplify ratios!', vi: 'Xuất sắc! Bạn có thể rút gọn tỉ lệ!' }
    }
  ],
  summary: {
    title: { en: 'Great Start! 📊', vi: 'Khởi đầu tuyệt vời! 📊' },
    keyPoints: [
      { en: 'Ratios compare two quantities', vi: 'Tỉ lệ so sánh hai đại lượng' },
      { en: 'Write as a:b or a to b', vi: 'Viết dưới dạng a:b hoặc a so với b' },
      { en: 'Simplify by dividing by GCF!', vi: 'Rút gọn bằng cách chia cho ƯCLN!' }
    ],
    vocabularyReview: [
      { word: 'RATIO', translation: 'Tỉ lệ', example: { en: 'RATIO compares quantities', vi: 'TỈ LỆ so sánh đại lượng' } },
      { word: 'SIMPLIFY', translation: 'Rút gọn', example: { en: 'SIMPLIFY the ratio', vi: 'RÚT GỌN tỉ lệ' } },
      { word: 'COMPARE', translation: 'So sánh', example: { en: 'COMPARE two amounts', vi: 'SO SÁNH hai số lượng' } }
    ]
  }
};

// ============================================================================
// LESSON 2: Equivalent Ratios
// ============================================================================

export const LESSON_G5_M3_L2_CPA: LessonContent = {
  lessonId: 'g5-m3-l2-cpa',
  introduction: {
    title: { en: 'Equivalent Ratios', vi: 'Tỉ lệ tương đương' },
    content: { en: 'Let\'s find equivalent ratios!', vi: 'Hãy tìm tỉ lệ tương đương!' }
  },
  exercises: [
    {
      id: 'g5-m3-l2-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at 2:3. Multiply both by 2. What is the equivalent ratio?', vi: 'Nhìn 2:3. Nhân cả hai với 2. Tỉ lệ tương đương là gì?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '4:6', vi: '4:6' } },
        { id: 'b', content: { en: '2:5', vi: '2:5' } },
        { id: 'c', content: { en: '4:3', vi: '4:3' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '2×2 : 3×2 = 4:6!', vi: '2×2 : 3×2 = 4:6!' }
    },
    {
      id: 'g5-m3-l2-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Are 3:4 and 6:8 equivalent ratios?', vi: '3:4 và 6:8 có phải tỉ lệ tương đương không?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'Yes (multiply by 2)', vi: 'Có (nhân với 2)' } },
        { id: 'b', content: { en: 'No', vi: 'Không' } },
        { id: 'c', content: { en: 'Sometimes', vi: 'Đôi khi' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Yes! 3:4 = 6:8 (multiply both by 2)!', vi: 'Có! 3:4 = 6:8 (nhân cả hai với 2)!' }
    },
    {
      id: 'g5-m3-l2-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Find an equivalent ratio to 5:7', vi: 'Tìm tỉ lệ tương đương với 5:7' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '10:14', vi: '10:14' } },
        { id: 'b', content: { en: '5:14', vi: '5:14' } },
        { id: 'c', content: { en: '10:7', vi: '10:7' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '5:7 = 10:14 (multiply both by 2)!', vi: '5:7 = 10:14 (nhân cả hai với 2)!' }
    },
    {
      id: 'g5-m3-l2-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match ratios with their equivalents', vi: 'Ghép tỉ lệ với tỉ lệ tương đương' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'equiv1', content: '6:9' },
        { id: 'equiv2', content: '8:12' },
        { id: 'equiv3', content: '15:20' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '2:3', vi: '2:3' }, correctItemIds: ['equiv1'] },
        { id: 'zone2', label: { en: '2:3', vi: '2:3' }, correctItemIds: ['equiv2'] },
        { id: 'zone3', label: { en: '3:4', vi: '3:4' }, correctItemIds: ['equiv3'] }
      ],
      explanation: { en: 'Perfect! You found equivalents!', vi: 'Hoàn hảo! Bạn tìm được tương đương!' }
    },
    {
      id: 'g5-m3-l2-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Complete the equivalent ratio: 4:5 = 12:___', vi: 'Hoàn thành tỉ lệ tương đương: 4:5 = 12:___' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '15', vi: '15' } },
        { id: 'b', content: { en: '13', vi: '13' } },
        { id: 'c', content: { en: '20', vi: '20' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '4×3 = 12, so 5×3 = 15!', vi: '4×3 = 12, nên 5×3 = 15!' }
    },
    {
      id: 'g5-m3-l2-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Complete: 6:8 = ___:4', vi: 'Hoàn thành: 6:8 = ___:4' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '3', vi: '3' } },
        { id: 'b', content: { en: '2', vi: '2' } },
        { id: 'c', content: { en: '12', vi: '12' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '8÷2 = 4, so 6÷2 = 3!', vi: '8÷2 = 4, nên 6÷2 = 3!' }
    },
    {
      id: 'g5-m3-l2-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A recipe uses 3 eggs for 2 cakes. How many eggs for 6 cakes?', vi: 'Một công thức dùng 3 trứng cho 2 bánh. Bao nhiêu trứng cho 6 bánh?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '9 eggs', vi: '9 trứng' } },
        { id: 'b', content: { en: '6 eggs', vi: '6 trứng' } },
        { id: 'c', content: { en: '12 eggs', vi: '12 trứng' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '3:2 = 9:6 (multiply by 3), so 9 eggs!', vi: '3:2 = 9:6 (nhân với 3), nên 9 trứng!' }
    },
    {
      id: 'g5-m3-l2-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match ratios with missing values', vi: 'Ghép tỉ lệ với giá trị còn thiếu' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '2:5 = 6:___' },
        { id: 'left2', content: '3:7 = ___:21' },
        { id: 'left3', content: '4:9 = 8:___' },
        { id: 'left4', content: '5:6 = 15:___' }
      ],
      rightItems: [
        { id: 'right1', content: '15' },
        { id: 'right2', content: '9' },
        { id: 'right3', content: '18' },
        { id: 'right4', content: '18' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered equivalent ratios!', vi: 'Xuất sắc! Bạn đã thành thạo tỉ lệ tương đương!' }
    }
  ],
  summary: {
    title: { en: 'Well Done! ⚖️', vi: 'Làm tốt lắm! ⚖️' },
    keyPoints: [
      { en: 'Multiply or divide both parts equally', vi: 'Nhân hoặc chia cả hai phần bằng nhau' },
      { en: 'Equivalent ratios have same value', vi: 'Tỉ lệ tương đương có giá trị bằng nhau' },
      { en: 'Use to solve problems!', vi: 'Dùng để giải bài toán!' }
    ],
    vocabularyReview: [
      { word: 'EQUIVALENT', translation: 'Tương đương', example: { en: 'EQUIVALENT ratios', vi: 'Tỉ lệ TƯƠNG ĐƯƠNG' } },
      { word: 'MULTIPLY', translation: 'Nhân', example: { en: 'MULTIPLY both parts', vi: 'NHÂN cả hai phần' } },
      { word: 'SCALE', translation: 'Tỉ lệ', example: { en: 'SCALE up or down', vi: 'TỈ LỆ lên hoặc xuống' } }
    ]
  }
};

// ============================================================================
// LESSON 3: Ratio Tables and Graphs
// ============================================================================

export const LESSON_G5_M3_L3_CPA: LessonContent = {
  lessonId: 'g5-m3-l3-cpa',
  introduction: {
    title: { en: 'Ratio Tables and Graphs', vi: 'Bảng tỉ lệ và đồ thị' },
    content: { en: 'Let\'s organize ratios!', vi: 'Hãy sắp xếp tỉ lệ!' }
  },
  exercises: [
    {
      id: 'g5-m3-l3-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at a ratio table: 1:2, 2:4, 3:6. What comes next?', vi: 'Nhìn bảng tỉ lệ: 1:2, 2:4, 3:6. Tiếp theo là gì?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '4:8', vi: '4:8' } },
        { id: 'b', content: { en: '4:6', vi: '4:6' } },
        { id: 'c', content: { en: '5:10', vi: '5:10' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Pattern continues: 4:8!', vi: 'Quy luật tiếp tục: 4:8!' }
    },
    {
      id: 'g5-m3-l3-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A ratio table shows equivalent ratios. True or false?', vi: 'Bảng tỉ lệ hiển thị tỉ lệ tương đương. Đúng hay sai?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'True', vi: 'Đúng' } },
        { id: 'b', content: { en: 'False', vi: 'Sai' } },
        { id: 'c', content: { en: 'Sometimes', vi: 'Đôi khi' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'True! Ratio tables show equivalent ratios!', vi: 'Đúng! Bảng tỉ lệ hiển thị tỉ lệ tương đương!' }
    },
    {
      id: 'g5-m3-l3-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Complete the table: Apples 2, 4, 6, ___; Oranges 3, 6, 9, ___', vi: 'Hoàn thành bảng: Táo 2, 4, 6, ___; Cam 3, 6, 9, ___' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Apples 8, Oranges 12', vi: 'Táo 8, Cam 12' } },
        { id: 'b', content: { en: 'Apples 7, Oranges 10', vi: 'Táo 7, Cam 10' } },
        { id: 'c', content: { en: 'Apples 10, Oranges 15', vi: 'Táo 10, Cam 15' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Ratio 2:3 continues: 8:12!', vi: 'Tỉ lệ 2:3 tiếp tục: 8:12!' }
    },
    {
      id: 'g5-m3-l3-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match ratio patterns with next values', vi: 'Ghép quy luật tỉ lệ với giá trị tiếp theo' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'next1', content: '5:10' },
        { id: 'next2', content: '4:12' },
        { id: 'next3', content: '6:8' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '1:2, 2:4, 3:6, 4:8, ___', vi: '1:2, 2:4, 3:6, 4:8, ___' }, correctItemIds: ['next1'] },
        { id: 'zone2', label: { en: '1:3, 2:6, 3:9, ___', vi: '1:3, 2:6, 3:9, ___' }, correctItemIds: ['next2'] },
        { id: 'zone3', label: { en: '3:4, 4:5, 5:6, ___', vi: '3:4, 4:5, 5:6, ___' }, correctItemIds: ['next3'] }
      ],
      explanation: { en: 'Perfect! You see patterns!', vi: 'Hoàn hảo! Bạn thấy quy luật!' }
    },
    {
      id: 'g5-m3-l3-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'In a ratio table, if cups of flour are 1, 2, 3, 4 and cups of sugar are 2, 4, 6, 8, what is the ratio?', vi: 'Trong bảng tỉ lệ, nếu cốc bột là 1, 2, 3, 4 và cốc đường là 2, 4, 6, 8, tỉ lệ là gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '1:2', vi: '1:2' } },
        { id: 'b', content: { en: '2:1', vi: '2:1' } },
        { id: 'c', content: { en: '1:4', vi: '1:4' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Flour to sugar = 1:2!', vi: 'Bột so với đường = 1:2!' }
    },
    {
      id: 'g5-m3-l3-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A graph shows points (1,3), (2,6), (3,9). What is the ratio of x to y?', vi: 'Đồ thị hiển thị điểm (1,3), (2,6), (3,9). Tỉ lệ x so với y là gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '1:3', vi: '1:3' } },
        { id: 'b', content: { en: '3:1', vi: '3:1' } },
        { id: 'c', content: { en: '2:6', vi: '2:6' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'x to y = 1:3!', vi: 'x so với y = 1:3!' }
    },
    {
      id: 'g5-m3-l3-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A car travels at constant speed. After 1 hour: 60 km, 2 hours: 120 km, 3 hours: 180 km. How far after 5 hours?', vi: 'Một xe chạy với tốc độ không đổi. Sau 1 giờ: 60 km, 2 giờ: 120 km, 3 giờ: 180 km. Bao xa sau 5 giờ?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '300 km', vi: '300 km' } },
        { id: 'b', content: { en: '250 km', vi: '250 km' } },
        { id: 'c', content: { en: '240 km', vi: '240 km' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Ratio 1:60, so 5 hours = 5 × 60 = 300 km!', vi: 'Tỉ lệ 1:60, nên 5 giờ = 5 × 60 = 300 km!' }
    },
    {
      id: 'g5-m3-l3-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match ratio tables with their ratios', vi: 'Ghép bảng tỉ lệ với tỉ lệ của chúng' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'x: 1,2,3,4; y: 4,8,12,16' },
        { id: 'left2', content: 'x: 2,4,6,8; y: 3,6,9,12' },
        { id: 'left3', content: 'x: 1,2,3,4; y: 5,10,15,20' },
        { id: 'left4', content: 'x: 3,6,9,12; y: 2,4,6,8' }
      ],
      rightItems: [
        { id: 'right1', content: '1:4' },
        { id: 'right2', content: '2:3' },
        { id: 'right3', content: '1:5' },
        { id: 'right4', content: '3:2' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered ratio tables!', vi: 'Xuất sắc! Bạn đã thành thạo bảng tỉ lệ!' }
    }
  ],
  summary: {
    title: { en: 'Outstanding! 📈', vi: 'Xuất sắc! 📈' },
    keyPoints: [
      { en: 'Ratio tables organize equivalent ratios', vi: 'Bảng tỉ lệ sắp xếp tỉ lệ tương đương' },
      { en: 'Look for patterns in tables', vi: 'Tìm quy luật trong bảng' },
      { en: 'Graphs show ratio relationships!', vi: 'Đồ thị hiển thị mối quan hệ tỉ lệ!' }
    ],
    vocabularyReview: [
      { word: 'RATIO TABLE', translation: 'Bảng tỉ lệ', example: { en: 'RATIO TABLE shows patterns', vi: 'BẢNG TỈ LỆ hiển thị quy luật' } },
      { word: 'PATTERN', translation: 'Quy luật', example: { en: 'Find the PATTERN', vi: 'Tìm QUY LUẬT' } },
      { word: 'GRAPH', translation: 'Đồ thị', example: { en: 'GRAPH shows relationship', vi: 'ĐỒ THỊ hiển thị mối quan hệ' } }
    ]
  }
};

// ============================================================================
// LESSON 4: Understanding Percentages
// ============================================================================

export const LESSON_G5_M3_L4_CPA: LessonContent = {
  lessonId: 'g5-m3-l4-cpa',
  introduction: {
    title: { en: 'Understanding Percentages', vi: 'Hiểu về phần trăm' },
    content: { en: 'Let\'s explore percentages!', vi: 'Hãy khám phá phần trăm!' }
  },
  exercises: [
    {
      id: 'g5-m3-l4-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at 100 squares. 50 are shaded. What percentage is shaded?', vi: 'Nhìn 100 ô vuông. 50 ô được tô màu. Phần trăm nào được tô màu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '50%', vi: '50%' } },
        { id: 'b', content: { en: '100%', vi: '100%' } },
        { id: 'c', content: { en: '25%', vi: '25%' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '50 out of 100 = 50%!', vi: '50 trên 100 = 50%!' }
    },
    {
      id: 'g5-m3-l4-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Percent means "per hundred". True or false?', vi: 'Phần trăm nghĩa là "trên một trăm". Đúng hay sai?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'True', vi: 'Đúng' } },
        { id: 'b', content: { en: 'False', vi: 'Sai' } },
        { id: 'c', content: { en: 'Sometimes', vi: 'Đôi khi' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'True! Percent means per hundred!', vi: 'Đúng! Phần trăm nghĩa là trên một trăm!' }
    },
    {
      id: 'g5-m3-l4-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What is 25 out of 100 as a percentage?', vi: '25 trên 100 là phần trăm nào?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '25%', vi: '25%' } },
        { id: 'b', content: { en: '2.5%', vi: '2,5%' } },
        { id: 'c', content: { en: '250%', vi: '250%' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '25 out of 100 = 25%!', vi: '25 trên 100 = 25%!' }
    },
    {
      id: 'g5-m3-l4-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match fractions with percentages', vi: 'Ghép phân số với phần trăm' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'pct1', content: '50%' },
        { id: 'pct2', content: '25%' },
        { id: 'pct3', content: '75%' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '1/2', vi: '1/2' }, correctItemIds: ['pct1'] },
        { id: 'zone2', label: { en: '1/4', vi: '1/4' }, correctItemIds: ['pct2'] },
        { id: 'zone3', label: { en: '3/4', vi: '3/4' }, correctItemIds: ['pct3'] }
      ],
      explanation: { en: 'Perfect! You know percentages!', vi: 'Hoàn hảo! Bạn biết phần trăm!' }
    },
    {
      id: 'g5-m3-l4-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What is 100% of something?', vi: '100% của cái gì đó là gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'All of it (the whole)', vi: 'Tất cả (toàn bộ)' } },
        { id: 'b', content: { en: 'Half of it', vi: 'Một nửa' } },
        { id: 'c', content: { en: 'None of it', vi: 'Không có gì' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '100% = the whole thing!', vi: '100% = toàn bộ!' }
    },
    {
      id: 'g5-m3-l4-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'In a class of 100 students, 60 are girls. What percentage are girls?', vi: 'Trong lớp 100 học sinh, 60 là nữ. Phần trăm nữ là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '60%', vi: '60%' } },
        { id: 'b', content: { en: '40%', vi: '40%' } },
        { id: 'c', content: { en: '6%', vi: '6%' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '60 out of 100 = 60%!', vi: '60 trên 100 = 60%!' }
    },
    {
      id: 'g5-m3-l4-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A test has 100 questions. You got 85 correct. What is your percentage score?', vi: 'Bài kiểm tra có 100 câu. Bạn làm đúng 85 câu. Điểm phần trăm của bạn là bao nhiêu?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '85%', vi: '85%' } },
        { id: 'b', content: { en: '15%', vi: '15%' } },
        { id: 'c', content: { en: '8.5%', vi: '8,5%' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '85 out of 100 = 85%!', vi: '85 trên 100 = 85%!' }
    },
    {
      id: 'g5-m3-l4-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match descriptions with percentages', vi: 'Ghép mô tả với phần trăm' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Half' },
        { id: 'left2', content: 'All' },
        { id: 'left3', content: 'One quarter' },
        { id: 'left4', content: 'Three quarters' }
      ],
      rightItems: [
        { id: 'right1', content: '50%' },
        { id: 'right2', content: '100%' },
        { id: 'right3', content: '25%' },
        { id: 'right4', content: '75%' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You understand percentages!', vi: 'Xuất sắc! Bạn hiểu về phần trăm!' }
    }
  ],
  summary: {
    title: { en: 'Great Work! %', vi: 'Làm việc tuyệt vời! %' },
    keyPoints: [
      { en: 'Percent means per hundred', vi: 'Phần trăm nghĩa là trên một trăm' },
      { en: '100% = the whole', vi: '100% = toàn bộ' },
      { en: '50% = half!', vi: '50% = một nửa!' }
    ],
    vocabularyReview: [
      { word: 'PERCENT', translation: 'Phần trăm', example: { en: 'PERCENT means per 100', vi: 'PHẦN TRĂM nghĩa là trên 100' } },
      { word: 'PERCENTAGE', translation: 'Tỉ lệ phần trăm', example: { en: 'Calculate PERCENTAGE', vi: 'Tính TỈ LỆ PHẦN TRĂM' } },
      { word: 'WHOLE', translation: 'Toàn bộ', example: { en: 'WHOLE = 100%', vi: 'TOÀN BỘ = 100%' } }
    ]
  }
};

// ============================================================================
// LESSON 5: Converting Between Fractions, Decimals, and Percentages
// ============================================================================

export const LESSON_G5_M3_L5_CPA: LessonContent = {
  lessonId: 'g5-m3-l5-cpa',
  introduction: {
    title: { en: 'Converting Between Fractions, Decimals, and Percentages', vi: 'Chuyển đổi giữa phân số, thập phân và phần trăm' },
    content: { en: 'Let\'s convert between forms!', vi: 'Hãy chuyển đổi giữa các dạng!' }
  },
  exercises: [
    {
      id: 'g5-m3-l5-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at 1/2. What is this as a percentage?', vi: 'Nhìn 1/2. Đây là phần trăm nào?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '50%', vi: '50%' } },
        { id: 'b', content: { en: '12%', vi: '12%' } },
        { id: 'c', content: { en: '2%', vi: '2%' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '1/2 = 0.5 = 50%!', vi: '1/2 = 0,5 = 50%!' }
    },
    {
      id: 'g5-m3-l5-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What is 0.25 as a percentage?', vi: '0,25 là phần trăm nào?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '2.5%', vi: '2,5%' } },
        { id: 'b', content: { en: '25%', vi: '25%' } },
        { id: 'c', content: { en: '250%', vi: '250%' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '0.25 = 25% (multiply by 100)!', vi: '0,25 = 25% (nhân với 100)!' }
    },
    {
      id: 'g5-m3-l5-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Convert 75% to a fraction', vi: 'Chuyển 75% thành phân số' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '3/4', vi: '3/4' } },
        { id: 'b', content: { en: '75/100 = 3/4', vi: '75/100 = 3/4' } },
        { id: 'c', content: { en: '7/5', vi: '7/5' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '75% = 75/100 = 3/4!', vi: '75% = 75/100 = 3/4!' }
    },
    {
      id: 'g5-m3-l5-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match equivalent forms', vi: 'Ghép các dạng tương đương' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'form1', content: '0.5' },
        { id: 'form2', content: '1/4' },
        { id: 'form3', content: '75%' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '50%', vi: '50%' }, correctItemIds: ['form1'] },
        { id: 'zone2', label: { en: '25%', vi: '25%' }, correctItemIds: ['form2'] },
        { id: 'zone3', label: { en: '0.75', vi: '0,75' }, correctItemIds: ['form3'] }
      ],
      explanation: { en: 'Perfect! You can convert!', vi: 'Hoàn hảo! Bạn có thể chuyển đổi!' }
    },
    {
      id: 'g5-m3-l5-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Convert 3/5 to a percentage', vi: 'Chuyển 3/5 thành phần trăm' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '60%', vi: '60%' } },
        { id: 'b', content: { en: '35%', vi: '35%' } },
        { id: 'c', content: { en: '53%', vi: '53%' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '3/5 = 0.6 = 60%!', vi: '3/5 = 0,6 = 60%!' }
    },
    {
      id: 'g5-m3-l5-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Convert 40% to a decimal', vi: 'Chuyển 40% thành số thập phân' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '0.4', vi: '0,4' } },
        { id: 'b', content: { en: '4.0', vi: '4,0' } },
        { id: 'c', content: { en: '0.04', vi: '0,04' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '40% = 40/100 = 0.4!', vi: '40% = 40/100 = 0,4!' }
    },
    {
      id: 'g5-m3-l5-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A student scored 0.85 on a test. What is this as a percentage?', vi: 'Một học sinh đạt 0,85 điểm trong bài kiểm tra. Đây là phần trăm nào?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '8.5%', vi: '8,5%' } },
        { id: 'b', content: { en: '85%', vi: '85%' } },
        { id: 'c', content: { en: '850%', vi: '850%' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '0.85 = 85% (multiply by 100)!', vi: '0,85 = 85% (nhân với 100)!' }
    },
    {
      id: 'g5-m3-l5-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match all equivalent forms', vi: 'Ghép tất cả dạng tương đương' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '1/5' },
        { id: 'left2', content: '0.8' },
        { id: 'left3', content: '30%' },
        { id: 'left4', content: '1/10' }
      ],
      rightItems: [
        { id: 'right1', content: '20%' },
        { id: 'right2', content: '80%' },
        { id: 'right3', content: '3/10' },
        { id: 'right4', content: '10%' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered conversions!', vi: 'Xuất sắc! Bạn đã thành thạo chuyển đổi!' }
    }
  ],
  summary: {
    title: { en: 'Fantastic! 🔄', vi: 'Tuyệt vời! 🔄' },
    keyPoints: [
      { en: 'Fraction → Decimal → Percentage', vi: 'Phân số → Thập phân → Phần trăm' },
      { en: 'Decimal × 100 = Percentage', vi: 'Thập phân × 100 = Phần trăm' },
      { en: 'Percentage ÷ 100 = Decimal!', vi: 'Phần trăm ÷ 100 = Thập phân!' }
    ],
    vocabularyReview: [
      { word: 'CONVERT', translation: 'Chuyển đổi', example: { en: 'CONVERT between forms', vi: 'CHUYỂN ĐỔI giữa các dạng' } },
      { word: 'EQUIVALENT', translation: 'Tương đương', example: { en: 'EQUIVALENT forms', vi: 'Dạng TƯƠNG ĐƯƠNG' } },
      { word: 'FORM', translation: 'Dạng', example: { en: 'Different FORM, same value', vi: 'DẠNG khác, giá trị giống' } }
    ]
  }
};

// ============================================================================
// LESSON 6: Finding Percentages of Numbers
// ============================================================================

export const LESSON_G5_M3_L6_CPA: LessonContent = {
  lessonId: 'g5-m3-l6-cpa',
  introduction: {
    title: { en: 'Finding Percentages of Numbers', vi: 'Tìm phần trăm của số' },
    content: { en: 'Let\'s calculate percentages!', vi: 'Hãy tính phần trăm!' }
  },
  exercises: [
    {
      id: 'g5-m3-l6-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at 50% of 100. What is the answer?', vi: 'Nhìn 50% của 100. Đáp án là gì?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '50', vi: '50' } },
        { id: 'b', content: { en: '100', vi: '100' } },
        { id: 'c', content: { en: '150', vi: '150' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '50% of 100 = 0.5 × 100 = 50!', vi: '50% của 100 = 0,5 × 100 = 50!' }
    },
    {
      id: 'g5-m3-l6-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What is 10% of 50?', vi: '10% của 50 là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '5', vi: '5' } },
        { id: 'b', content: { en: '10', vi: '10' } },
        { id: 'c', content: { en: '50', vi: '50' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '10% of 50 = 0.1 × 50 = 5!', vi: '10% của 50 = 0,1 × 50 = 5!' }
    },
    {
      id: 'g5-m3-l6-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 25% of 80', vi: 'Tính: 25% của 80' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '20', vi: '20' } },
        { id: 'b', content: { en: '25', vi: '25' } },
        { id: 'c', content: { en: '40', vi: '40' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '25% of 80 = 0.25 × 80 = 20!', vi: '25% của 80 = 0,25 × 80 = 20!' }
    },
    {
      id: 'g5-m3-l6-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match percentage problems with answers', vi: 'Ghép bài toán phần trăm với đáp án' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'ans1', content: '30' },
        { id: 'ans2', content: '15' },
        { id: 'ans3', content: '40' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '50% of 60', vi: '50% của 60' }, correctItemIds: ['ans1'] },
        { id: 'zone2', label: { en: '25% of 60', vi: '25% của 60' }, correctItemIds: ['ans2'] },
        { id: 'zone3', label: { en: '20% of 200', vi: '20% của 200' }, correctItemIds: ['ans3'] }
      ],
      explanation: { en: 'Perfect! You can find percentages!', vi: 'Hoàn hảo! Bạn có thể tìm phần trăm!' }
    },
    {
      id: 'g5-m3-l6-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 75% of 120', vi: 'Tính: 75% của 120' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '80', vi: '80' } },
        { id: 'b', content: { en: '90', vi: '90' } },
        { id: 'c', content: { en: '100', vi: '100' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '75% of 120 = 0.75 × 120 = 90!', vi: '75% của 120 = 0,75 × 120 = 90!' }
    },
    {
      id: 'g5-m3-l6-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate: 30% of 150', vi: 'Tính: 30% của 150' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '45', vi: '45' } },
        { id: 'b', content: { en: '50', vi: '50' } },
        { id: 'c', content: { en: '30', vi: '30' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '30% of 150 = 0.3 × 150 = 45!', vi: '30% của 150 = 0,3 × 150 = 45!' }
    },
    {
      id: 'g5-m3-l6-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A store has 200 items. 15% are on sale. How many items are on sale?', vi: 'Một cửa hàng có 200 món. 15% đang giảm giá. Bao nhiêu món đang giảm giá?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '30 items', vi: '30 món' } },
        { id: 'b', content: { en: '25 items', vi: '25 món' } },
        { id: 'c', content: { en: '15 items', vi: '15 món' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '15% of 200 = 0.15 × 200 = 30 items!', vi: '15% của 200 = 0,15 × 200 = 30 món!' }
    },
    {
      id: 'g5-m3-l6-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match percentage calculations', vi: 'Ghép phép tính phần trăm' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '20% of 250' },
        { id: 'left2', content: '40% of 75' },
        { id: 'left3', content: '60% of 50' },
        { id: 'left4', content: '80% of 125' }
      ],
      rightItems: [
        { id: 'right1', content: '50' },
        { id: 'right2', content: '30' },
        { id: 'right3', content: '30' },
        { id: 'right4', content: '100' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered percentage calculations!', vi: 'Xuất sắc! Bạn đã thành thạo tính phần trăm!' }
    }
  ],
  summary: {
    title: { en: 'Amazing! 💯', vi: 'Tuyệt vời! 💯' },
    keyPoints: [
      { en: 'Convert percentage to decimal first', vi: 'Chuyển phần trăm thành thập phân trước' },
      { en: 'Multiply decimal by the number', vi: 'Nhân thập phân với số' },
      { en: 'Check answer makes sense!', vi: 'Kiểm tra đáp án có hợp lý!' }
    ],
    vocabularyReview: [
      { word: 'OF', translation: 'Của', example: { en: 'Percentage OF a number', vi: 'Phần trăm CỦA một số' } },
      { word: 'CALCULATE', translation: 'Tính', example: { en: 'CALCULATE percentage', vi: 'TÍNH phần trăm' } },
      { word: 'MULTIPLY', translation: 'Nhân', example: { en: 'MULTIPLY to find answer', vi: 'NHÂN để tìm đáp án' } }
    ]
  }
};

// ============================================================================
// LESSON 7: Mid-Module Review
// ============================================================================

export const LESSON_G5_M3_L7_CPA: LessonContent = {
  lessonId: 'g5-m3-l7-cpa',
  introduction: {
    title: { en: 'Mid-Module Review', vi: 'Ôn tập giữa module' },
    content: { en: 'Let\'s review ratios and percentages!', vi: 'Hãy ôn tập tỉ lệ và phần trăm!' }
  },
  exercises: [
    {
      id: 'g5-m3-l7-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: Simplify 12:18', vi: 'Ôn tập: Rút gọn 12:18' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '2:3', vi: '2:3' } },
        { id: 'b', content: { en: '6:9', vi: '6:9' } },
        { id: 'c', content: { en: '4:6', vi: '4:6' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '12:18 = 2:3 (divide by 6)!', vi: '12:18 = 2:3 (chia cho 6)!' }
    },
    {
      id: 'g5-m3-l7-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: Complete 3:4 = 9:___', vi: 'Ôn tập: Hoàn thành 3:4 = 9:___' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '12', vi: '12' } },
        { id: 'b', content: { en: '13', vi: '13' } },
        { id: 'c', content: { en: '16', vi: '16' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '3×3 = 9, so 4×3 = 12!', vi: '3×3 = 9, nên 4×3 = 12!' }
    },
    {
      id: 'g5-m3-l7-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: What is 1/4 as a percentage?', vi: 'Ôn tập: 1/4 là phần trăm nào?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '25%', vi: '25%' } },
        { id: 'b', content: { en: '4%', vi: '4%' } },
        { id: 'c', content: { en: '14%', vi: '14%' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '1/4 = 0.25 = 25%!', vi: '1/4 = 0,25 = 25%!' }
    },
    {
      id: 'g5-m3-l7-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Review: Match concepts', vi: 'Ôn tập: Ghép khái niệm' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'con1', content: '2:3' },
        { id: 'con2', content: '50%' },
        { id: 'con3', content: '0.75' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Simplified 6:9', vi: 'Rút gọn 6:9' }, correctItemIds: ['con1'] },
        { id: 'zone2', label: { en: '1/2 as percent', vi: '1/2 thành phần trăm' }, correctItemIds: ['con2'] },
        { id: 'zone3', label: { en: '75% as decimal', vi: '75% thành thập phân' }, correctItemIds: ['con3'] }
      ],
      explanation: { en: 'Great review!', vi: 'Ôn tập tuyệt vời!' }
    },
    {
      id: 'g5-m3-l7-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: 50% of 80 = ?', vi: 'Ôn tập: 50% của 80 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '40', vi: '40' } },
        { id: 'b', content: { en: '50', vi: '50' } },
        { id: 'c', content: { en: '80', vi: '80' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '50% of 80 = 0.5 × 80 = 40!', vi: '50% của 80 = 0,5 × 80 = 40!' }
    },
    {
      id: 'g5-m3-l7-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: Convert 0.6 to percentage', vi: 'Ôn tập: Chuyển 0,6 thành phần trăm' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '6%', vi: '6%' } },
        { id: 'b', content: { en: '60%', vi: '60%' } },
        { id: 'c', content: { en: '0.6%', vi: '0,6%' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '0.6 = 60% (multiply by 100)!', vi: '0,6 = 60% (nhân với 100)!' }
    },
    {
      id: 'g5-m3-l7-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: 25% of 200 = ?', vi: 'Ôn tập: 25% của 200 = ?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '25', vi: '25' } },
        { id: 'b', content: { en: '50', vi: '50' } },
        { id: 'c', content: { en: '75', vi: '75' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '25% of 200 = 0.25 × 200 = 50!', vi: '25% của 200 = 0,25 × 200 = 50!' }
    },
    {
      id: 'g5-m3-l7-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Review: Match all concepts', vi: 'Ôn tập: Ghép tất cả khái niệm' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Ratio 10:15' },
        { id: 'left2', content: '3/5 as percent' },
        { id: 'left3', content: '20% of 150' },
        { id: 'left4', content: '0.35 as percent' }
      ],
      rightItems: [
        { id: 'right1', content: '2:3' },
        { id: 'right2', content: '60%' },
        { id: 'right3', content: '30' },
        { id: 'right4', content: '35%' }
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
      { en: 'Reviewed ratios and equivalent ratios', vi: 'Đã ôn tỉ lệ và tỉ lệ tương đương' },
      { en: 'Reviewed percentages and conversions', vi: 'Đã ôn phần trăm và chuyển đổi' },
      { en: 'Reviewed percentage calculations!', vi: 'Đã ôn tính phần trăm!' }
    ],
    vocabularyReview: [
      { word: 'REVIEW', translation: 'Ôn tập', example: { en: 'REVIEW all concepts', vi: 'ÔN TẬP tất cả khái niệm' } }
    ]
  }
};

// ============================================================================
// LESSON 8: Module Assessment
// ============================================================================

export const LESSON_G5_M3_L8_CPA: LessonContent = {
  lessonId: 'g5-m3-l8-cpa',
  introduction: {
    title: { en: 'Module Assessment', vi: 'Bài kiểm tra module' },
    content: { en: 'Show your mastery of ratios and percentages!', vi: 'Cho thấy sự thành thạo về tỉ lệ và phần trăm!' }
  },
  exercises: [
    {
      id: 'g5-m3-l8-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: Simplify 24:36', vi: 'Kiểm tra: Rút gọn 24:36' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '2:3', vi: '2:3' } },
        { id: 'b', content: { en: '4:6', vi: '4:6' } },
        { id: 'c', content: { en: '12:18', vi: '12:18' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '24:36 = 2:3 (divide by 12)!', vi: '24:36 = 2:3 (chia cho 12)!' }
    },
    {
      id: 'g5-m3-l8-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: Complete 5:7 = 15:___', vi: 'Kiểm tra: Hoàn thành 5:7 = 15:___' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '21', vi: '21' } },
        { id: 'b', content: { en: '20', vi: '20' } },
        { id: 'c', content: { en: '22', vi: '22' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '5×3 = 15, so 7×3 = 21!', vi: '5×3 = 15, nên 7×3 = 21!' }
    },
    {
      id: 'g5-m3-l8-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: Convert 3/5 to percentage', vi: 'Kiểm tra: Chuyển 3/5 thành phần trăm' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '35%', vi: '35%' } },
        { id: 'b', content: { en: '60%', vi: '60%' } },
        { id: 'c', content: { en: '53%', vi: '53%' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '3/5 = 0.6 = 60%!', vi: '3/5 = 0,6 = 60%!' }
    },
    {
      id: 'g5-m3-l8-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Assessment: Match all forms', vi: 'Kiểm tra: Ghép tất cả dạng' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'form1', content: '0.4' },
        { id: 'form2', content: '3/4' },
        { id: 'form3', content: '20%' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '40%', vi: '40%' }, correctItemIds: ['form1'] },
        { id: 'zone2', label: { en: '75%', vi: '75%' }, correctItemIds: ['form2'] },
        { id: 'zone3', label: { en: '1/5', vi: '1/5' }, correctItemIds: ['form3'] }
      ],
      explanation: { en: 'Excellent work!', vi: 'Làm việc xuất sắc!' }
    },
    {
      id: 'g5-m3-l8-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: 35% of 200 = ?', vi: 'Kiểm tra: 35% của 200 = ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '60', vi: '60' } },
        { id: 'b', content: { en: '70', vi: '70' } },
        { id: 'c', content: { en: '80', vi: '80' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '35% of 200 = 0.35 × 200 = 70!', vi: '35% của 200 = 0,35 × 200 = 70!' }
    },
    {
      id: 'g5-m3-l8-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: Convert 0.45 to percentage', vi: 'Kiểm tra: Chuyển 0,45 thành phần trăm' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '4.5%', vi: '4,5%' } },
        { id: 'b', content: { en: '45%', vi: '45%' } },
        { id: 'c', content: { en: '450%', vi: '450%' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '0.45 = 45% (multiply by 100)!', vi: '0,45 = 45% (nhân với 100)!' }
    },
    {
      id: 'g5-m3-l8-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: A school has 400 students. 65% walk to school. How many walk?', vi: 'Kiểm tra: Một trường có 400 học sinh. 65% đi bộ đến trường. Bao nhiêu người đi bộ?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '240 students', vi: '240 học sinh' } },
        { id: 'b', content: { en: '260 students', vi: '260 học sinh' } },
        { id: 'c', content: { en: '280 students', vi: '280 học sinh' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '65% of 400 = 0.65 × 400 = 260 students!', vi: '65% của 400 = 0,65 × 400 = 260 học sinh!' }
    },
    {
      id: 'g5-m3-l8-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Assessment: Match advanced problems', vi: 'Kiểm tra: Ghép bài toán nâng cao' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Ratio 18:24' },
        { id: 'left2', content: '7/10 as percent' },
        { id: 'left3', content: '45% of 180' },
        { id: 'left4', content: '0.85 as percent' }
      ],
      rightItems: [
        { id: 'right1', content: '3:4' },
        { id: 'right2', content: '70%' },
        { id: 'right3', content: '81' },
        { id: 'right4', content: '85%' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Outstanding! You mastered Module 3!', vi: 'Xuất sắc! Bạn đã thành thạo Module 3!' }
    }
  ],
  summary: {
    title: { en: 'Module 3 Complete! 🏆', vi: 'Hoàn thành Module 3! 🏆' },
    keyPoints: [
      { en: 'Mastered ratios and equivalent ratios', vi: 'Đã thành thạo tỉ lệ và tỉ lệ tương đương' },
      { en: 'Mastered percentages and conversions', vi: 'Đã thành thạo phần trăm và chuyển đổi' },
      { en: 'Ready for Module 4!', vi: 'Sẵn sàng cho Module 4!' }
    ],
    vocabularyReview: [
      { word: 'MASTERY', translation: 'Thành thạo', example: { en: 'Achieved MASTERY', vi: 'Đạt được THÀNH THẠO' } },
      { word: 'ASSESSMENT', translation: 'Kiểm tra', example: { en: 'Complete ASSESSMENT', vi: 'Hoàn thành KIỂM TRA' } }
    ]
  }
};

// Export all 8 lessons
export const grade5Module3CPALessons = [
  LESSON_G5_M3_L1_CPA,
  LESSON_G5_M3_L2_CPA,
  LESSON_G5_M3_L3_CPA,
  LESSON_G5_M3_L4_CPA,
  LESSON_G5_M3_L5_CPA,
  LESSON_G5_M3_L6_CPA,
  LESSON_G5_M3_L7_CPA,
  LESSON_G5_M3_L8_CPA
];
