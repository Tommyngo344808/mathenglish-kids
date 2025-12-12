/**
 * Grade 3 - Module 5: Data and Graphs
 * CPA-Aligned Lessons with Visual Models
 * 
 * Module Structure: 8 Lessons
 * - Lesson 1: Collecting and Organizing Data
 * - Lesson 2: Reading Picture Graphs
 * - Lesson 3: Creating Picture Graphs
 * - Lesson 4: Reading Bar Graphs
 * - Lesson 5: Creating Bar Graphs
 * - Lesson 6: Line Plots and Data Analysis
 * - Lesson 7: Mid-Module Review
 * - Lesson 8: Module Assessment
 */

import { 
  LessonContent, 
  ExerciseType, 
  DifficultyLevel
} from '../../types/exercise';

// ============================================================================
// LESSON 1: Collecting and Organizing Data
// ============================================================================

export const LESSON_G3_M5_L1_CPA: LessonContent = {
  lessonId: 'g3-m5-l1-cpa',
  introduction: {
    title: { en: 'Collecting and Organizing Data', vi: 'Thu thập và sắp xếp dữ liệu' },
    content: { en: 'Let\'s learn about data!', vi: 'Hãy học về dữ liệu!' }
  },
  exercises: [
    {
      id: 'g3-m5-l1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at a tally chart: Apples |||| (4), Bananas ||| (3), Oranges || (2). Which fruit has the most?', vi: 'Nhìn bảng đếm: Táo |||| (4), Chuối ||| (3), Cam || (2). Loại trái cây nào nhiều nhất?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'Apples', vi: 'Táo' } },
        { id: 'b', content: { en: 'Bananas', vi: 'Chuối' } },
        { id: 'c', content: { en: 'Oranges', vi: 'Cam' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Apples have 4, the most!', vi: 'Táo có 4, nhiều nhất!' }
    },
    {
      id: 'g3-m5-l1-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A survey shows: Red (5), Blue (3), Green (4). How many people were surveyed in total?', vi: 'Một khảo sát cho thấy: Đỏ (5), Xanh dương (3), Xanh lá (4). Tổng cộng bao nhiêu người được khảo sát?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '10 people', vi: '10 người' } },
        { id: 'b', content: { en: '12 people', vi: '12 người' } },
        { id: 'c', content: { en: '15 people', vi: '15 người' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '5 + 3 + 4 = 12 people!', vi: '5 + 3 + 4 = 12 người!' }
    },
    {
      id: 'g3-m5-l1-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A picture shows data in a table: Dogs (6), Cats (8), Birds (3). Which pet is least popular?', vi: 'Một hình cho thấy dữ liệu trong bảng: Chó (6), Mèo (8), Chim (3). Thú cưng nào ít phổ biến nhất?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Dogs', vi: 'Chó' } },
        { id: 'b', content: { en: 'Cats', vi: 'Mèo' } },
        { id: 'c', content: { en: 'Birds', vi: 'Chim' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: 'Birds have 3, the least!', vi: 'Chim có 3, ít nhất!' }
    },
    {
      id: 'g3-m5-l1-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match data collection methods', vi: 'Ghép phương pháp thu thập dữ liệu' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'method1', content: 'Tally marks' },
        { id: 'method2', content: 'Survey' },
        { id: 'method3', content: 'Table' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Count with lines', vi: 'Đếm bằng vạch' }, correctItemIds: ['method1'] },
        { id: 'zone2', label: { en: 'Ask questions', vi: 'Đặt câu hỏi' }, correctItemIds: ['method2'] },
        { id: 'zone3', label: { en: 'Organize in rows', vi: 'Sắp xếp theo hàng' }, correctItemIds: ['method3'] }
      ],
      explanation: { en: 'Perfect! You know data collection methods!', vi: 'Hoàn hảo! Bạn biết phương pháp thu thập dữ liệu!' }
    },
    {
      id: 'g3-m5-l1-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What is data?', vi: 'Dữ liệu là gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Information we collect', vi: 'Thông tin chúng ta thu thập' } },
        { id: 'b', content: { en: 'A type of graph', vi: 'Một loại biểu đồ' } },
        { id: 'c', content: { en: 'A math problem', vi: 'Một bài toán' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Data is information we collect!', vi: 'Dữ liệu là thông tin chúng ta thu thập!' }
    },
    {
      id: 'g3-m5-l1-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Why do we organize data?', vi: 'Tại sao chúng ta sắp xếp dữ liệu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'To make it easier to understand', vi: 'Để dễ hiểu hơn' } },
        { id: 'b', content: { en: 'To make it harder', vi: 'Để khó hơn' } },
        { id: 'c', content: { en: 'To hide information', vi: 'Để giấu thông tin' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'We organize data to understand it better!', vi: 'Chúng ta sắp xếp dữ liệu để hiểu rõ hơn!' }
    },
    {
      id: 'g3-m5-l1-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Students voted for favorite sport: Soccer (12), Basketball (8), Baseball (5). How many more students chose soccer than baseball?', vi: 'Học sinh bỏ phiếu cho môn thể thao yêu thích: Bóng đá (12), Bóng rổ (8), Bóng chày (5). Có bao nhiêu học sinh chọn bóng đá nhiều hơn bóng chày?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '5 more students', vi: '5 học sinh' } },
        { id: 'b', content: { en: '7 more students', vi: '7 học sinh' } },
        { id: 'c', content: { en: '9 more students', vi: '9 học sinh' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '12 - 5 = 7 more students!', vi: '12 - 5 = 7 học sinh!' }
    },
    {
      id: 'g3-m5-l1-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match data terms with meanings', vi: 'Ghép thuật ngữ dữ liệu với ý nghĩa' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Data' },
        { id: 'left2', content: 'Survey' },
        { id: 'left3', content: 'Tally' },
        { id: 'left4', content: 'Table' }
      ],
      rightItems: [
        { id: 'right1', content: 'Information collected' },
        { id: 'right2', content: 'Asking questions' },
        { id: 'right3', content: 'Counting marks' },
        { id: 'right4', content: 'Organized rows' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You understand data concepts!', vi: 'Xuất sắc! Bạn hiểu khái niệm dữ liệu!' }
    }
  ],
  summary: {
    title: { en: 'Great Start! 📊', vi: 'Khởi đầu tuyệt vời! 📊' },
    keyPoints: [
      { en: 'Data is information we collect', vi: 'Dữ liệu là thông tin chúng ta thu thập' },
      { en: 'Use tally marks to count', vi: 'Dùng vạch đếm để đếm' },
      { en: 'Organize data in tables!', vi: 'Sắp xếp dữ liệu trong bảng!' }
    ],
    vocabularyReview: [
      { word: 'DATA', translation: 'Dữ liệu', example: { en: 'Collect DATA', vi: 'Thu thập DỮ LIỆU' } },
      { word: 'SURVEY', translation: 'Khảo sát', example: { en: 'Take a SURVEY', vi: 'Làm KHẢO SÁT' } },
      { word: 'TALLY', translation: 'Vạch đếm', example: { en: 'Use TALLY marks', vi: 'Dùng VẠCH ĐẾM' } }
    ]
  }
};

// ============================================================================
// LESSON 2: Reading Picture Graphs
// ============================================================================

export const LESSON_G3_M5_L2_CPA: LessonContent = {
  lessonId: 'g3-m5-l2-cpa',
  introduction: {
    title: { en: 'Reading Picture Graphs', vi: 'Đọc biểu đồ hình ảnh' },
    content: { en: 'Let\'s read picture graphs!', vi: 'Hãy đọc biểu đồ hình ảnh!' }
  },
  exercises: [
    {
      id: 'g3-m5-l2-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at a picture graph: Apples 🍎🍎🍎 (3), Bananas 🍌🍌 (2). How many apples?', vi: 'Nhìn biểu đồ hình: Táo 🍎🍎🍎 (3), Chuối 🍌🍌 (2). Có bao nhiêu táo?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '2 apples', vi: '2 táo' } },
        { id: 'b', content: { en: '3 apples', vi: '3 táo' } },
        { id: 'c', content: { en: '5 apples', vi: '5 táo' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Count the apple pictures: 3!', vi: 'Đếm hình táo: 3!' }
    },
    {
      id: 'g3-m5-l2-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A picture graph shows: Cars 🚗🚗🚗🚗 (4), Bikes 🚲🚲 (2). How many more cars than bikes?', vi: 'Biểu đồ hình cho thấy: Ô tô 🚗🚗🚗🚗 (4), Xe đạp 🚲🚲 (2). Có bao nhiêu ô tô nhiều hơn xe đạp?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '1 more', vi: '1 chiếc' } },
        { id: 'b', content: { en: '2 more', vi: '2 chiếc' } },
        { id: 'c', content: { en: '3 more', vi: '3 chiếc' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '4 - 2 = 2 more cars!', vi: '4 - 2 = 2 ô tô!' }
    },
    {
      id: 'g3-m5-l2-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A picture graph shows pets. Each 🐕 = 2 dogs. There are 🐕🐕🐕. How many dogs total?', vi: 'Biểu đồ hình cho thấy thú cưng. Mỗi 🐕 = 2 chó. Có 🐕🐕🐕. Tổng cộng bao nhiêu chó?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '3 dogs', vi: '3 chó' } },
        { id: 'b', content: { en: '6 dogs', vi: '6 chó' } },
        { id: 'c', content: { en: '9 dogs', vi: '9 chó' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '3 pictures × 2 = 6 dogs!', vi: '3 hình × 2 = 6 chó!' }
    },
    {
      id: 'g3-m5-l2-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match picture graph parts', vi: 'Ghép phần biểu đồ hình' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'part1', content: 'Title' },
        { id: 'part2', content: 'Key' },
        { id: 'part3', content: 'Pictures' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Shows what graph is about', vi: 'Cho thấy biểu đồ về gì' }, correctItemIds: ['part1'] },
        { id: 'zone2', label: { en: 'Shows what each picture means', vi: 'Cho thấy mỗi hình có nghĩa gì' }, correctItemIds: ['part2'] },
        { id: 'zone3', label: { en: 'Shows the data', vi: 'Cho thấy dữ liệu' }, correctItemIds: ['part3'] }
      ],
      explanation: { en: 'Perfect! You know picture graph parts!', vi: 'Hoàn hảo! Bạn biết các phần biểu đồ hình!' }
    },
    {
      id: 'g3-m5-l2-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What does the KEY in a picture graph tell us?', vi: 'CHÌA KHÓA trong biểu đồ hình cho chúng ta biết gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'What each picture represents', vi: 'Mỗi hình đại diện cho gì' } },
        { id: 'b', content: { en: 'The title of the graph', vi: 'Tiêu đề biểu đồ' } },
        { id: 'c', content: { en: 'How to draw pictures', vi: 'Cách vẽ hình' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'The key shows what each picture means!', vi: 'Chìa khóa cho thấy mỗi hình có nghĩa gì!' }
    },
    {
      id: 'g3-m5-l2-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A picture graph shows: Each ⭐ = 5 stars. There are ⭐⭐⭐⭐. How many stars?', vi: 'Biểu đồ hình cho thấy: Mỗi ⭐ = 5 sao. Có ⭐⭐⭐⭐. Bao nhiêu sao?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '4 stars', vi: '4 sao' } },
        { id: 'b', content: { en: '10 stars', vi: '10 sao' } },
        { id: 'c', content: { en: '20 stars', vi: '20 sao' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: '4 pictures × 5 = 20 stars!', vi: '4 hình × 5 = 20 sao!' }
    },
    {
      id: 'g3-m5-l2-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A picture graph shows books read: Week 1 📚📚📚 (each = 2 books), Week 2 📚📚📚📚. How many books in Week 2?', vi: 'Biểu đồ hình cho thấy sách đã đọc: Tuần 1 📚📚📚 (mỗi = 2 sách), Tuần 2 📚📚📚📚. Bao nhiêu sách tuần 2?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '4 books', vi: '4 sách' } },
        { id: 'b', content: { en: '6 books', vi: '6 sách' } },
        { id: 'c', content: { en: '8 books', vi: '8 sách' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: '4 pictures × 2 = 8 books!', vi: '4 hình × 2 = 8 sách!' }
    },
    {
      id: 'g3-m5-l2-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match picture graph concepts', vi: 'Ghép khái niệm biểu đồ hình' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Picture graph' },
        { id: 'left2', content: 'Key' },
        { id: 'left3', content: 'Scale' },
        { id: 'left4', content: 'Title' }
      ],
      rightItems: [
        { id: 'right1', content: 'Uses pictures' },
        { id: 'right2', content: 'Shows value' },
        { id: 'right3', content: 'Each picture = number' },
        { id: 'right4', content: 'Names the graph' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You can read picture graphs!', vi: 'Xuất sắc! Bạn có thể đọc biểu đồ hình!' }
    }
  ],
  summary: {
    title: { en: 'Well Done! 📈', vi: 'Làm tốt lắm! 📈' },
    keyPoints: [
      { en: 'Picture graphs use pictures to show data', vi: 'Biểu đồ hình dùng hình để hiển thị dữ liệu' },
      { en: 'The key shows what each picture means', vi: 'Chìa khóa cho thấy mỗi hình có nghĩa gì' },
      { en: 'Count pictures and multiply by key value!', vi: 'Đếm hình và nhân với giá trị chìa khóa!' }
    ],
    vocabularyReview: [
      { word: 'PICTURE GRAPH', translation: 'Biểu đồ hình', example: { en: 'Read PICTURE GRAPH', vi: 'Đọc BIỂU ĐỒ HÌNH' } },
      { word: 'KEY', translation: 'Chìa khóa', example: { en: 'Check the KEY', vi: 'Kiểm tra CHÌA KHÓA' } }
    ]
  }
};

// ============================================================================
// LESSON 3: Creating Picture Graphs
// ============================================================================

export const LESSON_G3_M5_L3_CPA: LessonContent = {
  lessonId: 'g3-m5-l3-cpa',
  introduction: {
    title: { en: 'Creating Picture Graphs', vi: 'Tạo biểu đồ hình ảnh' },
    content: { en: 'Let\'s create picture graphs!', vi: 'Hãy tạo biểu đồ hình!' }
  },
  exercises: [
    {
      id: 'g3-m5-l3-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'You have data: Cats (4), Dogs (6). If each picture = 2 pets, how many cat pictures do you need?', vi: 'Bạn có dữ liệu: Mèo (4), Chó (6). Nếu mỗi hình = 2 thú, cần bao nhiêu hình mèo?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '2 pictures', vi: '2 hình' } },
        { id: 'b', content: { en: '3 pictures', vi: '3 hình' } },
        { id: 'c', content: { en: '4 pictures', vi: '4 hình' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '4 ÷ 2 = 2 pictures!', vi: '4 ÷ 2 = 2 hình!' }
    },
    {
      id: 'g3-m5-l3-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Data: Red (10), Blue (5). Each picture = 5. How many blue pictures?', vi: 'Dữ liệu: Đỏ (10), Xanh (5). Mỗi hình = 5. Bao nhiêu hình xanh?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '1 picture', vi: '1 hình' } },
        { id: 'b', content: { en: '2 pictures', vi: '2 hình' } },
        { id: 'c', content: { en: '5 pictures', vi: '5 hình' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '5 ÷ 5 = 1 picture!', vi: '5 ÷ 5 = 1 hình!' }
    },
    {
      id: 'g3-m5-l3-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'You surveyed 12 students about favorite fruit. Each picture = 3 students. How many pictures total?', vi: 'Bạn khảo sát 12 học sinh về trái cây yêu thích. Mỗi hình = 3 học sinh. Tổng cộng bao nhiêu hình?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '3 pictures', vi: '3 hình' } },
        { id: 'b', content: { en: '4 pictures', vi: '4 hình' } },
        { id: 'c', content: { en: '5 pictures', vi: '5 hình' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '12 ÷ 3 = 4 pictures!', vi: '12 ÷ 3 = 4 hình!' }
    },
    {
      id: 'g3-m5-l3-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match steps to create picture graph', vi: 'Ghép các bước tạo biểu đồ hình' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'step1', content: 'Collect data' },
        { id: 'step2', content: 'Choose key' },
        { id: 'step3', content: 'Draw pictures' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Step 1', vi: 'Bước 1' }, correctItemIds: ['step1'] },
        { id: 'zone2', label: { en: 'Step 2', vi: 'Bước 2' }, correctItemIds: ['step2'] },
        { id: 'zone3', label: { en: 'Step 3', vi: 'Bước 3' }, correctItemIds: ['step3'] }
      ],
      explanation: { en: 'Perfect! You know the steps!', vi: 'Hoàn hảo! Bạn biết các bước!' }
    },
    {
      id: 'g3-m5-l3-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What should you do FIRST when creating a picture graph?', vi: 'Bạn nên làm gì TRƯỚC TIÊN khi tạo biểu đồ hình?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Draw pictures', vi: 'Vẽ hình' } },
        { id: 'b', content: { en: 'Write title and collect data', vi: 'Viết tiêu đề và thu thập dữ liệu' } },
        { id: 'c', content: { en: 'Color the graph', vi: 'Tô màu biểu đồ' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Start with title and data!', vi: 'Bắt đầu với tiêu đề và dữ liệu!' }
    },
    {
      id: 'g3-m5-l3-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Data: 20 books. If each picture = 4 books, how many pictures?', vi: 'Dữ liệu: 20 sách. Nếu mỗi hình = 4 sách, bao nhiêu hình?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '4 pictures', vi: '4 hình' } },
        { id: 'b', content: { en: '5 pictures', vi: '5 hình' } },
        { id: 'c', content: { en: '6 pictures', vi: '6 hình' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '20 ÷ 4 = 5 pictures!', vi: '20 ÷ 4 = 5 hình!' }
    },
    {
      id: 'g3-m5-l3-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'You want to show 18 students. Which key makes the most sense: each picture = 2, 3, or 5?', vi: 'Bạn muốn hiển thị 18 học sinh. Chìa khóa nào hợp lý nhất: mỗi hình = 2, 3, hay 5?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: 'Each = 2 (9 pictures)', vi: 'Mỗi = 2 (9 hình)' } },
        { id: 'b', content: { en: 'Each = 3 (6 pictures)', vi: 'Mỗi = 3 (6 hình)' } },
        { id: 'c', content: { en: 'Each = 5 (not even)', vi: 'Mỗi = 5 (không chia hết)' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Each = 3 gives 6 pictures, easy to draw!', vi: 'Mỗi = 3 cho 6 hình, dễ vẽ!' }
    },
    {
      id: 'g3-m5-l3-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match data with picture count (key: each = 2)', vi: 'Ghép dữ liệu với số hình (chìa khóa: mỗi = 2)' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '6 items' },
        { id: 'left2', content: '10 items' },
        { id: 'left3', content: '14 items' },
        { id: 'left4', content: '18 items' }
      ],
      rightItems: [
        { id: 'right1', content: '3 pictures' },
        { id: 'right2', content: '5 pictures' },
        { id: 'right3', content: '7 pictures' },
        { id: 'right4', content: '9 pictures' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You can create picture graphs!', vi: 'Xuất sắc! Bạn có thể tạo biểu đồ hình!' }
    }
  ],
  summary: {
    title: { en: 'Amazing! 🎨', vi: 'Tuyệt vời! 🎨' },
    keyPoints: [
      { en: 'Collect data first', vi: 'Thu thập dữ liệu trước' },
      { en: 'Choose a key (each picture = number)', vi: 'Chọn chìa khóa (mỗi hình = số)' },
      { en: 'Divide data by key to find pictures needed!', vi: 'Chia dữ liệu cho chìa khóa để tìm số hình cần!' }
    ],
    vocabularyReview: [
      { word: 'CREATE', translation: 'Tạo', example: { en: 'CREATE a graph', vi: 'TẠO biểu đồ' } }
    ]
  }
};

// ============================================================================
// LESSON 4: Reading Bar Graphs
// ============================================================================

export const LESSON_G3_M5_L4_CPA: LessonContent = {
  lessonId: 'g3-m5-l4-cpa',
  introduction: {
    title: { en: 'Reading Bar Graphs', vi: 'Đọc biểu đồ cột' },
    content: { en: 'Let\'s read bar graphs!', vi: 'Hãy đọc biểu đồ cột!' }
  },
  exercises: [
    {
      id: 'g3-m5-l4-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at a bar graph: Red bar reaches 5, Blue bar reaches 3. Which color has more?', vi: 'Nhìn biểu đồ cột: Cột đỏ đến 5, cột xanh đến 3. Màu nào nhiều hơn?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'Red', vi: 'Đỏ' } },
        { id: 'b', content: { en: 'Blue', vi: 'Xanh' } },
        { id: 'c', content: { en: 'Same', vi: 'Bằng nhau' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Red bar is taller (5 > 3)!', vi: 'Cột đỏ cao hơn (5 > 3)!' }
    },
    {
      id: 'g3-m5-l4-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A bar graph shows: Apples (8), Oranges (6), Bananas (4). What is the total?', vi: 'Biểu đồ cột cho thấy: Táo (8), Cam (6), Chuối (4). Tổng là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '14', vi: '14' } },
        { id: 'b', content: { en: '18', vi: '18' } },
        { id: 'c', content: { en: '22', vi: '22' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '8 + 6 + 4 = 18!', vi: '8 + 6 + 4 = 18!' }
    },
    {
      id: 'g3-m5-l4-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A bar graph shows votes: Soccer (12), Basketball (9), Baseball (6). How many more votes for soccer than baseball?', vi: 'Biểu đồ cột cho thấy phiếu bầu: Bóng đá (12), Bóng rổ (9), Bóng chày (6). Bóng đá có bao nhiêu phiếu nhiều hơn bóng chày?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '3 more', vi: '3 phiếu' } },
        { id: 'b', content: { en: '6 more', vi: '6 phiếu' } },
        { id: 'c', content: { en: '9 more', vi: '9 phiếu' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '12 - 6 = 6 more votes!', vi: '12 - 6 = 6 phiếu!' }
    },
    {
      id: 'g3-m5-l4-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match bar graph parts', vi: 'Ghép phần biểu đồ cột' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'part1', content: 'Horizontal axis' },
        { id: 'part2', content: 'Vertical axis' },
        { id: 'part3', content: 'Bars' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Shows categories', vi: 'Hiển thị danh mục' }, correctItemIds: ['part1'] },
        { id: 'zone2', label: { en: 'Shows numbers/scale', vi: 'Hiển thị số/thang đo' }, correctItemIds: ['part2'] },
        { id: 'zone3', label: { en: 'Shows data values', vi: 'Hiển thị giá trị dữ liệu' }, correctItemIds: ['part3'] }
      ],
      explanation: { en: 'Perfect! You know bar graph parts!', vi: 'Hoàn hảo! Bạn biết các phần biểu đồ cột!' }
    },
    {
      id: 'g3-m5-l4-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What does the HEIGHT of a bar show?', vi: 'CHIỀU CAO của cột cho thấy gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'The value/amount', vi: 'Giá trị/số lượng' } },
        { id: 'b', content: { en: 'The category name', vi: 'Tên danh mục' } },
        { id: 'c', content: { en: 'The color', vi: 'Màu sắc' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Bar height shows the value!', vi: 'Chiều cao cột cho thấy giá trị!' }
    },
    {
      id: 'g3-m5-l4-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A bar graph scale goes by 2s: 0, 2, 4, 6, 8. A bar reaches halfway between 4 and 6. What is the value?', vi: 'Thang đo biểu đồ cột tăng 2: 0, 2, 4, 6, 8. Một cột đến giữa 4 và 6. Giá trị là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '4', vi: '4' } },
        { id: 'b', content: { en: '5', vi: '5' } },
        { id: 'c', content: { en: '6', vi: '6' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Halfway between 4 and 6 is 5!', vi: 'Giữa 4 và 6 là 5!' }
    },
    {
      id: 'g3-m5-l4-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A bar graph shows books read: Week 1 (15), Week 2 (12), Week 3 (18). Which week had the most books read?', vi: 'Biểu đồ cột cho thấy sách đã đọc: Tuần 1 (15), Tuần 2 (12), Tuần 3 (18). Tuần nào đọc nhiều sách nhất?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: 'Week 1', vi: 'Tuần 1' } },
        { id: 'b', content: { en: 'Week 2', vi: 'Tuần 2' } },
        { id: 'c', content: { en: 'Week 3', vi: 'Tuần 3' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: 'Week 3 had 18, the most!', vi: 'Tuần 3 có 18, nhiều nhất!' }
    },
    {
      id: 'g3-m5-l4-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match bar graph terms', vi: 'Ghép thuật ngữ biểu đồ cột' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Bar graph' },
        { id: 'left2', content: 'Scale' },
        { id: 'left3', content: 'Axis' },
        { id: 'left4', content: 'Bar' }
      ],
      rightItems: [
        { id: 'right1', content: 'Uses bars' },
        { id: 'right2', content: 'Number intervals' },
        { id: 'right3', content: 'Reference line' },
        { id: 'right4', content: 'Shows one value' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You can read bar graphs!', vi: 'Xuất sắc! Bạn có thể đọc biểu đồ cột!' }
    }
  ],
  summary: {
    title: { en: 'Fantastic! 📊', vi: 'Tuyệt vời! 📊' },
    keyPoints: [
      { en: 'Bar graphs use bars to show data', vi: 'Biểu đồ cột dùng cột để hiển thị dữ liệu' },
      { en: 'Bar height shows the value', vi: 'Chiều cao cột cho thấy giá trị' },
      { en: 'Read the scale carefully!', vi: 'Đọc thang đo cẩn thận!' }
    ],
    vocabularyReview: [
      { word: 'BAR GRAPH', translation: 'Biểu đồ cột', example: { en: 'Read BAR GRAPH', vi: 'Đọc BIỂU ĐỒ CỘT' } },
      { word: 'SCALE', translation: 'Thang đo', example: { en: 'Check the SCALE', vi: 'Kiểm tra THANG ĐO' } }
    ]
  }
};

// ============================================================================
// LESSON 5: Creating Bar Graphs
// ============================================================================

export const LESSON_G3_M5_L5_CPA: LessonContent = {
  lessonId: 'g3-m5-l5-cpa',
  introduction: {
    title: { en: 'Creating Bar Graphs', vi: 'Tạo biểu đồ cột' },
    content: { en: 'Let\'s create bar graphs!', vi: 'Hãy tạo biểu đồ cột!' }
  },
  exercises: [
    {
      id: 'g3-m5-l5-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'You have data: Red (10), Blue (15), Green (5). What scale should you use: by 1s, 5s, or 10s?', vi: 'Bạn có dữ liệu: Đỏ (10), Xanh dương (15), Xanh lá (5). Nên dùng thang đo nào: 1, 5, hay 10?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'By 1s', vi: 'Tăng 1' } },
        { id: 'b', content: { en: 'By 5s', vi: 'Tăng 5' } },
        { id: 'c', content: { en: 'By 10s', vi: 'Tăng 10' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'By 5s works best (0, 5, 10, 15)!', vi: 'Tăng 5 tốt nhất (0, 5, 10, 15)!' }
    },
    {
      id: 'g3-m5-l5-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Data: Cats (8). Scale goes by 2s. How high should the cat bar reach?', vi: 'Dữ liệu: Mèo (8). Thang đo tăng 2. Cột mèo nên cao đến đâu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'To 6', vi: 'Đến 6' } },
        { id: 'b', content: { en: 'To 8', vi: 'Đến 8' } },
        { id: 'c', content: { en: 'To 10', vi: 'Đến 10' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Bar reaches to 8!', vi: 'Cột đến 8!' }
    },
    {
      id: 'g3-m5-l5-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What should you do FIRST when creating a bar graph?', vi: 'Bạn nên làm gì TRƯỚC TIÊN khi tạo biểu đồ cột?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Draw bars', vi: 'Vẽ cột' } },
        { id: 'b', content: { en: 'Write title and set up axes', vi: 'Viết tiêu đề và thiết lập trục' } },
        { id: 'c', content: { en: 'Color the bars', vi: 'Tô màu cột' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Start with title and axes!', vi: 'Bắt đầu với tiêu đề và trục!' }
    },
    {
      id: 'g3-m5-l5-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Order steps to create bar graph', vi: 'Sắp xếp các bước tạo biểu đồ cột' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'step1', content: 'Collect data' },
        { id: 'step2', content: 'Set up axes' },
        { id: 'step3', content: 'Draw bars' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'First', vi: 'Đầu tiên' }, correctItemIds: ['step1'] },
        { id: 'zone2', label: { en: 'Second', vi: 'Thứ hai' }, correctItemIds: ['step2'] },
        { id: 'zone3', label: { en: 'Third', vi: 'Thứ ba' }, correctItemIds: ['step3'] }
      ],
      explanation: { en: 'Perfect! You know the steps!', vi: 'Hoàn hảo! Bạn biết các bước!' }
    },
    {
      id: 'g3-m5-l5-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Data: 0, 4, 8, 12, 16. What scale interval?', vi: 'Dữ liệu: 0, 4, 8, 12, 16. Khoảng thang đo là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'By 2s', vi: 'Tăng 2' } },
        { id: 'b', content: { en: 'By 4s', vi: 'Tăng 4' } },
        { id: 'c', content: { en: 'By 5s', vi: 'Tăng 5' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Scale goes by 4s!', vi: 'Thang đo tăng 4!' }
    },
    {
      id: 'g3-m5-l5-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Your highest data value is 25. What is a good maximum for your scale?', vi: 'Giá trị dữ liệu cao nhất là 25. Giá trị tối đa tốt cho thang đo là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '20', vi: '20' } },
        { id: 'b', content: { en: '25', vi: '25' } },
        { id: 'c', content: { en: '30', vi: '30' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: '30 gives room above highest value!', vi: '30 cho không gian trên giá trị cao nhất!' }
    },
    {
      id: 'g3-m5-l5-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'You surveyed 20 students about pets: Dogs (8), Cats (7), Birds (3), Fish (2). Create a bar graph with scale by 2s. How many marks on vertical axis?', vi: 'Bạn khảo sát 20 học sinh về thú cưng: Chó (8), Mèo (7), Chim (3), Cá (2). Tạo biểu đồ cột với thang đo tăng 2. Bao nhiêu vạch trên trục dọc?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '5 marks (0,2,4,6,8)', vi: '5 vạch (0,2,4,6,8)' } },
        { id: 'b', content: { en: '6 marks (0,2,4,6,8,10)', vi: '6 vạch (0,2,4,6,8,10)' } },
        { id: 'c', content: { en: '4 marks', vi: '4 vạch' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Need 0,2,4,6,8,10 to show 8!', vi: 'Cần 0,2,4,6,8,10 để hiển thị 8!' }
    },
    {
      id: 'g3-m5-l5-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match bar graph creation steps', vi: 'Ghép các bước tạo biểu đồ cột' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Title' },
        { id: 'left2', content: 'Horizontal axis' },
        { id: 'left3', content: 'Vertical axis' },
        { id: 'left4', content: 'Bars' }
      ],
      rightItems: [
        { id: 'right1', content: 'Names the graph' },
        { id: 'right2', content: 'Shows categories' },
        { id: 'right3', content: 'Shows scale' },
        { id: 'right4', content: 'Shows data' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Outstanding! You can create bar graphs!', vi: 'Xuất sắc! Bạn có thể tạo biểu đồ cột!' }
    }
  ],
  summary: {
    title: { en: 'Superb! 📈', vi: 'Tuyệt hảo! 📈' },
    keyPoints: [
      { en: 'Set up title and axes first', vi: 'Thiết lập tiêu đề và trục trước' },
      { en: 'Choose appropriate scale', vi: 'Chọn thang đo phù hợp' },
      { en: 'Draw bars to match data values!', vi: 'Vẽ cột khớp với giá trị dữ liệu!' }
    ],
    vocabularyReview: [
      { word: 'AXIS', translation: 'Trục', example: { en: 'Draw the AXIS', vi: 'Vẽ TRỤC' } }
    ]
  }
};

// ============================================================================
// LESSON 6: Line Plots and Data Analysis
// ============================================================================

export const LESSON_G3_M5_L6_CPA: LessonContent = {
  lessonId: 'g3-m5-l6-cpa',
  introduction: {
    title: { en: 'Line Plots and Data Analysis', vi: 'Biểu đồ đường và phân tích dữ liệu' },
    content: { en: 'Let\'s analyze data!', vi: 'Hãy phân tích dữ liệu!' }
  },
  exercises: [
    {
      id: 'g3-m5-l6-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A line plot shows X marks above numbers: 3(XX), 4(XXX), 5(X). Which number appears most?', vi: 'Biểu đồ đường cho thấy dấu X trên số: 3(XX), 4(XXX), 5(X). Số nào xuất hiện nhiều nhất?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '3', vi: '3' } },
        { id: 'b', content: { en: '4', vi: '4' } },
        { id: 'c', content: { en: '5', vi: '5' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '4 has 3 Xs, the most!', vi: '4 có 3 X, nhiều nhất!' }
    },
    {
      id: 'g3-m5-l6-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Data: 2, 3, 3, 4, 4, 4, 5. What is the mode (most common)?', vi: 'Dữ liệu: 2, 3, 3, 4, 4, 4, 5. Mốt (phổ biến nhất) là gì?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '3', vi: '3' } },
        { id: 'b', content: { en: '4', vi: '4' } },
        { id: 'c', content: { en: '5', vi: '5' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '4 appears 3 times, the mode!', vi: '4 xuất hiện 3 lần, là mốt!' }
    },
    {
      id: 'g3-m5-l6-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A line plot shows shoe sizes: 5(X), 6(XXX), 7(XX), 8(X). How many students total?', vi: 'Biểu đồ đường cho thấy cỡ giày: 5(X), 6(XXX), 7(XX), 8(X). Tổng cộng bao nhiêu học sinh?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '5 students', vi: '5 học sinh' } },
        { id: 'b', content: { en: '6 students', vi: '6 học sinh' } },
        { id: 'c', content: { en: '7 students', vi: '7 học sinh' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: '1+3+2+1 = 7 students!', vi: '1+3+2+1 = 7 học sinh!' }
    },
    {
      id: 'g3-m5-l6-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match data analysis terms', vi: 'Ghép thuật ngữ phân tích dữ liệu' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'term1', content: 'Mode' },
        { id: 'term2', content: 'Range' },
        { id: 'term3', content: 'Total' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Most common value', vi: 'Giá trị phổ biến nhất' }, correctItemIds: ['term1'] },
        { id: 'zone2', label: { en: 'Difference: highest - lowest', vi: 'Hiệu: cao nhất - thấp nhất' }, correctItemIds: ['term2'] },
        { id: 'zone3', label: { en: 'Sum of all values', vi: 'Tổng tất cả giá trị' }, correctItemIds: ['term3'] }
      ],
      explanation: { en: 'Perfect! You know data terms!', vi: 'Hoàn hảo! Bạn biết thuật ngữ dữ liệu!' }
    },
    {
      id: 'g3-m5-l6-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Data: 5, 8, 6, 9, 7. What is the range?', vi: 'Dữ liệu: 5, 8, 6, 9, 7. Khoảng là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '3', vi: '3' } },
        { id: 'b', content: { en: '4', vi: '4' } },
        { id: 'c', content: { en: '5', vi: '5' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Range = 9 - 5 = 4!', vi: 'Khoảng = 9 - 5 = 4!' }
    },
    {
      id: 'g3-m5-l6-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What does a line plot use to show data?', vi: 'Biểu đồ đường dùng gì để hiển thị dữ liệu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'X marks above numbers', vi: 'Dấu X trên số' } },
        { id: 'b', content: { en: 'Bars', vi: 'Cột' } },
        { id: 'c', content: { en: 'Pictures', vi: 'Hình ảnh' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Line plots use X marks!', vi: 'Biểu đồ đường dùng dấu X!' }
    },
    {
      id: 'g3-m5-l6-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Students measured pencil lengths: 10cm(2 students), 12cm(5 students), 14cm(3 students). What is the mode?', vi: 'Học sinh đo chiều dài bút chì: 10cm(2 học sinh), 12cm(5 học sinh), 14cm(3 học sinh). Mốt là gì?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '10 cm', vi: '10 cm' } },
        { id: 'b', content: { en: '12 cm', vi: '12 cm' } },
        { id: 'c', content: { en: '14 cm', vi: '14 cm' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '12 cm appears most (5 times)!', vi: '12 cm xuất hiện nhiều nhất (5 lần)!' }
    },
    {
      id: 'g3-m5-l6-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match data analysis concepts', vi: 'Ghép khái niệm phân tích dữ liệu' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Line plot' },
        { id: 'left2', content: 'Mode' },
        { id: 'left3', content: 'Range' },
        { id: 'left4', content: 'Data analysis' }
      ],
      rightItems: [
        { id: 'right1', content: 'Uses X marks' },
        { id: 'right2', content: 'Most frequent' },
        { id: 'right3', content: 'Max - Min' },
        { id: 'right4', content: 'Study patterns' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You can analyze data!', vi: 'Xuất sắc! Bạn có thể phân tích dữ liệu!' }
    }
  ],
  summary: {
    title: { en: 'Outstanding! 📉', vi: 'Xuất sắc! 📉' },
    keyPoints: [
      { en: 'Line plots use X marks to show data', vi: 'Biểu đồ đường dùng dấu X để hiển thị dữ liệu' },
      { en: 'Mode = most common value', vi: 'Mốt = giá trị phổ biến nhất' },
      { en: 'Range = highest - lowest!', vi: 'Khoảng = cao nhất - thấp nhất!' }
    ],
    vocabularyReview: [
      { word: 'MODE', translation: 'Mốt', example: { en: 'Find the MODE', vi: 'Tìm MỐT' } },
      { word: 'RANGE', translation: 'Khoảng', example: { en: 'Calculate RANGE', vi: 'Tính KHOẢNG' } }
    ]
  }
};

// ============================================================================
// LESSON 7: Mid-Module Review
// ============================================================================

export const LESSON_G3_M5_L7_CPA: LessonContent = {
  lessonId: 'g3-m5-l7-cpa',
  introduction: {
    title: { en: 'Mid-Module Review', vi: 'Ôn tập giữa module' },
    content: { en: 'Let\'s review data and graphs!', vi: 'Hãy ôn lại dữ liệu và biểu đồ!' }
  },
  exercises: [
    {
      id: 'g3-m5-l7-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What is data?', vi: 'Dữ liệu là gì?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'Information we collect', vi: 'Thông tin chúng ta thu thập' } },
        { id: 'b', content: { en: 'A type of graph', vi: 'Một loại biểu đồ' } },
        { id: 'c', content: { en: 'A number', vi: 'Một số' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Data is information!', vi: 'Dữ liệu là thông tin!' }
    },
    {
      id: 'g3-m5-l7-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A picture graph shows: Each 🍎 = 3 apples. There are 🍎🍎🍎🍎. How many apples?', vi: 'Biểu đồ hình cho thấy: Mỗi 🍎 = 3 táo. Có 🍎🍎🍎🍎. Bao nhiêu táo?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '4 apples', vi: '4 táo' } },
        { id: 'b', content: { en: '9 apples', vi: '9 táo' } },
        { id: 'c', content: { en: '12 apples', vi: '12 táo' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: '4 × 3 = 12 apples!', vi: '4 × 3 = 12 táo!' }
    },
    {
      id: 'g3-m5-l7-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A bar graph shows: Red (10), Blue (15), Green (8). Which has the most?', vi: 'Biểu đồ cột cho thấy: Đỏ (10), Xanh dương (15), Xanh lá (8). Cái nào nhiều nhất?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Red', vi: 'Đỏ' } },
        { id: 'b', content: { en: 'Blue', vi: 'Xanh dương' } },
        { id: 'c', content: { en: 'Green', vi: 'Xanh lá' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Blue has 15, the most!', vi: 'Xanh dương có 15, nhiều nhất!' }
    },
    {
      id: 'g3-m5-l7-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match graph types with features', vi: 'Ghép loại biểu đồ với đặc điểm' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'type1', content: 'Picture graph' },
        { id: 'type2', content: 'Bar graph' },
        { id: 'type3', content: 'Line plot' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Uses pictures', vi: 'Dùng hình ảnh' }, correctItemIds: ['type1'] },
        { id: 'zone2', label: { en: 'Uses bars', vi: 'Dùng cột' }, correctItemIds: ['type2'] },
        { id: 'zone3', label: { en: 'Uses X marks', vi: 'Dùng dấu X' }, correctItemIds: ['type3'] }
      ],
      explanation: { en: 'Perfect! You know graph types!', vi: 'Hoàn hảo! Bạn biết các loại biểu đồ!' }
    },
    {
      id: 'g3-m5-l7-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Data: 4, 5, 5, 6, 5, 7. What is the mode?', vi: 'Dữ liệu: 4, 5, 5, 6, 5, 7. Mốt là gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '4', vi: '4' } },
        { id: 'b', content: { en: '5', vi: '5' } },
        { id: 'c', content: { en: '6', vi: '6' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '5 appears 3 times, the mode!', vi: '5 xuất hiện 3 lần, là mốt!' }
    },
    {
      id: 'g3-m5-l7-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What does the KEY in a picture graph show?', vi: 'CHÌA KHÓA trong biểu đồ hình cho thấy gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'What each picture represents', vi: 'Mỗi hình đại diện cho gì' } },
        { id: 'b', content: { en: 'The title', vi: 'Tiêu đề' } },
        { id: 'c', content: { en: 'The colors', vi: 'Màu sắc' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Key shows picture value!', vi: 'Chìa khóa cho thấy giá trị hình!' }
    },
    {
      id: 'g3-m5-l7-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A survey shows: Soccer (18), Basketball (12), Baseball (9). How many students surveyed?', vi: 'Khảo sát cho thấy: Bóng đá (18), Bóng rổ (12), Bóng chày (9). Bao nhiêu học sinh được khảo sát?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '30 students', vi: '30 học sinh' } },
        { id: 'b', content: { en: '39 students', vi: '39 học sinh' } },
        { id: 'c', content: { en: '45 students', vi: '45 học sinh' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '18 + 12 + 9 = 39 students!', vi: '18 + 12 + 9 = 39 học sinh!' }
    },
    {
      id: 'g3-m5-l7-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Review: Match all concepts', vi: 'Ôn tập: Ghép tất cả khái niệm' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Data' },
        { id: 'left2', content: 'Survey' },
        { id: 'left3', content: 'Mode' },
        { id: 'left4', content: 'Range' }
      ],
      rightItems: [
        { id: 'right1', content: 'Information' },
        { id: 'right2', content: 'Ask questions' },
        { id: 'right3', content: 'Most common' },
        { id: 'right4', content: 'Max - Min' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent review! Ready for assessment!', vi: 'Ôn tập xuất sắc! Sẵn sàng đánh giá!' }
    }
  ],
  summary: {
    title: { en: 'Great Review! 📚', vi: 'Ôn tập tuyệt vời! 📚' },
    keyPoints: [
      { en: 'Data is information we collect', vi: 'Dữ liệu là thông tin chúng ta thu thập' },
      { en: 'Graphs help us visualize data', vi: 'Biểu đồ giúp chúng ta hình dung dữ liệu' },
      { en: 'Analyze data to find patterns!', vi: 'Phân tích dữ liệu để tìm mẫu!' }
    ],
    vocabularyReview: [
      { word: 'REVIEW', translation: 'Ôn tập', example: { en: 'REVIEW all concepts', vi: 'ÔN TẬP tất cả khái niệm' } }
    ]
  }
};

// ============================================================================
// LESSON 8: Module Assessment
// ============================================================================

export const LESSON_G3_M5_L8_CPA: LessonContent = {
  lessonId: 'g3-m5-l8-cpa',
  introduction: {
    title: { en: 'Module 5 Assessment', vi: 'Đánh giá Module 5' },
    content: { en: 'Show what you learned about data!', vi: 'Cho thấy những gì bạn đã học về dữ liệu!' }
  },
  exercises: [
    {
      id: 'g3-m5-l8-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A tally chart shows: Red |||| (4), Blue ||||| (5), Green ||| (3). Which color has the most?', vi: 'Bảng đếm cho thấy: Đỏ |||| (4), Xanh dương ||||| (5), Xanh lá ||| (3). Màu nào nhiều nhất?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'Red', vi: 'Đỏ' } },
        { id: 'b', content: { en: 'Blue', vi: 'Xanh dương' } },
        { id: 'c', content: { en: 'Green', vi: 'Xanh lá' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Blue has 5, the most!', vi: 'Xanh dương có 5, nhiều nhất!' }
    },
    {
      id: 'g3-m5-l8-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A picture graph: Each 🚗 = 4 cars. There are 🚗🚗🚗. How many cars?', vi: 'Biểu đồ hình: Mỗi 🚗 = 4 ô tô. Có 🚗🚗🚗. Bao nhiêu ô tô?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '3 cars', vi: '3 ô tô' } },
        { id: 'b', content: { en: '8 cars', vi: '8 ô tô' } },
        { id: 'c', content: { en: '12 cars', vi: '12 ô tô' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: '3 × 4 = 12 cars!', vi: '3 × 4 = 12 ô tô!' }
    },
    {
      id: 'g3-m5-l8-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A bar graph shows: Monday (14), Tuesday (18), Wednesday (12). Which day had the most?', vi: 'Biểu đồ cột cho thấy: Thứ Hai (14), Thứ Ba (18), Thứ Tư (12). Ngày nào nhiều nhất?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Monday', vi: 'Thứ Hai' } },
        { id: 'b', content: { en: 'Tuesday', vi: 'Thứ Ba' } },
        { id: 'c', content: { en: 'Wednesday', vi: 'Thứ Tư' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Tuesday had 18, the most!', vi: 'Thứ Ba có 18, nhiều nhất!' }
    },
    {
      id: 'g3-m5-l8-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match graph types with best use', vi: 'Ghép loại biểu đồ với cách dùng tốt nhất' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'use1', content: 'Show categories visually' },
        { id: 'use2', content: 'Compare amounts easily' },
        { id: 'use3', content: 'Show frequency' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Picture graph', vi: 'Biểu đồ hình' }, correctItemIds: ['use1'] },
        { id: 'zone2', label: { en: 'Bar graph', vi: 'Biểu đồ cột' }, correctItemIds: ['use2'] },
        { id: 'zone3', label: { en: 'Line plot', vi: 'Biểu đồ đường' }, correctItemIds: ['use3'] }
      ],
      explanation: { en: 'Perfect! You know when to use each graph!', vi: 'Hoàn hảo! Bạn biết khi nào dùng mỗi biểu đồ!' }
    },
    {
      id: 'g3-m5-l8-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Data: 6, 7, 8, 7, 9, 7, 10. What is the mode?', vi: 'Dữ liệu: 6, 7, 8, 7, 9, 7, 10. Mốt là gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '6', vi: '6' } },
        { id: 'b', content: { en: '7', vi: '7' } },
        { id: 'c', content: { en: '8', vi: '8' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '7 appears 3 times, the mode!', vi: '7 xuất hiện 3 lần, là mốt!' }
    },
    {
      id: 'g3-m5-l8-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Data: 5, 10, 15, 20. What is the range?', vi: 'Dữ liệu: 5, 10, 15, 20. Khoảng là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '10', vi: '10' } },
        { id: 'b', content: { en: '15', vi: '15' } },
        { id: 'c', content: { en: '20', vi: '20' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Range = 20 - 5 = 15!', vi: 'Khoảng = 20 - 5 = 15!' }
    },
    {
      id: 'g3-m5-l8-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Students collected data on favorite colors: Red (15), Blue (20), Green (10), Yellow (5). Create a bar graph with scale by 5. What should be the maximum on the scale?', vi: 'Học sinh thu thập dữ liệu về màu yêu thích: Đỏ (15), Xanh dương (20), Xanh lá (10), Vàng (5). Tạo biểu đồ cột với thang đo tăng 5. Giá trị tối đa trên thang đo nên là bao nhiêu?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '20', vi: '20' } },
        { id: 'b', content: { en: '25', vi: '25' } },
        { id: 'c', content: { en: '30', vi: '30' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '25 gives room above 20!', vi: '25 cho không gian trên 20!' }
    },
    {
      id: 'g3-m5-l8-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Final Assessment: Match all data concepts', vi: 'Đánh giá cuối: Ghép tất cả khái niệm dữ liệu' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Picture graph key' },
        { id: 'left2', content: 'Bar graph scale' },
        { id: 'left3', content: 'Line plot X' },
        { id: 'left4', content: 'Mode' }
      ],
      rightItems: [
        { id: 'right1', content: 'Picture value' },
        { id: 'right2', content: 'Number intervals' },
        { id: 'right3', content: 'One data point' },
        { id: 'right4', content: 'Most frequent' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Outstanding! You mastered data and graphs!', vi: 'Xuất sắc! Bạn đã thành thạo dữ liệu và biểu đồ!' }
    }
  ],
  summary: {
    title: { en: 'Grade 3 Complete! 🎉🎓', vi: 'Hoàn thành lớp 3! 🎉🎓' },
    keyPoints: [
      { en: 'You can collect and organize data', vi: 'Bạn có thể thu thập và sắp xếp dữ liệu' },
      { en: 'You can read and create graphs', vi: 'Bạn có thể đọc và tạo biểu đồ' },
      { en: 'You can analyze data patterns!', vi: 'Bạn có thể phân tích mẫu dữ liệu!' }
    ],
    vocabularyReview: [
      { word: 'MASTERY', translation: 'Thành thạo', example: { en: 'You achieved MASTERY!', vi: 'Bạn đã đạt được SỰ THÀNH THẠO!' } },
      { word: 'COMPLETE', translation: 'Hoàn thành', example: { en: 'Grade 3 COMPLETE!', vi: 'Lớp 3 HOÀN THÀNH!' } }
    ]
  }
};

// ============================================================================
// EXPORT ALL LESSONS
// ============================================================================

export const grade3Module5CPALessons = [
  LESSON_G3_M5_L1_CPA,
  LESSON_G3_M5_L2_CPA,
  LESSON_G3_M5_L3_CPA,
  LESSON_G3_M5_L4_CPA,
  LESSON_G3_M5_L5_CPA,
  LESSON_G3_M5_L6_CPA,
  LESSON_G3_M5_L7_CPA,
  LESSON_G3_M5_L8_CPA
];
