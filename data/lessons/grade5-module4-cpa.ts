/**
 * Grade 5 - Module 4: Measurement and Data
 * CPA-Aligned Lessons with Visual Models
 * 
 * Module Structure: 8 Lessons
 * - Lesson 1: Converting Units of Length
 * - Lesson 2: Converting Units of Weight and Capacity
 * - Lesson 3: Elapsed Time and Time Zones
 * - Lesson 4: Data Collection and Organization
 * - Lesson 5: Mean, Median, Mode, and Range
 * - Lesson 6: Graphs and Charts
 * - Lesson 7: Mid-Module Review
 * - Lesson 8: Module Assessment
 */

import { 
  LessonContent, 
  ExerciseType, 
  DifficultyLevel
} from '../../types/exercise';

// ============================================================================
// LESSON 1: Converting Units of Length
// ============================================================================

export const LESSON_G5_M4_L1_CPA: LessonContent = {
  lessonId: 'g5-m4-l1-cpa',
  introduction: {
    title: { en: 'Converting Units of Length', vi: 'Chuyển đổi đơn vị độ dài' },
    content: { en: 'Let\'s convert length units!', vi: 'Hãy chuyển đổi đơn vị độ dài!' }
  },
  exercises: [
    {
      id: 'g5-m4-l1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at 1 meter. How many centimeters is this?', vi: 'Nhìn 1 mét. Đây là bao nhiêu xentimét?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '100 cm', vi: '100 cm' } },
        { id: 'b', content: { en: '10 cm', vi: '10 cm' } },
        { id: 'c', content: { en: '1000 cm', vi: '1000 cm' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '1 meter = 100 centimeters!', vi: '1 mét = 100 xentimét!' }
    },
    {
      id: 'g5-m4-l1-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'How many meters in 1 kilometer?', vi: 'Bao nhiêu mét trong 1 kilômét?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '100 m', vi: '100 m' } },
        { id: 'b', content: { en: '1000 m', vi: '1000 m' } },
        { id: 'c', content: { en: '10 m', vi: '10 m' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '1 kilometer = 1000 meters!', vi: '1 kilômét = 1000 mét!' }
    },
    {
      id: 'g5-m4-l1-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Convert: 3 meters to centimeters', vi: 'Chuyển đổi: 3 mét sang xentimét' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '30 cm', vi: '30 cm' } },
        { id: 'b', content: { en: '300 cm', vi: '300 cm' } },
        { id: 'c', content: { en: '3000 cm', vi: '3000 cm' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '3 m = 3 × 100 = 300 cm!', vi: '3 m = 3 × 100 = 300 cm!' }
    },
    {
      id: 'g5-m4-l1-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match conversions', vi: 'Ghép chuyển đổi' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'conv1', content: '500 cm' },
        { id: 'conv2', content: '2000 m' },
        { id: 'conv3', content: '50 mm' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '5 meters', vi: '5 mét' }, correctItemIds: ['conv1'] },
        { id: 'zone2', label: { en: '2 kilometers', vi: '2 kilômét' }, correctItemIds: ['conv2'] },
        { id: 'zone3', label: { en: '5 centimeters', vi: '5 xentimét' }, correctItemIds: ['conv3'] }
      ],
      explanation: { en: 'Perfect! You can convert!', vi: 'Hoàn hảo! Bạn có thể chuyển đổi!' }
    },
    {
      id: 'g5-m4-l1-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Convert: 2.5 kilometers to meters', vi: 'Chuyển đổi: 2,5 kilômét sang mét' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '250 m', vi: '250 m' } },
        { id: 'b', content: { en: '2500 m', vi: '2500 m' } },
        { id: 'c', content: { en: '25 m', vi: '25 m' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '2.5 km = 2.5 × 1000 = 2500 m!', vi: '2,5 km = 2,5 × 1000 = 2500 m!' }
    },
    {
      id: 'g5-m4-l1-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Convert: 450 centimeters to meters', vi: 'Chuyển đổi: 450 xentimét sang mét' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '4.5 m', vi: '4,5 m' } },
        { id: 'b', content: { en: '45 m', vi: '45 m' } },
        { id: 'c', content: { en: '0.45 m', vi: '0,45 m' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '450 cm = 450 ÷ 100 = 4.5 m!', vi: '450 cm = 450 ÷ 100 = 4,5 m!' }
    },
    {
      id: 'g5-m4-l1-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A rope is 3.2 meters long. How many centimeters is this?', vi: 'Một sợi dây dài 3,2 mét. Đây là bao nhiêu xentimét?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '32 cm', vi: '32 cm' } },
        { id: 'b', content: { en: '320 cm', vi: '320 cm' } },
        { id: 'c', content: { en: '3200 cm', vi: '3200 cm' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '3.2 m = 3.2 × 100 = 320 cm!', vi: '3,2 m = 3,2 × 100 = 320 cm!' }
    },
    {
      id: 'g5-m4-l1-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match all length conversions', vi: 'Ghép tất cả chuyển đổi độ dài' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '1.5 km' },
        { id: 'left2', content: '250 cm' },
        { id: 'left3', content: '3500 m' },
        { id: 'left4', content: '80 mm' }
      ],
      rightItems: [
        { id: 'right1', content: '1500 m' },
        { id: 'right2', content: '2.5 m' },
        { id: 'right3', content: '3.5 km' },
        { id: 'right4', content: '8 cm' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered length conversions!', vi: 'Xuất sắc! Bạn đã thành thạo chuyển đổi độ dài!' }
    }
  ],
  summary: {
    title: { en: 'Great Start! 📏', vi: 'Khởi đầu tuyệt vời! 📏' },
    keyPoints: [
      { en: '1 km = 1000 m', vi: '1 km = 1000 m' },
      { en: '1 m = 100 cm', vi: '1 m = 100 cm' },
      { en: '1 cm = 10 mm!', vi: '1 cm = 10 mm!' }
    ],
    vocabularyReview: [
      { word: 'KILOMETER', translation: 'Kilômét', example: { en: 'KILOMETER = 1000 meters', vi: 'KILÔMÉT = 1000 mét' } },
      { word: 'METER', translation: 'Mét', example: { en: 'METER = 100 centimeters', vi: 'MÉT = 100 xentimét' } },
      { word: 'CENTIMETER', translation: 'Xentimét', example: { en: 'CENTIMETER = 10 millimeters', vi: 'XENTIMÉT = 10 milimét' } }
    ]
  }
};

