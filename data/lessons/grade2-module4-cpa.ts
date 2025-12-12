/**
 * Grade 2 - Module 4: Division Foundations
 * CPA-Aligned Lessons with Visual Models
 * 
 * Module Structure: 8 Lessons
 * - Lesson 1: Understanding Division as Sharing
 * - Lesson 2: Division as Equal Groups
 * - Lesson 3: Division with Arrays
 * - Lesson 4: Division by 2
 * - Lesson 5: Division by 5
 * - Lesson 6: Division by 10
 * - Lesson 7: Mid-Module Review
 * - Lesson 8: Module Assessment
 */

import { 
  LessonContent, 
  ExerciseType, 
  DifficultyLevel
} from '../../types/exercise';

// ============================================================================
// LESSON 1: Understanding Division as Sharing
// ============================================================================

export const LESSON_G2_M4_L1_CPA: LessonContent = {
  lessonId: 'g2-m4-l1-cpa',
  introduction: {
    title: { en: 'Division as Sharing', vi: 'Phép chia như chia sẻ' },
    content: { en: 'Let\'s learn to share equally!', vi: 'Hãy học chia đều!' }
  },
  exercises: [
    {
      id: 'g2-m4-l1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Share 6 apples 🍎🍎🍎🍎🍎🍎 equally among 2 friends. How many apples does each friend get?', vi: 'Chia 6 quả táo 🍎🍎🍎🍎🍎🍎 đều cho 2 bạn. Mỗi bạn nhận được bao nhiêu quả táo?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'TWO', vi: 'HAI' } },
        { id: 'b', content: { en: 'THREE', vi: 'BA' } },
        { id: 'c', content: { en: 'FOUR', vi: 'BỐN' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '6 ÷ 2 = 3! Each friend gets 3 apples!', vi: '6 ÷ 2 = 3! Mỗi bạn nhận 3 quả táo!' }
    },
    {
      id: 'g2-m4-l1-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Share 8 cookies 🍪🍪🍪🍪🍪🍪🍪🍪 equally among 4 children. How many cookies does each child get?', vi: 'Chia 8 bánh quy 🍪🍪🍪🍪🍪🍪🍪🍪 đều cho 4 trẻ em. Mỗi trẻ nhận được bao nhiêu bánh quy?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 2,
      explanation: { en: '8 ÷ 4 = 2! Each child gets 2 cookies!', vi: '8 ÷ 4 = 2! Mỗi trẻ nhận 2 bánh quy!' }
    },
    {
      id: 'g2-m4-l1-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A picture shows 12 candies shared equally among 3 bags. How many candies in each bag?', vi: 'Một hình cho thấy 12 viên kẹo được chia đều vào 3 túi. Mỗi túi có bao nhiêu viên kẹo?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '3', vi: '3' } },
        { id: 'b', content: { en: '4', vi: '4' } },
        { id: 'c', content: { en: '5', vi: '5' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '12 ÷ 3 = 4 candies per bag!', vi: '12 ÷ 3 = 4 viên kẹo mỗi túi!' }
    },
    {
      id: 'g2-m4-l1-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match the sharing problem with answer', vi: 'Ghép bài toán chia với đáp án' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'ans1', content: '2' },
        { id: 'ans2', content: '3' },
        { id: 'ans3', content: '5' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '10 shared by 5', vi: '10 chia cho 5' }, correctItemIds: ['ans1'] },
        { id: 'zone2', label: { en: '15 shared by 5', vi: '15 chia cho 5' }, correctItemIds: ['ans2'] },
        { id: 'zone3', label: { en: '10 shared by 2', vi: '10 chia cho 2' }, correctItemIds: ['ans3'] }
      ],
      explanation: { en: 'Perfect! You understand sharing!', vi: 'Hoàn hảo! Bạn hiểu chia sẻ!' }
    },
    {
      id: 'g2-m4-l1-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 15 ÷ 3?', vi: '15 ÷ 3 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 5,
      explanation: { en: '15 ÷ 3 = 5!', vi: '15 ÷ 3 = 5!' }
    },
    {
      id: 'g2-m4-l1-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 20 ÷ 4?', vi: '20 ÷ 4 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 5,
      explanation: { en: '20 ÷ 4 = 5!', vi: '20 ÷ 4 = 5!' }
    },
    {
      id: 'g2-m4-l1-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Mom has 18 strawberries. She wants to share them equally among 3 children. How many strawberries does each child get?', vi: 'Mẹ có 18 quả dâu. Bà muốn chia đều cho 3 trẻ em. Mỗi trẻ nhận được bao nhiêu quả dâu?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 6,
      unit: { en: 'strawberries', vi: 'quả dâu' },
      explanation: { en: '18 ÷ 3 = 6 strawberries each!', vi: '18 ÷ 3 = 6 quả dâu mỗi người!' }
    },
    {
      id: 'g2-m4-l1-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match division problems', vi: 'Ghép bài toán chia' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '6 ÷ 2' },
        { id: 'left2', content: '12 ÷ 4' },
        { id: 'left3', content: '15 ÷ 5' },
        { id: 'left4', content: '9 ÷ 3' }
      ],
      rightItems: [
        { id: 'right1', content: '3' },
        { id: 'right2', content: '3' },
        { id: 'right3', content: '3' },
        { id: 'right4', content: '3' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'All equal 3! Great sharing!', vi: 'Tất cả đều bằng 3! Chia sẻ tốt!' }
    }
  ],
  summary: {
    title: { en: 'Great Start! ➗', vi: 'Khởi đầu tuyệt vời! ➗' },
    keyPoints: [
      { en: 'Division is sharing equally', vi: 'Phép chia là chia đều' },
      { en: 'Divide total by number of groups', vi: 'Chia tổng cho số nhóm' },
      { en: 'Each group gets equal amount!', vi: 'Mỗi nhóm nhận số lượng bằng nhau!' }
    ],
    vocabularyReview: [
      { word: 'DIVISION', translation: 'Phép chia', example: { en: 'DIVISION is sharing', vi: 'PHÉP CHIA là chia sẻ' } },
      { word: 'SHARE', translation: 'Chia sẻ', example: { en: 'SHARE equally', vi: 'CHIA SẺ đều' } }
    ]
  }
};

