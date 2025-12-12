/**
 * Grade 1 - Module 5: Measurement and Data
 * CPA-Aligned Lessons with Visual Models
 * 
 * Module Structure: 8 Lessons
 * - Lesson 1: Comparing Length
 * - Lesson 2: Measuring with Non-Standard Units
 * - Lesson 3: Telling Time to the Hour
 * - Lesson 4: Telling Time to the Half Hour
 * - Lesson 5: Organizing Data with Tally Charts
 * - Lesson 6: Reading Picture Graphs
 * - Lesson 7: Mid-Module Review
 * - Lesson 8: Module Assessment
 */

import { 
  LessonContent, 
  ExerciseType, 
  DifficultyLevel
} from '../../types/exercise';

// ============================================================================
// LESSON 1: Comparing Length
// ============================================================================

export const LESSON_G1_M5_L1_CPA: LessonContent = {
  lessonId: 'g1-m5-l1-cpa',
  introduction: {
    title: { en: 'Comparing Length', vi: 'So sánh chiều dài' },
    content: { en: 'Let\'s compare how long things are!', vi: 'Hãy so sánh độ dài của các vật!' }
  },
  exercises: [
    {
      id: 'g1-m5-l1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at these lines. Which is longer?', vi: 'Nhìn các đường này. Đường nào dài hơn?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      image: '━━━ (Line A) vs ━━━━━━ (Line B)',
      options: [
        { id: 'a', content: { en: 'Line A', vi: 'Đường A' } },
        { id: 'b', content: { en: 'Line B', vi: 'Đường B' } },
        { id: 'c', content: { en: 'Same length', vi: 'Dài bằng nhau' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Line B is longer than Line A', vi: 'Đường B dài hơn đường A' }
    },
    {
      id: 'g1-m5-l1-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which is longer? 🚗 or 🚌', vi: 'Cái nào dài hơn? 🚗 hay 🚌' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'Car 🚗', vi: 'Xe hơi 🚗' } },
        { id: 'b', content: { en: 'Bus 🚌', vi: 'Xe buýt 🚌' } },
        { id: 'c', content: { en: 'Same length', vi: 'Dài bằng nhau' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Bus 🚌 is longer than car 🚗', vi: 'Xe buýt 🚌 dài hơn xe hơi 🚗' }
    },
    {
      id: 'g1-m5-l1-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which ribbon is the longest? 🔴 or 🔵 or 🟢', vi: 'Dải ruy băng nào dài nhất? 🔴 hay 🔵 hay 🟢' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      image: '🔴━━ 🔵━━━━ 🟢━━━━━━',
      options: [
        { id: 'a', content: { en: 'Red 🔴', vi: 'Đỏ 🔴' } },
        { id: 'b', content: { en: 'Blue 🔵', vi: 'Xanh 🔵' } },
        { id: 'c', content: { en: 'Green 🟢', vi: 'Xanh lá 🟢' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: 'Green 🟢 is the longest!', vi: 'Xanh lá 🟢 dài nhất!' }
    },
    {
      id: 'g1-m5-l1-ex4',
      type: ExerciseType.SORTING,
      question: { en: 'Sort these from shortest to longest', vi: 'Sắp xếp từ ngắn nhất đến dài nhất' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      items: [
        { id: 'item1', content: '🐜 ant (tiny)' },
        { id: 'item2', content: '🐕 dog (medium)' },
        { id: 'item3', content: '🐘 elephant (big)' }
      ],
      correctOrder: ['item1', 'item2', 'item3'],
      sortCriteria: { en: 'Shortest to Longest', vi: 'Ngắn nhất đến dài nhất' },
      explanation: { en: 'Ant is shortest, elephant is longest!', vi: 'Kiến ngắn nhất, voi dài nhất!' }
    },
    {
      id: 'g1-m5-l1-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which word describes something LONGER?', vi: 'Từ nào mô tả cái gì đó DÀI HƠN?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'SHORTER', vi: 'NGẮN HƠN' } },
        { id: 'b', content: { en: 'LONGER', vi: 'DÀI HƠN' } },
        { id: 'c', content: { en: 'SAME', vi: 'BẰNG NHAU' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'LONGER means more length!', vi: 'DÀI HƠN có nghĩa là có chiều dài nhiều hơn!' }
    },
    {
      id: 'g1-m5-l1-ex6',
      type: ExerciseType.TRUE_FALSE,
      question: { en: 'Is this correct?', vi: 'Điều này có đúng không?' },
      statement: { en: 'A snake is longer than a worm', vi: 'Con rắn dài hơn con giun' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: true,
      explanation: { en: 'YES! A snake is longer than a worm!', vi: 'ĐÚNG! Con rắn dài hơn con giun!' }
    },
    {
      id: 'g1-m5-l1-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Tom has a rope that is 5 steps long. Lisa has a rope that is 8 steps long. Whose rope is longer?', vi: 'Tom có một sợi dây dài 5 bước. Lisa có một sợi dây dài 8 bước. Dây của ai dài hơn?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: 'Tom\'s rope', vi: 'Dây của Tom' } },
        { id: 'b', content: { en: 'Lisa\'s rope', vi: 'Dây của Lisa' } },
        { id: 'c', content: { en: 'Same length', vi: 'Cùng chiều dài' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Lisa\'s rope is longer! 8 steps > 5 steps!', vi: 'Dây của Lisa dài hơn! 8 bước > 5 bước!' }
    },
    {
      id: 'g1-m5-l1-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match objects with their length comparison', vi: 'Ghép đồ vật với so sánh chiều dài' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Crayon vs Pencil' },
        { id: 'left2', content: 'Book vs Notebook' },
        { id: 'left3', content: 'Ruler vs Eraser' },
        { id: 'left4', content: 'Train vs Car' }
      ],
      rightItems: [
        { id: 'right1', content: 'Pencil longer' },
        { id: 'right2', content: 'Book longer' },
        { id: 'right3', content: 'Ruler longer' },
        { id: 'right4', content: 'Train longer' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Great! You can compare lengths!', vi: 'Tuyệt! Bạn có thể so sánh chiều dài!' }
    }
  ],
  summary: {
    title: { en: 'Excellent! 📏', vi: 'Xuất sắc! 📏' },
    keyPoints: [
      { en: 'You learned to compare lengths', vi: 'Bạn đã học so sánh chiều dài' },
      { en: 'Longer means more length', vi: 'Dài hơn có nghĩa là có chiều dài nhiều hơn' },
      { en: 'Shorter means less length', vi: 'Ngắn hơn có nghĩa là có chiều dài ít hơn' }
    ],
    vocabularyReview: [
      { word: 'LONGER', translation: 'Dài hơn', example: { en: 'This is LONGER', vi: 'Cái này DÀI HƠN' } },
      { word: 'SHORTER', translation: 'Ngắn hơn', example: { en: 'This is SHORTER', vi: 'Cái này NGẮN HƠN' } },
      { word: 'LENGTH', translation: 'Chiều dài', example: { en: 'Compare LENGTH', vi: 'So sánh CHIỀU DÀI' } }
    ]
  }
};

// ============================================================================
// LESSON 2: Measuring with Non-Standard Units
// ============================================================================

export const LESSON_G1_M5_L2_CPA: LessonContent = {
  lessonId: 'g1-m5-l2-cpa',
  introduction: {
    title: { en: 'Measuring with Non-Standard Units', vi: 'Đo bằng đơn vị không chuẩn' },
    content: { en: 'Let\'s measure using paper clips and blocks!', vi: 'Hãy đo bằng kẹp giấy và khối!' }
  },
  exercises: [
    {
      id: 'g1-m5-l2-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A pencil is 📎📎📎📎📎 (5 paper clips long). How many paper clips?', vi: 'Một cây bút chì dài 📎📎📎📎📎 (5 kẹp giấy). Bao nhiêu kẹp giấy?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'THREE', vi: 'BA' } },
        { id: 'b', content: { en: 'FOUR', vi: 'BỐN' } },
        { id: 'c', content: { en: 'FIVE', vi: 'NĂM' } },
        { id: 'd', content: { en: 'SIX', vi: 'SÁU' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: 'The pencil is 5 paper clips long!', vi: 'Cây bút chì dài 5 kẹp giấy!' }
    },
    {
      id: 'g1-m5-l2-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Count the blocks: 🟦🟦🟦🟦🟦🟦🟦. The book is how many blocks long?', vi: 'Đếm các khối: 🟦🟦🟦🟦🟦🟦🟦. Quyển sách dài bao nhiêu khối?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 7,
      unit: { en: 'blocks', vi: 'khối' },
      explanation: { en: 'The book is 7 blocks long!', vi: 'Quyển sách dài 7 khối!' }
    },
    {
      id: 'g1-m5-l2-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at the picture. The desk is 10 hands long. The chair is 6 hands long. Which is longer?', vi: 'Nhìn hình. Bàn dài 10 bàn tay. Ghế dài 6 bàn tay. Cái nào dài hơn?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'The desk', vi: 'Cái bàn' } },
        { id: 'b', content: { en: 'The chair', vi: 'Cái ghế' } },
        { id: 'c', content: { en: 'Same', vi: 'Bằng nhau' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'The desk is longer! 10 hands > 6 hands!', vi: 'Cái bàn dài hơn! 10 bàn tay > 6 bàn tay!' }
    },
    {
      id: 'g1-m5-l2-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match objects with their measurements', vi: 'Ghép đồ vật với số đo' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'meas1', content: '4 blocks' },
        { id: 'meas2', content: '8 blocks' },
        { id: 'meas3', content: '12 blocks' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Eraser', vi: 'Cục tẩy' }, correctItemIds: ['meas1'] },
        { id: 'zone2', label: { en: 'Notebook', vi: 'Sổ tay' }, correctItemIds: ['meas2'] },
        { id: 'zone3', label: { en: 'Ruler', vi: 'Thước kẻ' }, correctItemIds: ['meas3'] }
      ],
      explanation: { en: 'Perfect! You can measure with blocks!', vi: 'Hoàn hảo! Bạn có thể đo bằng khối!' }
    },
    {
      id: 'g1-m5-l2-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A table is 15 paper clips long. How many paper clips?', vi: 'Một cái bàn dài 15 kẹp giấy. Bao nhiêu kẹp giấy?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 15,
      unit: { en: 'paper clips', vi: 'kẹp giấy' },
      explanation: { en: '15 paper clips!', vi: '15 kẹp giấy!' }
    },
    {
      id: 'g1-m5-l2-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which unit would you use to measure a book?', vi: 'Bạn sẽ dùng đơn vị nào để đo một quyển sách?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Paper clips', vi: 'Kẹp giấy' } },
        { id: 'b', content: { en: 'Blocks', vi: 'Khối' } },
        { id: 'c', content: { en: 'Both work!', vi: 'Cả hai đều được!' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: 'Both work! You can use any unit to measure!', vi: 'Cả hai đều được! Bạn có thể dùng bất kỳ đơn vị nào để đo!' }
    },
    {
      id: 'g1-m5-l2-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Sarah measured her crayon with blocks. It was 6 blocks long. Then she measured her pencil. It was 9 blocks long. How much longer is the pencil?', vi: 'Sarah đo bút màu của mình bằng khối. Nó dài 6 khối. Sau đó cô ấy đo bút chì. Nó dài 9 khối. Bút chì dài hơn bao nhiêu?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 3,
      unit: { en: 'blocks', vi: 'khối' },
      explanation: { en: '9 - 6 = 3 blocks longer!', vi: '9 - 6 = 3 khối dài hơn!' }
    },
    {
      id: 'g1-m5-l2-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match measurements', vi: 'Ghép các số đo' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '5 clips' },
        { id: 'left2', content: '10 blocks' },
        { id: 'left3', content: '8 hands' },
        { id: 'left4', content: '12 clips' }
      ],
      rightItems: [
        { id: 'right1', content: 'Short pencil' },
        { id: 'right2', content: 'Medium book' },
        { id: 'right3', content: 'Small desk' },
        { id: 'right4', content: 'Long ruler' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Great! You understand measuring!', vi: 'Tuyệt! Bạn hiểu về đo lường!' }
    }
  ],
  summary: {
    title: { en: 'Well Done! 📐', vi: 'Làm tốt lắm! 📐' },
    keyPoints: [
      { en: 'You learned to measure with non-standard units', vi: 'Bạn đã học đo bằng đơn vị không chuẩn' },
      { en: 'Paper clips, blocks, and hands can measure', vi: 'Kẹp giấy, khối và bàn tay có thể đo' },
      { en: 'Count the units to find length', vi: 'Đếm các đơn vị để tìm chiều dài' }
    ],
    vocabularyReview: [
      { word: 'MEASURE', translation: 'Đo', example: { en: 'MEASURE length', vi: 'ĐO chiều dài' } },
      { word: 'UNIT', translation: 'Đơn vị', example: { en: 'Use a UNIT', vi: 'Dùng ĐƠN VỊ' } }
    ]
  }
};

// ============================================================================
// LESSON 3: Telling Time to the Hour
// ============================================================================

export const LESSON_G1_M5_L3_CPA: LessonContent = {
  lessonId: 'g1-m5-l3-cpa',
  introduction: {
    title: { en: 'Telling Time to the Hour', vi: 'Xem giờ đúng giờ' },
    content: { en: 'Let\'s learn to tell time!', vi: 'Hãy học xem giờ!' }
  },
  exercises: [
    {
      id: 'g1-m5-l3-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'The clock shows 🕐. The short hand points to 1. What time is it?', vi: 'Đồng hồ cho thấy 🕐. Kim ngắn chỉ vào 1. Mấy giờ rồi?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'ONE o\'clock', vi: 'MỘT giờ' } },
        { id: 'b', content: { en: 'TWO o\'clock', vi: 'HAI giờ' } },
        { id: 'c', content: { en: 'THREE o\'clock', vi: 'BA giờ' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'It\'s 1 o\'clock!', vi: 'Bây giờ là 1 giờ!' }
    },
    {
      id: 'g1-m5-l3-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at the clock 🕕. What time is it?', vi: 'Nhìn đồng hồ 🕕. Mấy giờ rồi?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'FOUR o\'clock', vi: 'BỐN giờ' } },
        { id: 'b', content: { en: 'FIVE o\'clock', vi: 'NĂM giờ' } },
        { id: 'c', content: { en: 'SIX o\'clock', vi: 'SÁU giờ' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'It\'s 5 o\'clock!', vi: 'Bây giờ là 5 giờ!' }
    },
    {
      id: 'g1-m5-l3-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'The picture shows a clock. The short hand points to 3. The long hand points to 12. What time?', vi: 'Hình cho thấy đồng hồ. Kim ngắn chỉ vào 3. Kim dài chỉ vào 12. Mấy giờ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '2 o\'clock', vi: '2 giờ' } },
        { id: 'b', content: { en: '3 o\'clock', vi: '3 giờ' } },
        { id: 'c', content: { en: '4 o\'clock', vi: '4 giờ' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'It\'s 3 o\'clock! Short hand shows the hour!', vi: 'Bây giờ là 3 giờ! Kim ngắn chỉ giờ!' }
    },
    {
      id: 'g1-m5-l3-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match the clock with the time', vi: 'Ghép đồng hồ với giờ' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'time1', content: '7 o\'clock' },
        { id: 'time2', content: '9 o\'clock' },
        { id: 'time3', content: '12 o\'clock' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '🕖', vi: '🕖' }, correctItemIds: ['time1'] },
        { id: 'zone2', label: { en: '🕘', vi: '🕘' }, correctItemIds: ['time2'] },
        { id: 'zone3', label: { en: '🕛', vi: '🕛' }, correctItemIds: ['time3'] }
      ],
      explanation: { en: 'Perfect! You can tell time!', vi: 'Hoàn hảo! Bạn có thể xem giờ!' }
    },
    {
      id: 'g1-m5-l3-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'The clock shows 8 o\'clock. What number does the short hand point to?', vi: 'Đồng hồ cho thấy 8 giờ. Kim ngắn chỉ vào số nào?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 8,
      explanation: { en: 'The short hand points to 8!', vi: 'Kim ngắn chỉ vào 8!' }
    },
    {
      id: 'g1-m5-l3-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'When it\'s o\'clock, where does the long hand point?', vi: 'Khi đúng giờ, kim dài chỉ vào đâu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Points to 6', vi: 'Chỉ vào 6' } },
        { id: 'b', content: { en: 'Points to 12', vi: 'Chỉ vào 12' } },
        { id: 'c', content: { en: 'Points to 3', vi: 'Chỉ vào 3' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'The long hand always points to 12 at o\'clock!', vi: 'Kim dài luôn chỉ vào 12 khi đúng giờ!' }
    },
    {
      id: 'g1-m5-l3-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Emma wakes up at 7 o\'clock. She eats breakfast at 8 o\'clock. How much time passed?', vi: 'Emma thức dậy lúc 7 giờ. Cô ấy ăn sáng lúc 8 giờ. Đã trôi qua bao nhiêu thời gian?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '1 hour', vi: '1 giờ' } },
        { id: 'b', content: { en: '2 hours', vi: '2 giờ' } },
        { id: 'c', content: { en: '3 hours', vi: '3 giờ' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '1 hour passed! From 7 to 8 is 1 hour!', vi: '1 giờ đã trôi qua! Từ 7 đến 8 là 1 giờ!' }
    },
    {
      id: 'g1-m5-l3-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match activities with times', vi: 'Ghép hoạt động với giờ' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Wake up' },
        { id: 'left2', content: 'Lunch time' },
        { id: 'left3', content: 'Dinner time' },
        { id: 'left4', content: 'Bedtime' }
      ],
      rightItems: [
        { id: 'right1', content: '7 o\'clock' },
        { id: 'right2', content: '12 o\'clock' },
        { id: 'right3', content: '6 o\'clock' },
        { id: 'right4', content: '8 o\'clock' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Great! You know daily times!', vi: 'Tuyệt! Bạn biết giờ hàng ngày!' }
    }
  ],
  summary: {
    title: { en: 'Fantastic! 🕐', vi: 'Tuyệt vời! 🕐' },
    keyPoints: [
      { en: 'You learned to tell time to the hour', vi: 'Bạn đã học xem giờ đúng giờ' },
      { en: 'Short hand shows the hour', vi: 'Kim ngắn chỉ giờ' },
      { en: 'Long hand points to 12 at o\'clock', vi: 'Kim dài chỉ vào 12 khi đúng giờ' }
    ],
    vocabularyReview: [
      { word: 'O\'CLOCK', translation: 'Giờ đúng', example: { en: 'Three O\'CLOCK', vi: 'Ba GIỜ ĐÚNG' } },
      { word: 'HOUR', translation: 'Giờ', example: { en: 'One HOUR', vi: 'Một GIỜ' } },
      { word: 'CLOCK', translation: 'Đồng hồ', example: { en: 'Look at the CLOCK', vi: 'Nhìn ĐỒNG HỒ' } }
    ]
  }
};

// ============================================================================
// LESSON 4: Telling Time to the Half Hour
// ============================================================================

export const LESSON_G1_M5_L4_CPA: LessonContent = {
  lessonId: 'g1-m5-l4-cpa',
  introduction: {
    title: { en: 'Telling Time to the Half Hour', vi: 'Xem giờ rưỡi' },
    content: { en: 'Let\'s learn about half past!', vi: 'Hãy học về rưỡi!' }
  },
  exercises: [
    {
      id: 'g1-m5-l4-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'The clock shows 🕜. The short hand is between 1 and 2. The long hand points to 6. What time?', vi: 'Đồng hồ cho thấy 🕜. Kim ngắn ở giữa 1 và 2. Kim dài chỉ vào 6. Mấy giờ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '1:30 (half past 1)', vi: '1:30 (1 giờ rưỡi)' } },
        { id: 'b', content: { en: '2:00', vi: '2:00' } },
        { id: 'c', content: { en: '6:00', vi: '6:00' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'It\'s 1:30 or half past 1!', vi: 'Bây giờ là 1:30 hay 1 giờ rưỡi!' }
    },
    {
      id: 'g1-m5-l4-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at 🕥. What time is it?', vi: 'Nhìn 🕥. Mấy giờ rồi?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '10:00', vi: '10:00' } },
        { id: 'b', content: { en: '10:30', vi: '10:30' } },
        { id: 'c', content: { en: '11:00', vi: '11:00' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'It\'s 10:30 or half past 10!', vi: 'Bây giờ là 10:30 hay 10 giờ rưỡi!' }
    },
    {
      id: 'g1-m5-l4-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'When it\'s half past, where does the long hand point?', vi: 'Khi rưỡi, kim dài chỉ vào đâu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Points to 3', vi: 'Chỉ vào 3' } },
        { id: 'b', content: { en: 'Points to 6', vi: 'Chỉ vào 6' } },
        { id: 'c', content: { en: 'Points to 12', vi: 'Chỉ vào 12' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'The long hand points to 6 at half past!', vi: 'Kim dài chỉ vào 6 khi rưỡi!' }
    },
    {
      id: 'g1-m5-l4-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match the time', vi: 'Ghép giờ' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'time1', content: '3:30' },
        { id: 'time2', content: '7:30' },
        { id: 'time3', content: '9:30' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Half past 3', vi: '3 giờ rưỡi' }, correctItemIds: ['time1'] },
        { id: 'zone2', label: { en: 'Half past 7', vi: '7 giờ rưỡi' }, correctItemIds: ['time2'] },
        { id: 'zone3', label: { en: 'Half past 9', vi: '9 giờ rưỡi' }, correctItemIds: ['time3'] }
      ],
      explanation: { en: 'Perfect! You know half past!', vi: 'Hoàn hảo! Bạn biết giờ rưỡi!' }
    },
    {
      id: 'g1-m5-l4-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'It\'s half past 5. Write the time: 5:__', vi: 'Bây giờ là 5 giờ rưỡi. Viết giờ: 5:__' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 30,
      explanation: { en: '5:30! Half past means :30!', vi: '5:30! Rưỡi có nghĩa là :30!' }
    },
    {
      id: 'g1-m5-l4-ex6',
      type: ExerciseType.TRUE_FALSE,
      question: { en: 'Is this correct?', vi: 'Điều này có đúng không?' },
      statement: { en: 'Half past 8 is the same as 8:30', vi: '8 giờ rưỡi giống như 8:30' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: true,
      explanation: { en: 'YES! Half past 8 = 8:30!', vi: 'ĐÚNG! 8 giờ rưỡi = 8:30!' }
    },
    {
      id: 'g1-m5-l4-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'School starts at 8:00. Recess is at 10:30. How much time from start to recess?', vi: 'Trường học bắt đầu lúc 8:00. Giờ ra chơi là 10:30. Bao nhiêu thời gian từ khi bắt đầu đến giờ ra chơi?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '1 hour', vi: '1 giờ' } },
        { id: 'b', content: { en: '2 hours', vi: '2 giờ' } },
        { id: 'c', content: { en: '2 and a half hours', vi: '2 giờ rưỡi' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: '2 and a half hours! 8:00 to 10:30!', vi: '2 giờ rưỡi! Từ 8:00 đến 10:30!' }
    },
    {
      id: 'g1-m5-l4-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match times', vi: 'Ghép giờ' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Half past 2' },
        { id: 'left2', content: 'Half past 4' },
        { id: 'left3', content: 'Half past 6' },
        { id: 'left4', content: 'Half past 11' }
      ],
      rightItems: [
        { id: 'right1', content: '2:30' },
        { id: 'right2', content: '4:30' },
        { id: 'right3', content: '6:30' },
        { id: 'right4', content: '11:30' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You master half past!', vi: 'Xuất sắc! Bạn thành thạo giờ rưỡi!' }
    }
  ],
  summary: {
    title: { en: 'Great Work! 🕐', vi: 'Làm tốt lắm! 🕐' },
    keyPoints: [
      { en: 'You learned half past times', vi: 'Bạn đã học giờ rưỡi' },
      { en: 'Half past means :30', vi: 'Rưỡi có nghĩa là :30' },
      { en: 'Long hand points to 6 at half past', vi: 'Kim dài chỉ vào 6 khi rưỡi' }
    ],
    vocabularyReview: [
      { word: 'HALF PAST', translation: 'Rưỡi', example: { en: 'HALF PAST three', vi: 'Ba giờ RƯỠI' } },
      { word: 'THIRTY', translation: 'Ba mươi', example: { en: 'Two THIRTY', vi: 'Hai BA MƯƠI' } }
    ]
  }
};

// ============================================================================
// LESSON 5: Organizing Data with Tally Charts
// ============================================================================

export const LESSON_G1_M5_L5_CPA: LessonContent = {
  lessonId: 'g1-m5-l5-cpa',
  introduction: {
    title: { en: 'Organizing Data with Tally Charts', vi: 'Sắp xếp dữ liệu bằng bảng đếm' },
    content: { en: 'Let\'s count and organize data!', vi: 'Hãy đếm và sắp xếp dữ liệu!' }
  },
  exercises: [
    {
      id: 'g1-m5-l5-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Count the tally marks: |||| means 4. How many?', vi: 'Đếm các vạch: |||| có nghĩa là 4. Bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'THREE', vi: 'BA' } },
        { id: 'b', content: { en: 'FOUR', vi: 'BỐN' } },
        { id: 'c', content: { en: 'FIVE', vi: 'NĂM' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '|||| = 4!', vi: '|||| = 4!' }
    },
    {
      id: 'g1-m5-l5-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Count: |||| || (5 + 2). How many total?', vi: 'Đếm: |||| || (5 + 2). Tổng cộng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 7,
      explanation: { en: '|||| || = 7!', vi: '|||| || = 7!' }
    },
    {
      id: 'g1-m5-l5-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at the tally chart. Red: |||| |, Blue: |||. Which color has more?', vi: 'Nhìn bảng đếm. Đỏ: |||| |, Xanh: |||. Màu nào nhiều hơn?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Red has more', vi: 'Đỏ nhiều hơn' } },
        { id: 'b', content: { en: 'Blue has more', vi: 'Xanh nhiều hơn' } },
        { id: 'c', content: { en: 'Same', vi: 'Bằng nhau' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Red has 6, Blue has 3. Red has more!', vi: 'Đỏ có 6, Xanh có 3. Đỏ nhiều hơn!' }
    },
    {
      id: 'g1-m5-l5-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match the tally marks with numbers', vi: 'Ghép vạch đếm với số' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'num5', content: '5' },
        { id: 'num8', content: '8' },
        { id: 'num10', content: '10' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '||||', vi: '||||' }, correctItemIds: ['num5'] },
        { id: 'zone2', label: { en: '|||| |||', vi: '|||| |||' }, correctItemIds: ['num8'] },
        { id: 'zone3', label: { en: '|||| ||||', vi: '|||| ||||' }, correctItemIds: ['num10'] }
      ],
      explanation: { en: 'Perfect! You can read tally marks!', vi: 'Hoàn hảo! Bạn có thể đọc vạch đếm!' }
    },
    {
      id: 'g1-m5-l5-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A tally chart shows: Dogs |||| ||, Cats |||| ||||. How many dogs?', vi: 'Bảng đếm cho thấy: Chó |||| ||, Mèo |||| ||||. Bao nhiêu con chó?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 7,
      unit: { en: 'dogs', vi: 'con chó' },
      explanation: { en: '|||| || = 7 dogs!', vi: '|||| || = 7 con chó!' }
    },
    {
      id: 'g1-m5-l5-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Same chart: Dogs |||| ||, Cats |||| ||||. How many cats?', vi: 'Cùng bảng: Chó |||| ||, Mèo |||| ||||. Bao nhiêu con mèo?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 9,
      unit: { en: 'cats', vi: 'con mèo' },
      explanation: { en: '|||| |||| = 9 cats!', vi: '|||| |||| = 9 con mèo!' }
    },
    {
      id: 'g1-m5-l5-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Students voted for favorite fruit. Apples: |||| |||, Bananas: |||| |. How many more students chose apples?', vi: 'Học sinh bỏ phiếu cho trái cây yêu thích. Táo: |||| |||, Chuối: |||| |. Có bao nhiêu học sinh chọn táo nhiều hơn?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 2,
      unit: { en: 'students', vi: 'học sinh' },
      explanation: { en: 'Apples: 8, Bananas: 6. 8 - 6 = 2 more!', vi: 'Táo: 8, Chuối: 6. 8 - 6 = 2 nhiều hơn!' }
    },
    {
      id: 'g1-m5-l5-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match data with tally marks', vi: 'Ghép dữ liệu với vạch đếm' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '4 items' },
        { id: 'left2', content: '7 items' },
        { id: 'left3', content: '9 items' },
        { id: 'left4', content: '12 items' }
      ],
      rightItems: [
        { id: 'right1', content: '||||' },
        { id: 'right2', content: '|||| ||' },
        { id: 'right3', content: '|||| ||||' },
        { id: 'right4', content: '|||| |||| ||' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Great! You master tally charts!', vi: 'Tuyệt! Bạn thành thạo bảng đếm!' }
    }
  ],
  summary: {
    title: { en: 'Excellent! 📊', vi: 'Xuất sắc! 📊' },
    keyPoints: [
      { en: 'You learned to use tally charts', vi: 'Bạn đã học dùng bảng đếm' },
      { en: 'Tally marks help count and organize', vi: 'Vạch đếm giúp đếm và sắp xếp' },
      { en: '|||| means 5', vi: '|||| có nghĩa là 5' }
    ],
    vocabularyReview: [
      { word: 'TALLY', translation: 'Vạch đếm', example: { en: 'Use TALLY marks', vi: 'Dùng VẠCH ĐẾM' } },
      { word: 'DATA', translation: 'Dữ liệu', example: { en: 'Organize DATA', vi: 'Sắp xếp DỮ LIỆU' } },
      { word: 'CHART', translation: 'Bảng', example: { en: 'Read the CHART', vi: 'Đọc BẢNG' } }
    ]
  }
};

