/**
 * Grade 5 - Module 5: Coordinate Planes and Advanced Geometry
 * CPA-Aligned Lessons with Visual Models
 * 
 * Module Structure: 8 Lessons
 * - Lesson 1: Introduction to Coordinate Planes
 * - Lesson 2: Plotting Points and Ordered Pairs
 * - Lesson 3: 3D Shapes and Nets
 * - Lesson 4: Surface Area
 * - Lesson 5: Volume of Rectangular Prisms
 * - Lesson 6: Problem Solving with Geometry
 * - Lesson 7: Mid-Module Review
 * - Lesson 8: Module Assessment
 */

import { 
  LessonContent, 
  ExerciseType, 
  DifficultyLevel
} from '../../types/exercise';

// ============================================================================
// LESSON 1: Introduction to Coordinate Planes
// ============================================================================

export const LESSON_G5_M5_L1_CPA: LessonContent = {
  lessonId: 'g5-m5-l1-cpa',
  introduction: {
    title: { en: 'Introduction to Coordinate Planes', vi: 'Giới thiệu mặt phẳng tọa độ' },
    content: { en: 'Let\'s explore the coordinate plane!', vi: 'Hãy khám phá mặt phẳng tọa độ!' }
  },
  exercises: [
    {
      id: 'g5-m5-l1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at a coordinate plane. The horizontal line is called what?', vi: 'Nhìn mặt phẳng tọa độ. Đường ngang được gọi là gì?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'x-axis', vi: 'trục x' } },
        { id: 'b', content: { en: 'y-axis', vi: 'trục y' } },
        { id: 'c', content: { en: 'origin', vi: 'gốc tọa độ' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'The horizontal line is the x-axis!', vi: 'Đường ngang là trục x!' }
    },
    {
      id: 'g5-m5-l1-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'The vertical line is called what?', vi: 'Đường dọc được gọi là gì?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'x-axis', vi: 'trục x' } },
        { id: 'b', content: { en: 'y-axis', vi: 'trục y' } },
        { id: 'c', content: { en: 'coordinate', vi: 'tọa độ' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'The vertical line is the y-axis!', vi: 'Đường dọc là trục y!' }
    },
    {
      id: 'g5-m5-l1-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Where the x-axis and y-axis meet is called what?', vi: 'Nơi trục x và trục y gặp nhau được gọi là gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'The center', vi: 'Trung tâm' } },
        { id: 'b', content: { en: 'The origin (0, 0)', vi: 'Gốc tọa độ (0, 0)' } },
        { id: 'c', content: { en: 'The point', vi: 'Điểm' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'The origin is at (0, 0)!', vi: 'Gốc tọa độ ở (0, 0)!' }
    },
    {
      id: 'g5-m5-l1-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match coordinate plane terms', vi: 'Ghép thuật ngữ mặt phẳng tọa độ' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'term1', content: 'Horizontal axis' },
        { id: 'term2', content: 'Vertical axis' },
        { id: 'term3', content: 'Where axes meet' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'x-axis', vi: 'trục x' }, correctItemIds: ['term1'] },
        { id: 'zone2', label: { en: 'y-axis', vi: 'trục y' }, correctItemIds: ['term2'] },
        { id: 'zone3', label: { en: 'origin', vi: 'gốc tọa độ' }, correctItemIds: ['term3'] }
      ],
      explanation: { en: 'Perfect! You know the coordinate plane!', vi: 'Hoàn hảo! Bạn biết mặt phẳng tọa độ!' }
    },
    {
      id: 'g5-m5-l1-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'In an ordered pair (x, y), which number comes first?', vi: 'Trong cặp có thứ tự (x, y), số nào đến trước?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'The x-coordinate', vi: 'Tọa độ x' } },
        { id: 'b', content: { en: 'The y-coordinate', vi: 'Tọa độ y' } },
        { id: 'c', content: { en: 'Either one', vi: 'Cái nào cũng được' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'The x-coordinate always comes first!', vi: 'Tọa độ x luôn đến trước!' }
    },
    {
      id: 'g5-m5-l1-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'The ordered pair (3, 5) means move how many units right and up?', vi: 'Cặp có thứ tự (3, 5) nghĩa là di chuyển bao nhiêu đơn vị sang phải và lên?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '3 right, 5 up', vi: '3 phải, 5 lên' } },
        { id: 'b', content: { en: '5 right, 3 up', vi: '5 phải, 3 lên' } },
        { id: 'c', content: { en: '3 up, 5 right', vi: '3 lên, 5 phải' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '(3, 5) means 3 right, 5 up!', vi: '(3, 5) nghĩa là 3 phải, 5 lên!' }
    },
    {
      id: 'g5-m5-l1-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A treasure map shows a point at (4, 6). Starting from origin, how do you get there?', vi: 'Bản đồ kho báu hiển thị điểm ở (4, 6). Bắt đầu từ gốc tọa độ, làm thế nào để đến đó?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: 'Move 4 right, then 6 up', vi: 'Di chuyển 4 phải, rồi 6 lên' } },
        { id: 'b', content: { en: 'Move 6 right, then 4 up', vi: 'Di chuyển 6 phải, rồi 4 lên' } },
        { id: 'c', content: { en: 'Move 4 up, then 6 right', vi: 'Di chuyển 4 lên, rồi 6 phải' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Move 4 right (x), then 6 up (y)!', vi: 'Di chuyển 4 phải (x), rồi 6 lên (y)!' }
    },
    {
      id: 'g5-m5-l1-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match coordinate terms with definitions', vi: 'Ghép thuật ngữ tọa độ với định nghĩa' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Ordered pair' },
        { id: 'left2', content: 'x-coordinate' },
        { id: 'left3', content: 'y-coordinate' },
        { id: 'left4', content: 'Quadrant' }
      ],
      rightItems: [
        { id: 'right1', content: '(x, y) location' },
        { id: 'right2', content: 'Horizontal position' },
        { id: 'right3', content: 'Vertical position' },
        { id: 'right4', content: 'Section of plane' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You understand coordinates!', vi: 'Xuất sắc! Bạn hiểu tọa độ!' }
    }
  ],
  summary: {
    title: { en: 'Great Start! 📍', vi: 'Khởi đầu tuyệt vời! 📍' },
    keyPoints: [
      { en: 'x-axis is horizontal', vi: 'trục x là ngang' },
      { en: 'y-axis is vertical', vi: 'trục y là dọc' },
      { en: 'Origin is (0, 0)!', vi: 'Gốc tọa độ là (0, 0)!' }
    ],
    vocabularyReview: [
      { word: 'COORDINATE PLANE', translation: 'Mặt phẳng tọa độ', example: { en: 'Plot on COORDINATE PLANE', vi: 'Vẽ trên MẶT PHẲNG TỌA ĐỘ' } },
      { word: 'ORDERED PAIR', translation: 'Cặp có thứ tự', example: { en: 'ORDERED PAIR (x, y)', vi: 'CẶP CÓ THỨ TỰ (x, y)' } },
      { word: 'ORIGIN', translation: 'Gốc tọa độ', example: { en: 'ORIGIN at (0, 0)', vi: 'GỐC TỌA ĐỘ ở (0, 0)' } }
    ]
  }
};

// ============================================================================
// LESSON 2: Plotting Points and Ordered Pairs
// ============================================================================

export const LESSON_G5_M5_L2_CPA: LessonContent = {
  lessonId: 'g5-m5-l2-cpa',
  introduction: {
    title: { en: 'Plotting Points and Ordered Pairs', vi: 'Vẽ điểm và cặp có thứ tự' },
    content: { en: 'Let\'s plot points!', vi: 'Hãy vẽ điểm!' }
  },
  exercises: [
    {
      id: 'g5-m5-l2-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at point A at (2, 3). What is the x-coordinate?', vi: 'Nhìn điểm A ở (2, 3). Tọa độ x là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '2', vi: '2' } },
        { id: 'b', content: { en: '3', vi: '3' } },
        { id: 'c', content: { en: '5', vi: '5' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'The x-coordinate is 2!', vi: 'Tọa độ x là 2!' }
    },
    {
      id: 'g5-m5-l2-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Point B is at (5, 1). What is the y-coordinate?', vi: 'Điểm B ở (5, 1). Tọa độ y là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '5', vi: '5' } },
        { id: 'b', content: { en: '1', vi: '1' } },
        { id: 'c', content: { en: '6', vi: '6' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'The y-coordinate is 1!', vi: 'Tọa độ y là 1!' }
    },
    {
      id: 'g5-m5-l2-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'To plot (4, 7), start at origin. Where do you move?', vi: 'Để vẽ (4, 7), bắt đầu từ gốc tọa độ. Bạn di chuyển đâu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '4 right, 7 up', vi: '4 phải, 7 lên' } },
        { id: 'b', content: { en: '7 right, 4 up', vi: '7 phải, 4 lên' } },
        { id: 'c', content: { en: '4 up, 7 right', vi: '4 lên, 7 phải' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Move 4 right, then 7 up!', vi: 'Di chuyển 4 phải, rồi 7 lên!' }
    },
    {
      id: 'g5-m5-l2-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match points with their coordinates', vi: 'Ghép điểm với tọa độ' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'coord1', content: '(3, 5)' },
        { id: 'coord2', content: '(6, 2)' },
        { id: 'coord3', content: '(1, 8)' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Point A: 3 right, 5 up', vi: 'Điểm A: 3 phải, 5 lên' }, correctItemIds: ['coord1'] },
        { id: 'zone2', label: { en: 'Point B: 6 right, 2 up', vi: 'Điểm B: 6 phải, 2 lên' }, correctItemIds: ['coord2'] },
        { id: 'zone3', label: { en: 'Point C: 1 right, 8 up', vi: 'Điểm C: 1 phải, 8 lên' }, correctItemIds: ['coord3'] }
      ],
      explanation: { en: 'Perfect plotting!', vi: 'Vẽ hoàn hảo!' }
    },
    {
      id: 'g5-m5-l2-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which point is closest to the origin: (1, 1), (5, 5), or (3, 3)?', vi: 'Điểm nào gần gốc tọa độ nhất: (1, 1), (5, 5), hay (3, 3)?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '(1, 1)', vi: '(1, 1)' } },
        { id: 'b', content: { en: '(5, 5)', vi: '(5, 5)' } },
        { id: 'c', content: { en: '(3, 3)', vi: '(3, 3)' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '(1, 1) is closest to (0, 0)!', vi: '(1, 1) gần (0, 0) nhất!' }
    },
    {
      id: 'g5-m5-l2-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Points (2, 4) and (2, 8) are on the same vertical line. True or false?', vi: 'Điểm (2, 4) và (2, 8) nằm trên cùng đường thẳng đứng. Đúng hay sai?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'True (same x-coordinate)', vi: 'Đúng (cùng tọa độ x)' } },
        { id: 'b', content: { en: 'False', vi: 'Sai' } },
        { id: 'c', content: { en: 'Cannot tell', vi: 'Không thể biết' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'True! Same x-coordinate = vertical line!', vi: 'Đúng! Cùng tọa độ x = đường thẳng đứng!' }
    },
    {
      id: 'g5-m5-l2-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A robot starts at (0, 0), moves 5 right and 3 up. What are its coordinates?', vi: 'Một robot bắt đầu ở (0, 0), di chuyển 5 phải và 3 lên. Tọa độ của nó là gì?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '(5, 3)', vi: '(5, 3)' } },
        { id: 'b', content: { en: '(3, 5)', vi: '(3, 5)' } },
        { id: 'c', content: { en: '(8, 0)', vi: '(8, 0)' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '5 right, 3 up = (5, 3)!', vi: '5 phải, 3 lên = (5, 3)!' }
    },
    {
      id: 'g5-m5-l2-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match descriptions with coordinates', vi: 'Ghép mô tả với tọa độ' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'On x-axis' },
        { id: 'left2', content: 'On y-axis' },
        { id: 'left3', content: 'At origin' },
        { id: 'left4', content: 'In first quadrant' }
      ],
      rightItems: [
        { id: 'right1', content: '(5, 0)' },
        { id: 'right2', content: '(0, 7)' },
        { id: 'right3', content: '(0, 0)' },
        { id: 'right4', content: '(3, 4)' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You can plot any point!', vi: 'Xuất sắc! Bạn có thể vẽ bất kỳ điểm nào!' }
    }
  ],
  summary: {
    title: { en: 'Well Done! 🎯', vi: 'Làm tốt lắm! 🎯' },
    keyPoints: [
      { en: 'Plot (x, y): x right, y up', vi: 'Vẽ (x, y): x phải, y lên' },
      { en: 'Same x = vertical line', vi: 'Cùng x = đường thẳng đứng' },
      { en: 'Same y = horizontal line!', vi: 'Cùng y = đường ngang!' }
    ],
    vocabularyReview: [
      { word: 'PLOT', translation: 'Vẽ điểm', example: { en: 'PLOT a point', vi: 'VẼ một điểm' } },
      { word: 'X-COORDINATE', translation: 'Tọa độ x', example: { en: 'X-COORDINATE is horizontal', vi: 'TỌA ĐỘ X là ngang' } },
      { word: 'Y-COORDINATE', translation: 'Tọa độ y', example: { en: 'Y-COORDINATE is vertical', vi: 'TỌA ĐỘ Y là dọc' } }
    ]
  }
};

// ============================================================================
// LESSON 3: 3D Shapes and Nets
// ============================================================================

export const LESSON_G5_M5_L3_CPA: LessonContent = {
  lessonId: 'g5-m5-l3-cpa',
  introduction: {
    title: { en: '3D Shapes and Nets', vi: 'Hình khối 3D và lưới' },
    content: { en: 'Let\'s explore 3D shapes!', vi: 'Hãy khám phá hình khối 3D!' }
  },
  exercises: [
    {
      id: 'g5-m5-l3-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at a cube. How many faces does it have?', vi: 'Nhìn hình lập phương. Nó có bao nhiêu mặt?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '4 faces', vi: '4 mặt' } },
        { id: 'b', content: { en: '6 faces', vi: '6 mặt' } },
        { id: 'c', content: { en: '8 faces', vi: '8 mặt' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'A cube has 6 faces!', vi: 'Hình lập phương có 6 mặt!' }
    },
    {
      id: 'g5-m5-l3-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A rectangular prism has how many edges?', vi: 'Hình hộp chữ nhật có bao nhiêu cạnh?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '8 edges', vi: '8 cạnh' } },
        { id: 'b', content: { en: '10 edges', vi: '10 cạnh' } },
        { id: 'c', content: { en: '12 edges', vi: '12 cạnh' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: 'A rectangular prism has 12 edges!', vi: 'Hình hộp chữ nhật có 12 cạnh!' }
    },
    {
      id: 'g5-m5-l3-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A net is a flat pattern that folds into a 3D shape. True or false?', vi: 'Lưới là mẫu phẳng gấp thành hình khối 3D. Đúng hay sai?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'True', vi: 'Đúng' } },
        { id: 'b', content: { en: 'False', vi: 'Sai' } },
        { id: 'c', content: { en: 'Sometimes', vi: 'Đôi khi' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'True! A net folds into a 3D shape!', vi: 'Đúng! Lưới gấp thành hình khối 3D!' }
    },
    {
      id: 'g5-m5-l3-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match 3D shapes with their properties', vi: 'Ghép hình khối 3D với tính chất' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'prop1', content: '6 square faces' },
        { id: 'prop2', content: '2 circular bases' },
        { id: 'prop3', content: '1 circular base, 1 vertex' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Cube', vi: 'Hình lập phương' }, correctItemIds: ['prop1'] },
        { id: 'zone2', label: { en: 'Cylinder', vi: 'Hình trụ' }, correctItemIds: ['prop2'] },
        { id: 'zone3', label: { en: 'Cone', vi: 'Hình nón' }, correctItemIds: ['prop3'] }
      ],
      explanation: { en: 'Perfect! You know 3D shapes!', vi: 'Hoàn hảo! Bạn biết hình khối 3D!' }
    },
    {
      id: 'g5-m5-l3-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'How many vertices does a cube have?', vi: 'Hình lập phương có bao nhiêu đỉnh?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '6 vertices', vi: '6 đỉnh' } },
        { id: 'b', content: { en: '8 vertices', vi: '8 đỉnh' } },
        { id: 'c', content: { en: '12 vertices', vi: '12 đỉnh' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'A cube has 8 vertices (corners)!', vi: 'Hình lập phương có 8 đỉnh (góc)!' }
    },
    {
      id: 'g5-m5-l3-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A net of a cube has how many squares?', vi: 'Lưới của hình lập phương có bao nhiêu hình vuông?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '4 squares', vi: '4 hình vuông' } },
        { id: 'b', content: { en: '6 squares', vi: '6 hình vuông' } },
        { id: 'c', content: { en: '8 squares', vi: '8 hình vuông' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'A cube net has 6 squares (one for each face)!', vi: 'Lưới hình lập phương có 6 hình vuông (một cho mỗi mặt)!' }
    },
    {
      id: 'g5-m5-l3-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A box is 5 cm long, 3 cm wide, and 2 cm tall. What 3D shape is it?', vi: 'Một hộp dài 5 cm, rộng 3 cm và cao 2 cm. Đó là hình khối 3D gì?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: 'Cube', vi: 'Hình lập phương' } },
        { id: 'b', content: { en: 'Rectangular prism', vi: 'Hình hộp chữ nhật' } },
        { id: 'c', content: { en: 'Cylinder', vi: 'Hình trụ' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Different dimensions = rectangular prism!', vi: 'Kích thước khác nhau = hình hộp chữ nhật!' }
    },
    {
      id: 'g5-m5-l3-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match 3D shape terms with definitions', vi: 'Ghép thuật ngữ hình khối 3D với định nghĩa' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Face' },
        { id: 'left2', content: 'Edge' },
        { id: 'left3', content: 'Vertex' },
        { id: 'left4', content: 'Net' }
      ],
      rightItems: [
        { id: 'right1', content: 'Flat surface' },
        { id: 'right2', content: 'Line where faces meet' },
        { id: 'right3', content: 'Corner point' },
        { id: 'right4', content: 'Flat pattern' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You understand 3D shapes!', vi: 'Xuất sắc! Bạn hiểu hình khối 3D!' }
    }
  ],
  summary: {
    title: { en: 'Outstanding! 📦', vi: 'Xuất sắc! 📦' },
    keyPoints: [
      { en: 'Cube: 6 faces, 12 edges, 8 vertices', vi: 'Hình lập phương: 6 mặt, 12 cạnh, 8 đỉnh' },
      { en: 'Net folds into 3D shape', vi: 'Lưới gấp thành hình khối 3D' },
      { en: 'Count faces, edges, vertices!', vi: 'Đếm mặt, cạnh, đỉnh!' }
    ],
    vocabularyReview: [
      { word: 'FACE', translation: 'Mặt', example: { en: 'Flat FACE of shape', vi: 'MẶT phẳng của hình' } },
      { word: 'EDGE', translation: 'Cạnh', example: { en: 'EDGE where faces meet', vi: 'CẠNH nơi các mặt gặp nhau' } },
      { word: 'NET', translation: 'Lưới', example: { en: 'NET folds into shape', vi: 'LƯỚI gấp thành hình' } }
    ]
  }
};

// ============================================================================
// LESSON 4: Surface Area
// ============================================================================

export const LESSON_G5_M5_L4_CPA: LessonContent = {
  lessonId: 'g5-m5-l4-cpa',
  introduction: {
    title: { en: 'Surface Area', vi: 'Diện tích bề mặt' },
    content: { en: 'Let\'s calculate surface area!', vi: 'Hãy tính diện tích bề mặt!' }
  },
  exercises: [
    {
      id: 'g5-m5-l4-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at a cube with side 3 cm. What is the area of one face?', vi: 'Nhìn hình lập phương cạnh 3 cm. Diện tích một mặt là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '6 cm²', vi: '6 cm²' } },
        { id: 'b', content: { en: '9 cm²', vi: '9 cm²' } },
        { id: 'c', content: { en: '12 cm²', vi: '12 cm²' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'One face: 3 × 3 = 9 cm²!', vi: 'Một mặt: 3 × 3 = 9 cm²!' }
    },
    {
      id: 'g5-m5-l4-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A cube has 6 faces. If each face is 9 cm², what is the total surface area?', vi: 'Hình lập phương có 6 mặt. Nếu mỗi mặt là 9 cm², tổng diện tích bề mặt là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '45 cm²', vi: '45 cm²' } },
        { id: 'b', content: { en: '54 cm²', vi: '54 cm²' } },
        { id: 'c', content: { en: '63 cm²', vi: '63 cm²' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '6 × 9 = 54 cm²!', vi: '6 × 9 = 54 cm²!' }
    },
    {
      id: 'g5-m5-l4-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate surface area of a cube with side 4 cm', vi: 'Tính diện tích bề mặt hình lập phương cạnh 4 cm' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '64 cm²', vi: '64 cm²' } },
        { id: 'b', content: { en: '96 cm²', vi: '96 cm²' } },
        { id: 'c', content: { en: '80 cm²', vi: '80 cm²' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'One face: 4 × 4 = 16, Total: 6 × 16 = 96 cm²!', vi: 'Một mặt: 4 × 4 = 16, Tổng: 6 × 16 = 96 cm²!' }
    },
    {
      id: 'g5-m5-l4-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match rectangular prism dimensions with surface areas', vi: 'Ghép kích thước hình hộp với diện tích bề mặt' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'sa1', content: '52 cm²' },
        { id: 'sa2', content: '94 cm²' },
        { id: 'sa3', content: '62 cm²' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '2×3×4 cm', vi: '2×3×4 cm' }, correctItemIds: ['sa1'] },
        { id: 'zone2', label: { en: '3×5×4 cm', vi: '3×5×4 cm' }, correctItemIds: ['sa2'] },
        { id: 'zone3', label: { en: '2×3×5 cm', vi: '2×3×5 cm' }, correctItemIds: ['sa3'] }
      ],
      explanation: { en: 'Perfect! You can calculate surface area!', vi: 'Hoàn hảo! Bạn có thể tính diện tích bề mặt!' }
    },
    {
      id: 'g5-m5-l4-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A box is 5 cm long, 3 cm wide, 2 cm tall. What is the surface area?', vi: 'Một hộp dài 5 cm, rộng 3 cm, cao 2 cm. Diện tích bề mặt là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '62 cm²', vi: '62 cm²' } },
        { id: 'b', content: { en: '52 cm²', vi: '52 cm²' } },
        { id: 'c', content: { en: '72 cm²', vi: '72 cm²' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '2(5×3) + 2(5×2) + 2(3×2) = 30 + 20 + 12 = 62 cm²!', vi: '2(5×3) + 2(5×2) + 2(3×2) = 30 + 20 + 12 = 62 cm²!' }
    },
    {
      id: 'g5-m5-l4-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Surface area formula for rectangular prism: 2(lw + lh + wh). True or false?', vi: 'Công thức diện tích bề mặt hình hộp: 2(lw + lh + wh). Đúng hay sai?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'True', vi: 'Đúng' } },
        { id: 'b', content: { en: 'False', vi: 'Sai' } },
        { id: 'c', content: { en: 'Sometimes', vi: 'Đôi khi' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'True! This is the surface area formula!', vi: 'Đúng! Đây là công thức diện tích bề mặt!' }
    },
    {
      id: 'g5-m5-l4-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A gift box is 10 cm × 8 cm × 6 cm. How much wrapping paper is needed?', vi: 'Một hộp quà 10 cm × 8 cm × 6 cm. Cần bao nhiêu giấy gói?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '376 cm²', vi: '376 cm²' } },
        { id: 'b', content: { en: '480 cm²', vi: '480 cm²' } },
        { id: 'c', content: { en: '296 cm²', vi: '296 cm²' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '2(10×8) + 2(10×6) + 2(8×6) = 160 + 120 + 96 = 376 cm²!', vi: '2(10×8) + 2(10×6) + 2(8×6) = 160 + 120 + 96 = 376 cm²!' }
    },
    {
      id: 'g5-m5-l4-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match shapes with surface area concepts', vi: 'Ghép hình với khái niệm diện tích bề mặt' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Cube' },
        { id: 'left2', content: 'Rectangular prism' },
        { id: 'left3', content: 'Net' },
        { id: 'left4', content: 'Face' }
      ],
      rightItems: [
        { id: 'right1', content: '6 equal square faces' },
        { id: 'right2', content: '6 rectangular faces' },
        { id: 'right3', content: 'Shows all faces flat' },
        { id: 'right4', content: 'One flat surface' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered surface area!', vi: 'Xuất sắc! Bạn đã thành thạo diện tích bề mặt!' }
    }
  ],
  summary: {
    title: { en: 'Great Work! 📐', vi: 'Làm việc tuyệt vời! 📐' },
    keyPoints: [
      { en: 'Surface area = sum of all faces', vi: 'Diện tích bề mặt = tổng tất cả mặt' },
      { en: 'Cube: 6 × (side × side)', vi: 'Hình lập phương: 6 × (cạnh × cạnh)' },
      { en: 'Use formula: 2(lw + lh + wh)!', vi: 'Dùng công thức: 2(lw + lh + wh)!' }
    ],
    vocabularyReview: [
      { word: 'SURFACE AREA', translation: 'Diện tích bề mặt', example: { en: 'Calculate SURFACE AREA', vi: 'Tính DIỆN TÍCH BỀ MẶT' } },
      { word: 'PRISM', translation: 'Hình lăng trụ', example: { en: 'Rectangular PRISM', vi: 'Hình lăng trụ chữ nhật' } }
    ]
  }
};

// ============================================================================
// LESSON 5: Volume of Rectangular Prisms
// ============================================================================

export const LESSON_G5_M5_L5_CPA: LessonContent = {
  lessonId: 'g5-m5-l5-cpa',
  introduction: {
    title: { en: 'Volume of Rectangular Prisms', vi: 'Thể tích hình hộp chữ nhật' },
    content: { en: 'Let\'s calculate volume!', vi: 'Hãy tính thể tích!' }
  },
  exercises: [
    {
      id: 'g5-m5-l5-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at a box 2 cm × 3 cm × 4 cm. How many unit cubes fit in the bottom layer?', vi: 'Nhìn hộp 2 cm × 3 cm × 4 cm. Bao nhiêu khối đơn vị vừa lớp dưới?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '6 cubes', vi: '6 khối' } },
        { id: 'b', content: { en: '8 cubes', vi: '8 khối' } },
        { id: 'c', content: { en: '12 cubes', vi: '12 khối' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Bottom layer: 2 × 3 = 6 cubes!', vi: 'Lớp dưới: 2 × 3 = 6 khối!' }
    },
    {
      id: 'g5-m5-l5-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'If the box is 4 cm tall, how many layers of cubes?', vi: 'Nếu hộp cao 4 cm, có bao nhiêu lớp khối?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '3 layers', vi: '3 lớp' } },
        { id: 'b', content: { en: '4 layers', vi: '4 lớp' } },
        { id: 'c', content: { en: '6 layers', vi: '6 lớp' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '4 cm tall = 4 layers!', vi: '4 cm cao = 4 lớp!' }
    },
    {
      id: 'g5-m5-l5-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Calculate volume: 2 cm × 3 cm × 4 cm', vi: 'Tính thể tích: 2 cm × 3 cm × 4 cm' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '24 cm³', vi: '24 cm³' } },
        { id: 'b', content: { en: '20 cm³', vi: '20 cm³' } },
        { id: 'c', content: { en: '18 cm³', vi: '18 cm³' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Volume = 2 × 3 × 4 = 24 cm³!', vi: 'Thể tích = 2 × 3 × 4 = 24 cm³!' }
    },
    {
      id: 'g5-m5-l5-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match dimensions with volumes', vi: 'Ghép kích thước với thể tích' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'vol1', content: '60 cm³' },
        { id: 'vol2', content: '120 cm³' },
        { id: 'vol3', content: '80 cm³' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '3 × 4 × 5 cm', vi: '3 × 4 × 5 cm' }, correctItemIds: ['vol1'] },
        { id: 'zone2', label: { en: '4 × 5 × 6 cm', vi: '4 × 5 × 6 cm' }, correctItemIds: ['vol2'] },
        { id: 'zone3', label: { en: '4 × 4 × 5 cm', vi: '4 × 4 × 5 cm' }, correctItemIds: ['vol3'] }
      ],
      explanation: { en: 'Perfect! You can calculate volume!', vi: 'Hoàn hảo! Bạn có thể tính thể tích!' }
    },
    {
      id: 'g5-m5-l5-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A cube has side 5 cm. What is its volume?', vi: 'Hình lập phương cạnh 5 cm. Thể tích là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '75 cm³', vi: '75 cm³' } },
        { id: 'b', content: { en: '125 cm³', vi: '125 cm³' } },
        { id: 'c', content: { en: '100 cm³', vi: '100 cm³' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Volume = 5 × 5 × 5 = 125 cm³!', vi: 'Thể tích = 5 × 5 × 5 = 125 cm³!' }
    },
    {
      id: 'g5-m5-l5-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Volume formula: V = length × width × height. True or false?', vi: 'Công thức thể tích: V = dài × rộng × cao. Đúng hay sai?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'True', vi: 'Đúng' } },
        { id: 'b', content: { en: 'False', vi: 'Sai' } },
        { id: 'c', content: { en: 'Sometimes', vi: 'Đôi khi' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'True! V = l × w × h!', vi: 'Đúng! V = l × w × h!' }
    },
    {
      id: 'g5-m5-l5-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A fish tank is 50 cm long, 30 cm wide, 40 cm tall. What is the volume?', vi: 'Bể cá dài 50 cm, rộng 30 cm, cao 40 cm. Thể tích là bao nhiêu?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '60,000 cm³', vi: '60.000 cm³' } },
        { id: 'b', content: { en: '50,000 cm³', vi: '50.000 cm³' } },
        { id: 'c', content: { en: '40,000 cm³', vi: '40.000 cm³' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Volume = 50 × 30 × 40 = 60,000 cm³!', vi: 'Thể tích = 50 × 30 × 40 = 60.000 cm³!' }
    },
    {
      id: 'g5-m5-l5-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match volume concepts', vi: 'Ghép khái niệm thể tích' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Volume' },
        { id: 'left2', content: 'Cubic units' },
        { id: 'left3', content: 'Capacity' },
        { id: 'left4', content: 'Unit cube' }
      ],
      rightItems: [
        { id: 'right1', content: 'Space inside 3D shape' },
        { id: 'right2', content: 'cm³, m³' },
        { id: 'right3', content: 'How much it holds' },
        { id: 'right4', content: '1 × 1 × 1 cube' }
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
    title: { en: 'Well Done! 📦', vi: 'Làm tốt lắm! 📦' },
    keyPoints: [
      { en: 'Volume = l × w × h', vi: 'Thể tích = l × w × h' },
      { en: 'Measured in cubic units', vi: 'Đo bằng đơn vị khối' },
      { en: 'Count unit cubes!', vi: 'Đếm khối đơn vị!' }
    ],
    vocabularyReview: [
      { word: 'VOLUME', translation: 'Thể tích', example: { en: 'Calculate VOLUME', vi: 'Tính THỂ TÍCH' } },
      { word: 'CUBIC UNITS', translation: 'Đơn vị khối', example: { en: 'Measure in CUBIC UNITS', vi: 'Đo bằng ĐƠN VỊ KHỐI' } },
      { word: 'CAPACITY', translation: 'Dung tích', example: { en: 'CAPACITY of container', vi: 'DUNG TÍCH của thùng chứa' } }
    ]
  }
};

// ============================================================================
// LESSON 6: Problem Solving with Geometry
// ============================================================================

export const LESSON_G5_M5_L6_CPA: LessonContent = {
  lessonId: 'g5-m5-l6-cpa',
  introduction: {
    title: { en: 'Problem Solving with Geometry', vi: 'Giải toán với hình học' },
    content: { en: 'Let\'s solve geometry problems!', vi: 'Hãy giải bài toán hình học!' }
  },
  exercises: [
    {
      id: 'g5-m5-l6-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at a garden plot at coordinates (2, 3), (6, 3), (6, 7), (2, 7). What shape is it?', vi: 'Nhìn mảnh vườn ở tọa độ (2, 3), (6, 3), (6, 7), (2, 7). Đó là hình gì?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'Rectangle', vi: 'Hình chữ nhật' } },
        { id: 'b', content: { en: 'Triangle', vi: 'Hình tam giác' } },
        { id: 'c', content: { en: 'Circle', vi: 'Hình tròn' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Four corners make a rectangle!', vi: 'Bốn góc tạo hình chữ nhật!' }
    },
    {
      id: 'g5-m5-l6-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'The garden is 4 units wide and 4 units tall. What is its area?', vi: 'Vườn rộng 4 đơn vị và cao 4 đơn vị. Diện tích là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '8 square units', vi: '8 đơn vị vuông' } },
        { id: 'b', content: { en: '16 square units', vi: '16 đơn vị vuông' } },
        { id: 'c', content: { en: '12 square units', vi: '12 đơn vị vuông' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Area = 4 × 4 = 16 square units!', vi: 'Diện tích = 4 × 4 = 16 đơn vị vuông!' }
    },
    {
      id: 'g5-m5-l6-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A storage box is 8 cm × 6 cm × 5 cm. What is its volume?', vi: 'Hộp đựng đồ 8 cm × 6 cm × 5 cm. Thể tích là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '240 cm³', vi: '240 cm³' } },
        { id: 'b', content: { en: '200 cm³', vi: '200 cm³' } },
        { id: 'c', content: { en: '280 cm³', vi: '280 cm³' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Volume = 8 × 6 × 5 = 240 cm³!', vi: 'Thể tích = 8 × 6 × 5 = 240 cm³!' }
    },
    {
      id: 'g5-m5-l6-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match real-world problems with geometry concepts', vi: 'Ghép bài toán thực tế với khái niệm hình học' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'concept1', content: 'Volume' },
        { id: 'concept2', content: 'Surface area' },
        { id: 'concept3', content: 'Coordinates' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'How much water fits', vi: 'Bao nhiêu nước vừa' }, correctItemIds: ['concept1'] },
        { id: 'zone2', label: { en: 'How much paint needed', vi: 'Cần bao nhiêu sơn' }, correctItemIds: ['concept2'] },
        { id: 'zone3', label: { en: 'Location on map', vi: 'Vị trí trên bản đồ' }, correctItemIds: ['concept3'] }
      ],
      explanation: { en: 'Perfect! You know when to use each!', vi: 'Hoàn hảo! Bạn biết khi nào dùng mỗi cái!' }
    },
    {
      id: 'g5-m5-l6-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A swimming pool is 25 m long, 10 m wide, 2 m deep. What is the volume?', vi: 'Bể bơi dài 25 m, rộng 10 m, sâu 2 m. Thể tích là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '500 m³', vi: '500 m³' } },
        { id: 'b', content: { en: '450 m³', vi: '450 m³' } },
        { id: 'c', content: { en: '550 m³', vi: '550 m³' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Volume = 25 × 10 × 2 = 500 m³!', vi: 'Thể tích = 25 × 10 × 2 = 500 m³!' }
    },
    {
      id: 'g5-m5-l6-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A cube-shaped box has volume 64 cm³. What is the length of one side?', vi: 'Hộp hình lập phương có thể tích 64 cm³. Độ dài một cạnh là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '4 cm', vi: '4 cm' } },
        { id: 'b', content: { en: '8 cm', vi: '8 cm' } },
        { id: 'c', content: { en: '6 cm', vi: '6 cm' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '4 × 4 × 4 = 64, so side = 4 cm!', vi: '4 × 4 × 4 = 64, nên cạnh = 4 cm!' }
    },
    {
      id: 'g5-m5-l6-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A treasure is at (8, 5). You are at (3, 2). How many units right and up to reach it?', vi: 'Kho báu ở (8, 5). Bạn ở (3, 2). Bao nhiêu đơn vị phải và lên để đến đó?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '5 right, 3 up', vi: '5 phải, 3 lên' } },
        { id: 'b', content: { en: '3 right, 5 up', vi: '3 phải, 5 lên' } },
        { id: 'c', content: { en: '8 right, 5 up', vi: '8 phải, 5 lên' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '8 - 3 = 5 right, 5 - 2 = 3 up!', vi: '8 - 3 = 5 phải, 5 - 2 = 3 lên!' }
    },
    {
      id: 'g5-m5-l6-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match geometry applications', vi: 'Ghép ứng dụng hình học' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Building a box' },
        { id: 'left2', content: 'Painting a room' },
        { id: 'left3', content: 'Filling a tank' },
        { id: 'left4', content: 'Finding a location' }
      ],
      rightItems: [
        { id: 'right1', content: 'Use volume' },
        { id: 'right2', content: 'Use surface area' },
        { id: 'right3', content: 'Use volume' },
        { id: 'right4', content: 'Use coordinates' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You can apply geometry!', vi: 'Xuất sắc! Bạn có thể áp dụng hình học!' }
    }
  ],
  summary: {
    title: { en: 'Outstanding! 🎯', vi: 'Xuất sắc! 🎯' },
    keyPoints: [
      { en: 'Use coordinates for location', vi: 'Dùng tọa độ cho vị trí' },
      { en: 'Use volume for capacity', vi: 'Dùng thể tích cho dung tích' },
      { en: 'Use surface area for covering!', vi: 'Dùng diện tích bề mặt để phủ!' }
    ],
    vocabularyReview: [
      { word: 'APPLICATION', translation: 'Ứng dụng', example: { en: 'Real-world APPLICATION', vi: 'ỨNG DỤNG thực tế' } },
      { word: 'PROBLEM SOLVING', translation: 'Giải quyết vấn đề', example: { en: 'PROBLEM SOLVING skills', vi: 'Kỹ năng GIẢI QUYẾT VẤN ĐỀ' } }
    ]
  }
};

// ============================================================================
// LESSON 7: Mid-Module Review
// ============================================================================

export const LESSON_G5_M5_L7_CPA: LessonContent = {
  lessonId: 'g5-m5-l7-cpa',
  introduction: {
    title: { en: 'Mid-Module Review', vi: 'Ôn tập giữa module' },
    content: { en: 'Let\'s review what we learned!', vi: 'Hãy ôn tập những gì đã học!' }
  },
  exercises: [
    {
      id: 'g5-m5-l7-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: The origin is at which coordinates?', vi: 'Ôn tập: Gốc tọa độ ở tọa độ nào?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '(0, 0)', vi: '(0, 0)' } },
        { id: 'b', content: { en: '(1, 1)', vi: '(1, 1)' } },
        { id: 'c', content: { en: '(0, 1)', vi: '(0, 1)' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Origin is always (0, 0)!', vi: 'Gốc tọa độ luôn là (0, 0)!' }
    },
    {
      id: 'g5-m5-l7-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: A cube has how many faces?', vi: 'Ôn tập: Hình lập phương có bao nhiêu mặt?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '4 faces', vi: '4 mặt' } },
        { id: 'b', content: { en: '6 faces', vi: '6 mặt' } },
        { id: 'c', content: { en: '8 faces', vi: '8 mặt' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'A cube has 6 faces!', vi: 'Hình lập phương có 6 mặt!' }
    },
    {
      id: 'g5-m5-l7-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: Plot point (5, 3). Move how many units?', vi: 'Ôn tập: Vẽ điểm (5, 3). Di chuyển bao nhiêu đơn vị?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '5 right, 3 up', vi: '5 phải, 3 lên' } },
        { id: 'b', content: { en: '3 right, 5 up', vi: '3 phải, 5 lên' } },
        { id: 'c', content: { en: '5 up, 3 right', vi: '5 lên, 3 phải' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'x first (5 right), then y (3 up)!', vi: 'x trước (5 phải), rồi y (3 lên)!' }
    },
    {
      id: 'g5-m5-l7-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Review: Match formulas', vi: 'Ôn tập: Ghép công thức' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'formula1', content: 'l × w × h' },
        { id: 'formula2', content: '2(lw + lh + wh)' },
        { id: 'formula3', content: 's × s × s' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Volume of prism', vi: 'Thể tích hình hộp' }, correctItemIds: ['formula1'] },
        { id: 'zone2', label: { en: 'Surface area', vi: 'Diện tích bề mặt' }, correctItemIds: ['formula2'] },
        { id: 'zone3', label: { en: 'Volume of cube', vi: 'Thể tích hình lập phương' }, correctItemIds: ['formula3'] }
      ],
      explanation: { en: 'Perfect review!', vi: 'Ôn tập hoàn hảo!' }
    },
    {
      id: 'g5-m5-l7-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: Calculate surface area of cube with side 3 cm', vi: 'Ôn tập: Tính diện tích bề mặt hình lập phương cạnh 3 cm' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '54 cm²', vi: '54 cm²' } },
        { id: 'b', content: { en: '27 cm²', vi: '27 cm²' } },
        { id: 'c', content: { en: '36 cm²', vi: '36 cm²' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '6 × (3 × 3) = 6 × 9 = 54 cm²!', vi: '6 × (3 × 3) = 6 × 9 = 54 cm²!' }
    },
    {
      id: 'g5-m5-l7-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: Volume of box 4 × 3 × 5 cm', vi: 'Ôn tập: Thể tích hộp 4 × 3 × 5 cm' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '60 cm³', vi: '60 cm³' } },
        { id: 'b', content: { en: '50 cm³', vi: '50 cm³' } },
        { id: 'c', content: { en: '70 cm³', vi: '70 cm³' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '4 × 3 × 5 = 60 cm³!', vi: '4 × 3 × 5 = 60 cm³!' }
    },
    {
      id: 'g5-m5-l7-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Review: Points (3, 2) and (3, 7) form what kind of line?', vi: 'Ôn tập: Điểm (3, 2) và (3, 7) tạo đường gì?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: 'Vertical line (same x)', vi: 'Đường thẳng đứng (cùng x)' } },
        { id: 'b', content: { en: 'Horizontal line', vi: 'Đường ngang' } },
        { id: 'c', content: { en: 'Diagonal line', vi: 'Đường chéo' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Same x-coordinate = vertical line!', vi: 'Cùng tọa độ x = đường thẳng đứng!' }
    },
    {
      id: 'g5-m5-l7-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Review: Match all concepts', vi: 'Ôn tập: Ghép tất cả khái niệm' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Ordered pair' },
        { id: 'left2', content: 'Net' },
        { id: 'left3', content: 'Volume' },
        { id: 'left4', content: 'Surface area' }
      ],
      rightItems: [
        { id: 'right1', content: '(x, y) coordinates' },
        { id: 'right2', content: 'Flat pattern of 3D shape' },
        { id: 'right3', content: 'Space inside' },
        { id: 'right4', content: 'Total area of faces' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent review! Ready for assessment!', vi: 'Ôn tập xuất sắc! Sẵn sàng kiểm tra!' }
    }
  ],
  summary: {
    title: { en: 'Great Review! 📚', vi: 'Ôn tập tuyệt vời! 📚' },
    keyPoints: [
      { en: 'Coordinates: (x, y)', vi: 'Tọa độ: (x, y)' },
      { en: 'Volume: l × w × h', vi: 'Thể tích: l × w × h' },
      { en: 'Surface area: sum of faces!', vi: 'Diện tích bề mặt: tổng các mặt!' }
    ],
    vocabularyReview: [
      { word: 'REVIEW', translation: 'Ôn tập', example: { en: 'REVIEW all concepts', vi: 'ÔN TẬP tất cả khái niệm' } },
      { word: 'COORDINATE', translation: 'Tọa độ', example: { en: 'COORDINATE plane', vi: 'Mặt phẳng TỌA ĐỘ' } }
    ]
  }
};

// ============================================================================
// LESSON 8: Module Assessment
// ============================================================================

export const LESSON_G5_M5_L8_CPA: LessonContent = {
  lessonId: 'g5-m5-l8-cpa',
  introduction: {
    title: { en: 'Module Assessment', vi: 'Kiểm tra module' },
    content: { en: 'Show what you learned!', vi: 'Thể hiện những gì bạn đã học!' }
  },
  exercises: [
    {
      id: 'g5-m5-l8-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: Point A is at (7, 4). What is the x-coordinate?', vi: 'Kiểm tra: Điểm A ở (7, 4). Tọa độ x là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '7', vi: '7' } },
        { id: 'b', content: { en: '4', vi: '4' } },
        { id: 'c', content: { en: '11', vi: '11' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'x-coordinate is 7!', vi: 'Tọa độ x là 7!' }
    },
    {
      id: 'g5-m5-l8-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: A rectangular prism has how many vertices?', vi: 'Kiểm tra: Hình hộp chữ nhật có bao nhiêu đỉnh?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '6 vertices', vi: '6 đỉnh' } },
        { id: 'b', content: { en: '8 vertices', vi: '8 đỉnh' } },
        { id: 'c', content: { en: '12 vertices', vi: '12 đỉnh' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'A rectangular prism has 8 vertices!', vi: 'Hình hộp chữ nhật có 8 đỉnh!' }
    },
    {
      id: 'g5-m5-l8-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: Calculate volume of 6 cm × 4 cm × 5 cm box', vi: 'Kiểm tra: Tính thể tích hộp 6 cm × 4 cm × 5 cm' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '120 cm³', vi: '120 cm³' } },
        { id: 'b', content: { en: '100 cm³', vi: '100 cm³' } },
        { id: 'c', content: { en: '140 cm³', vi: '140 cm³' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '6 × 4 × 5 = 120 cm³!', vi: '6 × 4 × 5 = 120 cm³!' }
    },
    {
      id: 'g5-m5-l8-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Assessment: Match advanced geometry terms', vi: 'Kiểm tra: Ghép thuật ngữ hình học nâng cao' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'term1', content: 'Cubic units' },
        { id: 'term2', content: 'Square units' },
        { id: 'term3', content: 'Ordered pair' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Volume measurement', vi: 'Đo thể tích' }, correctItemIds: ['term1'] },
        { id: 'zone2', label: { en: 'Area measurement', vi: 'Đo diện tích' }, correctItemIds: ['term2'] },
        { id: 'zone3', label: { en: 'Location on plane', vi: 'Vị trí trên mặt phẳng' }, correctItemIds: ['term3'] }
      ],
      explanation: { en: 'Perfect understanding!', vi: 'Hiểu hoàn hảo!' }
    },
    {
      id: 'g5-m5-l8-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: Surface area of cube with side 6 cm', vi: 'Kiểm tra: Diện tích bề mặt hình lập phương cạnh 6 cm' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '216 cm²', vi: '216 cm²' } },
        { id: 'b', content: { en: '144 cm²', vi: '144 cm²' } },
        { id: 'c', content: { en: '180 cm²', vi: '180 cm²' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '6 × (6 × 6) = 6 × 36 = 216 cm²!', vi: '6 × (6 × 6) = 6 × 36 = 216 cm²!' }
    },
    {
      id: 'g5-m5-l8-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: Distance from (2, 3) to (2, 9) is how many units?', vi: 'Kiểm tra: Khoảng cách từ (2, 3) đến (2, 9) là bao nhiêu đơn vị?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '6 units', vi: '6 đơn vị' } },
        { id: 'b', content: { en: '7 units', vi: '7 đơn vị' } },
        { id: 'c', content: { en: '5 units', vi: '5 đơn vị' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '9 - 3 = 6 units (vertical distance)!', vi: '9 - 3 = 6 đơn vị (khoảng cách dọc)!' }
    },
    {
      id: 'g5-m5-l8-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Assessment: A container is 12 cm × 8 cm × 10 cm. How much water can it hold?', vi: 'Kiểm tra: Thùng chứa 12 cm × 8 cm × 10 cm. Chứa được bao nhiêu nước?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '960 cm³', vi: '960 cm³' } },
        { id: 'b', content: { en: '860 cm³', vi: '860 cm³' } },
        { id: 'c', content: { en: '1060 cm³', vi: '1060 cm³' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Volume = 12 × 8 × 10 = 960 cm³!', vi: 'Thể tích = 12 × 8 × 10 = 960 cm³!' }
    },
    {
      id: 'g5-m5-l8-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Assessment: Match all Module 5 concepts', vi: 'Kiểm tra: Ghép tất cả khái niệm Module 5' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Origin' },
        { id: 'left2', content: 'Face' },
        { id: 'left3', content: 'Volume formula' },
        { id: 'left4', content: 'Vertical line' }
      ],
      rightItems: [
        { id: 'right1', content: '(0, 0)' },
        { id: 'right2', content: 'Flat surface of 3D shape' },
        { id: 'right3', content: 'l × w × h' },
        { id: 'right4', content: 'Same x-coordinate' }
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
      { en: 'Mastered coordinate planes', vi: 'Đã thành thạo mặt phẳng tọa độ' },
      { en: 'Mastered 3D geometry', vi: 'Đã thành thạo hình học 3D' },
      { en: 'Completed Grade 5!', vi: 'Hoàn thành lớp 5!' }
    ],
    vocabularyReview: [
      { word: 'MASTERY', translation: 'Thành thạo', example: { en: 'Achieved MASTERY', vi: 'Đạt được THÀNH THẠO' } },
      { word: 'GEOMETRY', translation: 'Hình học', example: { en: 'Advanced GEOMETRY', vi: 'HÌNH HỌC nâng cao' } }
    ]
  }
};

// Export all 8 lessons
export const grade5Module5CPALessons = [
  LESSON_G5_M5_L1_CPA,
  LESSON_G5_M5_L2_CPA,
  LESSON_G5_M5_L3_CPA,
  LESSON_G5_M5_L4_CPA,
  LESSON_G5_M5_L5_CPA,
  LESSON_G5_M5_L6_CPA,
  LESSON_G5_M5_L7_CPA,
  LESSON_G5_M5_L8_CPA
];