// ============================================================================
// LESSON 2: Division as Equal Groups
// ============================================================================

export const LESSON_G2_M4_L2_CPA: LessonContent = {
  lessonId: 'g2-m4-l2-cpa',
  introduction: {
    title: { en: 'Division as Equal Groups', vi: 'Phép chia như nhóm bằng nhau' },
    content: { en: 'Let\'s make equal groups!', vi: 'Hãy tạo nhóm bằng nhau!' }
  },
  exercises: [
    {
      id: 'g2-m4-l2-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Put 10 balls into groups of 2: 🔵🔵 | 🔵🔵 | 🔵🔵 | 🔵🔵 | 🔵🔵. How many groups?', vi: 'Xếp 10 quả bóng thành nhóm 2: 🔵🔵 | 🔵🔵 | 🔵🔵 | 🔵🔵 | 🔵🔵. Bao nhiêu nhóm?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'FOUR', vi: 'BỐN' } },
        { id: 'b', content: { en: 'FIVE', vi: 'NĂM' } },
        { id: 'c', content: { en: 'SIX', vi: 'SÁU' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '10 ÷ 2 = 5 groups!', vi: '10 ÷ 2 = 5 nhóm!' }
    },
    {
      id: 'g2-m4-l2-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Put 12 stars into groups of 3. How many groups can you make?', vi: 'Xếp 12 ngôi sao thành nhóm 3. Bạn có thể tạo bao nhiêu nhóm?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 4,
      explanation: { en: '12 ÷ 3 = 4 groups!', vi: '12 ÷ 3 = 4 nhóm!' }
    },
    {
      id: 'g2-m4-l2-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A picture shows 20 items arranged in groups of 5. How many groups are there?', vi: 'Một hình cho thấy 20 vật được xếp thành nhóm 5. Có bao nhiêu nhóm?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '3', vi: '3' } },
        { id: 'b', content: { en: '4', vi: '4' } },
        { id: 'c', content: { en: '5', vi: '5' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '20 ÷ 5 = 4 groups!', vi: '20 ÷ 5 = 4 nhóm!' }
    },
    {
      id: 'g2-m4-l2-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match division with number of groups', vi: 'Ghép phép chia với số nhóm' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'ans1', content: '3 groups' },
        { id: 'ans2', content: '4 groups' },
        { id: 'ans3', content: '5 groups' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '15 into groups of 5', vi: '15 thành nhóm 5' }, correctItemIds: ['ans1'] },
        { id: 'zone2', label: { en: '16 into groups of 4', vi: '16 thành nhóm 4' }, correctItemIds: ['ans2'] },
        { id: 'zone3', label: { en: '20 into groups of 4', vi: '20 thành nhóm 4' }, correctItemIds: ['ans3'] }
      ],
      explanation: { en: 'Perfect! You understand equal groups!', vi: 'Hoàn hảo! Bạn hiểu nhóm bằng nhau!' }
    },
    {
      id: 'g2-m4-l2-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'How many groups of 2 can you make from 14?', vi: 'Bạn có thể tạo bao nhiêu nhóm 2 từ 14?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 7,
      explanation: { en: '14 ÷ 2 = 7 groups!', vi: '14 ÷ 2 = 7 nhóm!' }
    },
    {
      id: 'g2-m4-l2-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'How many groups of 5 can you make from 25?', vi: 'Bạn có thể tạo bao nhiêu nhóm 5 từ 25?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 5,
      explanation: { en: '25 ÷ 5 = 5 groups!', vi: '25 ÷ 5 = 5 nhóm!' }
    },
    {
      id: 'g2-m4-l2-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A teacher has 24 pencils. She wants to put them into groups of 4. How many groups can she make?', vi: 'Một giáo viên có 24 cây bút chì. Cô ấy muốn xếp chúng thành nhóm 4. Cô ấy có thể tạo bao nhiêu nhóm?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 6,
      unit: { en: 'groups', vi: 'nhóm' },
      explanation: { en: '24 ÷ 4 = 6 groups!', vi: '24 ÷ 4 = 6 nhóm!' }
    },
    {
      id: 'g2-m4-l2-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match division with groups', vi: 'Ghép phép chia với nhóm' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '8 ÷ 2' },
        { id: 'left2', content: '12 ÷ 3' },
        { id: 'left3', content: '20 ÷ 5' },
        { id: 'left4', content: '16 ÷ 4' }
      ],
      rightItems: [
        { id: 'right1', content: '4 groups' },
        { id: 'right2', content: '4 groups' },
        { id: 'right3', content: '4 groups' },
        { id: 'right4', content: '4 groups' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'All make 4 groups! Excellent!', vi: 'Tất cả tạo 4 nhóm! Xuất sắc!' }
    }
  ],
  summary: {
    title: { en: 'Well Done! 👥', vi: 'Làm tốt lắm! 👥' },
    keyPoints: [
      { en: 'Division makes equal groups', vi: 'Phép chia tạo nhóm bằng nhau' },
      { en: 'Divide total by group size', vi: 'Chia tổng cho kích thước nhóm' },
      { en: 'Find how many groups!', vi: 'Tìm có bao nhiêu nhóm!' }
    ],
    vocabularyReview: [
      { word: 'EQUAL GROUPS', translation: 'Nhóm bằng nhau', example: { en: 'Make EQUAL GROUPS', vi: 'Tạo NHÓM BẰNG NHAU' } },
      { word: 'DIVIDE', translation: 'Chia', example: { en: 'DIVIDE into groups', vi: 'CHIA thành nhóm' } }
    ]
  }
};

