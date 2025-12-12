/**
 * Grade 4 - Module 5: Geometry and Measurement
 * CPA-Aligned Lessons with Visual Models
 * 
 * Module Structure: 8 Lessons
 * - Lesson 1: Lines, Rays, and Angles
 * - Lesson 2: Types of Angles
 * - Lesson 3: Triangles and Quadrilaterals
 * - Lesson 4: Symmetry and Transformations
 * - Lesson 5: Perimeter and Area Review
 * - Lesson 6: Volume Introduction
 * - Lesson 7: Mid-Module Review
 * - Lesson 8: Module Assessment
 */

import { 
  LessonContent, 
  ExerciseType, 
  DifficultyLevel
} from '../../types/exercise';

// ============================================================================
// LESSON 1: Lines, Rays, and Angles
// ============================================================================

export const LESSON_G4_M5_L1_CPA: LessonContent = {
  lessonId: 'g4-m5-l1-cpa',
  introduction: {
    title: { en: 'Lines, Rays, and Angles', vi: 'Đường thẳng, tia và góc' },
    content: { en: 'Let\'s explore geometric elements!', vi: 'Hãy khám phá các yếu tố hình học!' }
  },
  exercises: [
    {
      id: 'g4-m5-l1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at the figure: A line with arrows on both ends. What is this?', vi: 'Nhìn hình: Một đường có mũi tên ở cả hai đầu. Đây là gì?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'A line', vi: 'Đường thẳng' } },
        { id: 'b', content: { en: 'A ray', vi: 'Tia' } },
        { id: 'c', content: { en: 'A segment', vi: 'Đoạn thẳng' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'A line extends forever in both directions!', vi: 'Đường thẳng kéo dài mãi mãi ở cả hai hướng!' }
    },
    {
      id: 'g4-m5-l1-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A ray has one endpoint and extends forever in one direction. True or false?', vi: 'Tia có một điểm đầu và kéo dài mãi mãi theo một hướng. Đúng hay sai?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'True', vi: 'Đúng' } },
        { id: 'b', content: { en: 'False', vi: 'Sai' } },
        { id: 'c', content: { en: 'Sometimes', vi: 'Đôi khi' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'True! A ray has one endpoint!', vi: 'Đúng! Tia có một điểm đầu!' }
    },
    {
      id: 'g4-m5-l1-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'An angle is formed by two rays with a common endpoint. What is the common endpoint called?', vi: 'Góc được tạo bởi hai tia có chung một điểm đầu. Điểm đầu chung được gọi là gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Vertex', vi: 'Đỉnh' } },
        { id: 'b', content: { en: 'Side', vi: 'Cạnh' } },
        { id: 'c', content: { en: 'Point', vi: 'Điểm' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'The common endpoint is called the vertex!', vi: 'Điểm đầu chung được gọi là đỉnh!' }
    },
    {
      id: 'g4-m5-l1-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match geometric terms with definitions', vi: 'Ghép thuật ngữ hình học với định nghĩa' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'def1', content: 'Extends forever both ways' },
        { id: 'def2', content: 'One endpoint, extends one way' },
        { id: 'def3', content: 'Two endpoints' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Line', vi: 'Đường thẳng' }, correctItemIds: ['def1'] },
        { id: 'zone2', label: { en: 'Ray', vi: 'Tia' }, correctItemIds: ['def2'] },
        { id: 'zone3', label: { en: 'Segment', vi: 'Đoạn thẳng' }, correctItemIds: ['def3'] }
      ],
      explanation: { en: 'Perfect! You know the differences!', vi: 'Hoàn hảo! Bạn biết sự khác biệt!' }
    },
    {
      id: 'g4-m5-l1-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'How many rays form an angle?', vi: 'Bao nhiêu tia tạo thành một góc?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'One ray', vi: 'Một tia' } },
        { id: 'b', content: { en: 'Two rays', vi: 'Hai tia' } },
        { id: 'c', content: { en: 'Three rays', vi: 'Ba tia' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Two rays form an angle!', vi: 'Hai tia tạo thành một góc!' }
    },
    {
      id: 'g4-m5-l1-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which has two endpoints?', vi: 'Cái nào có hai điểm đầu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Line', vi: 'Đường thẳng' } },
        { id: 'b', content: { en: 'Ray', vi: 'Tia' } },
        { id: 'c', content: { en: 'Line segment', vi: 'Đoạn thẳng' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: 'A line segment has two endpoints!', vi: 'Đoạn thẳng có hai điểm đầu!' }
    },
    {
      id: 'g4-m5-l1-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A street extends in both directions as far as you can see. Which geometric figure best represents this?', vi: 'Một con đường kéo dài theo cả hai hướng xa đến mức bạn có thể nhìn thấy. Hình hình học nào đại diện tốt nhất cho điều này?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: 'A line', vi: 'Đường thẳng' } },
        { id: 'b', content: { en: 'A ray', vi: 'Tia' } },
        { id: 'c', content: { en: 'A segment', vi: 'Đoạn thẳng' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'A line extends forever in both directions!', vi: 'Đường thẳng kéo dài mãi mãi ở cả hai hướng!' }
    },
    {
      id: 'g4-m5-l1-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match geometric figures with properties', vi: 'Ghép hình hình học với tính chất' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Line AB' },
        { id: 'left2', content: 'Ray CD' },
        { id: 'left3', content: 'Segment EF' },
        { id: 'left4', content: 'Angle GHI' }
      ],
      rightItems: [
        { id: 'right1', content: 'No endpoints' },
        { id: 'right2', content: 'One endpoint' },
        { id: 'right3', content: 'Two endpoints' },
        { id: 'right4', content: 'Has a vertex' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered geometric elements!', vi: 'Xuất sắc! Bạn đã thành thạo các yếu tố hình học!' }
    }
  ],
  summary: {
    title: { en: 'Great Start! 📐', vi: 'Khởi đầu tuyệt vời! 📐' },
    keyPoints: [
      { en: 'Line: extends forever both ways', vi: 'Đường thẳng: kéo dài mãi mãi cả hai hướng' },
      { en: 'Ray: one endpoint, extends one way', vi: 'Tia: một điểm đầu, kéo dài một hướng' },
      { en: 'Angle: formed by two rays with common vertex!', vi: 'Góc: được tạo bởi hai tia có đỉnh chung!' }
    ],
    vocabularyReview: [
      { word: 'LINE', translation: 'Đường thẳng', example: { en: 'A LINE extends forever', vi: 'ĐƯỜNG THẲNG kéo dài mãi mãi' } },
      { word: 'RAY', translation: 'Tia', example: { en: 'A RAY has one endpoint', vi: 'TIA có một điểm đầu' } },
      { word: 'VERTEX', translation: 'Đỉnh', example: { en: 'VERTEX of an angle', vi: 'ĐỈNH của góc' } }
    ]
  }
};

// ============================================================================
// LESSON 2: Types of Angles
// ============================================================================

export const LESSON_G4_M5_L2_CPA: LessonContent = {
  lessonId: 'g4-m5-l2-cpa',
  introduction: {
    title: { en: 'Types of Angles', vi: 'Các loại góc' },
    content: { en: 'Let\'s learn about different angles!', vi: 'Hãy học về các góc khác nhau!' }
  },
  exercises: [
    {
      id: 'g4-m5-l2-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at a square corner (90°). What type of angle is this?', vi: 'Nhìn góc vuông (90°). Đây là loại góc gì?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'Right angle', vi: 'Góc vuông' } },
        { id: 'b', content: { en: 'Acute angle', vi: 'Góc nhọn' } },
        { id: 'c', content: { en: 'Obtuse angle', vi: 'Góc tù' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'A 90° angle is a right angle!', vi: 'Góc 90° là góc vuông!' }
    },
    {
      id: 'g4-m5-l2-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'An angle smaller than 90° is called what?', vi: 'Góc nhỏ hơn 90° được gọi là gì?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'Right angle', vi: 'Góc vuông' } },
        { id: 'b', content: { en: 'Acute angle', vi: 'Góc nhọn' } },
        { id: 'c', content: { en: 'Obtuse angle', vi: 'Góc tù' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'An angle less than 90° is acute!', vi: 'Góc nhỏ hơn 90° là góc nhọn!' }
    },
    {
      id: 'g4-m5-l2-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'An angle greater than 90° but less than 180° is called what?', vi: 'Góc lớn hơn 90° nhưng nhỏ hơn 180° được gọi là gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Right angle', vi: 'Góc vuông' } },
        { id: 'b', content: { en: 'Acute angle', vi: 'Góc nhọn' } },
        { id: 'c', content: { en: 'Obtuse angle', vi: 'Góc tù' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: 'An angle between 90° and 180° is obtuse!', vi: 'Góc giữa 90° và 180° là góc tù!' }
    },
    {
      id: 'g4-m5-l2-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match angle types with descriptions', vi: 'Ghép loại góc với mô tả' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'desc1', content: 'Exactly 90°' },
        { id: 'desc2', content: 'Less than 90°' },
        { id: 'desc3', content: 'Greater than 90°' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Right angle', vi: 'Góc vuông' }, correctItemIds: ['desc1'] },
        { id: 'zone2', label: { en: 'Acute angle', vi: 'Góc nhọn' }, correctItemIds: ['desc2'] },
        { id: 'zone3', label: { en: 'Obtuse angle', vi: 'Góc tù' }, correctItemIds: ['desc3'] }
      ],
      explanation: { en: 'Perfect! You know angle types!', vi: 'Hoàn hảo! Bạn biết các loại góc!' }
    },
    {
      id: 'g4-m5-l2-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A 45° angle is what type?', vi: 'Góc 45° là loại gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Acute (less than 90°)', vi: 'Nhọn (nhỏ hơn 90°)' } },
        { id: 'b', content: { en: 'Right (90°)', vi: 'Vuông (90°)' } },
        { id: 'c', content: { en: 'Obtuse (greater than 90°)', vi: 'Tù (lớn hơn 90°)' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '45° < 90°, so it\'s acute!', vi: '45° < 90°, nên là góc nhọn!' }
    },
    {
      id: 'g4-m5-l2-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A 120° angle is what type?', vi: 'Góc 120° là loại gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Acute', vi: 'Nhọn' } },
        { id: 'b', content: { en: 'Right', vi: 'Vuông' } },
        { id: 'c', content: { en: 'Obtuse (greater than 90°)', vi: 'Tù (lớn hơn 90°)' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: '120° > 90°, so it\'s obtuse!', vi: '120° > 90°, nên là góc tù!' }
    },
    {
      id: 'g4-m5-l2-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A clock shows 3:00. The angle between the hour and minute hands is what type?', vi: 'Đồng hồ chỉ 3:00. Góc giữa kim giờ và kim phút là loại gì?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: 'Acute', vi: 'Nhọn' } },
        { id: 'b', content: { en: 'Right (90°)', vi: 'Vuông (90°)' } },
        { id: 'c', content: { en: 'Obtuse', vi: 'Tù' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'At 3:00, the angle is 90° (right angle)!', vi: 'Lúc 3:00, góc là 90° (góc vuông)!' }
    },
    {
      id: 'g4-m5-l2-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match angles with their types', vi: 'Ghép góc với loại của chúng' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '30°' },
        { id: 'left2', content: '90°' },
        { id: 'left3', content: '135°' },
        { id: 'left4', content: '60°' }
      ],
      rightItems: [
        { id: 'right1', content: 'Acute' },
        { id: 'right2', content: 'Right' },
        { id: 'right3', content: 'Obtuse' },
        { id: 'right4', content: 'Acute' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered angle types!', vi: 'Xuất sắc! Bạn đã thành thạo các loại góc!' }
    }
  ],
  summary: {
    title: { en: 'Well Done! 📐', vi: 'Làm tốt lắm! 📐' },
    keyPoints: [
      { en: 'Right angle: exactly 90°', vi: 'Góc vuông: chính xác 90°' },
      { en: 'Acute angle: less than 90°', vi: 'Góc nhọn: nhỏ hơn 90°' },
      { en: 'Obtuse angle: greater than 90°!', vi: 'Góc tù: lớn hơn 90°!' }
    ],
    vocabularyReview: [
      { word: 'RIGHT ANGLE', translation: 'Góc vuông', example: { en: 'RIGHT ANGLE = 90°', vi: 'GÓC VUÔNG = 90°' } },
      { word: 'ACUTE ANGLE', translation: 'Góc nhọn', example: { en: 'ACUTE ANGLE < 90°', vi: 'GÓC NHỌN < 90°' } },
      { word: 'OBTUSE ANGLE', translation: 'Góc tù', example: { en: 'OBTUSE ANGLE > 90°', vi: 'GÓC TÙ > 90°' } }
    ]
  }
};

// ============================================================================
// LESSON 3: Triangles and Quadrilaterals
// ============================================================================

export const LESSON_G4_M5_L3_CPA: LessonContent = {
  lessonId: 'g4-m5-l3-cpa',
  introduction: {
    title: { en: 'Triangles and Quadrilaterals', vi: 'Tam giác và tứ giác' },
    content: { en: 'Let\'s explore polygons!', vi: 'Hãy khám phá đa giác!' }
  },
  exercises: [
    {
      id: 'g4-m5-l3-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at a shape with 3 sides and 3 angles. What is it?', vi: 'Nhìn hình có 3 cạnh và 3 góc. Đó là gì?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'Triangle', vi: 'Tam giác' } },
        { id: 'b', content: { en: 'Square', vi: 'Hình vuông' } },
        { id: 'c', content: { en: 'Pentagon', vi: 'Ngũ giác' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'A triangle has 3 sides and 3 angles!', vi: 'Tam giác có 3 cạnh và 3 góc!' }
    },
    {
      id: 'g4-m5-l3-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A quadrilateral has how many sides?', vi: 'Tứ giác có bao nhiêu cạnh?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '3 sides', vi: '3 cạnh' } },
        { id: 'b', content: { en: '4 sides', vi: '4 cạnh' } },
        { id: 'c', content: { en: '5 sides', vi: '5 cạnh' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'A quadrilateral has 4 sides!', vi: 'Tứ giác có 4 cạnh!' }
    },
    {
      id: 'g4-m5-l3-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A square is a special type of what shape?', vi: 'Hình vuông là loại đặc biệt của hình gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Triangle', vi: 'Tam giác' } },
        { id: 'b', content: { en: 'Rectangle (quadrilateral)', vi: 'Hình chữ nhật (tứ giác)' } },
        { id: 'c', content: { en: 'Circle', vi: 'Hình tròn' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'A square is a special rectangle with all sides equal!', vi: 'Hình vuông là hình chữ nhật đặc biệt với tất cả cạnh bằng nhau!' }
    },
    {
      id: 'g4-m5-l3-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match shapes with number of sides', vi: 'Ghép hình với số cạnh' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'sides1', content: '3 sides' },
        { id: 'sides2', content: '4 sides' },
        { id: 'sides3', content: '4 equal sides' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Triangle', vi: 'Tam giác' }, correctItemIds: ['sides1'] },
        { id: 'zone2', label: { en: 'Rectangle', vi: 'Hình chữ nhật' }, correctItemIds: ['sides2'] },
        { id: 'zone3', label: { en: 'Square', vi: 'Hình vuông' }, correctItemIds: ['sides3'] }
      ],
      explanation: { en: 'Perfect! You know the shapes!', vi: 'Hoàn hảo! Bạn biết các hình!' }
    },
    {
      id: 'g4-m5-l3-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which quadrilateral has 4 right angles?', vi: 'Tứ giác nào có 4 góc vuông?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Rectangle', vi: 'Hình chữ nhật' } },
        { id: 'b', content: { en: 'Trapezoid', vi: 'Hình thang' } },
        { id: 'c', content: { en: 'Rhombus', vi: 'Hình thoi' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'A rectangle has 4 right angles!', vi: 'Hình chữ nhật có 4 góc vuông!' }
    },
    {
      id: 'g4-m5-l3-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'An equilateral triangle has how many equal sides?', vi: 'Tam giác đều có bao nhiêu cạnh bằng nhau?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '2 equal sides', vi: '2 cạnh bằng nhau' } },
        { id: 'b', content: { en: '3 equal sides', vi: '3 cạnh bằng nhau' } },
        { id: 'c', content: { en: 'No equal sides', vi: 'Không có cạnh bằng nhau' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Equilateral means all 3 sides are equal!', vi: 'Đều nghĩa là cả 3 cạnh bằng nhau!' }
    },
    {
      id: 'g4-m5-l3-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A stop sign has 8 sides. What shape is it?', vi: 'Biển báo dừng có 8 cạnh. Đó là hình gì?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: 'Hexagon (6 sides)', vi: 'Lục giác (6 cạnh)' } },
        { id: 'b', content: { en: 'Octagon (8 sides)', vi: 'Bát giác (8 cạnh)' } },
        { id: 'c', content: { en: 'Pentagon (5 sides)', vi: 'Ngũ giác (5 cạnh)' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'An octagon has 8 sides!', vi: 'Bát giác có 8 cạnh!' }
    },
    {
      id: 'g4-m5-l3-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match shapes with their properties', vi: 'Ghép hình với tính chất' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Square' },
        { id: 'left2', content: 'Rectangle' },
        { id: 'left3', content: 'Triangle' },
        { id: 'left4', content: 'Trapezoid' }
      ],
      rightItems: [
        { id: 'right1', content: '4 equal sides, 4 right angles' },
        { id: 'right2', content: '4 sides, 4 right angles' },
        { id: 'right3', content: '3 sides, 3 angles' },
        { id: 'right4', content: '4 sides, 1 pair parallel' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered polygons!', vi: 'Xuất sắc! Bạn đã thành thạo đa giác!' }
    }
  ],
  summary: {
    title: { en: 'Great Work! 🔷', vi: 'Làm việc tuyệt vời! 🔷' },
    keyPoints: [
      { en: 'Triangle: 3 sides, 3 angles', vi: 'Tam giác: 3 cạnh, 3 góc' },
      { en: 'Quadrilateral: 4 sides, 4 angles', vi: 'Tứ giác: 4 cạnh, 4 góc' },
      { en: 'Different types have special properties!', vi: 'Các loại khác nhau có tính chất đặc biệt!' }
    ],
    vocabularyReview: [
      { word: 'TRIANGLE', translation: 'Tam giác', example: { en: 'TRIANGLE has 3 sides', vi: 'TAM GIÁC có 3 cạnh' } },
      { word: 'QUADRILATERAL', translation: 'Tứ giác', example: { en: 'QUADRILATERAL has 4 sides', vi: 'TỨ GIÁC có 4 cạnh' } },
      { word: 'POLYGON', translation: 'Đa giác', example: { en: 'POLYGON is a closed shape', vi: 'ĐA GIÁC là hình khép kín' } }
    ]
  }
};

// ============================================================================
// LESSON 4: Symmetry and Transformations
// ============================================================================

export const LESSON_G4_M5_L4_CPA: LessonContent = {
  lessonId: 'g4-m5-l4-cpa',
  introduction: {
    title: { en: 'Symmetry and Transformations', vi: 'Đối xứng và biến đổi' },
    content: { en: 'Let\'s explore symmetry and movement!', vi: 'Hãy khám phá đối xứng và chuyển động!' }
  },
  exercises: [
    {
      id: 'g4-m5-l4-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at a butterfly. If you fold it in half, both sides match. What is this called?', vi: 'Nhìn con bướm. Nếu bạn gấp đôi nó, cả hai bên khớp nhau. Điều này được gọi là gì?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'Symmetry', vi: 'Đối xứng' } },
        { id: 'b', content: { en: 'Rotation', vi: 'Xoay' } },
        { id: 'c', content: { en: 'Translation', vi: 'Tịnh tiến' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'When both sides match, it has symmetry!', vi: 'Khi cả hai bên khớp nhau, nó có tính đối xứng!' }
    },
    {
      id: 'g4-m5-l4-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A line of symmetry divides a shape into two matching halves. True or false?', vi: 'Trục đối xứng chia hình thành hai nửa khớp nhau. Đúng hay sai?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'True', vi: 'Đúng' } },
        { id: 'b', content: { en: 'False', vi: 'Sai' } },
        { id: 'c', content: { en: 'Sometimes', vi: 'Đôi khi' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'True! A line of symmetry creates matching halves!', vi: 'Đúng! Trục đối xứng tạo ra hai nửa khớp nhau!' }
    },
    {
      id: 'g4-m5-l4-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'How many lines of symmetry does a square have?', vi: 'Hình vuông có bao nhiêu trục đối xứng?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '2 lines', vi: '2 trục' } },
        { id: 'b', content: { en: '4 lines', vi: '4 trục' } },
        { id: 'c', content: { en: '8 lines', vi: '8 trục' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'A square has 4 lines of symmetry!', vi: 'Hình vuông có 4 trục đối xứng!' }
    },
    {
      id: 'g4-m5-l4-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match transformations with descriptions', vi: 'Ghép biến đổi với mô tả' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'trans1', content: 'Slide' },
        { id: 'trans2', content: 'Turn' },
        { id: 'trans3', content: 'Flip' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Translation', vi: 'Tịnh tiến' }, correctItemIds: ['trans1'] },
        { id: 'zone2', label: { en: 'Rotation', vi: 'Xoay' }, correctItemIds: ['trans2'] },
        { id: 'zone3', label: { en: 'Reflection', vi: 'Phản chiếu' }, correctItemIds: ['trans3'] }
      ],
      explanation: { en: 'Perfect! You know transformations!', vi: 'Hoàn hảo! Bạn biết các biến đổi!' }
    },
    {
      id: 'g4-m5-l4-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'When you slide a shape without turning it, what transformation is this?', vi: 'Khi bạn trượt một hình mà không xoay nó, đây là biến đổi gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Translation (slide)', vi: 'Tịnh tiến (trượt)' } },
        { id: 'b', content: { en: 'Rotation (turn)', vi: 'Xoay (quay)' } },
        { id: 'c', content: { en: 'Reflection (flip)', vi: 'Phản chiếu (lật)' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Sliding is translation!', vi: 'Trượt là tịnh tiến!' }
    },
    {
      id: 'g4-m5-l4-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'How many lines of symmetry does a circle have?', vi: 'Hình tròn có bao nhiêu trục đối xứng?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '1 line', vi: '1 trục' } },
        { id: 'b', content: { en: '4 lines', vi: '4 trục' } },
        { id: 'c', content: { en: 'Infinite lines', vi: 'Vô số trục' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: 'A circle has infinite lines of symmetry!', vi: 'Hình tròn có vô số trục đối xứng!' }
    },
    {
      id: 'g4-m5-l4-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A letter "A" has how many lines of symmetry?', vi: 'Chữ "A" có bao nhiêu trục đối xứng?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '0 lines', vi: '0 trục' } },
        { id: 'b', content: { en: '1 line (vertical)', vi: '1 trục (dọc)' } },
        { id: 'c', content: { en: '2 lines', vi: '2 trục' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Letter A has 1 vertical line of symmetry!', vi: 'Chữ A có 1 trục đối xứng dọc!' }
    },
    {
      id: 'g4-m5-l4-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match shapes with number of symmetry lines', vi: 'Ghép hình với số trục đối xứng' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Rectangle' },
        { id: 'left2', content: 'Equilateral triangle' },
        { id: 'left3', content: 'Square' },
        { id: 'left4', content: 'Regular hexagon' }
      ],
      rightItems: [
        { id: 'right1', content: '2 lines' },
        { id: 'right2', content: '3 lines' },
        { id: 'right3', content: '4 lines' },
        { id: 'right4', content: '6 lines' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered symmetry!', vi: 'Xuất sắc! Bạn đã thành thạo đối xứng!' }
    }
  ],
  summary: {
    title: { en: 'Fantastic! 🔄', vi: 'Tuyệt vời! 🔄' },
    keyPoints: [
      { en: 'Symmetry: matching halves', vi: 'Đối xứng: hai nửa khớp nhau' },
      { en: 'Translation: slide', vi: 'Tịnh tiến: trượt' },
      { en: 'Rotation: turn, Reflection: flip!', vi: 'Xoay: quay, Phản chiếu: lật!' }
    ],
    vocabularyReview: [
      { word: 'SYMMETRY', translation: 'Đối xứng', example: { en: 'Line of SYMMETRY', vi: 'Trục ĐỐI XỨNG' } },
      { word: 'TRANSFORMATION', translation: 'Biến đổi', example: { en: 'TRANSFORMATION moves shapes', vi: 'BIẾN ĐỔI di chuyển hình' } },
      { word: 'REFLECTION', translation: 'Phản chiếu', example: { en: 'REFLECTION is a flip', vi: 'PHẢN CHIẾU là lật' } }
    ]
  }
};

// ============================================================================
// LESSON 5: Perimeter and Area Review
// ============================================================================

export const LESSON_G4_M5_L5_CPA: LessonContent = {
  lessonId: 'g4-m5-l5-cpa',
  introduction: {
    title: { en: 'Perimeter and Area Review', vi: 'Ôn tập chu vi và diện tích' },
    content: { en: 'Let\'s review measuring shapes!', vi: 'Hãy ôn tập đo hình!' }
  },
  exercises: [
    {
      id: 'g4-m5-l5-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at a rectangle 5 cm × 3 cm. What is the perimeter?', vi: 'Nhìn hình chữ nhật 5 cm × 3 cm. Chu vi là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '15 cm', vi: '15 cm' } },
        { id: 'b', content: { en: '16 cm', vi: '16 cm' } },
        { id: 'c', content: { en: '8 cm', vi: '8 cm' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Perimeter = 5+3+5+3 = 16 cm!', vi: 'Chu vi = 5+3+5+3 = 16 cm!' }
    },
    {
      id: 'g4-m5-l5-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'The same rectangle 5 cm × 3 cm. What is the area?', vi: 'Cùng hình chữ nhật 5 cm × 3 cm. Diện tích là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '8 cm²', vi: '8 cm²' } },
        { id: 'b', content: { en: '15 cm²', vi: '15 cm²' } },
        { id: 'c', content: { en: '16 cm²', vi: '16 cm²' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Area = 5 × 3 = 15 cm²!', vi: 'Diện tích = 5 × 3 = 15 cm²!' }
    },
    {
      id: 'g4-m5-l5-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A square has sides of 6 meters. What is its perimeter?', vi: 'Hình vuông có cạnh 6 mét. Chu vi là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '12 meters', vi: '12 mét' } },
        { id: 'b', content: { en: '24 meters', vi: '24 mét' } },
        { id: 'c', content: { en: '36 meters', vi: '36 mét' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Perimeter = 6+6+6+6 = 24 meters!', vi: 'Chu vi = 6+6+6+6 = 24 mét!' }
    },
    {
      id: 'g4-m5-l5-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match formulas with measurements', vi: 'Ghép công thức với phép đo' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'form1', content: 'Add all sides' },
        { id: 'form2', content: 'Length × Width' },
        { id: 'form3', content: '4 × side' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Perimeter', vi: 'Chu vi' }, correctItemIds: ['form1'] },
        { id: 'zone2', label: { en: 'Area of rectangle', vi: 'Diện tích hình chữ nhật' }, correctItemIds: ['form2'] },
        { id: 'zone3', label: { en: 'Perimeter of square', vi: 'Chu vi hình vuông' }, correctItemIds: ['form3'] }
      ],
      explanation: { en: 'Perfect! You know the formulas!', vi: 'Hoàn hảo! Bạn biết các công thức!' }
    },
    {
      id: 'g4-m5-l5-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A garden is 8 m long and 5 m wide. What is its area?', vi: 'Một khu vườn dài 8 m và rộng 5 m. Diện tích là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '26 m²', vi: '26 m²' } },
        { id: 'b', content: { en: '40 m²', vi: '40 m²' } },
        { id: 'c', content: { en: '13 m²', vi: '13 m²' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Area = 8 × 5 = 40 m²!', vi: 'Diện tích = 8 × 5 = 40 m²!' }
    },
    {
      id: 'g4-m5-l5-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A fence around a rectangular yard is 7 m + 4 m + 7 m + 4 m. What is the perimeter?', vi: 'Hàng rào quanh sân chữ nhật là 7 m + 4 m + 7 m + 4 m. Chu vi là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '18 m', vi: '18 m' } },
        { id: 'b', content: { en: '22 m', vi: '22 m' } },
        { id: 'c', content: { en: '28 m', vi: '28 m' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Perimeter = 7+4+7+4 = 22 m!', vi: 'Chu vi = 7+4+7+4 = 22 m!' }
    },
    {
      id: 'g4-m5-l5-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A room is 12 feet long and 9 feet wide. How much carpet needed to cover the floor?', vi: 'Một phòng dài 12 feet và rộng 9 feet. Cần bao nhiêu thảm để phủ sàn?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '42 square feet', vi: '42 feet vuông' } },
        { id: 'b', content: { en: '108 square feet', vi: '108 feet vuông' } },
        { id: 'c', content: { en: '21 square feet', vi: '21 feet vuông' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Area = 12 × 9 = 108 square feet!', vi: 'Diện tích = 12 × 9 = 108 feet vuông!' }
    },
    {
      id: 'g4-m5-l5-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match problems with answers', vi: 'Ghép bài toán với đáp án' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Perimeter: 10m × 6m rectangle' },
        { id: 'left2', content: 'Area: 10m × 6m rectangle' },
        { id: 'left3', content: 'Perimeter: 8cm square' },
        { id: 'left4', content: 'Area: 8cm square' }
      ],
      rightItems: [
        { id: 'right1', content: '32 m' },
        { id: 'right2', content: '60 m²' },
        { id: 'right3', content: '32 cm' },
        { id: 'right4', content: '64 cm²' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered perimeter and area!', vi: 'Xuất sắc! Bạn đã thành thạo chu vi và diện tích!' }
    }
  ],
  summary: {
    title: { en: 'Outstanding! 📏', vi: 'Xuất sắc! 📏' },
    keyPoints: [
      { en: 'Perimeter: distance around', vi: 'Chu vi: khoảng cách xung quanh' },
      { en: 'Area: space inside', vi: 'Diện tích: không gian bên trong' },
      { en: 'Use correct formulas!', vi: 'Dùng công thức đúng!' }
    ],
    vocabularyReview: [
      { word: 'PERIMETER', translation: 'Chu vi', example: { en: 'PERIMETER is distance around', vi: 'CHU VI là khoảng cách xung quanh' } },
      { word: 'AREA', translation: 'Diện tích', example: { en: 'AREA is space inside', vi: 'DIỆN TÍCH là không gian bên trong' } }
    ]
  }
};

// ============================================================================
// LESSON 6: Volume Introduction
// ============================================================================

export const LESSON_G4_M5_L6_CPA: LessonContent = {
  lessonId: 'g4-m5-l6-cpa',
  introduction: {
    title: { en: 'Volume Introduction', vi: 'Giới thiệu thể tích' },
    content: { en: 'Let\'s explore 3D space!', vi: 'Hãy khám phá không gian 3D!' }
  },
  exercises: [
    {
      id: 'g4-m5-l6-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at a box. Volume measures what?', vi: 'Nhìn một hộp. Thể tích đo cái gì?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'Space inside', vi: 'Không gian bên trong' } },
        { id: 'b', content: { en: 'Distance around', vi: 'Khoảng cách xung quanh' } },
        { id: 'c', content: { en: 'Flat surface', vi: 'Bề mặt phẳng' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Volume measures space inside!', vi: 'Thể tích đo không gian bên trong!' }
    },
    {
      id: 'g4-m5-l6-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Volume is measured in cubic units. True or false?', vi: 'Thể tích được đo bằng đơn vị khối. Đúng hay sai?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'True', vi: 'Đúng' } },
        { id: 'b', content: { en: 'False', vi: 'Sai' } },
        { id: 'c', content: { en: 'Sometimes', vi: 'Đôi khi' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'True! Volume uses cubic units!', vi: 'Đúng! Thể tích dùng đơn vị khối!' }
    },
    {
      id: 'g4-m5-l6-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A box is 2 cm × 3 cm × 4 cm. What is the volume?', vi: 'Một hộp là 2 cm × 3 cm × 4 cm. Thể tích là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '9 cm³', vi: '9 cm³' } },
        { id: 'b', content: { en: '24 cm³', vi: '24 cm³' } },
        { id: 'c', content: { en: '12 cm³', vi: '12 cm³' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Volume = 2 × 3 × 4 = 24 cm³!', vi: 'Thể tích = 2 × 3 × 4 = 24 cm³!' }
    },
    {
      id: 'g4-m5-l6-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match measurements with what they measure', vi: 'Ghép phép đo với cái chúng đo' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'meas1', content: 'Distance around' },
        { id: 'meas2', content: 'Flat space' },
        { id: 'meas3', content: '3D space' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Perimeter', vi: 'Chu vi' }, correctItemIds: ['meas1'] },
        { id: 'zone2', label: { en: 'Area', vi: 'Diện tích' }, correctItemIds: ['meas2'] },
        { id: 'zone3', label: { en: 'Volume', vi: 'Thể tích' }, correctItemIds: ['meas3'] }
      ],
      explanation: { en: 'Perfect! You know the differences!', vi: 'Hoàn hảo! Bạn biết sự khác biệt!' }
    },
    {
      id: 'g4-m5-l6-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A cube has sides of 5 cm. What is its volume?', vi: 'Một khối lập phương có cạnh 5 cm. Thể tích là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '15 cm³', vi: '15 cm³' } },
        { id: 'b', content: { en: '25 cm³', vi: '25 cm³' } },
        { id: 'c', content: { en: '125 cm³', vi: '125 cm³' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: 'Volume = 5 × 5 × 5 = 125 cm³!', vi: 'Thể tích = 5 × 5 × 5 = 125 cm³!' }
    },
    {
      id: 'g4-m5-l6-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which unit measures volume?', vi: 'Đơn vị nào đo thể tích?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Square meters (m²)', vi: 'Mét vuông (m²)' } },
        { id: 'b', content: { en: 'Cubic meters (m³)', vi: 'Mét khối (m³)' } },
        { id: 'c', content: { en: 'Meters (m)', vi: 'Mét (m)' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Cubic meters (m³) measure volume!', vi: 'Mét khối (m³) đo thể tích!' }
    },
    {
      id: 'g4-m5-l6-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A storage box is 10 cm long, 8 cm wide, and 6 cm tall. How much space inside?', vi: 'Một hộp lưu trữ dài 10 cm, rộng 8 cm và cao 6 cm. Bao nhiêu không gian bên trong?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '240 cm³', vi: '240 cm³' } },
        { id: 'b', content: { en: '480 cm³', vi: '480 cm³' } },
        { id: 'c', content: { en: '24 cm³', vi: '24 cm³' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Volume = 10 × 8 × 6 = 480 cm³!', vi: 'Thể tích = 10 × 8 × 6 = 480 cm³!' }
    },
    {
      id: 'g4-m5-l6-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match boxes with their volumes', vi: 'Ghép hộp với thể tích' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '3 × 3 × 3' },
        { id: 'left2', content: '4 × 4 × 4' },
        { id: 'left3', content: '2 × 5 × 6' },
        { id: 'left4', content: '3 × 4 × 5' }
      ],
      rightItems: [
        { id: 'right1', content: '27 cm³' },
        { id: 'right2', content: '64 cm³' },
        { id: 'right3', content: '60 cm³' },
        { id: 'right4', content: '60 cm³' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered volume!', vi: 'Xuất sắc! Bạn đã thành thạo thể tích!' }
    }
  ],
  summary: {
    title: { en: 'Amazing! 📦', vi: 'Tuyệt vời! 📦' },
    keyPoints: [
      { en: 'Volume: space inside 3D shapes', vi: 'Thể tích: không gian trong hình 3D' },
      { en: 'Formula: length × width × height', vi: 'Công thức: dài × rộng × cao' },
      { en: 'Measured in cubic units!', vi: 'Đo bằng đơn vị khối!' }
    ],
    vocabularyReview: [
      { word: 'VOLUME', translation: 'Thể tích', example: { en: 'VOLUME is 3D space', vi: 'THỂ TÍCH là không gian 3D' } },
      { word: 'CUBIC', translation: 'Khối', example: { en: 'CUBIC units', vi: 'Đơn vị KHỐI' } }
    ]
  }
};

// ============================================================================
// LESSON 7: Mid-Module Review
// ============================================================================

export const LESSON_G4_M5_L7_CPA: LessonContent = {
  lessonId: 'g4-m5-l7-cpa',
  introduction: {
    title: { en: 'Mid-Module Review', vi: 'Ôn tập giữa module' },
    content: { en: 'Let\'s review geometry!', vi: 'Hãy ôn tập hình học!' }
  },
  exercises: [
    {
      id: 'g4-m5-l7-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: An angle less than 90° is called?', vi: 'Ôn tập: Góc nhỏ hơn 90° được gọi là?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'Acute', vi: 'Nhọn' } },
        { id: 'b', content: { en: 'Right', vi: 'Vuông' } },
        { id: 'c', content: { en: 'Obtuse', vi: 'Tù' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Acute angle < 90°!', vi: 'Góc nhọn < 90°!' }
    },
    {
      id: 'g4-m5-l7-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: How many sides does a quadrilateral have?', vi: 'Ôn tập: Tứ giác có bao nhiêu cạnh?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '3', vi: '3' } },
        { id: 'b', content: { en: '4', vi: '4' } },
        { id: 'c', content: { en: '5', vi: '5' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Quadrilateral has 4 sides!', vi: 'Tứ giác có 4 cạnh!' }
    },
    {
      id: 'g4-m5-l7-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: A square has how many lines of symmetry?', vi: 'Ôn tập: Hình vuông có bao nhiêu trục đối xứng?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '2', vi: '2' } },
        { id: 'b', content: { en: '4', vi: '4' } },
        { id: 'c', content: { en: '8', vi: '8' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Square has 4 lines of symmetry!', vi: 'Hình vuông có 4 trục đối xứng!' }
    },
    {
      id: 'g4-m5-l7-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Review: Match concepts', vi: 'Ôn tập: Ghép khái niệm' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'con1', content: 'Distance around' },
        { id: 'con2', content: 'Flat space' },
        { id: 'con3', content: '3D space' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Perimeter', vi: 'Chu vi' }, correctItemIds: ['con1'] },
        { id: 'zone2', label: { en: 'Area', vi: 'Diện tích' }, correctItemIds: ['con2'] },
        { id: 'zone3', label: { en: 'Volume', vi: 'Thể tích' }, correctItemIds: ['con3'] }
      ],
      explanation: { en: 'Great review!', vi: 'Ôn tập tuyệt vời!' }
    },
    {
      id: 'g4-m5-l7-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: Perimeter of 7m × 5m rectangle?', vi: 'Ôn tập: Chu vi hình chữ nhật 7m × 5m?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '12 m', vi: '12 m' } },
        { id: 'b', content: { en: '24 m', vi: '24 m' } },
        { id: 'c', content: { en: '35 m', vi: '35 m' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Perimeter = 7+5+7+5 = 24 m!', vi: 'Chu vi = 7+5+7+5 = 24 m!' }
    },
    {
      id: 'g4-m5-l7-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: Area of 7m × 5m rectangle?', vi: 'Ôn tập: Diện tích hình chữ nhật 7m × 5m?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '12 m²', vi: '12 m²' } },
        { id: 'b', content: { en: '24 m²', vi: '24 m²' } },
        { id: 'c', content: { en: '35 m²', vi: '35 m²' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: 'Area = 7 × 5 = 35 m²!', vi: 'Diện tích = 7 × 5 = 35 m²!' }
    },
    {
      id: 'g4-m5-l7-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: Volume of 3cm × 4cm × 5cm box?', vi: 'Ôn tập: Thể tích hộp 3cm × 4cm × 5cm?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '12 cm³', vi: '12 cm³' } },
        { id: 'b', content: { en: '60 cm³', vi: '60 cm³' } },
        { id: 'c', content: { en: '24 cm³', vi: '24 cm³' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Volume = 3 × 4 × 5 = 60 cm³!', vi: 'Thể tích = 3 × 4 × 5 = 60 cm³!' }
    },
    {
      id: 'g4-m5-l7-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Review: Match all geometry concepts', vi: 'Ôn tập: Ghép tất cả khái niệm hình học' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '90° angle' },
        { id: 'left2', content: '3-sided shape' },
        { id: 'left3', content: 'Matching halves' },
        { id: 'left4', content: 'L × W × H' }
      ],
      rightItems: [
        { id: 'right1', content: 'Right angle' },
        { id: 'right2', content: 'Triangle' },
        { id: 'right3', content: 'Symmetry' },
        { id: 'right4', content: 'Volume' }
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
      { en: 'Reviewed angles and shapes', vi: 'Đã ôn góc và hình' },
      { en: 'Reviewed symmetry and transformations', vi: 'Đã ôn đối xứng và biến đổi' },
      { en: 'Reviewed perimeter, area, and volume!', vi: 'Đã ôn chu vi, diện tích và thể tích!' }
    ],
    vocabularyReview: [
      { word: 'REVIEW', translation: 'Ôn tập', example: { en: 'REVIEW all concepts', vi: 'ÔN TẬP tất cả khái niệm' } }
    ]
  }
};

// ============================================================================
// LESSON 8: Module Assessment
// ============================================================================

export const LESSON_G4_M5_L8_CPA: LessonContent = {
  lessonId: 'g4-m5-l8-cpa',
  introduction: {
    title: { en: 'Module Assessment', vi: 'Bài kiểm tra module' },
    content: { en: 'Show what you\'ve learned about geometry!', vi: 'Cho thấy những gì bạn đã học về hình học!' }
  },
  exercises: [
    {
      id: 'g4-m5-l8-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: A 120° angle is what type?', vi: 'Kiểm tra: Góc 120° là loại gì?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'Acute', vi: 'Nhọn' } },
        { id: 'b', content: { en: 'Right', vi: 'Vuông' } },
        { id: 'c', content: { en: 'Obtuse', vi: 'Tù' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: '120° > 90°, so obtuse!', vi: '120° > 90°, nên là tù!' }
    },
    {
      id: 'g4-m5-l8-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: A rectangle has how many right angles?', vi: 'Kiểm tra: Hình chữ nhật có bao nhiêu góc vuông?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '2', vi: '2' } },
        { id: 'b', content: { en: '4', vi: '4' } },
        { id: 'c', content: { en: '6', vi: '6' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Rectangle has 4 right angles!', vi: 'Hình chữ nhật có 4 góc vuông!' }
    },
    {
      id: 'g4-m5-l8-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: How many lines of symmetry does an equilateral triangle have?', vi: 'Kiểm tra: Tam giác đều có bao nhiêu trục đối xứng?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '1', vi: '1' } },
        { id: 'b', content: { en: '3', vi: '3' } },
        { id: 'c', content: { en: '6', vi: '6' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Equilateral triangle has 3 lines of symmetry!', vi: 'Tam giác đều có 3 trục đối xứng!' }
    },
    {
      id: 'g4-m5-l8-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Assessment: Match transformations', vi: 'Kiểm tra: Ghép biến đổi' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'trans1', content: 'Slide' },
        { id: 'trans2', content: 'Turn' },
        { id: 'trans3', content: 'Flip' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Translation', vi: 'Tịnh tiến' }, correctItemIds: ['trans1'] },
        { id: 'zone2', label: { en: 'Rotation', vi: 'Xoay' }, correctItemIds: ['trans2'] },
        { id: 'zone3', label: { en: 'Reflection', vi: 'Phản chiếu' }, correctItemIds: ['trans3'] }
      ],
      explanation: { en: 'Excellent work!', vi: 'Làm việc xuất sắc!' }
    },
    {
      id: 'g4-m5-l8-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: Perimeter of 9m × 6m rectangle?', vi: 'Kiểm tra: Chu vi hình chữ nhật 9m × 6m?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '15 m', vi: '15 m' } },
        { id: 'b', content: { en: '30 m', vi: '30 m' } },
        { id: 'c', content: { en: '54 m', vi: '54 m' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Perimeter = 9+6+9+6 = 30 m!', vi: 'Chu vi = 9+6+9+6 = 30 m!' }
    },
    {
      id: 'g4-m5-l8-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: Area of 9m × 6m rectangle?', vi: 'Kiểm tra: Diện tích hình chữ nhật 9m × 6m?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '15 m²', vi: '15 m²' } },
        { id: 'b', content: { en: '30 m²', vi: '30 m²' } },
        { id: 'c', content: { en: '54 m²', vi: '54 m²' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: 'Area = 9 × 6 = 54 m²!', vi: 'Diện tích = 9 × 6 = 54 m²!' }
    },
    {
      id: 'g4-m5-l8-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: A box is 4cm × 5cm × 6cm. What is the volume?', vi: 'Kiểm tra: Một hộp là 4cm × 5cm × 6cm. Thể tích là bao nhiêu?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '15 cm³', vi: '15 cm³' } },
        { id: 'b', content: { en: '120 cm³', vi: '120 cm³' } },
        { id: 'c', content: { en: '60 cm³', vi: '60 cm³' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Volume = 4 × 5 × 6 = 120 cm³!', vi: 'Thể tích = 4 × 5 × 6 = 120 cm³!' }
    },
    {
      id: 'g4-m5-l8-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Assessment: Match all geometry concepts', vi: 'Kiểm tra: Ghép tất cả khái niệm hình học' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Angle < 90°' },
        { id: 'left2', content: '4 equal sides' },
        { id: 'left3', content: 'Perimeter: 10×8 rectangle' },
        { id: 'left4', content: 'Volume: 3×3×3 cube' }
      ],
      rightItems: [
        { id: 'right1', content: 'Acute' },
        { id: 'right2', content: 'Square' },
        { id: 'right3', content: '36 units' },
        { id: 'right4', content: '27 cubic units' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Outstanding! You mastered Module 5!', vi: 'Xuất sắc! Bạn đã thành thạo Module 5!' }
    }
  ],
  summary: {
    title: { en: 'Module 5 Complete! 🏆', vi: 'Hoàn thành Module 5! 🏆' },
    keyPoints: [
      { en: 'Mastered angles and shapes', vi: 'Đã thành thạo góc và hình' },
      { en: 'Mastered symmetry and transformations', vi: 'Đã thành thạo đối xứng và biến đổi' },
      { en: 'Grade 4 Complete!', vi: 'Hoàn thành Grade 4!' }
    ],
    vocabularyReview: [
      { word: 'MASTERY', translation: 'Thành thạo', example: { en: 'Achieved MASTERY', vi: 'Đạt được THÀNH THẠO' } },
      { word: 'ASSESSMENT', translation: 'Kiểm tra', example: { en: 'Complete ASSESSMENT', vi: 'Hoàn thành KIỂM TRA' } }
    ]
  }
};

// Export all 8 lessons
export const grade4Module5CPALessons = [
  LESSON_G4_M5_L1_CPA,
  LESSON_G4_M5_L2_CPA,
  LESSON_G4_M5_L3_CPA,
  LESSON_G4_M5_L4_CPA,
  LESSON_G4_M5_L5_CPA,
  LESSON_G4_M5_L6_CPA,
  LESSON_G4_M5_L7_CPA,
  LESSON_G4_M5_L8_CPA
];