// ============================================================================
// LESSON 2: Converting Units of Weight and Capacity
// ============================================================================

export const LESSON_G5_M4_L2_CPA: LessonContent = {
  lessonId: 'g5-m4-l2-cpa',
  introduction: {
    title: { en: 'Converting Units of Weight and Capacity', vi: 'Chuyển đổi đơn vị khối lượng và dung tích' },
    content: { en: 'Let\'s convert weight and capacity!', vi: 'Hãy chuyển đổi khối lượng và dung tích!' }
  },
  exercises: [
    {
      id: 'g5-m4-l2-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at 1 kilogram. How many grams is this?', vi: 'Nhìn 1 kilôgam. Đây là bao nhiêu gam?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '1000 g', vi: '1000 g' } },
        { id: 'b', content: { en: '100 g', vi: '100 g' } },
        { id: 'c', content: { en: '10 g', vi: '10 g' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '1 kilogram = 1000 grams!', vi: '1 kilôgam = 1000 gam!' }
    },
    {
      id: 'g5-m4-l2-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'How many milliliters in 1 liter?', vi: 'Bao nhiêu mililít trong 1 lít?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '100 ml', vi: '100 ml' } },
        { id: 'b', content: { en: '1000 ml', vi: '1000 ml' } },
        { id: 'c', content: { en: '10 ml', vi: '10 ml' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '1 liter = 1000 milliliters!', vi: '1 lít = 1000 mililít!' }
    },
    {
      id: 'g5-m4-l2-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Convert: 2.5 kilograms to grams', vi: 'Chuyển đổi: 2,5 kilôgam sang gam' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '250 g', vi: '250 g' } },
        { id: 'b', content: { en: '2500 g', vi: '2500 g' } },
        { id: 'c', content: { en: '25 g', vi: '25 g' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '2.5 kg = 2.5 × 1000 = 2500 g!', vi: '2,5 kg = 2,5 × 1000 = 2500 g!' }
    },
    {
      id: 'g5-m4-l2-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match weight and capacity conversions', vi: 'Ghép chuyển đổi khối lượng và dung tích' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'conv1', content: '3000 g' },
        { id: 'conv2', content: '1500 ml' },
        { id: 'conv3', content: '500 ml' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '3 kilograms', vi: '3 kilôgam' }, correctItemIds: ['conv1'] },
        { id: 'zone2', label: { en: '1.5 liters', vi: '1,5 lít' }, correctItemIds: ['conv2'] },
        { id: 'zone3', label: { en: '0.5 liters', vi: '0,5 lít' }, correctItemIds: ['conv3'] }
      ],
      explanation: { en: 'Perfect conversions!', vi: 'Chuyển đổi hoàn hảo!' }
    },
    {
      id: 'g5-m4-l2-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Convert: 3.2 liters to milliliters', vi: 'Chuyển đổi: 3,2 lít sang mililít' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '320 ml', vi: '320 ml' } },
        { id: 'b', content: { en: '3200 ml', vi: '3200 ml' } },
        { id: 'c', content: { en: '32 ml', vi: '32 ml' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '3.2 L = 3.2 × 1000 = 3200 ml!', vi: '3,2 L = 3,2 × 1000 = 3200 ml!' }
    },
    {
      id: 'g5-m4-l2-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Convert: 4500 grams to kilograms', vi: 'Chuyển đổi: 4500 gam sang kilôgam' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '4.5 kg', vi: '4,5 kg' } },
        { id: 'b', content: { en: '45 kg', vi: '45 kg' } },
        { id: 'c', content: { en: '0.45 kg', vi: '0,45 kg' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '4500 g = 4500 ÷ 1000 = 4.5 kg!', vi: '4500 g = 4500 ÷ 1000 = 4,5 kg!' }
    },
    {
      id: 'g5-m4-l2-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A bottle holds 2.5 liters of water. How many milliliters is this?', vi: 'Một chai chứa 2,5 lít nước. Đây là bao nhiêu mililít?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '250 ml', vi: '250 ml' } },
        { id: 'b', content: { en: '2500 ml', vi: '2500 ml' } },
        { id: 'c', content: { en: '25 ml', vi: '25 ml' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '2.5 L = 2.5 × 1000 = 2500 ml!', vi: '2,5 L = 2,5 × 1000 = 2500 ml!' }
    },
    {
      id: 'g5-m4-l2-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match all conversions', vi: 'Ghép tất cả chuyển đổi' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '1.8 kg' },
        { id: 'left2', content: '750 ml' },
        { id: 'left3', content: '2400 g' },
        { id: 'left4', content: '0.6 L' }
      ],
      rightItems: [
        { id: 'right1', content: '1800 g' },
        { id: 'right2', content: '0.75 L' },
        { id: 'right3', content: '2.4 kg' },
        { id: 'right4', content: '600 ml' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered all conversions!', vi: 'Xuất sắc! Bạn đã thành thạo tất cả chuyển đổi!' }
    }
  ],
  summary: {
    title: { en: 'Well Done! ⚖️', vi: 'Làm tốt lắm! ⚖️' },
    keyPoints: [
      { en: '1 kg = 1000 g', vi: '1 kg = 1000 g' },
      { en: '1 L = 1000 ml', vi: '1 L = 1000 ml' },
      { en: 'Multiply to convert down, divide to convert up!', vi: 'Nhân để chuyển xuống, chia để chuyển lên!' }
    ],
    vocabularyReview: [
      { word: 'KILOGRAM', translation: 'Kilôgam', example: { en: 'KILOGRAM = 1000 grams', vi: 'KILÔGAM = 1000 gam' } },
      { word: 'LITER', translation: 'Lít', example: { en: 'LITER = 1000 milliliters', vi: 'LÍT = 1000 mililít' } },
      { word: 'CAPACITY', translation: 'Dung tích', example: { en: 'CAPACITY measures volume', vi: 'DUNG TÍCH đo thể tích' } }
    ]
  }
};