// ============================================================================
// LESSON 3: Division with Arrays
// ============================================================================

export const LESSON_G2_M4_L3_CPA: LessonContent = {
  lessonId: 'g2-m4-l3-cpa',
  introduction: {
    title: { en: 'Division with Arrays', vi: 'Phép chia với mảng' },
    content: { en: 'Let\'s use arrays for division!', vi: 'Hãy dùng mảng cho phép chia!' }
  },
  exercises: [
    {
      id: 'g2-m4-l3-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Array: 🟥🟥🟥 (row 1), 🟥🟥🟥 (row 2), 🟥🟥🟥 (row 3), 🟥🟥🟥 (row 4). Total 12 items in 4 rows. How many in each row?', vi: 'Mảng: 🟥🟥🟥 (hàng 1), 🟥🟥🟥 (hàng 2), 🟥🟥🟥 (hàng 3), 🟥🟥🟥 (hàng 4). Tổng 12 vật trong 4 hàng. Mỗi hàng có bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'TWO', vi: 'HAI' } },
        { id: 'b', content: { en: 'THREE', vi: 'BA' } },
        { id: 'c', content: { en: 'FOUR', vi: 'BỐN' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '12 ÷ 4 = 3 in each row!', vi: '12 ÷ 4 = 3 trong mỗi hàng!' }
    },
    {
      id: 'g2-m4-l3-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'An array has 18 items in 3 rows. How many items in each row?', vi: 'Một mảng có 18 vật trong 3 hàng. Mỗi hàng có bao nhiêu vật?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 6,
      explanation: { en: '18 ÷ 3 = 6 items per row!', vi: '18 ÷ 3 = 6 vật mỗi hàng!' }
    },
    {
      id: 'g2-m4-l3-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A picture shows an array with 20 items in 5 rows. How many items in each row?', vi: 'Một hình cho thấy mảng có 20 vật trong 5 hàng. Mỗi hàng có bao nhiêu vật?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '3', vi: '3' } },
        { id: 'b', content: { en: '4', vi: '4' } },
        { id: 'c', content: { en: '5', vi: '5' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '20 ÷ 5 = 4 items per row!', vi: '20 ÷ 5 = 4 vật mỗi hàng!' }
    },
    {
      id: 'g2-m4-l3-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match array division', vi: 'Ghép phép chia mảng' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'ans1', content: '2 per row' },
        { id: 'ans2', content: '3 per row' },
        { id: 'ans3', content: '5 per row' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '10 items, 5 rows', vi: '10 vật, 5 hàng' }, correctItemIds: ['ans1'] },
        { id: 'zone2', label: { en: '15 items, 5 rows', vi: '15 vật, 5 hàng' }, correctItemIds: ['ans2'] },
        { id: 'zone3', label: { en: '20 items, 4 rows', vi: '20 vật, 4 hàng' }, correctItemIds: ['ans3'] }
      ],
      explanation: { en: 'Perfect! Arrays help visualize division!', vi: 'Hoàn hảo! Mảng giúp hình dung phép chia!' }
    },
    {
      id: 'g2-m4-l3-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'An array has 24 items in 4 rows. How many in each row?', vi: 'Một mảng có 24 vật trong 4 hàng. Mỗi hàng có bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 6,
      explanation: { en: '24 ÷ 4 = 6 per row!', vi: '24 ÷ 4 = 6 mỗi hàng!' }
    },
    {
      id: 'g2-m4-l3-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'An array has 30 items in 5 rows. How many in each row?', vi: 'Một mảng có 30 vật trong 5 hàng. Mỗi hàng có bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 6,
      explanation: { en: '30 ÷ 5 = 6 per row!', vi: '30 ÷ 5 = 6 mỗi hàng!' }
    },
    {
      id: 'g2-m4-l3-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A parking lot has 28 cars arranged in 4 equal rows. How many cars are in each row?', vi: 'Một bãi đỗ xe có 28 xe được xếp thành 4 hàng bằng nhau. Mỗi hàng có bao nhiêu xe?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 7,
      unit: { en: 'cars', vi: 'xe' },
      explanation: { en: '28 ÷ 4 = 7 cars per row!', vi: '28 ÷ 4 = 7 xe mỗi hàng!' }
    },
    {
      id: 'g2-m4-l3-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match array division problems', vi: 'Ghép bài toán chia mảng' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '10 items, 2 rows' },
        { id: 'left2', content: '15 items, 3 rows' },
        { id: 'left3', content: '20 items, 4 rows' },
        { id: 'left4', content: '25 items, 5 rows' }
      ],
      rightItems: [
        { id: 'right1', content: '5 per row' },
        { id: 'right2', content: '5 per row' },
        { id: 'right3', content: '5 per row' },
        { id: 'right4', content: '5 per row' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'All have 5 per row! Excellent!', vi: 'Tất cả đều có 5 mỗi hàng! Xuất sắc!' }
    }
  ],
  summary: {
    title: { en: 'Amazing! 📊', vi: 'Tuyệt vời! 📊' },
    keyPoints: [
      { en: 'Arrays show division visually', vi: 'Mảng cho thấy phép chia trực quan' },
      { en: 'Divide total by number of rows', vi: 'Chia tổng cho số hàng' },
      { en: 'Find items per row!', vi: 'Tìm vật mỗi hàng!' }
    ],
    vocabularyReview: [
      { word: 'ARRAY', translation: 'Mảng', example: { en: 'Use ARRAY for division', vi: 'Dùng MẢNG cho phép chia' } },
      { word: 'ROW', translation: 'Hàng', example: { en: 'Items per ROW', vi: 'Vật mỗi HÀNG' } }
    ]
  }
};