// ============================================================================
// LESSON 6: Reading Picture Graphs
// ============================================================================

export const LESSON_G1_M5_L6_CPA: LessonContent = {
  lessonId: 'g1-m5-l6-cpa',
  introduction: {
    title: { en: 'Reading Picture Graphs', vi: 'Đọc biểu đồ hình ảnh' },
    content: { en: 'Let\'s read picture graphs!', vi: 'Hãy đọc biểu đồ hình ảnh!' }
  },
  exercises: [
    {
      id: 'g1-m5-l6-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at the graph. Apples: 🍎🍎🍎, Bananas: 🍌🍌. How many apples?', vi: 'Nhìn biểu đồ. Táo: 🍎🍎🍎, Chuối: 🍌🍌. Bao nhiêu quả táo?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'TWO', vi: 'HAI' } },
        { id: 'b', content: { en: 'THREE', vi: 'BA' } },
        { id: 'c', content: { en: 'FOUR', vi: 'BỐN' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'There are 3 apples!', vi: 'Có 3 quả táo!' }
    },
    {
      id: 'g1-m5-l6-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Count the pictures. Cars: 🚗🚗🚗🚗🚗. How many cars?', vi: 'Đếm các hình. Xe hơi: 🚗🚗🚗🚗🚗. Bao nhiêu xe hơi?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 5,
      unit: { en: 'cars', vi: 'xe hơi' },
      explanation: { en: 'There are 5 cars!', vi: 'Có 5 xe hơi!' }
    },
    {
      id: 'g1-m5-l6-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Picture graph shows: Red flowers 🌹🌹🌹🌹, Blue flowers 🌸🌸. Which has more?', vi: 'Biểu đồ hình ảnh cho thấy: Hoa đỏ 🌹🌹🌹🌹, Hoa xanh 🌸🌸. Loại nào nhiều hơn?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Red flowers', vi: 'Hoa đỏ' } },
        { id: 'b', content: { en: 'Blue flowers', vi: 'Hoa xanh' } },
        { id: 'c', content: { en: 'Same', vi: 'Bằng nhau' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Red has 4, Blue has 2. Red has more!', vi: 'Đỏ có 4, Xanh có 2. Đỏ nhiều hơn!' }
    },
    {
      id: 'g1-m5-l6-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match the graph with the count', vi: 'Ghép biểu đồ với số đếm' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'count1', content: '3' },
        { id: 'count2', content: '5' },
        { id: 'count3', content: '7' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '⭐⭐⭐', vi: '⭐⭐⭐' }, correctItemIds: ['count1'] },
        { id: 'zone2', label: { en: '❤️❤️❤️❤️❤️', vi: '❤️❤️❤️❤️❤️' }, correctItemIds: ['count2'] },
        { id: 'zone3', label: { en: '🎈🎈🎈🎈🎈🎈🎈', vi: '🎈🎈🎈🎈🎈🎈🎈' }, correctItemIds: ['count3'] }
      ],
      explanation: { en: 'Perfect! You can read picture graphs!', vi: 'Hoàn hảo! Bạn có thể đọc biểu đồ hình ảnh!' }
    },
    {
      id: 'g1-m5-l6-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Graph shows: Dogs 🐕🐕🐕🐕🐕🐕, Cats 🐈🐈🐈🐈. How many total pets?', vi: 'Biểu đồ cho thấy: Chó 🐕🐕🐕🐕🐕🐕, Mèo 🐈🐈🐈🐈. Tổng cộng bao nhiêu thú cưng?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 10,
      unit: { en: 'pets', vi: 'thú cưng' },
      explanation: { en: '6 dogs + 4 cats = 10 pets!', vi: '6 chó + 4 mèo = 10 thú cưng!' }
    },
    {
      id: 'g1-m5-l6-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Same graph: Dogs 🐕🐕🐕🐕🐕🐕, Cats 🐈🐈🐈🐈. How many more dogs?', vi: 'Cùng biểu đồ: Chó 🐕🐕🐕🐕🐕🐕, Mèo 🐈🐈🐈🐈. Có bao nhiêu chó nhiều hơn?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 2,
      explanation: { en: '6 - 4 = 2 more dogs!', vi: '6 - 4 = 2 chó nhiều hơn!' }
    },
    {
      id: 'g1-m5-l6-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Students chose sports. Soccer ⚽⚽⚽⚽⚽⚽⚽, Basketball 🏀🏀🏀🏀. Baseball ⚾⚾⚾⚾⚾. Which sport is most popular?', vi: 'Học sinh chọn môn thể thao. Bóng đá ⚽⚽⚽⚽⚽⚽⚽, Bóng rổ 🏀🏀🏀🏀, Bóng chày ⚾⚾⚾⚾⚾. Môn thể thao nào phổ biến nhất?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: 'Soccer', vi: 'Bóng đá' } },
        { id: 'b', content: { en: 'Basketball', vi: 'Bóng rổ' } },
        { id: 'c', content: { en: 'Baseball', vi: 'Bóng chày' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Soccer has 7! Most popular!', vi: 'Bóng đá có 7! Phổ biến nhất!' }
    },
    {
      id: 'g1-m5-l6-ex8',
      type: ExerciseType.SORTING,
      question: { en: 'Sort these from least to most', vi: 'Sắp xếp từ ít nhất đến nhiều nhất' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      items: [
        { id: 'item1', content: 'Red: 🔴🔴🔴🔴🔴🔴🔴🔴 (8)' },
        { id: 'item2', content: 'Blue: 🔵🔵🔵 (3)' },
        { id: 'item3', content: 'Green: 🟢🟢🟢🟢🟢 (5)' }
      ],
      correctOrder: ['item2', 'item3', 'item1'],
      sortCriteria: { en: 'Least to Most', vi: 'Ít nhất đến nhiều nhất' },
      explanation: { en: 'Perfect! Blue 3, Green 5, Red 8!', vi: 'Hoàn hảo! Xanh 3, Xanh lá 5, Đỏ 8!' }
    }
  ],
  summary: {
    title: { en: 'Amazing! 📊', vi: 'Tuyệt vời! 📊' },
    keyPoints: [
      { en: 'You learned to read picture graphs', vi: 'Bạn đã học đọc biểu đồ hình ảnh' },
      { en: 'Count the pictures to find data', vi: 'Đếm các hình để tìm dữ liệu' },
      { en: 'Compare amounts in graphs', vi: 'So sánh số lượng trong biểu đồ' }
    ],
    vocabularyReview: [
      { word: 'PICTURE GRAPH', translation: 'Biểu đồ hình ảnh', example: { en: 'Read a PICTURE GRAPH', vi: 'Đọc BIỂU ĐỒ HÌNH ẢNH' } },
      { word: 'MORE', translation: 'Nhiều hơn', example: { en: 'Which has MORE', vi: 'Cái nào có NHIỀU HƠN' } },
      { word: 'LESS', translation: 'Ít hơn', example: { en: 'Which has LESS', vi: 'Cái nào có ÍT HƠN' } }
    ]
  }
};

// ============================================================================
// LESSON 7: Mid-Module Review
// ============================================================================

export const LESSON_G1_M5_L7_CPA: LessonContent = {
  lessonId: 'g1-m5-l7-cpa',
  introduction: {
    title: { en: 'Mid-Module Review', vi: 'Ôn tập giữa module' },
    content: { en: 'Let\'s review measurement and data!', vi: 'Hãy ôn tập đo lường và dữ liệu!' }
  },
  exercises: [
    {
      id: 'g1-m5-l7-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which is longer: a pencil or a crayon?', vi: 'Cái nào dài hơn: bút chì hay bút màu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'PENCIL is longer', vi: 'BÚT CHÌ dài hơn' } },
        { id: 'b', content: { en: 'CRAYON is longer', vi: 'BÚT MÀU dài hơn' } },
        { id: 'c', content: { en: 'Same', vi: 'Bằng nhau' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'A pencil is usually longer!', vi: 'Bút chì thường dài hơn!' }
    },
    {
      id: 'g1-m5-l7-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A book is 📎📎📎📎📎📎 (6 paper clips long). How many?', vi: 'Một quyển sách dài 📎📎📎📎📎📎 (6 kẹp giấy). Bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 6,
      unit: { en: 'paper clips', vi: 'kẹp giấy' },
      explanation: { en: '6 paper clips!', vi: '6 kẹp giấy!' }
    },
    {
      id: 'g1-m5-l7-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What time is 🕒?', vi: 'Mấy giờ là 🕒?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '1 o\'clock', vi: '1 giờ' } },
        { id: 'b', content: { en: '2 o\'clock', vi: '2 giờ' } },
        { id: 'c', content: { en: '3 o\'clock', vi: '3 giờ' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'It\'s 2 o\'clock!', vi: 'Bây giờ là 2 giờ!' }
    },
    {
      id: 'g1-m5-l7-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match concepts', vi: 'Ghép khái niệm' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'concept1', content: 'Length' },
        { id: 'concept2', content: 'Time' },
        { id: 'concept3', content: 'Data' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Paper clips measure this', vi: 'Kẹp giấy đo cái này' }, correctItemIds: ['concept1'] },
        { id: 'zone2', label: { en: 'Clock shows this', vi: 'Đồng hồ cho thấy cái này' }, correctItemIds: ['concept2'] },
        { id: 'zone3', label: { en: 'Tally charts organize this', vi: 'Bảng đếm sắp xếp cái này' }, correctItemIds: ['concept3'] }
      ],
      explanation: { en: 'Perfect! You understand all concepts!', vi: 'Hoàn hảo! Bạn hiểu tất cả khái niệm!' }
    },
    {
      id: 'g1-m5-l7-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Tally chart: Red |||| ||, Blue ||||. How many red?', vi: 'Bảng đếm: Đỏ |||| ||, Xanh ||||. Bao nhiêu đỏ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 7,
      explanation: { en: '|||| || = 7!', vi: '|||| || = 7!' }
    },
    {
      id: 'g1-m5-l7-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What time is half past 4?', vi: 'Mấy giờ là 4 giờ rưỡi?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '4:00', vi: '4:00' } },
        { id: 'b', content: { en: '4:30', vi: '4:30' } },
        { id: 'c', content: { en: '5:00', vi: '5:00' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Half past 4 is 4:30!', vi: '4 giờ rưỡi là 4:30!' }
    },
    {
      id: 'g1-m5-l7-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Picture graph: Apples 🍎🍎🍎🍎🍎, Oranges 🍊🍊🍊. How many more apples than oranges?', vi: 'Biểu đồ hình ảnh: Táo 🍎🍎🍎🍎🍎, Cam 🍊🍊🍊. Có bao nhiêu táo nhiều hơn cam?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 2,
      explanation: { en: '5 - 3 = 2 more apples!', vi: '5 - 3 = 2 táo nhiều hơn!' }
    },
    {
      id: 'g1-m5-l7-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match review concepts', vi: 'Ghép các khái niệm ôn tập' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Longer/Shorter' },
        { id: 'left2', content: 'O\'clock' },
        { id: 'left3', content: 'Tally marks' },
        { id: 'left4', content: 'Picture graph' }
      ],
      rightItems: [
        { id: 'right1', content: 'Compare length' },
        { id: 'right2', content: 'Tell time' },
        { id: 'right3', content: 'Count data' },
        { id: 'right4', content: 'Show data' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent review!', vi: 'Ôn tập xuất sắc!' }
    }
  ],
  summary: {
    title: { en: 'Great Review! 🎯', vi: 'Ôn tập tốt! 🎯' },
    keyPoints: [
      { en: 'You reviewed length comparison', vi: 'Bạn đã ôn tập so sánh chiều dài' },
      { en: 'You reviewed telling time', vi: 'Bạn đã ôn tập xem giờ' },
      { en: 'You reviewed data and graphs', vi: 'Bạn đã ôn tập dữ liệu và biểu đồ' }
    ],
    vocabularyReview: [
      { word: 'REVIEW', translation: 'Ôn tập', example: { en: 'REVIEW skills', vi: 'ÔN TẬP kỹ năng' } }
    ]
  }
};

// ============================================================================
// LESSON 8: Module Assessment
// ============================================================================

export const LESSON_G1_M5_L8_CPA: LessonContent = {
  lessonId: 'g1-m5-l8-cpa',
  introduction: {
    title: { en: 'Module Assessment', vi: 'Đánh giá module' },
    content: { en: 'Show what you learned!', vi: 'Cho thấy những gì bạn đã học!' }
  },
  exercises: [
    {
      id: 'g1-m5-l8-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A rope is 10 blocks long. A string is 6 blocks long. Which is longer?', vi: 'Một sợi dây dài 10 khối. Một sợi chỉ dài 6 khối. Cái nào dài hơn?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'The rope', vi: 'Sợi dây' } },
        { id: 'b', content: { en: 'The string', vi: 'Sợi chỉ' } },
        { id: 'c', content: { en: 'Same', vi: 'Bằng nhau' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'The rope is longer! 10 > 6!', vi: 'Sợi dây dài hơn! 10 > 6!' }
    },
    {
      id: 'g1-m5-l8-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A desk is 📎📎📎📎📎📎📎📎📎📎📎📎 (12 paper clips). How many?', vi: 'Một cái bàn dài 📎📎📎📎📎📎📎📎📎📎📎📎 (12 kẹp giấy). Bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 12,
      unit: { en: 'paper clips', vi: 'kẹp giấy' },
      explanation: { en: '12 paper clips!', vi: '12 kẹp giấy!' }
    },
    {
      id: 'g1-m5-l8-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'The clock shows 🕘. What time is it?', vi: 'Đồng hồ cho thấy 🕘. Mấy giờ rồi?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '8:00', vi: '8:00' } },
        { id: 'b', content: { en: '9:00', vi: '9:00' } },
        { id: 'c', content: { en: '10:00', vi: '10:00' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'It\'s 9 o\'clock!', vi: 'Bây giờ là 9 giờ!' }
    },
    {
      id: 'g1-m5-l8-ex4',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What time is half past 7? Write: 7:__', vi: 'Mấy giờ là 7 giờ rưỡi? Viết: 7:__' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 30,
      explanation: { en: '7:30!', vi: '7:30!' }
    },
    {
      id: 'g1-m5-l8-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Tally chart shows: Red |||| ||||, Blue |||| ||. How many red?', vi: 'Bảng đếm cho thấy: Đỏ |||| ||||, Xanh |||| ||. Bao nhiêu đỏ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 9,
      explanation: { en: '|||| |||| = 9!', vi: '|||| |||| = 9!' }
    },
    {
      id: 'g1-m5-l8-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Picture graph: Dogs 🐕🐕🐕🐕🐕🐕🐕, Cats 🐈🐈🐈🐈🐈. How many total?', vi: 'Biểu đồ hình ảnh: Chó 🐕🐕🐕🐕🐕🐕🐕, Mèo 🐈🐈🐈🐈🐈. Tổng cộng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 12,
      unit: { en: 'pets', vi: 'thú cưng' },
      explanation: { en: '7 + 5 = 12 pets!', vi: '7 + 5 = 12 thú cưng!' }
    },
    {
      id: 'g1-m5-l8-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Tom measured his pencil with blocks. It was 8 blocks. His eraser was 3 blocks. He wants to know the total length if he puts them end to end. What is the total?', vi: 'Tom đo bút chì của mình bằng khối. Nó dài 8 khối. Cục tẩy của anh ấy dài 3 khối. Anh ấy muốn biết tổng chiều dài nếu đặt chúng nối đuôi nhau. Tổng là bao nhiêu?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '10 blocks', vi: '10 khối' } },
        { id: 'b', content: { en: '11 blocks', vi: '11 khối' } },
        { id: 'c', content: { en: '12 blocks', vi: '12 khối' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '8 + 3 = 11 blocks total!', vi: '8 + 3 = 11 khối tổng cộng!' }
    },
    {
      id: 'g1-m5-l8-ex8',
      type: ExerciseType.SORTING,
      question: { en: 'Sort these skills by module topic', vi: 'Sắp xếp các kỹ năng theo chủ đề module' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      items: [
        { id: 'skill1', content: 'Comparing lengths' },
        { id: 'skill2', content: 'Reading clocks' },
        { id: 'skill3', content: 'Using tally marks' },
        { id: 'skill4', content: 'Reading graphs' }
      ],
      correctOrder: ['skill1', 'skill2', 'skill3', 'skill4'],
      sortCriteria: { en: 'Order learned in module', vi: 'Thứ tự học trong module' },
      explanation: { en: 'Perfect! Length, Time, Data, Graphs!', vi: 'Hoàn hảo! Chiều dài, Thời gian, Dữ liệu, Biểu đồ!' }
    }
  ],
  summary: {
    title: { en: 'Module Complete! 🏆', vi: 'Hoàn thành module! 🏆' },
    keyPoints: [
      { en: 'You mastered measurement and data!', vi: 'Bạn đã thành thạo đo lường và dữ liệu!' },
      { en: 'You can compare lengths and measure', vi: 'Bạn có thể so sánh chiều dài và đo' },
      { en: 'You can tell time and read graphs!', vi: 'Bạn có thể xem giờ và đọc biểu đồ!' }
    ],
    vocabularyReview: [
      { word: 'MEASUREMENT', translation: 'Đo lường', example: { en: 'MEASUREMENT skills', vi: 'Kỹ năng ĐO LƯỜNG' } },
      { word: 'DATA', translation: 'Dữ liệu', example: { en: 'Organize DATA', vi: 'Sắp xếp DỮ LIỆU' } },
      { word: 'COMPLETE', translation: 'Hoàn thành', example: { en: 'Grade 1 COMPLETE', vi: 'Lớp 1 HOÀN THÀNH' } }
    ]
  }
};

// Export all lessons
export const grade1Module5CPALessons = [
  LESSON_G1_M5_L1_CPA,
  LESSON_G1_M5_L2_CPA,
  LESSON_G1_M5_L3_CPA,
  LESSON_G1_M5_L4_CPA,
  LESSON_G1_M5_L5_CPA,
  LESSON_G1_M5_L6_CPA,
  LESSON_G1_M5_L7_CPA,
  LESSON_G1_M5_L8_CPA
];