// ============================================================================
// LESSON 3: Elapsed Time and Time Zones
// ============================================================================

export const LESSON_G5_M4_L3_CPA: LessonContent = {
  lessonId: 'g5-m4-l3-cpa',
  introduction: {
    title: { en: 'Elapsed Time and Time Zones', vi: 'Thời gian trôi qua và múi giờ' },
    content: { en: 'Let\'s work with time!', vi: 'Hãy làm việc với thời gian!' }
  },
  exercises: [
    {
      id: 'g5-m4-l3-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A movie starts at 2:00 PM and ends at 4:30 PM. How long is the movie?', vi: 'Một bộ phim bắt đầu lúc 2:00 chiều và kết thúc lúc 4:30 chiều. Phim dài bao lâu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '2 hours 30 minutes', vi: '2 giờ 30 phút' } },
        { id: 'b', content: { en: '2 hours', vi: '2 giờ' } },
        { id: 'c', content: { en: '3 hours', vi: '3 giờ' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'From 2:00 to 4:30 is 2 hours 30 minutes!', vi: 'Từ 2:00 đến 4:30 là 2 giờ 30 phút!' }
    },
    {
      id: 'g5-m4-l3-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'How many minutes in 1 hour?', vi: 'Bao nhiêu phút trong 1 giờ?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '30 minutes', vi: '30 phút' } },
        { id: 'b', content: { en: '60 minutes', vi: '60 phút' } },
        { id: 'c', content: { en: '100 minutes', vi: '100 phút' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '1 hour = 60 minutes!', vi: '1 giờ = 60 phút!' }
    },
    {
      id: 'g5-m4-l3-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate elapsed time: 9:15 AM to 11:45 AM', vi: 'Tính thời gian trôi qua: 9:15 sáng đến 11:45 sáng' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '2 hours 30 minutes', vi: '2 giờ 30 phút' } },
        { id: 'b', content: { en: '2 hours', vi: '2 giờ' } },
        { id: 'c', content: { en: '3 hours', vi: '3 giờ' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'From 9:15 to 11:45 is 2 hours 30 minutes!', vi: 'Từ 9:15 đến 11:45 là 2 giờ 30 phút!' }
    },
    {
      id: 'g5-m4-l3-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match time problems with elapsed time', vi: 'Ghép bài toán thời gian với thời gian trôi qua' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'time1', content: '3 hours' },
        { id: 'time2', content: '1 hour 45 minutes' },
        { id: 'time3', content: '4 hours 30 minutes' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '1:00 PM to 4:00 PM', vi: '1:00 chiều đến 4:00 chiều' }, correctItemIds: ['time1'] },
        { id: 'zone2', label: { en: '10:15 AM to 12:00 PM', vi: '10:15 sáng đến 12:00 trưa' }, correctItemIds: ['time2'] },
        { id: 'zone3', label: { en: '8:30 AM to 1:00 PM', vi: '8:30 sáng đến 1:00 chiều' }, correctItemIds: ['time3'] }
      ],
      explanation: { en: 'Perfect! You can calculate elapsed time!', vi: 'Hoàn hảo! Bạn có thể tính thời gian trôi qua!' }
    },
    {
      id: 'g5-m4-l3-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'If it is 3:00 PM in New York (EST), what time is it in Los Angeles (PST, 3 hours behind)?', vi: 'Nếu là 3:00 chiều ở New York (EST), mấy giờ ở Los Angeles (PST, chậm 3 giờ)?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '12:00 PM (noon)', vi: '12:00 trưa' } },
        { id: 'b', content: { en: '6:00 PM', vi: '6:00 chiều' } },
        { id: 'c', content: { en: '3:00 PM', vi: '3:00 chiều' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '3:00 PM - 3 hours = 12:00 PM!', vi: '3:00 chiều - 3 giờ = 12:00 trưa!' }
    },
    {
      id: 'g5-m4-l3-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Convert: 150 minutes to hours and minutes', vi: 'Chuyển đổi: 150 phút sang giờ và phút' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '2 hours 30 minutes', vi: '2 giờ 30 phút' } },
        { id: 'b', content: { en: '1 hour 50 minutes', vi: '1 giờ 50 phút' } },
        { id: 'c', content: { en: '3 hours', vi: '3 giờ' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '150 ÷ 60 = 2 hours 30 minutes!', vi: '150 ÷ 60 = 2 giờ 30 phút!' }
    },
    {
      id: 'g5-m4-l3-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A flight departs at 6:45 AM and arrives at 2:15 PM. How long is the flight?', vi: 'Một chuyến bay khởi hành lúc 6:45 sáng và đến lúc 2:15 chiều. Chuyến bay dài bao lâu?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '7 hours 30 minutes', vi: '7 giờ 30 phút' } },
        { id: 'b', content: { en: '8 hours 30 minutes', vi: '8 giờ 30 phút' } },
        { id: 'c', content: { en: '7 hours', vi: '7 giờ' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'From 6:45 AM to 2:15 PM is 7 hours 30 minutes!', vi: 'Từ 6:45 sáng đến 2:15 chiều là 7 giờ 30 phút!' }
    },
    {
      id: 'g5-m4-l3-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match time calculations', vi: 'Ghép phép tính thời gian' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '8:30 AM to 12:00 PM' },
        { id: 'left2', content: '1:15 PM to 5:45 PM' },
        { id: 'left3', content: '180 minutes' },
        { id: 'left4', content: '10:00 AM + 5 hours 30 min' }
      ],
      rightItems: [
        { id: 'right1', content: '3 hours 30 minutes' },
        { id: 'right2', content: '4 hours 30 minutes' },
        { id: 'right3', content: '3 hours' },
        { id: 'right4', content: '3:30 PM' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered time!', vi: 'Xuất sắc! Bạn đã thành thạo thời gian!' }
    }
  ],
  summary: {
    title: { en: 'Outstanding! ⏰', vi: 'Xuất sắc! ⏰' },
    keyPoints: [
      { en: '1 hour = 60 minutes', vi: '1 giờ = 60 phút' },
      { en: 'Calculate elapsed time carefully', vi: 'Tính thời gian trôi qua cẩn thận' },
      { en: 'Consider time zones!', vi: 'Xem xét múi giờ!' }
    ],
    vocabularyReview: [
      { word: 'ELAPSED TIME', translation: 'Thời gian trôi qua', example: { en: 'ELAPSED TIME between events', vi: 'THỜI GIAN TRÔI QUA giữa các sự kiện' } },
      { word: 'TIME ZONE', translation: 'Múi giờ', example: { en: 'Different TIME ZONE', vi: 'MÚI GIỜ khác nhau' } }
    ]
  }
};