// ============================================================================
// LESSON 4: Division by 2
// ============================================================================

export const LESSON_G2_M4_L4_CPA: LessonContent = {
  lessonId: 'g2-m4-l4-cpa',
  introduction: {
    title: { en: 'Division by 2', vi: 'Chia cho 2' },
    content: { en: 'Let\'s divide by 2!', vi: 'Hãy chia cho 2!' }
  },
  exercises: [
    {
      id: 'g2-m4-l4-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Share 6 shoes 👟👟👟👟👟👟 into 2 equal groups (pairs). How many shoes in each group?', vi: 'Chia 6 giày 👟👟👟👟👟👟 thành 2 nhóm bằng nhau (đôi). Mỗi nhóm có bao nhiêu giày?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'TWO', vi: 'HAI' } },
        { id: 'b', content: { en: 'THREE', vi: 'BA' } },
        { id: 'c', content: { en: 'FOUR', vi: 'BỐN' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '6 ÷ 2 = 3!', vi: '6 ÷ 2 = 3!' }
    },
    {
      id: 'g2-m4-l4-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 8 ÷ 2?', vi: '8 ÷ 2 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 4,
      explanation: { en: '8 ÷ 2 = 4!', vi: '8 ÷ 2 = 4!' }
    },
    {
      id: 'g2-m4-l4-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at the pattern: 2÷2=1, 4÷2=2, 6÷2=3, 8÷2=4. What is 10÷2?', vi: 'Nhìn quy luật: 2÷2=1, 4÷2=2, 6÷2=3, 8÷2=4. 10÷2 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '4', vi: '4' } },
        { id: 'b', content: { en: '5', vi: '5' } },
        { id: 'c', content: { en: '6', vi: '6' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '10 ÷ 2 = 5!', vi: '10 ÷ 2 = 5!' }
    },
    {
      id: 'g2-m4-l4-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match division by 2', vi: 'Ghép phép chia cho 2' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'ans1', content: '3' },
        { id: 'ans2', content: '6' },
        { id: 'ans3', content: '8' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '6 ÷ 2', vi: '6 ÷ 2' }, correctItemIds: ['ans1'] },
        { id: 'zone2', label: { en: '12 ÷ 2', vi: '12 ÷ 2' }, correctItemIds: ['ans2'] },
        { id: 'zone3', label: { en: '16 ÷ 2', vi: '16 ÷ 2' }, correctItemIds: ['ans3'] }
      ],
      explanation: { en: 'Perfect! You know division by 2!', vi: 'Hoàn hảo! Bạn biết chia cho 2!' }
    },
    {
      id: 'g2-m4-l4-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 14 ÷ 2?', vi: '14 ÷ 2 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 7,
      explanation: { en: '14 ÷ 2 = 7!', vi: '14 ÷ 2 = 7!' }
    },
    {
      id: 'g2-m4-l4-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 18 ÷ 2?', vi: '18 ÷ 2 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 9,
      explanation: { en: '18 ÷ 2 = 9!', vi: '18 ÷ 2 = 9!' }
    },
    {
      id: 'g2-m4-l4-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Two friends share 16 marbles equally. How many marbles does each friend get?', vi: 'Hai bạn chia đều 16 viên bi. Mỗi bạn nhận được bao nhiêu viên bi?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 8,
      unit: { en: 'marbles', vi: 'viên bi' },
      explanation: { en: '16 ÷ 2 = 8 marbles each!', vi: '16 ÷ 2 = 8 viên bi mỗi người!' }
    },
    {
      id: 'g2-m4-l4-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match division by 2', vi: 'Ghép phép chia cho 2' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '4 ÷ 2' },
        { id: 'left2', content: '10 ÷ 2' },
        { id: 'left3', content: '12 ÷ 2' },
        { id: 'left4', content: '20 ÷ 2' }
      ],
      rightItems: [
        { id: 'right1', content: '2' },
        { id: 'right2', content: '5' },
        { id: 'right3', content: '6' },
        { id: 'right4', content: '10' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered dividing by 2!', vi: 'Xuất sắc! Bạn thành thạo chia cho 2!' }
    }
  ],
  summary: {
    title: { en: 'Great Work! ÷2', vi: 'Làm tốt lắm! ÷2' },
    keyPoints: [
      { en: 'Dividing by 2 is halving', vi: 'Chia cho 2 là chia đôi' },
      { en: 'Split into 2 equal parts', vi: 'Chia thành 2 phần bằng nhau' },
      { en: 'Think of pairs!', vi: 'Nghĩ về các đôi!' }
    ],
    vocabularyReview: [
      { word: 'HALF', translation: 'Một nửa', example: { en: 'HALF of the number', vi: 'MỘT NỬA của số' } },
      { word: 'DIVIDE BY 2', translation: 'Chia cho 2', example: { en: 'DIVIDE BY 2', vi: 'CHIA CHO 2' } }
    ]
  }
};

