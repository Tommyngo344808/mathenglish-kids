/**
 * Grade 2 - Module 5: Measurement and Geometry
 * CPA-Aligned Lessons with Visual Models
 * 
 * Module Structure: 8 Lessons
 * - Lesson 1: Length and Height
 * - Lesson 2: Measuring with Standard Units
 * - Lesson 3: Time to the Hour and Half Hour
 * - Lesson 4: Time to 5 Minutes
 * - Lesson 5: 2D Shapes and Attributes
 * - Lesson 6: 3D Shapes and Attributes
 * - Lesson 7: Mid-Module Review
 * - Lesson 8: Module Assessment
 */

import { 
  LessonContent, 
  ExerciseType, 
  DifficultyLevel
} from '../../types/exercise';

// ============================================================================
// LESSON 1: Length and Height
// ============================================================================

export const LESSON_G2_M5_L1_CPA: LessonContent = {
  lessonId: 'g2-m5-l1-cpa',
  introduction: {
    title: { en: 'Length and Height', vi: 'Chiều dài và chiều cao' },
    content: { en: 'Let\'s measure length and height!', vi: 'Hãy đo chiều dài và chiều cao!' }
  },
  exercises: [
    {
      id: 'g2-m5-l1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at two pencils: ✏️ (short) and ✏️✏️ (long). Which is longer?', vi: 'Nhìn hai cây bút chì: ✏️ (ngắn) và ✏️✏️ (dài). Cái nào dài hơn?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'First pencil', vi: 'Bút chì thứ nhất' } },
        { id: 'b', content: { en: 'Second pencil', vi: 'Bút chì thứ hai' } },
        { id: 'c', content: { en: 'Same length', vi: 'Cùng chiều dài' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'The second pencil is longer!', vi: 'Bút chì thứ hai dài hơn!' }
    },
    {
      id: 'g2-m5-l1-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Compare: 🌳 (tall tree) and 🌱 (short plant). Which is taller?', vi: 'So sánh: 🌳 (cây cao) và 🌱 (cây thấp). Cái nào cao hơn?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'Tree', vi: 'Cây' } },
        { id: 'b', content: { en: 'Plant', vi: 'Cây nhỏ' } },
        { id: 'c', content: { en: 'Same height', vi: 'Cùng chiều cao' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'The tree is taller!', vi: 'Cây cao hơn!' }
    },
    {
      id: 'g2-m5-l1-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A picture shows 3 ribbons: 5 cm, 8 cm, 10 cm. Which is the longest?', vi: 'Một hình cho thấy 3 dải ruy băng: 5 cm, 8 cm, 10 cm. Dải nào dài nhất?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '5 cm ribbon', vi: 'Ruy băng 5 cm' } },
        { id: 'b', content: { en: '8 cm ribbon', vi: 'Ruy băng 8 cm' } },
        { id: 'c', content: { en: '10 cm ribbon', vi: 'Ruy băng 10 cm' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: '10 cm is the longest!', vi: '10 cm là dài nhất!' }
    },
    {
      id: 'g2-m5-l1-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match the comparison words', vi: 'Ghép từ so sánh' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'word1', content: 'Longer' },
        { id: 'word2', content: 'Shorter' },
        { id: 'word3', content: 'Taller' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'More length', vi: 'Nhiều chiều dài hơn' }, correctItemIds: ['word1'] },
        { id: 'zone2', label: { en: 'Less length', vi: 'Ít chiều dài hơn' }, correctItemIds: ['word2'] },
        { id: 'zone3', label: { en: 'More height', vi: 'Nhiều chiều cao hơn' }, correctItemIds: ['word3'] }
      ],
      explanation: { en: 'Perfect! You know comparison words!', vi: 'Hoàn hảo! Bạn biết từ so sánh!' }
    },
    {
      id: 'g2-m5-l1-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A rope is 15 cm long. Another rope is 20 cm long. How much longer is the second rope?', vi: 'Một sợi dây dài 15 cm. Sợi dây khác dài 20 cm. Sợi dây thứ hai dài hơn bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 5,
      unit: { en: 'cm', vi: 'cm' },
      explanation: { en: '20 - 15 = 5 cm longer!', vi: '20 - 15 = 5 cm dài hơn!' }
    },
    {
      id: 'g2-m5-l1-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A building is 30 meters tall. A house is 10 meters tall. How much taller is the building?', vi: 'Một tòa nhà cao 30 mét. Một ngôi nhà cao 10 mét. Tòa nhà cao hơn bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 20,
      unit: { en: 'meters', vi: 'mét' },
      explanation: { en: '30 - 10 = 20 meters taller!', vi: '30 - 10 = 20 mét cao hơn!' }
    },
    {
      id: 'g2-m5-l1-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Sarah is 120 cm tall. Her brother is 135 cm tall. How much taller is her brother?', vi: 'Sarah cao 120 cm. Anh trai cô ấy cao 135 cm. Anh trai cô ấy cao hơn bao nhiêu?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 15,
      unit: { en: 'cm', vi: 'cm' },
      explanation: { en: '135 - 120 = 15 cm taller!', vi: '135 - 120 = 15 cm cao hơn!' }
    },
    {
      id: 'g2-m5-l1-ex8',
      type: ExerciseType.SORTING,
      question: { en: 'Sort these lengths from shortest to longest', vi: 'Sắp xếp các chiều dài từ ngắn đến dài' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      items: [
        { id: 'len1', content: '25 cm' },
        { id: 'len2', content: '10 cm' },
        { id: 'len3', content: '40 cm' },
        { id: 'len4', content: '15 cm' }
      ],
      correctOrder: ['len2', 'len4', 'len1', 'len3'],
      sortCriteria: { en: 'Shortest to Longest', vi: 'Ngắn nhất đến dài nhất' },
      explanation: { en: 'Perfect! 10, 15, 25, 40 cm!', vi: 'Hoàn hảo! 10, 15, 25, 40 cm!' }
    }
  ],
  summary: {
    title: { en: 'Great Start! 📏', vi: 'Khởi đầu tuyệt vời! 📏' },
    keyPoints: [
      { en: 'You learned about length and height', vi: 'Bạn đã học về chiều dài và chiều cao' },
      { en: 'Compare using longer, shorter, taller', vi: 'So sánh dùng dài hơn, ngắn hơn, cao hơn' },
      { en: 'Measure and compare!', vi: 'Đo và so sánh!' }
    ],
    vocabularyReview: [
      { word: 'LENGTH', translation: 'Chiều dài', example: { en: 'Measure LENGTH', vi: 'Đo CHIỀU DÀI' } },
      { word: 'HEIGHT', translation: 'Chiều cao', example: { en: 'Measure HEIGHT', vi: 'Đo CHIỀU CAO' } }
    ]
  }
};

// ============================================================================
// LESSON 2: Measuring with Standard Units
// ============================================================================

export const LESSON_G2_M5_L2_CPA: LessonContent = {
  lessonId: 'g2-m5-l2-cpa',
  introduction: {
    title: { en: 'Measuring with Standard Units', vi: 'Đo bằng đơn vị chuẩn' },
    content: { en: 'Let\'s use centimeters and meters!', vi: 'Hãy dùng xăng-ti-mét và mét!' }
  },
  exercises: [
    {
      id: 'g2-m5-l2-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at a ruler showing 0 to 10 cm. A pencil reaches from 0 to 8. How long is the pencil?', vi: 'Nhìn thước kẻ từ 0 đến 10 cm. Một cây bút chì từ 0 đến 8. Bút chì dài bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '6 cm', vi: '6 cm' } },
        { id: 'b', content: { en: '8 cm', vi: '8 cm' } },
        { id: 'c', content: { en: '10 cm', vi: '10 cm' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'The pencil is 8 cm long!', vi: 'Bút chì dài 8 cm!' }
    },
    {
      id: 'g2-m5-l2-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which unit would you use to measure a book? 📚', vi: 'Bạn sẽ dùng đơn vị nào để đo một quyển sách? 📚' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'Centimeters', vi: 'Xăng-ti-mét' } },
        { id: 'b', content: { en: 'Meters', vi: 'Mét' } },
        { id: 'c', content: { en: 'Kilometers', vi: 'Ki-lô-mét' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Use centimeters for small objects!', vi: 'Dùng xăng-ti-mét cho vật nhỏ!' }
    },
    {
      id: 'g2-m5-l2-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which unit would you use to measure the height of a door?', vi: 'Bạn sẽ dùng đơn vị nào để đo chiều cao của cửa?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Centimeters', vi: 'Xăng-ti-mét' } },
        { id: 'b', content: { en: 'Meters', vi: 'Mét' } },
        { id: 'c', content: { en: 'Kilometers', vi: 'Ki-lô-mét' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Use meters for large objects!', vi: 'Dùng mét cho vật lớn!' }
    },
    {
      id: 'g2-m5-l2-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match objects with units', vi: 'Ghép vật với đơn vị' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'unit1', content: 'Centimeters' },
        { id: 'unit2', content: 'Meters' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Eraser', vi: 'Cục tẩy' }, correctItemIds: ['unit1'] },
        { id: 'zone2', label: { en: 'Classroom', vi: 'Lớp học' }, correctItemIds: ['unit2'] },
        { id: 'zone3', label: { en: 'Crayon', vi: 'Bút sáp' }, correctItemIds: ['unit1'] }
      ],
      explanation: { en: 'Perfect! Small = cm, Large = m!', vi: 'Hoàn hảo! Nhỏ = cm, Lớn = m!' }
    },
    {
      id: 'g2-m5-l2-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A ribbon is 50 cm long. How many centimeters is that?', vi: 'Một dải ruy băng dài 50 cm. Đó là bao nhiêu xăng-ti-mét?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 50,
      unit: { en: 'cm', vi: 'cm' },
      explanation: { en: '50 cm!', vi: '50 cm!' }
    },
    {
      id: 'g2-m5-l2-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A table is 2 meters long. How many meters is that?', vi: 'Một cái bàn dài 2 mét. Đó là bao nhiêu mét?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 2,
      unit: { en: 'meters', vi: 'mét' },
      explanation: { en: '2 meters!', vi: '2 mét!' }
    },
    {
      id: 'g2-m5-l2-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Tom measured his desk. It is 80 cm long and 60 cm wide. What is the total of length and width?', vi: 'Tom đo bàn của mình. Nó dài 80 cm và rộng 60 cm. Tổng chiều dài và chiều rộng là bao nhiêu?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 140,
      unit: { en: 'cm', vi: 'cm' },
      explanation: { en: '80 + 60 = 140 cm!', vi: '80 + 60 = 140 cm!' }
    },
    {
      id: 'g2-m5-l2-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match measurements', vi: 'Ghép phép đo' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Pencil' },
        { id: 'left2', content: 'Notebook' },
        { id: 'left3', content: 'Classroom length' },
        { id: 'left4', content: 'Door height' }
      ],
      rightItems: [
        { id: 'right1', content: '15 cm' },
        { id: 'right2', content: '25 cm' },
        { id: 'right3', content: '8 meters' },
        { id: 'right4', content: '2 meters' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You know units!', vi: 'Xuất sắc! Bạn biết đơn vị!' }
    }
  ],
  summary: {
    title: { en: 'Well Done! 📐', vi: 'Làm tốt lắm! 📐' },
    keyPoints: [
      { en: 'You learned standard units', vi: 'Bạn đã học đơn vị chuẩn' },
      { en: 'Centimeters for small objects', vi: 'Xăng-ti-mét cho vật nhỏ' },
      { en: 'Meters for large objects!', vi: 'Mét cho vật lớn!' }
    ],
    vocabularyReview: [
      { word: 'CENTIMETER', translation: 'Xăng-ti-mét', example: { en: 'Measure in CENTIMETERS', vi: 'Đo bằng XĂNG-TI-MÉT' } },
      { word: 'METER', translation: 'Mét', example: { en: 'Measure in METERS', vi: 'Đo bằng MÉT' } }
    ]
  }
};

// ============================================================================
// LESSON 3: Time to the Hour and Half Hour
// ============================================================================

export const LESSON_G2_M5_L3_CPA: LessonContent = {
  lessonId: 'g2-m5-l3-cpa',
  introduction: {
    title: { en: 'Time to the Hour and Half Hour', vi: 'Giờ và nửa giờ' },
    content: { en: 'Let\'s tell time!', vi: 'Hãy xem giờ!' }
  },
  exercises: [
    {
      id: 'g2-m5-l3-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at clock 🕐: Hour hand at 3, minute hand at 12. What time is it?', vi: 'Nhìn đồng hồ 🕐: Kim giờ ở 3, kim phút ở 12. Mấy giờ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '2:00', vi: '2:00' } },
        { id: 'b', content: { en: '3:00', vi: '3:00' } },
        { id: 'c', content: { en: '4:00', vi: '4:00' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'It\'s 3:00 (3 o\'clock)!', vi: 'Là 3:00 (3 giờ)!' }
    },
    {
      id: 'g2-m5-l3-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Clock 🕐: Hour hand between 5 and 6, minute hand at 6. What time is it?', vi: 'Đồng hồ 🕐: Kim giờ giữa 5 và 6, kim phút ở 6. Mấy giờ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '5:00', vi: '5:00' } },
        { id: 'b', content: { en: '5:30', vi: '5:30' } },
        { id: 'c', content: { en: '6:00', vi: '6:00' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'It\'s 5:30 (half past 5)!', vi: 'Là 5:30 (5 giờ rưỡi)!' }
    },
    {
      id: 'g2-m5-l3-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A picture shows a clock with hour hand at 8 and minute hand at 12. What time is it?', vi: 'Một hình cho thấy đồng hồ với kim giờ ở 8 và kim phút ở 12. Mấy giờ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '7:00', vi: '7:00' } },
        { id: 'b', content: { en: '8:00', vi: '8:00' } },
        { id: 'c', content: { en: '9:00', vi: '9:00' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'It\'s 8:00!', vi: 'Là 8:00!' }
    },
    {
      id: 'g2-m5-l3-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match the time', vi: 'Ghép giờ' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'time1', content: '2:00' },
        { id: 'time2', content: '2:30' },
        { id: 'time3', content: '7:00' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Hour hand at 2, minute at 12', vi: 'Kim giờ ở 2, kim phút ở 12' }, correctItemIds: ['time1'] },
        { id: 'zone2', label: { en: 'Hour hand between 2-3, minute at 6', vi: 'Kim giờ giữa 2-3, kim phút ở 6' }, correctItemIds: ['time2'] },
        { id: 'zone3', label: { en: 'Hour hand at 7, minute at 12', vi: 'Kim giờ ở 7, kim phút ở 12' }, correctItemIds: ['time3'] }
      ],
      explanation: { en: 'Perfect! You can tell time!', vi: 'Hoàn hảo! Bạn có thể xem giờ!' }
    },
    {
      id: 'g2-m5-l3-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What time is half past 9?', vi: '9 giờ rưỡi là mấy giờ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '9:00', vi: '9:00' } },
        { id: 'b', content: { en: '9:30', vi: '9:30' } },
        { id: 'c', content: { en: '10:00', vi: '10:00' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Half past 9 is 9:30!', vi: '9 giờ rưỡi là 9:30!' }
    },
    {
      id: 'g2-m5-l3-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What time is 4 o\'clock?', vi: '4 giờ là mấy giờ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '3:30', vi: '3:30' } },
        { id: 'b', content: { en: '4:00', vi: '4:00' } },
        { id: 'c', content: { en: '4:30', vi: '4:30' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '4 o\'clock is 4:00!', vi: '4 giờ là 4:00!' }
    },
    {
      id: 'g2-m5-l3-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'School starts at 8:00. Lunch is at 12:00. How many hours between start and lunch?', vi: 'Trường học bắt đầu lúc 8:00. Ăn trưa lúc 12:00. Có bao nhiêu giờ giữa bắt đầu và ăn trưa?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '3 hours', vi: '3 giờ' } },
        { id: 'b', content: { en: '4 hours', vi: '4 giờ' } },
        { id: 'c', content: { en: '5 hours', vi: '5 giờ' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '12:00 - 8:00 = 4 hours!', vi: '12:00 - 8:00 = 4 giờ!' }
    },
    {
      id: 'g2-m5-l3-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match times', vi: 'Ghép giờ' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '1 o\'clock' },
        { id: 'left2', content: 'Half past 3' },
        { id: 'left3', content: '6 o\'clock' },
        { id: 'left4', content: 'Half past 10' }
      ],
      rightItems: [
        { id: 'right1', content: '1:00' },
        { id: 'right2', content: '3:30' },
        { id: 'right3', content: '6:00' },
        { id: 'right4', content: '10:30' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You can tell time!', vi: 'Xuất sắc! Bạn có thể xem giờ!' }
    }
  ],
  summary: {
    title: { en: 'Great Work! 🕐', vi: 'Làm tốt lắm! 🕐' },
    keyPoints: [
      { en: 'You learned to tell time', vi: 'Bạn đã học xem giờ' },
      { en: 'Hour hand shows hours', vi: 'Kim giờ chỉ giờ' },
      { en: 'Minute hand at 12 = o\'clock, at 6 = half past!', vi: 'Kim phút ở 12 = giờ đúng, ở 6 = rưỡi!' }
    ],
    vocabularyReview: [
      { word: 'O\'CLOCK', translation: 'Giờ đúng', example: { en: '3 O\'CLOCK', vi: '3 GIỜ ĐÚNG' } },
      { word: 'HALF PAST', translation: 'Rưỡi', example: { en: 'HALF PAST 5', vi: '5 GIỜ RƯỠI' } }
    ]
  }
};

// ============================================================================
// LESSON 4: Time to 5 Minutes
// ============================================================================

export const LESSON_G2_M5_L4_CPA: LessonContent = {
  lessonId: 'g2-m5-l4-cpa',
  introduction: {
    title: { en: 'Time to 5 Minutes', vi: 'Giờ đến 5 phút' },
    content: { en: 'Let\'s tell time by 5 minutes!', vi: 'Hãy xem giờ theo 5 phút!' }
  },
  exercises: [
    {
      id: 'g2-m5-l4-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Clock 🕐: Minute hand at 1 (5 minutes). Hour hand just past 2. What time is it?', vi: 'Đồng hồ 🕐: Kim phút ở 1 (5 phút). Kim giờ vừa qua 2. Mấy giờ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '2:05', vi: '2:05' } },
        { id: 'b', content: { en: '2:10', vi: '2:10' } },
        { id: 'c', content: { en: '2:15', vi: '2:15' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'It\'s 2:05!', vi: 'Là 2:05!' }
    },
    {
      id: 'g2-m5-l4-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Minute hand at 3 means how many minutes?', vi: 'Kim phút ở 3 nghĩa là bao nhiêu phút?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '10 minutes', vi: '10 phút' } },
        { id: 'b', content: { en: '15 minutes', vi: '15 phút' } },
        { id: 'c', content: { en: '20 minutes', vi: '20 phút' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'At 3 = 15 minutes! Count by 5s!', vi: 'Ở 3 = 15 phút! Đếm nhảy 5!' }
    },
    {
      id: 'g2-m5-l4-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A picture shows clock with hour hand past 4, minute hand at 2. What time is it?', vi: 'Một hình cho thấy đồng hồ với kim giờ qua 4, kim phút ở 2. Mấy giờ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '4:05', vi: '4:05' } },
        { id: 'b', content: { en: '4:10', vi: '4:10' } },
        { id: 'c', content: { en: '4:15', vi: '4:15' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'It\'s 4:10! Minute at 2 = 10 minutes!', vi: 'Là 4:10! Kim phút ở 2 = 10 phút!' }
    },
    {
      id: 'g2-m5-l4-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match minute hand position with minutes', vi: 'Ghép vị trí kim phút với phút' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'min1', content: '5 minutes' },
        { id: 'min2', content: '15 minutes' },
        { id: 'min3', content: '25 minutes' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Minute hand at 1', vi: 'Kim phút ở 1' }, correctItemIds: ['min1'] },
        { id: 'zone2', label: { en: 'Minute hand at 3', vi: 'Kim phút ở 3' }, correctItemIds: ['min2'] },
        { id: 'zone3', label: { en: 'Minute hand at 5', vi: 'Kim phút ở 5' }, correctItemIds: ['min3'] }
      ],
      explanation: { en: 'Perfect! Count by 5s!', vi: 'Hoàn hảo! Đếm nhảy 5!' }
    },
    {
      id: 'g2-m5-l4-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'If the minute hand is at 4, how many minutes is it?', vi: 'Nếu kim phút ở 4, là bao nhiêu phút?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 20,
      unit: { en: 'minutes', vi: 'phút' },
      explanation: { en: '4 × 5 = 20 minutes!', vi: '4 × 5 = 20 phút!' }
    },
    {
      id: 'g2-m5-l4-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'If the minute hand is at 9, how many minutes is it?', vi: 'Nếu kim phút ở 9, là bao nhiêu phút?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 45,
      unit: { en: 'minutes', vi: 'phút' },
      explanation: { en: '9 × 5 = 45 minutes!', vi: '9 × 5 = 45 phút!' }
    },
    {
      id: 'g2-m5-l4-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A movie starts at 3:15 and ends at 4:45. How long is the movie?', vi: 'Một bộ phim bắt đầu lúc 3:15 và kết thúc lúc 4:45. Phim dài bao lâu?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '1 hour 15 minutes', vi: '1 giờ 15 phút' } },
        { id: 'b', content: { en: '1 hour 30 minutes', vi: '1 giờ 30 phút' } },
        { id: 'c', content: { en: '1 hour 45 minutes', vi: '1 giờ 45 phút' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '3:15 to 4:15 = 1 hour, plus 30 minutes = 1:30!', vi: '3:15 đến 4:15 = 1 giờ, cộng 30 phút = 1:30!' }
    },
    {
      id: 'g2-m5-l4-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match times', vi: 'Ghép giờ' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Minute at 1' },
        { id: 'left2', content: 'Minute at 6' },
        { id: 'left3', content: 'Minute at 9' },
        { id: 'left4', content: 'Minute at 12' }
      ],
      rightItems: [
        { id: 'right1', content: '5 minutes' },
        { id: 'right2', content: '30 minutes' },
        { id: 'right3', content: '45 minutes' },
        { id: 'right4', content: '0 minutes' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You can tell time by 5 minutes!', vi: 'Xuất sắc! Bạn có thể xem giờ theo 5 phút!' }
    }
  ],
  summary: {
    title: { en: 'Fantastic! ⏰', vi: 'Tuyệt vời! ⏰' },
    keyPoints: [
      { en: 'You learned time to 5 minutes', vi: 'Bạn đã học giờ đến 5 phút' },
      { en: 'Count by 5s around the clock', vi: 'Đếm nhảy 5 quanh đồng hồ' },
      { en: 'Each number = 5 minutes!', vi: 'Mỗi số = 5 phút!' }
    ],
    vocabularyReview: [
      { word: 'MINUTES', translation: 'Phút', example: { en: 'Count MINUTES', vi: 'Đếm PHÚT' } },
      { word: 'QUARTER', translation: 'Phần tư', example: { en: 'QUARTER past (15 min)', vi: 'PHẦN TƯ qua (15 phút)' } }
    ]
  }
};

// ============================================================================
// LESSON 5: 2D Shapes and Attributes
// ============================================================================

export const LESSON_G2_M5_L5_CPA: LessonContent = {
  lessonId: 'g2-m5-l5-cpa',
  introduction: {
    title: { en: '2D Shapes and Attributes', vi: 'Hình 2D và thuộc tính' },
    content: { en: 'Let\'s learn about flat shapes!', vi: 'Hãy học về hình phẳng!' }
  },
  exercises: [
    {
      id: 'g2-m5-l5-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at shape: ⬜ (square). How many sides does it have?', vi: 'Nhìn hình: ⬜ (hình vuông). Nó có bao nhiêu cạnh?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'THREE', vi: 'BA' } },
        { id: 'b', content: { en: 'FOUR', vi: 'BỐN' } },
        { id: 'c', content: { en: 'FIVE', vi: 'NĂM' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'A square has 4 sides!', vi: 'Hình vuông có 4 cạnh!' }
    },
    {
      id: 'g2-m5-l5-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at shape: 🔺 (triangle). How many corners does it have?', vi: 'Nhìn hình: 🔺 (tam giác). Nó có bao nhiêu góc?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'TWO', vi: 'HAI' } },
        { id: 'b', content: { en: 'THREE', vi: 'BA' } },
        { id: 'c', content: { en: 'FOUR', vi: 'BỐN' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'A triangle has 3 corners!', vi: 'Tam giác có 3 góc!' }
    },
    {
      id: 'g2-m5-l5-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A picture shows a shape with 5 sides and 5 corners. What shape is it?', vi: 'Một hình cho thấy hình có 5 cạnh và 5 góc. Đó là hình gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Triangle', vi: 'Tam giác' } },
        { id: 'b', content: { en: 'Rectangle', vi: 'Hình chữ nhật' } },
        { id: 'c', content: { en: 'Pentagon', vi: 'Ngũ giác' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: 'A pentagon has 5 sides and 5 corners!', vi: 'Ngũ giác có 5 cạnh và 5 góc!' }
    },
    {
      id: 'g2-m5-l5-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match shapes with number of sides', vi: 'Ghép hình với số cạnh' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'sides1', content: '3 sides' },
        { id: 'sides2', content: '4 sides' },
        { id: 'sides3', content: '6 sides' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Triangle', vi: 'Tam giác' }, correctItemIds: ['sides1'] },
        { id: 'zone2', label: { en: 'Square', vi: 'Hình vuông' }, correctItemIds: ['sides2'] },
        { id: 'zone3', label: { en: 'Hexagon', vi: 'Lục giác' }, correctItemIds: ['sides3'] }
      ],
      explanation: { en: 'Perfect! You know shape attributes!', vi: 'Hoàn hảo! Bạn biết thuộc tính hình!' }
    },
    {
      id: 'g2-m5-l5-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A rectangle has how many sides?', vi: 'Hình chữ nhật có bao nhiêu cạnh?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 4,
      explanation: { en: 'A rectangle has 4 sides!', vi: 'Hình chữ nhật có 4 cạnh!' }
    },
    {
      id: 'g2-m5-l5-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A hexagon has how many corners?', vi: 'Lục giác có bao nhiêu góc?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 6,
      explanation: { en: 'A hexagon has 6 corners!', vi: 'Lục giác có 6 góc!' }
    },
    {
      id: 'g2-m5-l5-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A shape has 4 equal sides and 4 corners. All sides are the same length. What shape is it?', vi: 'Một hình có 4 cạnh bằng nhau và 4 góc. Tất cả các cạnh có cùng chiều dài. Đó là hình gì?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: 'Rectangle', vi: 'Hình chữ nhật' } },
        { id: 'b', content: { en: 'Square', vi: 'Hình vuông' } },
        { id: 'c', content: { en: 'Triangle', vi: 'Tam giác' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'A square has 4 equal sides!', vi: 'Hình vuông có 4 cạnh bằng nhau!' }
    },
    {
      id: 'g2-m5-l5-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match shapes with attributes', vi: 'Ghép hình với thuộc tính' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Circle' },
        { id: 'left2', content: 'Triangle' },
        { id: 'left3', content: 'Square' },
        { id: 'left4', content: 'Pentagon' }
      ],
      rightItems: [
        { id: 'right1', content: 'No sides, round' },
        { id: 'right2', content: '3 sides, 3 corners' },
        { id: 'right3', content: '4 equal sides' },
        { id: 'right4', content: '5 sides, 5 corners' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You know 2D shapes!', vi: 'Xuất sắc! Bạn biết hình 2D!' }
    }
  ],
  summary: {
    title: { en: 'Amazing! ⬜', vi: 'Tuyệt vời! ⬜' },
    keyPoints: [
      { en: 'You learned about 2D shapes', vi: 'Bạn đã học về hình 2D' },
      { en: 'Count sides and corners', vi: 'Đếm cạnh và góc' },
      { en: 'Each shape has special attributes!', vi: 'Mỗi hình có thuộc tính đặc biệt!' }
    ],
    vocabularyReview: [
      { word: 'SIDES', translation: 'Cạnh', example: { en: 'Count the SIDES', vi: 'Đếm các CẠNH' } },
      { word: 'CORNERS', translation: 'Góc', example: { en: 'Count the CORNERS', vi: 'Đếm các GÓC' } }
    ]
  }
};

// ============================================================================
// LESSON 6: 3D Shapes and Attributes
// ============================================================================

export const LESSON_G2_M5_L6_CPA: LessonContent = {
  lessonId: 'g2-m5-l6-cpa',
  introduction: {
    title: { en: '3D Shapes and Attributes', vi: 'Hình 3D và thuộc tính' },
    content: { en: 'Let\'s learn about solid shapes!', vi: 'Hãy học về hình khối!' }
  },
  exercises: [
    {
      id: 'g2-m5-l6-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at shape: 🎲 (cube). How many faces does it have?', vi: 'Nhìn hình: 🎲 (hình lập phương). Nó có bao nhiêu mặt?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'FOUR', vi: 'BỐN' } },
        { id: 'b', content: { en: 'SIX', vi: 'SÁU' } },
        { id: 'c', content: { en: 'EIGHT', vi: 'TÁM' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'A cube has 6 faces!', vi: 'Hình lập phương có 6 mặt!' }
    },
    {
      id: 'g2-m5-l6-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at shape: ⚽ (sphere/ball). How many faces does it have?', vi: 'Nhìn hình: ⚽ (hình cầu/quả bóng). Nó có bao nhiêu mặt?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'ZERO (round)', vi: 'KHÔNG (tròn)' } },
        { id: 'b', content: { en: 'ONE', vi: 'MỘT' } },
        { id: 'c', content: { en: 'TWO', vi: 'HAI' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'A sphere has no flat faces, it\'s round!', vi: 'Hình cầu không có mặt phẳng, nó tròn!' }
    },
    {
      id: 'g2-m5-l6-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A picture shows a shape like a can 🥫. What shape is it?', vi: 'Một hình cho thấy hình như lon 🥫. Đó là hình gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Cube', vi: 'Hình lập phương' } },
        { id: 'b', content: { en: 'Cylinder', vi: 'Hình trụ' } },
        { id: 'c', content: { en: 'Cone', vi: 'Hình nón' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'A can is a cylinder!', vi: 'Lon là hình trụ!' }
    },
    {
      id: 'g2-m5-l6-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match 3D shapes with objects', vi: 'Ghép hình 3D với vật' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'obj1', content: 'Dice' },
        { id: 'obj2', content: 'Ball' },
        { id: 'obj3', content: 'Ice cream cone' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Cube', vi: 'Hình lập phương' }, correctItemIds: ['obj1'] },
        { id: 'zone2', label: { en: 'Sphere', vi: 'Hình cầu' }, correctItemIds: ['obj2'] },
        { id: 'zone3', label: { en: 'Cone', vi: 'Hình nón' }, correctItemIds: ['obj3'] }
      ],
      explanation: { en: 'Perfect! You know 3D shapes!', vi: 'Hoàn hảo! Bạn biết hình 3D!' }
    },
    {
      id: 'g2-m5-l6-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A cube has how many edges?', vi: 'Hình lập phương có bao nhiêu cạnh?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 12,
      explanation: { en: 'A cube has 12 edges!', vi: 'Hình lập phương có 12 cạnh!' }
    },
    {
      id: 'g2-m5-l6-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A cube has how many vertices (corners)?', vi: 'Hình lập phương có bao nhiêu đỉnh (góc)?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 8,
      explanation: { en: 'A cube has 8 vertices!', vi: 'Hình lập phương có 8 đỉnh!' }
    },
    {
      id: 'g2-m5-l6-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which 3D shape can roll and has 2 flat circular faces?', vi: 'Hình 3D nào có thể lăn và có 2 mặt phẳng hình tròn?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: 'Cube', vi: 'Hình lập phương' } },
        { id: 'b', content: { en: 'Cylinder', vi: 'Hình trụ' } },
        { id: 'c', content: { en: 'Sphere', vi: 'Hình cầu' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'A cylinder can roll and has 2 circular faces!', vi: 'Hình trụ có thể lăn và có 2 mặt tròn!' }
    },
    {
      id: 'g2-m5-l6-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match 3D shapes with attributes', vi: 'Ghép hình 3D với thuộc tính' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Cube' },
        { id: 'left2', content: 'Sphere' },
        { id: 'left3', content: 'Cylinder' },
        { id: 'left4', content: 'Cone' }
      ],
      rightItems: [
        { id: 'right1', content: '6 square faces' },
        { id: 'right2', content: 'Round, no faces' },
        { id: 'right3', content: '2 circular faces' },
        { id: 'right4', content: '1 circular face, 1 point' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You know 3D shapes!', vi: 'Xuất sắc! Bạn biết hình 3D!' }
    }
  ],
  summary: {
    title: { en: 'Fantastic! 🎲', vi: 'Tuyệt vời! 🎲' },
    keyPoints: [
      { en: 'You learned about 3D shapes', vi: 'Bạn đã học về hình 3D' },
      { en: '3D shapes are solid, not flat', vi: 'Hình 3D là khối, không phẳng' },
      { en: 'Count faces, edges, vertices!', vi: 'Đếm mặt, cạnh, đỉnh!' }
    ],
    vocabularyReview: [
      { word: 'FACES', translation: 'Mặt', example: { en: 'Count the FACES', vi: 'Đếm các MẶT' } },
      { word: 'EDGES', translation: 'Cạnh', example: { en: 'Count the EDGES', vi: 'Đếm các CẠNH' } },
      { word: 'VERTICES', translation: 'Đỉnh', example: { en: 'Count the VERTICES', vi: 'Đếm các ĐỈNH' } }
    ]
  }
};

// ============================================================================
// LESSON 7: Mid-Module Review
// ============================================================================

export const LESSON_G2_M5_L7_CPA: LessonContent = {
  lessonId: 'g2-m5-l7-cpa',
  introduction: {
    title: { en: 'Mid-Module Review', vi: 'Ôn tập giữa module' },
    content: { en: 'Let\'s review measurement and geometry!', vi: 'Hãy ôn tập đo lường và hình học!' }
  },
  exercises: [
    {
      id: 'g2-m5-l7-ex1',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A pencil is 12 cm long. A pen is 15 cm long. How much longer is the pen?', vi: 'Một cây bút chì dài 12 cm. Một cây bút mực dài 15 cm. Bút mực dài hơn bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 3,
      unit: { en: 'cm', vi: 'cm' },
      explanation: { en: '15 - 12 = 3 cm!', vi: '15 - 12 = 3 cm!' }
    },
    {
      id: 'g2-m5-l7-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which unit would you use to measure a classroom?', vi: 'Bạn sẽ dùng đơn vị nào để đo lớp học?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'Centimeters', vi: 'Xăng-ti-mét' } },
        { id: 'b', content: { en: 'Meters', vi: 'Mét' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Use meters for large spaces!', vi: 'Dùng mét cho không gian lớn!' }
    },
    {
      id: 'g2-m5-l7-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What time is half past 7?', vi: '7 giờ rưỡi là mấy giờ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '7:00', vi: '7:00' } },
        { id: 'b', content: { en: '7:30', vi: '7:30' } },
        { id: 'c', content: { en: '8:00', vi: '8:00' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Half past 7 is 7:30!', vi: '7 giờ rưỡi là 7:30!' }
    },
    {
      id: 'g2-m5-l7-ex4',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'If the minute hand is at 7, how many minutes is it?', vi: 'Nếu kim phút ở 7, là bao nhiêu phút?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 35,
      unit: { en: 'minutes', vi: 'phút' },
      explanation: { en: '7 × 5 = 35 minutes!', vi: '7 × 5 = 35 phút!' }
    },
    {
      id: 'g2-m5-l7-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'How many sides does a triangle have?', vi: 'Tam giác có bao nhiêu cạnh?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 3,
      explanation: { en: 'A triangle has 3 sides!', vi: 'Tam giác có 3 cạnh!' }
    },
    {
      id: 'g2-m5-l7-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'How many faces does a cube have?', vi: 'Hình lập phương có bao nhiêu mặt?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 6,
      explanation: { en: 'A cube has 6 faces!', vi: 'Hình lập phương có 6 mặt!' }
    },
    {
      id: 'g2-m5-l7-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A rope is 25 cm long. You cut off 10 cm. How long is the rope now?', vi: 'Một sợi dây dài 25 cm. Bạn cắt bỏ 10 cm. Sợi dây còn dài bao nhiêu?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '10 cm', vi: '10 cm' } },
        { id: 'b', content: { en: '15 cm', vi: '15 cm' } },
        { id: 'c', content: { en: '20 cm', vi: '20 cm' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '25 - 10 = 15 cm!', vi: '25 - 10 = 15 cm!' }
    },
    {
      id: 'g2-m5-l7-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Review: Match all concepts', vi: 'Ôn tập: Ghép tất cả khái niệm' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Small objects' },
        { id: 'left2', content: 'Half past' },
        { id: 'left3', content: '4 equal sides' },
        { id: 'left4', content: 'Round 3D shape' }
      ],
      rightItems: [
        { id: 'right1', content: 'Centimeters' },
        { id: 'right2', content: ':30' },
        { id: 'right3', content: 'Square' },
        { id: 'right4', content: 'Sphere' }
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
      { en: 'You reviewed measurement and geometry', vi: 'Bạn đã ôn tập đo lường và hình học' },
      { en: 'Length, time, shapes', vi: 'Chiều dài, thời gian, hình' },
      { en: 'Ready for assessment!', vi: 'Sẵn sàng cho đánh giá!' }
    ],
    vocabularyReview: [
      { word: 'REVIEW', translation: 'Ôn tập', example: { en: 'REVIEW all topics', vi: 'ÔN TẬP tất cả chủ đề' } }
    ]
  }
};

// ============================================================================
// LESSON 8: Module Assessment
// ============================================================================

export const LESSON_G2_M5_L8_CPA: LessonContent = {
  lessonId: 'g2-m5-l8-cpa',
  introduction: {
    title: { en: 'Module Assessment', vi: 'Đánh giá module' },
    content: { en: 'Show what you learned!', vi: 'Cho thấy những gì bạn đã học!' }
  },
  exercises: [
    {
      id: 'g2-m5-l8-ex1',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A book is 20 cm long. A ruler is 30 cm long. How much longer is the ruler?', vi: 'Một quyển sách dài 20 cm. Một cây thước dài 30 cm. Thước dài hơn bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 10,
      unit: { en: 'cm', vi: 'cm' },
      explanation: { en: '30 - 20 = 10 cm!', vi: '30 - 20 = 10 cm!' }
    },
    {
      id: 'g2-m5-l8-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which unit would you use to measure a pencil?', vi: 'Bạn sẽ dùng đơn vị nào để đo bút chì?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'Centimeters', vi: 'Xăng-ti-mét' } },
        { id: 'b', content: { en: 'Meters', vi: 'Mét' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Use centimeters for small objects!', vi: 'Dùng xăng-ti-mét cho vật nhỏ!' }
    },
    {
      id: 'g2-m5-l8-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What time is 9 o\'clock?', vi: '9 giờ là mấy giờ?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '8:30', vi: '8:30' } },
        { id: 'b', content: { en: '9:00', vi: '9:00' } },
        { id: 'c', content: { en: '9:30', vi: '9:30' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '9 o\'clock is 9:00!', vi: '9 giờ là 9:00!' }
    },
    {
      id: 'g2-m5-l8-ex4',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'If the minute hand is at 8, how many minutes is it?', vi: 'Nếu kim phút ở 8, là bao nhiêu phút?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 40,
      unit: { en: 'minutes', vi: 'phút' },
      explanation: { en: '8 × 5 = 40 minutes!', vi: '8 × 5 = 40 phút!' }
    },
    {
      id: 'g2-m5-l8-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'How many corners does a square have?', vi: 'Hình vuông có bao nhiêu góc?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 4,
      explanation: { en: 'A square has 4 corners!', vi: 'Hình vuông có 4 góc!' }
    },
    {
      id: 'g2-m5-l8-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'How many edges does a cube have?', vi: 'Hình lập phương có bao nhiêu cạnh?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 12,
      explanation: { en: 'A cube has 12 edges!', vi: 'Hình lập phương có 12 cạnh!' }
    },
    {
      id: 'g2-m5-l8-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Final challenge: A ribbon is 50 cm long. You use 15 cm for a bow and 20 cm for wrapping. How much ribbon is left?', vi: 'Thử thách cuối: Một dải ruy băng dài 50 cm. Bạn dùng 15 cm cho nơ và 20 cm để gói. Còn lại bao nhiêu ruy băng?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '10 cm', vi: '10 cm' } },
        { id: 'b', content: { en: '15 cm', vi: '15 cm' } },
        { id: 'c', content: { en: '20 cm', vi: '20 cm' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '50 - 15 - 20 = 15 cm left!', vi: '50 - 15 - 20 = 15 cm còn lại!' }
    },
    {
      id: 'g2-m5-l8-ex8',
      type: ExerciseType.SORTING,
      question: { en: 'Sort these lengths from shortest to longest', vi: 'Sắp xếp các chiều dài từ ngắn đến dài' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      items: [
        { id: 'len1', content: '35 cm' },
        { id: 'len2', content: '15 cm' },
        { id: 'len3', content: '50 cm' },
        { id: 'len4', content: '20 cm' }
      ],
      correctOrder: ['len2', 'len4', 'len1', 'len3'],
      sortCriteria: { en: 'Shortest to Longest', vi: 'Ngắn nhất đến dài nhất' },
      explanation: { en: 'Perfect! 15, 20, 35, 50 cm!', vi: 'Hoàn hảo! 15, 20, 35, 50 cm!' }
    }
  ],
  summary: {
    title: { en: 'Grade 2 Complete! 🏆', vi: 'Hoàn thành lớp 2! 🏆' },
    keyPoints: [
      { en: 'You mastered measurement and geometry!', vi: 'Bạn đã thành thạo đo lường và hình học!' },
      { en: 'Length, time, 2D and 3D shapes', vi: 'Chiều dài, thời gian, hình 2D và 3D' },
      { en: 'Congratulations on completing Grade 2!', vi: 'Chúc mừng bạn hoàn thành lớp 2!' }
    ],
    vocabularyReview: [
      { word: 'MEASUREMENT', translation: 'Đo lường', example: { en: 'MEASUREMENT skills', vi: 'Kỹ năng ĐO LƯỜNG' } },
      { word: 'GEOMETRY', translation: 'Hình học', example: { en: 'GEOMETRY shapes', vi: 'Hình HÌNH HỌC' } }
    ]
  }
};

// Export all lessons
export const grade2Module5CPALessons = [
  LESSON_G2_M5_L1_CPA,
  LESSON_G2_M5_L2_CPA,
  LESSON_G2_M5_L3_CPA,
  LESSON_G2_M5_L4_CPA,
  LESSON_G2_M5_L5_CPA,
  LESSON_G2_M5_L6_CPA,
  LESSON_G2_M5_L7_CPA,
  LESSON_G2_M5_L8_CPA
];