// ============================================================================
// LESSON 4: Data Collection and Organization
// ============================================================================

export const LESSON_G5_M4_L4_CPA: LessonContent = {
  lessonId: 'g5-m4-l4-cpa',
  introduction: {
    title: { en: 'Data Collection and Organization', vi: 'Thu thập và sắp xếp dữ liệu' },
    content: { en: 'Let\'s organize data!', vi: 'Hãy sắp xếp dữ liệu!' }
  },
  exercises: [
    {
      id: 'g5-m4-l4-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at data: 5, 8, 3, 9, 5. How many data points are there?', vi: 'Nhìn dữ liệu: 5, 8, 3, 9, 5. Có bao nhiêu điểm dữ liệu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '5 data points', vi: '5 điểm dữ liệu' } },
        { id: 'b', content: { en: '4 data points', vi: '4 điểm dữ liệu' } },
        { id: 'c', content: { en: '30 data points', vi: '30 điểm dữ liệu' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'There are 5 numbers = 5 data points!', vi: 'Có 5 số = 5 điểm dữ liệu!' }
    },
    {
      id: 'g5-m4-l4-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Data in order from least to greatest: 3, 5, 5, 8, 9. True or false?', vi: 'Dữ liệu theo thứ tự từ nhỏ đến lớn: 3, 5, 5, 8, 9. Đúng hay sai?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'True', vi: 'Đúng' } },
        { id: 'b', content: { en: 'False', vi: 'Sai' } },
        { id: 'c', content: { en: 'Sometimes', vi: 'Đôi khi' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'True! Data is ordered from least to greatest!', vi: 'Đúng! Dữ liệu được sắp xếp từ nhỏ đến lớn!' }
    },
    {
      id: 'g5-m4-l4-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Order this data: 12, 5, 18, 3, 9', vi: 'Sắp xếp dữ liệu này: 12, 5, 18, 3, 9' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '3, 5, 9, 12, 18', vi: '3, 5, 9, 12, 18' } },
        { id: 'b', content: { en: '18, 12, 9, 5, 3', vi: '18, 12, 9, 5, 3' } },
        { id: 'c', content: { en: '5, 3, 9, 12, 18', vi: '5, 3, 9, 12, 18' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Ordered from least to greatest: 3, 5, 9, 12, 18!', vi: 'Sắp xếp từ nhỏ đến lớn: 3, 5, 9, 12, 18!' }
    },
    {
      id: 'g5-m4-l4-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match data organization methods', vi: 'Ghép phương pháp sắp xếp dữ liệu' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'method1', content: 'Tally marks' },
        { id: 'method2', content: 'Frequency table' },
        { id: 'method3', content: 'Ordered list' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Count occurrences', vi: 'Đếm số lần xuất hiện' }, correctItemIds: ['method1'] },
        { id: 'zone2', label: { en: 'Show how often', vi: 'Hiển thị tần suất' }, correctItemIds: ['method2'] },
        { id: 'zone3', label: { en: 'Sort data', vi: 'Sắp xếp dữ liệu' }, correctItemIds: ['method3'] }
      ],
      explanation: { en: 'Perfect! You know organization methods!', vi: 'Hoàn hảo! Bạn biết phương pháp sắp xếp!' }
    },
    {
      id: 'g5-m4-l4-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Survey results: Red-5, Blue-8, Green-3. Which color is most popular?', vi: 'Kết quả khảo sát: Đỏ-5, Xanh-8, Lục-3. Màu nào phổ biến nhất?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Red', vi: 'Đỏ' } },
        { id: 'b', content: { en: 'Blue', vi: 'Xanh' } },
        { id: 'c', content: { en: 'Green', vi: 'Lục' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Blue has 8, the highest count!', vi: 'Xanh có 8, số lượng cao nhất!' }
    },
    {
      id: 'g5-m4-l4-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Data: 7, 4, 9, 4, 6, 4. Which number appears most often?', vi: 'Dữ liệu: 7, 4, 9, 4, 6, 4. Số nào xuất hiện nhiều nhất?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '4 (appears 3 times)', vi: '4 (xuất hiện 3 lần)' } },
        { id: 'b', content: { en: '7', vi: '7' } },
        { id: 'c', content: { en: '9', vi: '9' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '4 appears 3 times, most frequent!', vi: '4 xuất hiện 3 lần, thường xuyên nhất!' }
    },
    {
      id: 'g5-m4-l4-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Students\' ages: 10, 11, 10, 12, 10, 11. Create a frequency table. How many are 10 years old?', vi: 'Tuổi học sinh: 10, 11, 10, 12, 10, 11. Tạo bảng tần suất. Bao nhiêu người 10 tuổi?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '2 students', vi: '2 học sinh' } },
        { id: 'b', content: { en: '3 students', vi: '3 học sinh' } },
        { id: 'c', content: { en: '4 students', vi: '4 học sinh' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '10 appears 3 times, so 3 students!', vi: '10 xuất hiện 3 lần, nên 3 học sinh!' }
    },
    {
      id: 'g5-m4-l4-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match data terms with definitions', vi: 'Ghép thuật ngữ dữ liệu với định nghĩa' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Data' },
        { id: 'left2', content: 'Frequency' },
        { id: 'left3', content: 'Survey' },
        { id: 'left4', content: 'Tally' }
      ],
      rightItems: [
        { id: 'right1', content: 'Information collected' },
        { id: 'right2', content: 'How often something occurs' },
        { id: 'right3', content: 'Asking questions to collect data' },
        { id: 'right4', content: 'Marks to count' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You understand data organization!', vi: 'Xuất sắc! Bạn hiểu sắp xếp dữ liệu!' }
    }
  ],
  summary: {
    title: { en: 'Great Work! 📊', vi: 'Làm việc tuyệt vời! 📊' },
    keyPoints: [
      { en: 'Collect data systematically', vi: 'Thu thập dữ liệu có hệ thống' },
      { en: 'Organize data in tables', vi: 'Sắp xếp dữ liệu trong bảng' },
      { en: 'Look for patterns!', vi: 'Tìm quy luật!' }
    ],
    vocabularyReview: [
      { word: 'DATA', translation: 'Dữ liệu', example: { en: 'Collect DATA', vi: 'Thu thập DỮ LIỆU' } },
      { word: 'FREQUENCY', translation: 'Tần suất', example: { en: 'FREQUENCY table', vi: 'Bảng TẦN SUẤT' } },
      { word: 'SURVEY', translation: 'Khảo sát', example: { en: 'Conduct a SURVEY', vi: 'Tiến hành KHẢO SÁT' } }
    ]
  }
};

// ============================================================================
// LESSON 5: Mean, Median, Mode, and Range
// ============================================================================

export const LESSON_G5_M4_L5_CPA: LessonContent = {
  lessonId: 'g5-m4-l5-cpa',
  introduction: {
    title: { en: 'Mean, Median, Mode, and Range', vi: 'Trung bình, trung vị, mốt và khoảng' },
    content: { en: 'Let\'s analyze data!', vi: 'Hãy phân tích dữ liệu!' }
  },
  exercises: [
    {
      id: 'g5-m4-l5-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Data: 5, 8, 5, 10. The mean (average) is the sum divided by count. What is the mean?', vi: 'Dữ liệu: 5, 8, 5, 10. Trung bình là tổng chia cho số lượng. Trung bình là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '7', vi: '7' } },
        { id: 'b', content: { en: '5', vi: '5' } },
        { id: 'c', content: { en: '8', vi: '8' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '(5+8+5+10) ÷ 4 = 28 ÷ 4 = 7!', vi: '(5+8+5+10) ÷ 4 = 28 ÷ 4 = 7!' }
    },
    {
      id: 'g5-m4-l5-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Data: 3, 5, 5, 7, 10. The mode is the most frequent number. What is the mode?', vi: 'Dữ liệu: 3, 5, 5, 7, 10. Mốt là số xuất hiện nhiều nhất. Mốt là gì?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '3', vi: '3' } },
        { id: 'b', content: { en: '5', vi: '5' } },
        { id: 'c', content: { en: '10', vi: '10' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '5 appears twice, most frequent!', vi: '5 xuất hiện 2 lần, thường xuyên nhất!' }
    },
    {
      id: 'g5-m4-l5-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Data: 4, 6, 8, 10, 12. The median is the middle number. What is the median?', vi: 'Dữ liệu: 4, 6, 8, 10, 12. Trung vị là số ở giữa. Trung vị là gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '6', vi: '6' } },
        { id: 'b', content: { en: '8', vi: '8' } },
        { id: 'c', content: { en: '10', vi: '10' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Middle number is 8!', vi: 'Số ở giữa là 8!' }
    },
    {
      id: 'g5-m4-l5-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match terms with definitions', vi: 'Ghép thuật ngữ với định nghĩa' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'def1', content: 'Average' },
        { id: 'def2', content: 'Middle value' },
        { id: 'def3', content: 'Most frequent' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Mean', vi: 'Trung bình' }, correctItemIds: ['def1'] },
        { id: 'zone2', label: { en: 'Median', vi: 'Trung vị' }, correctItemIds: ['def2'] },
        { id: 'zone3', label: { en: 'Mode', vi: 'Mốt' }, correctItemIds: ['def3'] }
      ],
      explanation: { en: 'Perfect! You know the terms!', vi: 'Hoàn hảo! Bạn biết các thuật ngữ!' }
    },
    {
      id: 'g5-m4-l5-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Data: 2, 5, 8, 11, 14. The range is largest minus smallest. What is the range?', vi: 'Dữ liệu: 2, 5, 8, 11, 14. Khoảng là lớn nhất trừ nhỏ nhất. Khoảng là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '12', vi: '12' } },
        { id: 'b', content: { en: '14', vi: '14' } },
        { id: 'c', content: { en: '16', vi: '16' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '14 - 2 = 12!', vi: '14 - 2 = 12!' }
    },
    {
      id: 'g5-m4-l5-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Find the mean: 10, 15, 20, 25, 30', vi: 'Tìm trung bình: 10, 15, 20, 25, 30' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '20', vi: '20' } },
        { id: 'b', content: { en: '25', vi: '25' } },
        { id: 'c', content: { en: '15', vi: '15' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '(10+15+20+25+30) ÷ 5 = 100 ÷ 5 = 20!', vi: '(10+15+20+25+30) ÷ 5 = 100 ÷ 5 = 20!' }
    },
    {
      id: 'g5-m4-l5-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Test scores: 85, 90, 85, 95, 85. What are the mean and mode?', vi: 'Điểm kiểm tra: 85, 90, 85, 95, 85. Trung bình và mốt là gì?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: 'Mean: 88, Mode: 85', vi: 'Trung bình: 88, Mốt: 85' } },
        { id: 'b', content: { en: 'Mean: 85, Mode: 90', vi: 'Trung bình: 85, Mốt: 90' } },
        { id: 'c', content: { en: 'Mean: 90, Mode: 85', vi: 'Trung bình: 90, Mốt: 85' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Mean: 440÷5=88, Mode: 85 (appears 3 times)!', vi: 'Trung bình: 440÷5=88, Mốt: 85 (xuất hiện 3 lần)!' }
    },
    {
      id: 'g5-m4-l5-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match data sets with their statistics', vi: 'Ghép tập dữ liệu với thống kê' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Mean of 5,10,15' },
        { id: 'left2', content: 'Median of 3,7,11' },
        { id: 'left3', content: 'Mode of 2,2,5,8' },
        { id: 'left4', content: 'Range of 10,20,30' }
      ],
      rightItems: [
        { id: 'right1', content: '10' },
        { id: 'right2', content: '7' },
        { id: 'right3', content: '2' },
        { id: 'right4', content: '20' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered statistics!', vi: 'Xuất sắc! Bạn đã thành thạo thống kê!' }
    }
  ],
  summary: {
    title: { en: 'Fantastic! 📈', vi: 'Tuyệt vời! 📈' },
    keyPoints: [
      { en: 'Mean: average (sum ÷ count)', vi: 'Trung bình: tổng ÷ số lượng' },
      { en: 'Median: middle value', vi: 'Trung vị: giá trị giữa' },
      { en: 'Mode: most frequent, Range: max - min!', vi: 'Mốt: thường xuyên nhất, Khoảng: max - min!' }
    ],
    vocabularyReview: [
      { word: 'MEAN', translation: 'Trung bình', example: { en: 'MEAN is average', vi: 'TRUNG BÌNH là giá trị trung bình' } },
      { word: 'MEDIAN', translation: 'Trung vị', example: { en: 'MEDIAN is middle', vi: 'TRUNG VỊ là giữa' } },
      { word: 'MODE', translation: 'Mốt', example: { en: 'MODE is most frequent', vi: 'MỐT là thường xuyên nhất' } }
    ]
  }
};

// ============================================================================
// LESSON 6: Graphs and Charts
// ============================================================================

export const LESSON_G5_M4_L6_CPA: LessonContent = {
  lessonId: 'g5-m4-l6-cpa',
  introduction: {
    title: { en: 'Graphs and Charts', vi: 'Đồ thị và biểu đồ' },
    content: { en: 'Let\'s visualize data!', vi: 'Hãy trực quan hóa dữ liệu!' }
  },
  exercises: [
    {
      id: 'g5-m4-l6-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A bar graph shows data using bars. True or false?', vi: 'Biểu đồ cột hiển thị dữ liệu bằng cột. Đúng hay sai?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'True', vi: 'Đúng' } },
        { id: 'b', content: { en: 'False', vi: 'Sai' } },
        { id: 'c', content: { en: 'Sometimes', vi: 'Đôi khi' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'True! Bar graphs use bars!', vi: 'Đúng! Biểu đồ cột dùng cột!' }
    },
    {
      id: 'g5-m4-l6-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A line graph shows changes over time. True or false?', vi: 'Đồ thị đường hiển thị thay đổi theo thời gian. Đúng hay sai?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'True', vi: 'Đúng' } },
        { id: 'b', content: { en: 'False', vi: 'Sai' } },
        { id: 'c', content: { en: 'Never', vi: 'Không bao giờ' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'True! Line graphs show trends over time!', vi: 'Đúng! Đồ thị đường hiển thị xu hướng theo thời gian!' }
    },
    {
      id: 'g5-m4-l6-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Bar graph shows: Red-5, Blue-8, Green-3. Which bar is tallest?', vi: 'Biểu đồ cột hiển thị: Đỏ-5, Xanh-8, Lục-3. Cột nào cao nhất?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Red', vi: 'Đỏ' } },
        { id: 'b', content: { en: 'Blue', vi: 'Xanh' } },
        { id: 'c', content: { en: 'Green', vi: 'Lục' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Blue has 8, the tallest bar!', vi: 'Xanh có 8, cột cao nhất!' }
    },
    {
      id: 'g5-m4-l6-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match graph types with uses', vi: 'Ghép loại đồ thị với công dụng' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'use1', content: 'Compare categories' },
        { id: 'use2', content: 'Show trends' },
        { id: 'use3', content: 'Show parts of whole' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Bar graph', vi: 'Biểu đồ cột' }, correctItemIds: ['use1'] },
        { id: 'zone2', label: { en: 'Line graph', vi: 'Đồ thị đường' }, correctItemIds: ['use2'] },
        { id: 'zone3', label: { en: 'Pie chart', vi: 'Biểu đồ tròn' }, correctItemIds: ['use3'] }
      ],
      explanation: { en: 'Perfect! You know graph types!', vi: 'Hoàn hảo! Bạn biết loại đồ thị!' }
    },
    {
      id: 'g5-m4-l6-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A pie chart shows parts of a whole. If 50% is red, what fraction is red?', vi: 'Biểu đồ tròn hiển thị phần của tổng thể. Nếu 50% là đỏ, phân số đỏ là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '1/2', vi: '1/2' } },
        { id: 'b', content: { en: '1/4', vi: '1/4' } },
        { id: 'c', content: { en: '1/3', vi: '1/3' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '50% = 1/2!', vi: '50% = 1/2!' }
    },
    {
      id: 'g5-m4-l6-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Line graph shows temperature: Mon-20°, Tue-25°, Wed-22°. Which day was warmest?', vi: 'Đồ thị đường hiển thị nhiệt độ: T2-20°, T3-25°, T4-22°. Ngày nào ấm nhất?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Monday', vi: 'Thứ hai' } },
        { id: 'b', content: { en: 'Tuesday', vi: 'Thứ ba' } },
        { id: 'c', content: { en: 'Wednesday', vi: 'Thứ tư' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Tuesday had 25°, the highest!', vi: 'Thứ ba có 25°, cao nhất!' }
    },
    {
      id: 'g5-m4-l6-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A class survey shows: Pizza-12, Burger-8, Salad-4. Create a bar graph. What is the total?', vi: 'Khảo sát lớp hiển thị: Pizza-12, Burger-8, Salad-4. Tạo biểu đồ cột. Tổng là bao nhiêu?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '20 students', vi: '20 học sinh' } },
        { id: 'b', content: { en: '24 students', vi: '24 học sinh' } },
        { id: 'c', content: { en: '28 students', vi: '28 học sinh' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '12 + 8 + 4 = 24 students!', vi: '12 + 8 + 4 = 24 học sinh!' }
    },
    {
      id: 'g5-m4-l6-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match graph features with purposes', vi: 'Ghép đặc điểm đồ thị với mục đích' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Title' },
        { id: 'left2', content: 'Labels' },
        { id: 'left3', content: 'Scale' },
        { id: 'left4', content: 'Legend' }
      ],
      rightItems: [
        { id: 'right1', content: 'What graph shows' },
        { id: 'right2', content: 'Name axes' },
        { id: 'right3', content: 'Number intervals' },
        { id: 'right4', content: 'Explain colors/symbols' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You understand graphs!', vi: 'Xuất sắc! Bạn hiểu đồ thị!' }
    }
  ],
  summary: {
    title: { en: 'Amazing! 📊', vi: 'Tuyệt vời! 📊' },
    keyPoints: [
      { en: 'Bar graphs compare categories', vi: 'Biểu đồ cột so sánh danh mục' },
      { en: 'Line graphs show trends', vi: 'Đồ thị đường hiển thị xu hướng' },
      { en: 'Pie charts show parts of whole!', vi: 'Biểu đồ tròn hiển thị phần của tổng thể!' }
    ],
    vocabularyReview: [
      { word: 'BAR GRAPH', translation: 'Biểu đồ cột', example: { en: 'BAR GRAPH compares', vi: 'BIỂU ĐỒ CỘT so sánh' } },
      { word: 'LINE GRAPH', translation: 'Đồ thị đường', example: { en: 'LINE GRAPH shows trends', vi: 'ĐỒ THỊ ĐƯỜNG hiển thị xu hướng' } },
      { word: 'PIE CHART', translation: 'Biểu đồ tròn', example: { en: 'PIE CHART shows parts', vi: 'BIỂU ĐỒ TRÒN hiển thị phần' } }
    ]
  }
};

// ============================================================================
// LESSON 7: Mid-Module Review
// ============================================================================

export const LESSON_G5_M4_L7_CPA: LessonContent = {
  lessonId: 'g5-m4-l7-cpa',
  introduction: {
    title: { en: 'Mid-Module Review', vi: 'Ôn tập giữa module' },
    content: { en: 'Let\'s review measurement and data!', vi: 'Hãy ôn tập đo lường và dữ liệu!' }
  },
  exercises: [
    {
      id: 'g5-m4-l7-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: 2.5 km = ___ m', vi: 'Ôn tập: 2,5 km = ___ m' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '2500 m', vi: '2500 m' } },
        { id: 'b', content: { en: '250 m', vi: '250 m' } },
        { id: 'c', content: { en: '25 m', vi: '25 m' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '2.5 × 1000 = 2500 m!', vi: '2,5 × 1000 = 2500 m!' }
    },
    {
      id: 'g5-m4-l7-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: 3 kg = ___ g', vi: 'Ôn tập: 3 kg = ___ g' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '300 g', vi: '300 g' } },
        { id: 'b', content: { en: '3000 g', vi: '3000 g' } },
        { id: 'c', content: { en: '30 g', vi: '30 g' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '3 × 1000 = 3000 g!', vi: '3 × 1000 = 3000 g!' }
    },
    {
      id: 'g5-m4-l7-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: Elapsed time from 10:30 AM to 2:15 PM', vi: 'Ôn tập: Thời gian trôi qua từ 10:30 sáng đến 2:15 chiều' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '3 hours 45 minutes', vi: '3 giờ 45 phút' } },
        { id: 'b', content: { en: '4 hours', vi: '4 giờ' } },
        { id: 'c', content: { en: '3 hours 30 minutes', vi: '3 giờ 30 phút' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'From 10:30 to 2:15 is 3 hours 45 minutes!', vi: 'Từ 10:30 đến 2:15 là 3 giờ 45 phút!' }
    },
    {
      id: 'g5-m4-l7-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Review: Match statistics', vi: 'Ôn tập: Ghép thống kê' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'stat1', content: 'Average' },
        { id: 'stat2', content: 'Middle' },
        { id: 'stat3', content: 'Most frequent' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Mean', vi: 'Trung bình' }, correctItemIds: ['stat1'] },
        { id: 'zone2', label: { en: 'Median', vi: 'Trung vị' }, correctItemIds: ['stat2'] },
        { id: 'zone3', label: { en: 'Mode', vi: 'Mốt' }, correctItemIds: ['stat3'] }
      ],
      explanation: { en: 'Great review!', vi: 'Ôn tập tuyệt vời!' }
    },
    {
      id: 'g5-m4-l7-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: Mean of 10, 20, 30', vi: 'Ôn tập: Trung bình của 10, 20, 30' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '15', vi: '15' } },
        { id: 'b', content: { en: '20', vi: '20' } },
        { id: 'c', content: { en: '25', vi: '25' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '(10+20+30) ÷ 3 = 60 ÷ 3 = 20!', vi: '(10+20+30) ÷ 3 = 60 ÷ 3 = 20!' }
    },
    {
      id: 'g5-m4-l7-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: Which graph shows trends over time?', vi: 'Ôn tập: Đồ thị nào hiển thị xu hướng theo thời gian?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Bar graph', vi: 'Biểu đồ cột' } },
        { id: 'b', content: { en: 'Line graph', vi: 'Đồ thị đường' } },
        { id: 'c', content: { en: 'Pie chart', vi: 'Biểu đồ tròn' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Line graph shows trends!', vi: 'Đồ thị đường hiển thị xu hướng!' }
    },
    {
      id: 'g5-m4-l7-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: Range of 5, 12, 8, 15, 10', vi: 'Ôn tập: Khoảng của 5, 12, 8, 15, 10' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '10', vi: '10' } },
        { id: 'b', content: { en: '15', vi: '15' } },
        { id: 'c', content: { en: '5', vi: '5' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '15 - 5 = 10!', vi: '15 - 5 = 10!' }
    },
    {
      id: 'g5-m4-l7-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Review: Match all concepts', vi: 'Ôn tập: Ghép tất cả khái niệm' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '1 L' },
        { id: 'left2', content: 'Mode of 3,3,5,7' },
        { id: 'left3', content: '1 hour' },
        { id: 'left4', content: 'Mean of 4,6,8' }
      ],
      rightItems: [
        { id: 'right1', content: '1000 ml' },
        { id: 'right2', content: '3' },
        { id: 'right3', content: '60 minutes' },
        { id: 'right4', content: '6' }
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
      { en: 'Reviewed unit conversions', vi: 'Đã ôn chuyển đổi đơn vị' },
      { en: 'Reviewed time and statistics', vi: 'Đã ôn thời gian và thống kê' },
      { en: 'Reviewed graphs and data!', vi: 'Đã ôn đồ thị và dữ liệu!' }
    ],
    vocabularyReview: [
      { word: 'REVIEW', translation: 'Ôn tập', example: { en: 'REVIEW all concepts', vi: 'ÔN TẬP tất cả khái niệm' } }
    ]
  }
};

// ============================================================================
// LESSON 8: Module Assessment
// ============================================================================

export const LESSON_G5_M4_L8_CPA: LessonContent = {
  lessonId: 'g5-m4-l8-cpa',
  introduction: {
    title: { en: 'Module Assessment', vi: 'Bài kiểm tra module' },
    content: { en: 'Show your mastery of measurement and data!', vi: 'Cho thấy sự thành thạo về đo lường và dữ liệu!' }
  },
  exercises: [
    {
      id: 'g5-m4-l8-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: 3.8 km = ___ m', vi: 'Kiểm tra: 3,8 km = ___ m' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '380 m', vi: '380 m' } },
        { id: 'b', content: { en: '3800 m', vi: '3800 m' } },
        { id: 'c', content: { en: '38 m', vi: '38 m' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '3.8 × 1000 = 3800 m!', vi: '3,8 × 1000 = 3800 m!' }
    },
    {
      id: 'g5-m4-l8-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: 2.4 L = ___ ml', vi: 'Kiểm tra: 2,4 L = ___ ml' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '240 ml', vi: '240 ml' } },
        { id: 'b', content: { en: '2400 ml', vi: '2400 ml' } },
        { id: 'c', content: { en: '24 ml', vi: '24 ml' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '2.4 × 1000 = 2400 ml!', vi: '2,4 × 1000 = 2400 ml!' }
    },
    {
      id: 'g5-m4-l8-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: Elapsed time from 7:45 AM to 1:30 PM', vi: 'Kiểm tra: Thời gian trôi qua từ 7:45 sáng đến 1:30 chiều' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '5 hours 45 minutes', vi: '5 giờ 45 phút' } },
        { id: 'b', content: { en: '6 hours', vi: '6 giờ' } },
        { id: 'c', content: { en: '5 hours 30 minutes', vi: '5 giờ 30 phút' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'From 7:45 to 1:30 is 5 hours 45 minutes!', vi: 'Từ 7:45 đến 1:30 là 5 giờ 45 phút!' }
    },
    {
      id: 'g5-m4-l8-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Assessment: Match all conversions', vi: 'Kiểm tra: Ghép tất cả chuyển đổi' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'conv1', content: '4500 g' },
        { id: 'conv2', content: '750 ml' },
        { id: 'conv3', content: '3.5 hours' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '4.5 kg', vi: '4,5 kg' }, correctItemIds: ['conv1'] },
        { id: 'zone2', label: { en: '0.75 L', vi: '0,75 L' }, correctItemIds: ['conv2'] },
        { id: 'zone3', label: { en: '210 minutes', vi: '210 phút' }, correctItemIds: ['conv3'] }
      ],
      explanation: { en: 'Excellent work!', vi: 'Làm việc xuất sắc!' }
    },
    {
      id: 'g5-m4-l8-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: Mean of 12, 18, 24, 30', vi: 'Kiểm tra: Trung bình của 12, 18, 24, 30' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '18', vi: '18' } },
        { id: 'b', content: { en: '21', vi: '21' } },
        { id: 'c', content: { en: '24', vi: '24' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '(12+18+24+30) ÷ 4 = 84 ÷ 4 = 21!', vi: '(12+18+24+30) ÷ 4 = 84 ÷ 4 = 21!' }
    },
    {
      id: 'g5-m4-l8-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: Median of 5, 8, 12, 15, 20', vi: 'Kiểm tra: Trung vị của 5, 8, 12, 15, 20' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '8', vi: '8' } },
        { id: 'b', content: { en: '12', vi: '12' } },
        { id: 'c', content: { en: '15', vi: '15' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Middle number is 12!', vi: 'Số ở giữa là 12!' }
    },
    {
      id: 'g5-m4-l8-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: A rope is 4.5 m long. Cut into 5 equal pieces. How long is each piece in cm?', vi: 'Kiểm tra: Một sợi dây dài 4,5 m. Cắt thành 5 phần bằng nhau. Mỗi phần dài bao nhiêu cm?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '90 cm', vi: '90 cm' } },
        { id: 'b', content: { en: '80 cm', vi: '80 cm' } },
        { id: 'c', content: { en: '100 cm', vi: '100 cm' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '4.5 m = 450 cm, 450 ÷ 5 = 90 cm!', vi: '4,5 m = 450 cm, 450 ÷ 5 = 90 cm!' }
    },
    {
      id: 'g5-m4-l8-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Assessment: Match advanced problems', vi: 'Kiểm tra: Ghép bài toán nâng cao' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '2.7 kg to g' },
        { id: 'left2', content: 'Mode of 4,7,4,9,4' },
        { id: 'left3', content: 'Range of 10,25,15,30' },
        { id: 'left4', content: '225 minutes to hours' }
      ],
      rightItems: [
        { id: 'right1', content: '2700 g' },
        { id: 'right2', content: '4' },
        { id: 'right3', content: '20' },
        { id: 'right4', content: '3.75 hours' }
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
      { en: 'Mastered unit conversions', vi: 'Đã thành thạo chuyển đổi đơn vị' },
      { en: 'Mastered time and statistics', vi: 'Đã thành thạo thời gian và thống kê' },
      { en: 'Ready for Module 5!', vi: 'Sẵn sàng cho Module 5!' }
    ],
    vocabularyReview: [
      { word: 'MASTERY', translation: 'Thành thạo', example: { en: 'Achieved MASTERY', vi: 'Đạt được THÀNH THẠO' } },
      { word: 'ASSESSMENT', translation: 'Kiểm tra', example: { en: 'Complete ASSESSMENT', vi: 'Hoàn thành KIỂM TRA' } }
    ]
  }
};

// Export all 8 lessons
export const grade5Module4CPALessons = [
  LESSON_G5_M4_L1_CPA,
  LESSON_G5_M4_L2_CPA,
  LESSON_G5_M4_L3_CPA,
  LESSON_G5_M4_L4_CPA,
  LESSON_G5_M4_L5_CPA,
  LESSON_G5_M4_L6_CPA,
  LESSON_G5_M4_L7_CPA,
  LESSON_G5_M4_L8_CPA
];