// ============================================================================
// LESSON 5: Division by 5
// ============================================================================

export const LESSON_G2_M4_L5_CPA: LessonContent = {
  lessonId: 'g2-m4-l5-cpa',
  introduction: {
    title: { en: 'Division by 5', vi: 'Chia cho 5' },
    content: { en: 'Let\'s divide by 5!', vi: 'Hãy chia cho 5!' }
  },
  exercises: [
    {
      id: 'g2-m4-l5-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Share 15 fingers 🖐️🖐️🖐️ (3 hands) equally among 5 children. How many fingers does each child get?', vi: 'Chia 15 ngón tay 🖐️🖐️🖐️ (3 bàn tay) đều cho 5 trẻ em. Mỗi trẻ nhận được bao nhiêu ngón?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'TWO', vi: 'HAI' } },
        { id: 'b', content: { en: 'THREE', vi: 'BA' } },
        { id: 'c', content: { en: 'FOUR', vi: 'BỐN' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '15 ÷ 5 = 3!', vi: '15 ÷ 5 = 3!' }
    },
    {
      id: 'g2-m4-l5-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 20 ÷ 5?', vi: '20 ÷ 5 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 4,
      explanation: { en: '20 ÷ 5 = 4!', vi: '20 ÷ 5 = 4!' }
    },
    {
      id: 'g2-m4-l5-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at the pattern: 5÷5=1, 10÷5=2, 15÷5=3, 20÷5=4. What is 25÷5?', vi: 'Nhìn quy luật: 5÷5=1, 10÷5=2, 15÷5=3, 20÷5=4. 25÷5 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '4', vi: '4' } },
        { id: 'b', content: { en: '5', vi: '5' } },
        { id: 'c', content: { en: '6', vi: '6' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '25 ÷ 5 = 5!', vi: '25 ÷ 5 = 5!' }
    },
    {
      id: 'g2-m4-l5-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match division by 5', vi: 'Ghép phép chia cho 5' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'ans1', content: '2' },
        { id: 'ans2', content: '5' },
        { id: 'ans3', content: '7' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '10 ÷ 5', vi: '10 ÷ 5' }, correctItemIds: ['ans1'] },
        { id: 'zone2', label: { en: '25 ÷ 5', vi: '25 ÷ 5' }, correctItemIds: ['ans2'] },
        { id: 'zone3', label: { en: '35 ÷ 5', vi: '35 ÷ 5' }, correctItemIds: ['ans3'] }
      ],
      explanation: { en: 'Perfect! You know division by 5!', vi: 'Hoàn hảo! Bạn biết chia cho 5!' }
    },
    {
      id: 'g2-m4-l5-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 30 ÷ 5?', vi: '30 ÷ 5 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 6,
      explanation: { en: '30 ÷ 5 = 6!', vi: '30 ÷ 5 = 6!' }
    },
    {
      id: 'g2-m4-l5-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 40 ÷ 5?', vi: '40 ÷ 5 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 8,
      explanation: { en: '40 ÷ 5 = 8!', vi: '40 ÷ 5 = 8!' }
    },
    {
      id: 'g2-m4-l5-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A teacher has 45 stickers. She wants to give them equally to 5 students. How many stickers does each student get?', vi: 'Một giáo viên có 45 nhãn dán. Cô ấy muốn cho đều cho 5 học sinh. Mỗi học sinh nhận được bao nhiêu nhãn dán?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 9,
      unit: { en: 'stickers', vi: 'nhãn dán' },
      explanation: { en: '45 ÷ 5 = 9 stickers each!', vi: '45 ÷ 5 = 9 nhãn dán mỗi người!' }
    },
    {
      id: 'g2-m4-l5-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match division by 5', vi: 'Ghép phép chia cho 5' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '15 ÷ 5' },
        { id: 'left2', content: '20 ÷ 5' },
        { id: 'left3', content: '35 ÷ 5' },
        { id: 'left4', content: '50 ÷ 5' }
      ],
      rightItems: [
        { id: 'right1', content: '3' },
        { id: 'right2', content: '4' },
        { id: 'right3', content: '7' },
        { id: 'right4', content: '10' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered dividing by 5!', vi: 'Xuất sắc! Bạn thành thạo chia cho 5!' }
    }
  ],
  summary: {
    title: { en: 'Fantastic! ÷5', vi: 'Tuyệt vời! ÷5' },
    keyPoints: [
      { en: 'Dividing by 5 is easy!', vi: 'Chia cho 5 dễ dàng!' },
      { en: 'Think of groups of 5', vi: 'Nghĩ về nhóm 5' },
      { en: 'Use hands with 5 fingers!', vi: 'Dùng bàn tay có 5 ngón!' }
    ],
    vocabularyReview: [
      { word: 'DIVIDE BY 5', translation: 'Chia cho 5', example: { en: 'DIVIDE BY 5', vi: 'CHIA CHO 5' } },
      { word: 'QUOTIENT', translation: 'Thương', example: { en: 'The QUOTIENT', vi: 'THƯƠNG' } }
    ]
  }
};

// ============================================================================
// LESSON 6: Division by 10
// ============================================================================

export const LESSON_G2_M4_L6_CPA: LessonContent = {
  lessonId: 'g2-m4-l6-cpa',
  introduction: {
    title: { en: 'Division by 10', vi: 'Chia cho 10' },
    content: { en: 'Let\'s divide by 10!', vi: 'Hãy chia cho 10!' }
  },
  exercises: [
    {
      id: 'g2-m4-l6-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Share 30 items into groups of 10: 🟦🟦🟦🟦🟦🟦🟦🟦🟦🟦 | 🟦🟦🟦🟦🟦🟦🟦🟦🟦🟦 | 🟦🟦🟦🟦🟦🟦🟦🟦🟦🟦. How many groups?', vi: 'Chia 30 vật thành nhóm 10: 🟦🟦🟦🟦🟦🟦🟦🟦🟦🟦 | 🟦🟦🟦🟦🟦🟦🟦🟦🟦🟦 | 🟦🟦🟦🟦🟦🟦🟦🟦🟦🟦. Bao nhiêu nhóm?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'TWO', vi: 'HAI' } },
        { id: 'b', content: { en: 'THREE', vi: 'BA' } },
        { id: 'c', content: { en: 'FOUR', vi: 'BỐN' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '30 ÷ 10 = 3 groups!', vi: '30 ÷ 10 = 3 nhóm!' }
    },
    {
      id: 'g2-m4-l6-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 40 ÷ 10?', vi: '40 ÷ 10 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 4,
      explanation: { en: '40 ÷ 10 = 4!', vi: '40 ÷ 10 = 4!' }
    },
    {
      id: 'g2-m4-l6-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at the pattern: 10÷10=1, 20÷10=2, 30÷10=3, 40÷10=4. What is 50÷10?', vi: 'Nhìn quy luật: 10÷10=1, 20÷10=2, 30÷10=3, 40÷10=4. 50÷10 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '4', vi: '4' } },
        { id: 'b', content: { en: '5', vi: '5' } },
        { id: 'c', content: { en: '6', vi: '6' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '50 ÷ 10 = 5! Remove the zero!', vi: '50 ÷ 10 = 5! Bỏ số 0!' }
    },
    {
      id: 'g2-m4-l6-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match division by 10', vi: 'Ghép phép chia cho 10' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'ans1', content: '2' },
        { id: 'ans2', content: '6' },
        { id: 'ans3', content: '8' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '20 ÷ 10', vi: '20 ÷ 10' }, correctItemIds: ['ans1'] },
        { id: 'zone2', label: { en: '60 ÷ 10', vi: '60 ÷ 10' }, correctItemIds: ['ans2'] },
        { id: 'zone3', label: { en: '80 ÷ 10', vi: '80 ÷ 10' }, correctItemIds: ['ans3'] }
      ],
      explanation: { en: 'Perfect! Just remove the zero!', vi: 'Hoàn hảo! Chỉ cần bỏ số 0!' }
    },
    {
      id: 'g2-m4-l6-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 60 ÷ 10?', vi: '60 ÷ 10 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 6,
      explanation: { en: '60 ÷ 10 = 6!', vi: '60 ÷ 10 = 6!' }
    },
    {
      id: 'g2-m4-l6-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 90 ÷ 10?', vi: '90 ÷ 10 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 9,
      explanation: { en: '90 ÷ 10 = 9!', vi: '90 ÷ 10 = 9!' }
    },
    {
      id: 'g2-m4-l6-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A store has 70 pencils. They want to pack them into boxes of 10. How many boxes do they need?', vi: 'Một cửa hàng có 70 cây bút chì. Họ muốn đóng gói chúng vào hộp 10 cây. Họ cần bao nhiêu hộp?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 7,
      unit: { en: 'boxes', vi: 'hộp' },
      explanation: { en: '70 ÷ 10 = 7 boxes!', vi: '70 ÷ 10 = 7 hộp!' }
    },
    {
      id: 'g2-m4-l6-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match division by 10', vi: 'Ghép phép chia cho 10' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '30 ÷ 10' },
        { id: 'left2', content: '50 ÷ 10' },
        { id: 'left3', content: '70 ÷ 10' },
        { id: 'left4', content: '100 ÷ 10' }
      ],
      rightItems: [
        { id: 'right1', content: '3' },
        { id: 'right2', content: '5' },
        { id: 'right3', content: '7' },
        { id: 'right4', content: '10' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! Dividing by 10 is easy!', vi: 'Xuất sắc! Chia cho 10 dễ dàng!' }
    }
  ],
  summary: {
    title: { en: 'Amazing! ÷10', vi: 'Tuyệt vời! ÷10' },
    keyPoints: [
      { en: 'Dividing by 10 removes a zero!', vi: 'Chia cho 10 bỏ số 0!' },
      { en: 'Think of groups of 10', vi: 'Nghĩ về nhóm 10' },
      { en: 'Division by 10 is easiest!', vi: 'Chia cho 10 dễ nhất!' }
    ],
    vocabularyReview: [
      { word: 'DIVIDE BY 10', translation: 'Chia cho 10', example: { en: 'DIVIDE BY 10', vi: 'CHIA CHO 10' } },
      { word: 'TENS', translation: 'Chục', example: { en: 'Groups of TENS', vi: 'Nhóm CHỤC' } }
    ]
  }
};

// ============================================================================
// LESSON 7: Mid-Module Review
// ============================================================================

export const LESSON_G2_M4_L7_CPA: LessonContent = {
  lessonId: 'g2-m4-l7-cpa',
  introduction: {
    title: { en: 'Mid-Module Review', vi: 'Ôn tập giữa module' },
    content: { en: 'Let\'s review division!', vi: 'Hãy ôn tập phép chia!' }
  },
  exercises: [
    {
      id: 'g2-m4-l7-ex1',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Share 12 equally among 3. How many does each get?', vi: 'Chia 12 đều cho 3. Mỗi người nhận được bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 4,
      explanation: { en: '12 ÷ 3 = 4!', vi: '12 ÷ 3 = 4!' }
    },
    {
      id: 'g2-m4-l7-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'How many groups of 5 can you make from 20?', vi: 'Bạn có thể tạo bao nhiêu nhóm 5 từ 20?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 4,
      explanation: { en: '20 ÷ 5 = 4 groups!', vi: '20 ÷ 5 = 4 nhóm!' }
    },
    {
      id: 'g2-m4-l7-ex3',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 16 ÷ 2?', vi: '16 ÷ 2 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 8,
      explanation: { en: '16 ÷ 2 = 8!', vi: '16 ÷ 2 = 8!' }
    },
    {
      id: 'g2-m4-l7-ex4',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 35 ÷ 5?', vi: '35 ÷ 5 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 7,
      explanation: { en: '35 ÷ 5 = 7!', vi: '35 ÷ 5 = 7!' }
    },
    {
      id: 'g2-m4-l7-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 80 ÷ 10?', vi: '80 ÷ 10 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 8,
      explanation: { en: '80 ÷ 10 = 8!', vi: '80 ÷ 10 = 8!' }
    },
    {
      id: 'g2-m4-l7-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'An array has 24 items in 4 rows. How many in each row?', vi: 'Một mảng có 24 vật trong 4 hàng. Mỗi hàng có bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 6,
      explanation: { en: '24 ÷ 4 = 6 per row!', vi: '24 ÷ 4 = 6 mỗi hàng!' }
    },
    {
      id: 'g2-m4-l7-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A baker made 30 cookies. She puts them into bags of 5. How many bags does she need?', vi: 'Một thợ làm bánh làm 30 bánh quy. Cô ấy xếp chúng vào túi 5 cái. Cô ấy cần bao nhiêu túi?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 6,
      unit: { en: 'bags', vi: 'túi' },
      explanation: { en: '30 ÷ 5 = 6 bags!', vi: '30 ÷ 5 = 6 túi!' }
    },
    {
      id: 'g2-m4-l7-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Review: Match all division', vi: 'Ôn tập: Ghép tất cả phép chia' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '18 ÷ 2' },
        { id: 'left2', content: '25 ÷ 5' },
        { id: 'left3', content: '50 ÷ 10' },
        { id: 'left4', content: '10 ÷ 2' }
      ],
      rightItems: [
        { id: 'right1', content: '9' },
        { id: 'right2', content: '5' },
        { id: 'right3', content: '5' },
        { id: 'right4', content: '5' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right2' },
        { leftId: 'left4', rightId: 'right2' }
      ],
      explanation: { en: 'Great review!', vi: 'Ôn tập tốt!' }
    }
  ],
  summary: {
    title: { en: 'Great Review! 🎯', vi: 'Ôn tập tốt! 🎯' },
    keyPoints: [
      { en: 'You reviewed division concepts', vi: 'Bạn đã ôn tập khái niệm phép chia' },
      { en: 'Sharing, groups, arrays', vi: 'Chia sẻ, nhóm, mảng' },
      { en: 'Division by 2, 5, 10!', vi: 'Chia cho 2, 5, 10!' }
    ],
    vocabularyReview: [
      { word: 'REVIEW', translation: 'Ôn tập', example: { en: 'REVIEW division', vi: 'ÔN TẬP phép chia' } }
    ]
  }
};

// ============================================================================
// LESSON 8: Module Assessment
// ============================================================================

export const LESSON_G2_M4_L8_CPA: LessonContent = {
  lessonId: 'g2-m4-l8-cpa',
  introduction: {
    title: { en: 'Module Assessment', vi: 'Đánh giá module' },
    content: { en: 'Show what you learned!', vi: 'Cho thấy những gì bạn đã học!' }
  },
  exercises: [
    {
      id: 'g2-m4-l8-ex1',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Share 14 equally among 2. How many does each get?', vi: 'Chia 14 đều cho 2. Mỗi người nhận được bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 7,
      explanation: { en: '14 ÷ 2 = 7!', vi: '14 ÷ 2 = 7!' }
    },
    {
      id: 'g2-m4-l8-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'How many groups of 5 can you make from 30?', vi: 'Bạn có thể tạo bao nhiêu nhóm 5 từ 30?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 6,
      explanation: { en: '30 ÷ 5 = 6 groups!', vi: '30 ÷ 5 = 6 nhóm!' }
    },
    {
      id: 'g2-m4-l8-ex3',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 18 ÷ 2?', vi: '18 ÷ 2 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 9,
      explanation: { en: '18 ÷ 2 = 9!', vi: '18 ÷ 2 = 9!' }
    },
    {
      id: 'g2-m4-l8-ex4',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 40 ÷ 5?', vi: '40 ÷ 5 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 8,
      explanation: { en: '40 ÷ 5 = 8!', vi: '40 ÷ 5 = 8!' }
    },
    {
      id: 'g2-m4-l8-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 70 ÷ 10?', vi: '70 ÷ 10 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 7,
      explanation: { en: '70 ÷ 10 = 7!', vi: '70 ÷ 10 = 7!' }
    },
    {
      id: 'g2-m4-l8-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'An array has 32 items in 4 rows. How many in each row?', vi: 'Một mảng có 32 vật trong 4 hàng. Mỗi hàng có bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 8,
      explanation: { en: '32 ÷ 4 = 8 per row!', vi: '32 ÷ 4 = 8 mỗi hàng!' }
    },
    {
      id: 'g2-m4-l8-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Final challenge: A farmer has 50 eggs. He packs them into cartons of 10. He sells 2 cartons. How many eggs did he sell?', vi: 'Thử thách cuối: Một nông dân có 50 quả trứng. Anh ấy đóng gói chúng vào hộp 10 quả. Anh ấy bán 2 hộp. Anh ấy đã bán bao nhiêu quả trứng?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 20,
      unit: { en: 'eggs', vi: 'quả trứng' },
      explanation: { en: '2 cartons × 10 eggs = 20 eggs sold!', vi: '2 hộp × 10 quả trứng = 20 quả trứng đã bán!' }
    },
    {
      id: 'g2-m4-l8-ex8',
      type: ExerciseType.SORTING,
      question: { en: 'Sort these quotients from smallest to largest', vi: 'Sắp xếp các thương từ nhỏ đến lớn' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      items: [
        { id: 'ans1', content: '20÷5=4' },
        { id: 'ans2', content: '30÷10=3' },
        { id: 'ans3', content: '18÷2=9' },
        { id: 'ans4', content: '35÷5=7' }
      ],
      correctOrder: ['ans2', 'ans1', 'ans4', 'ans3'],
      sortCriteria: { en: 'Smallest to Largest', vi: 'Nhỏ nhất đến lớn nhất' },
      explanation: { en: 'Perfect! 3, 4, 7, 9!', vi: 'Hoàn hảo! 3, 4, 7, 9!' }
    }
  ],
  summary: {
    title: { en: 'Module Complete! 🏆', vi: 'Hoàn thành module! 🏆' },
    keyPoints: [
      { en: 'You mastered division foundations!', vi: 'Bạn đã thành thạo nền tảng phép chia!' },
      { en: 'Sharing, groups, arrays', vi: 'Chia sẻ, nhóm, mảng' },
      { en: 'Division by 2, 5, 10!', vi: 'Chia cho 2, 5, 10!' }
    ],
    vocabularyReview: [
      { word: 'DIVISION', translation: 'Phép chia', example: { en: 'DIVISION mastery', vi: 'Thành thạo PHÉP CHIA' } },
      { word: 'QUOTIENT', translation: 'Thương', example: { en: 'The QUOTIENT', vi: 'THƯƠNG' } }
    ]
  }
};

// Export all lessons
export const grade2Module4CPALessons = [
  LESSON_G2_M4_L1_CPA,
  LESSON_G2_M4_L2_CPA,
  LESSON_G2_M4_L3_CPA,
  LESSON_G2_M4_L4_CPA,
  LESSON_G2_M4_L5_CPA,
  LESSON_G2_M4_L6_CPA,
  LESSON_G2_M4_L7_CPA,
  LESSON_G2_M4_L8_CPA
];
