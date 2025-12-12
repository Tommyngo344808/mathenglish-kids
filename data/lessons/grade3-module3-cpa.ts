/**
 * Grade 3 - Module 3: Area and Perimeter
 * CPA-Aligned Lessons with Visual Models
 * 
 * Module Structure: 8 Lessons
 * - Lesson 1: Understanding Area
 * - Lesson 2: Measuring Area with Square Units
 * - Lesson 3: Area of Rectangles
 * - Lesson 4: Understanding Perimeter
 * - Lesson 5: Calculating Perimeter
 * - Lesson 6: Area and Perimeter Together
 * - Lesson 7: Mid-Module Review
 * - Lesson 8: Module Assessment
 */

import { 
  LessonContent, 
  ExerciseType, 
  DifficultyLevel
} from '../../types/exercise';

// ============================================================================
// LESSON 1: Understanding Area
// ============================================================================

export const LESSON_G3_M3_L1_CPA: LessonContent = {
  lessonId: 'g3-m3-l1-cpa',
  introduction: {
    title: { en: 'Understanding Area', vi: 'Hiểu về diện tích' },
    content: { en: 'Let\'s learn about area!', vi: 'Hãy học về diện tích!' }
  },
  exercises: [
    {
      id: 'g3-m3-l1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at two rugs: Rug A covers 6 floor tiles, Rug B covers 4 floor tiles. Which rug covers MORE area?', vi: 'Nhìn hai tấm thảm: Thảm A phủ 6 viên gạch, Thảm B phủ 4 viên gạch. Thảm nào phủ diện tích NHIỀU hơn?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'Rug A (6 tiles)', vi: 'Thảm A (6 viên)' } },
        { id: 'b', content: { en: 'Rug B (4 tiles)', vi: 'Thảm B (4 viên)' } },
        { id: 'c', content: { en: 'Same area', vi: 'Diện tích bằng nhau' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Rug A covers more area (6 tiles > 4 tiles)!', vi: 'Thảm A phủ diện tích nhiều hơn (6 viên > 4 viên)!' }
    },
    {
      id: 'g3-m3-l1-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Two books: Book A covers 8 squares on a grid, Book B covers 5 squares. Which has larger area?', vi: 'Hai cuốn sách: Sách A phủ 8 ô vuông trên lưới, Sách B phủ 5 ô vuông. Cái nào có diện tích lớn hơn?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'Book A', vi: 'Sách A' } },
        { id: 'b', content: { en: 'Book B', vi: 'Sách B' } },
        { id: 'c', content: { en: 'Same', vi: 'Bằng nhau' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Book A has larger area (8 > 5)!', vi: 'Sách A có diện tích lớn hơn (8 > 5)!' }
    },
    {
      id: 'g3-m3-l1-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A picture shows a rectangle covering 12 square units. What is its area?', vi: 'Một hình cho thấy hình chữ nhật phủ 12 đơn vị vuông. Diện tích của nó là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '10 square units', vi: '10 đơn vị vuông' } },
        { id: 'b', content: { en: '12 square units', vi: '12 đơn vị vuông' } },
        { id: 'c', content: { en: '14 square units', vi: '14 đơn vị vuông' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Area = 12 square units!', vi: 'Diện tích = 12 đơn vị vuông!' }
    },
    {
      id: 'g3-m3-l1-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match shapes with their areas', vi: 'Ghép hình với diện tích' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'area1', content: '6 square units' },
        { id: 'area2', content: '9 square units' },
        { id: 'area3', content: '12 square units' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Shape A (2×3 grid)', vi: 'Hình A (lưới 2×3)' }, correctItemIds: ['area1'] },
        { id: 'zone2', label: { en: 'Shape B (3×3 grid)', vi: 'Hình B (lưới 3×3)' }, correctItemIds: ['area2'] },
        { id: 'zone3', label: { en: 'Shape C (3×4 grid)', vi: 'Hình C (lưới 3×4)' }, correctItemIds: ['area3'] }
      ],
      explanation: { en: 'Perfect! You can find area by counting squares!', vi: 'Hoàn hảo! Bạn có thể tìm diện tích bằng cách đếm ô vuông!' }
    },
    {
      id: 'g3-m3-l1-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What does "area" measure?', vi: '"Diện tích" đo lường cái gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'The space inside a shape', vi: 'Không gian bên trong hình' } },
        { id: 'b', content: { en: 'The distance around a shape', vi: 'Khoảng cách xung quanh hình' } },
        { id: 'c', content: { en: 'The height of a shape', vi: 'Chiều cao của hình' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Area measures the space inside a shape!', vi: 'Diện tích đo không gian bên trong hình!' }
    },
    {
      id: 'g3-m3-l1-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which unit do we use to measure area?', vi: 'Đơn vị nào chúng ta dùng để đo diện tích?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Square units', vi: 'Đơn vị vuông' } },
        { id: 'b', content: { en: 'Line units', vi: 'Đơn vị đường' } },
        { id: 'c', content: { en: 'Circle units', vi: 'Đơn vị tròn' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'We measure area in square units!', vi: 'Chúng ta đo diện tích bằng đơn vị vuông!' }
    },
    {
      id: 'g3-m3-l1-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A garden is covered with 15 square tiles. A patio is covered with 20 square tiles. Which has more area?', vi: 'Một khu vườn được phủ bằng 15 viên gạch vuông. Một sân được phủ bằng 20 viên gạch vuông. Cái nào có diện tích nhiều hơn?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: 'Garden', vi: 'Khu vườn' } },
        { id: 'b', content: { en: 'Patio', vi: 'Sân' } },
        { id: 'c', content: { en: 'Same area', vi: 'Diện tích bằng nhau' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Patio has more area (20 > 15)!', vi: 'Sân có diện tích nhiều hơn (20 > 15)!' }
    },
    {
      id: 'g3-m3-l1-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match area concepts', vi: 'Ghép khái niệm diện tích' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Area' },
        { id: 'left2', content: 'Square unit' },
        { id: 'left3', content: 'Larger area' },
        { id: 'left4', content: 'Counting squares' }
      ],
      rightItems: [
        { id: 'right1', content: 'Space inside' },
        { id: 'right2', content: 'Unit for area' },
        { id: 'right3', content: 'More squares' },
        { id: 'right4', content: 'Finding area' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You understand area!', vi: 'Xuất sắc! Bạn hiểu về diện tích!' }
    }
  ],
  summary: {
    title: { en: 'Great Start! 📐', vi: 'Khởi đầu tuyệt vời! 📐' },
    keyPoints: [
      { en: 'Area measures space inside a shape', vi: 'Diện tích đo không gian bên trong hình' },
      { en: 'We measure area in square units', vi: 'Chúng ta đo diện tích bằng đơn vị vuông' },
      { en: 'Count squares to find area!', vi: 'Đếm ô vuông để tìm diện tích!' }
    ],
    vocabularyReview: [
      { word: 'AREA', translation: 'Diện tích', example: { en: 'AREA is space inside', vi: 'DIỆN TÍCH là không gian bên trong' } },
      { word: 'SQUARE UNIT', translation: 'Đơn vị vuông', example: { en: 'Measure in SQUARE UNITS', vi: 'Đo bằng ĐƠN VỊ VUÔNG' } }
    ]
  }
};

// ============================================================================
// LESSON 2: Measuring Area with Square Units
// ============================================================================

export const LESSON_G3_M3_L2_CPA: LessonContent = {
  lessonId: 'g3-m3-l2-cpa',
  introduction: {
    title: { en: 'Measuring Area with Square Units', vi: 'Đo diện tích bằng đơn vị vuông' },
    content: { en: 'Let\'s measure area!', vi: 'Hãy đo diện tích!' }
  },
  exercises: [
    {
      id: 'g3-m3-l2-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at a shape on a grid: ■■■ (3 squares in a row). What is the area?', vi: 'Nhìn một hình trên lưới: ■■■ (3 ô vuông trong một hàng). Diện tích là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '2 square units', vi: '2 đơn vị vuông' } },
        { id: 'b', content: { en: '3 square units', vi: '3 đơn vị vuông' } },
        { id: 'c', content: { en: '4 square units', vi: '4 đơn vị vuông' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Count the squares: 3 square units!', vi: 'Đếm các ô vuông: 3 đơn vị vuông!' }
    },
    {
      id: 'g3-m3-l2-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A rectangle on a grid has 2 rows and 4 columns of squares. What is the area?', vi: 'Một hình chữ nhật trên lưới có 2 hàng và 4 cột ô vuông. Diện tích là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '6 square units', vi: '6 đơn vị vuông' } },
        { id: 'b', content: { en: '8 square units', vi: '8 đơn vị vuông' } },
        { id: 'c', content: { en: '10 square units', vi: '10 đơn vị vuông' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '2 rows × 4 columns = 8 square units!', vi: '2 hàng × 4 cột = 8 đơn vị vuông!' }
    },
    {
      id: 'g3-m3-l2-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A picture shows a shape covering 5 rows with 3 squares in each row. What is the area?', vi: 'Một hình cho thấy một hình phủ 5 hàng với 3 ô vuông trong mỗi hàng. Diện tích là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '8 square units', vi: '8 đơn vị vuông' } },
        { id: 'b', content: { en: '15 square units', vi: '15 đơn vị vuông' } },
        { id: 'c', content: { en: '20 square units', vi: '20 đơn vị vuông' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '5 rows × 3 squares = 15 square units!', vi: '5 hàng × 3 ô vuông = 15 đơn vị vuông!' }
    },
    {
      id: 'g3-m3-l2-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match grids with their areas', vi: 'Ghép lưới với diện tích' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'area1', content: '10 square units' },
        { id: 'area2', content: '16 square units' },
        { id: 'area3', content: '20 square units' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '2 rows × 5 columns', vi: '2 hàng × 5 cột' }, correctItemIds: ['area1'] },
        { id: 'zone2', label: { en: '4 rows × 4 columns', vi: '4 hàng × 4 cột' }, correctItemIds: ['area2'] },
        { id: 'zone3', label: { en: '4 rows × 5 columns', vi: '4 hàng × 5 cột' }, correctItemIds: ['area3'] }
      ],
      explanation: { en: 'Perfect! You can calculate area!', vi: 'Hoàn hảo! Bạn có thể tính diện tích!' }
    },
    {
      id: 'g3-m3-l2-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A grid has 3 rows and 6 columns. What is the total area?', vi: 'Một lưới có 3 hàng và 6 cột. Tổng diện tích là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '9 square units', vi: '9 đơn vị vuông' } },
        { id: 'b', content: { en: '18 square units', vi: '18 đơn vị vuông' } },
        { id: 'c', content: { en: '24 square units', vi: '24 đơn vị vuông' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '3 × 6 = 18 square units!', vi: '3 × 6 = 18 đơn vị vuông!' }
    },
    {
      id: 'g3-m3-l2-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'How can you find area quickly without counting every square?', vi: 'Làm thế nào bạn có thể tìm diện tích nhanh mà không cần đếm từng ô vuông?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Multiply rows × columns', vi: 'Nhân hàng × cột' } },
        { id: 'b', content: { en: 'Add rows + columns', vi: 'Cộng hàng + cột' } },
        { id: 'c', content: { en: 'Subtract rows - columns', vi: 'Trừ hàng - cột' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Multiply rows × columns to find area!', vi: 'Nhân hàng × cột để tìm diện tích!' }
    },
    {
      id: 'g3-m3-l2-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A floor is covered with tiles in 6 rows and 7 columns. How many square tiles cover the floor?', vi: 'Một sàn được phủ bằng gạch trong 6 hàng và 7 cột. Bao nhiêu viên gạch vuông phủ sàn?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '36 tiles', vi: '36 viên' } },
        { id: 'b', content: { en: '42 tiles', vi: '42 viên' } },
        { id: 'c', content: { en: '48 tiles', vi: '48 viên' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '6 × 7 = 42 square tiles!', vi: '6 × 7 = 42 viên gạch vuông!' }
    },
    {
      id: 'g3-m3-l2-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match dimensions with areas', vi: 'Ghép kích thước với diện tích' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '3 × 4' },
        { id: 'left2', content: '5 × 5' },
        { id: 'left3', content: '2 × 8' },
        { id: 'left4', content: '6 × 3' }
      ],
      rightItems: [
        { id: 'right1', content: '12 square units' },
        { id: 'right2', content: '25 square units' },
        { id: 'right3', content: '16 square units' },
        { id: 'right4', content: '18 square units' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You can multiply to find area!', vi: 'Xuất sắc! Bạn có thể nhân để tìm diện tích!' }
    }
  ],
  summary: {
    title: { en: 'Well Done! 📏', vi: 'Làm tốt lắm! 📏' },
    keyPoints: [
      { en: 'Count squares to find area', vi: 'Đếm ô vuông để tìm diện tích' },
      { en: 'Multiply rows × columns for area', vi: 'Nhân hàng × cột để tính diện tích' },
      { en: 'Area is measured in square units!', vi: 'Diện tích được đo bằng đơn vị vuông!' }
    ],
    vocabularyReview: [
      { word: 'ROWS', translation: 'Hàng', example: { en: 'Count ROWS going across', vi: 'Đếm HÀNG đi ngang' } },
      { word: 'COLUMNS', translation: 'Cột', example: { en: 'Count COLUMNS going down', vi: 'Đếm CỘT đi xuống' } }
    ]
  }
};

// ============================================================================
// LESSON 3: Area of Rectangles
// ============================================================================

export const LESSON_G3_M3_L3_CPA: LessonContent = {
  lessonId: 'g3-m3-l3-cpa',
  introduction: {
    title: { en: 'Area of Rectangles', vi: 'Diện tích hình chữ nhật' },
    content: { en: 'Let\'s find area of rectangles!', vi: 'Hãy tìm diện tích hình chữ nhật!' }
  },
  exercises: [
    {
      id: 'g3-m3-l3-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at a rectangle: length = 5 units, width = 2 units. What is the area?', vi: 'Nhìn một hình chữ nhật: chiều dài = 5 đơn vị, chiều rộng = 2 đơn vị. Diện tích là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '7 square units', vi: '7 đơn vị vuông' } },
        { id: 'b', content: { en: '10 square units', vi: '10 đơn vị vuông' } },
        { id: 'c', content: { en: '12 square units', vi: '12 đơn vị vuông' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Area = length × width = 5 × 2 = 10!', vi: 'Diện tích = dài × rộng = 5 × 2 = 10!' }
    },
    {
      id: 'g3-m3-l3-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A rectangle has length 4 cm and width 3 cm. What is the area?', vi: 'Một hình chữ nhật có chiều dài 4 cm và chiều rộng 3 cm. Diện tích là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '7 square cm', vi: '7 cm vuông' } },
        { id: 'b', content: { en: '12 square cm', vi: '12 cm vuông' } },
        { id: 'c', content: { en: '14 square cm', vi: '14 cm vuông' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Area = 4 × 3 = 12 square cm!', vi: 'Diện tích = 4 × 3 = 12 cm vuông!' }
    },
    {
      id: 'g3-m3-l3-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A picture shows a rectangle: 6 m long and 4 m wide. What is the area?', vi: 'Một hình cho thấy hình chữ nhật: dài 6 m và rộng 4 m. Diện tích là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '10 square m', vi: '10 m vuông' } },
        { id: 'b', content: { en: '20 square m', vi: '20 m vuông' } },
        { id: 'c', content: { en: '24 square m', vi: '24 m vuông' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: 'Area = 6 × 4 = 24 square m!', vi: 'Diện tích = 6 × 4 = 24 m vuông!' }
    },
    {
      id: 'g3-m3-l3-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match rectangles with their areas', vi: 'Ghép hình chữ nhật với diện tích' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'area1', content: '15 square units' },
        { id: 'area2', content: '28 square units' },
        { id: 'area3', content: '35 square units' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '5 × 3', vi: '5 × 3' }, correctItemIds: ['area1'] },
        { id: 'zone2', label: { en: '7 × 4', vi: '7 × 4' }, correctItemIds: ['area2'] },
        { id: 'zone3', label: { en: '7 × 5', vi: '7 × 5' }, correctItemIds: ['area3'] }
      ],
      explanation: { en: 'Perfect! You know the area formula!', vi: 'Hoàn hảo! Bạn biết công thức diện tích!' }
    },
    {
      id: 'g3-m3-l3-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What is the formula for area of a rectangle?', vi: 'Công thức diện tích hình chữ nhật là gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Length × Width', vi: 'Dài × Rộng' } },
        { id: 'b', content: { en: 'Length + Width', vi: 'Dài + Rộng' } },
        { id: 'c', content: { en: 'Length - Width', vi: 'Dài - Rộng' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Area = Length × Width!', vi: 'Diện tích = Dài × Rộng!' }
    },
    {
      id: 'g3-m3-l3-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A rectangle has area 18 square units and width 3 units. What is the length?', vi: 'Một hình chữ nhật có diện tích 18 đơn vị vuông và chiều rộng 3 đơn vị. Chiều dài là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '5 units', vi: '5 đơn vị' } },
        { id: 'b', content: { en: '6 units', vi: '6 đơn vị' } },
        { id: 'c', content: { en: '9 units', vi: '9 đơn vị' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Length = 18 ÷ 3 = 6 units!', vi: 'Chiều dài = 18 ÷ 3 = 6 đơn vị!' }
    },
    {
      id: 'g3-m3-l3-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A classroom floor is 8 meters long and 6 meters wide. What is the area of the floor?', vi: 'Sàn lớp học dài 8 mét và rộng 6 mét. Diện tích sàn là bao nhiêu?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '14 square meters', vi: '14 mét vuông' } },
        { id: 'b', content: { en: '28 square meters', vi: '28 mét vuông' } },
        { id: 'c', content: { en: '48 square meters', vi: '48 mét vuông' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: 'Area = 8 × 6 = 48 square meters!', vi: 'Diện tích = 8 × 6 = 48 mét vuông!' }
    },
    {
      id: 'g3-m3-l3-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match rectangle dimensions with areas', vi: 'Ghép kích thước hình chữ nhật với diện tích' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '9 cm × 3 cm' },
        { id: 'left2', content: '8 m × 5 m' },
        { id: 'left3', content: '7 ft × 6 ft' },
        { id: 'left4', content: '10 in × 4 in' }
      ],
      rightItems: [
        { id: 'right1', content: '27 square cm' },
        { id: 'right2', content: '40 square m' },
        { id: 'right3', content: '42 square ft' },
        { id: 'right4', content: '40 square in' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered rectangle area!', vi: 'Xuất sắc! Bạn đã thành thạo diện tích hình chữ nhật!' }
    }
  ],
  summary: {
    title: { en: 'Amazing! 📐', vi: 'Tuyệt vời! 📐' },
    keyPoints: [
      { en: 'Area of rectangle = Length × Width', vi: 'Diện tích hình chữ nhật = Dài × Rộng' },
      { en: 'Multiply the two dimensions', vi: 'Nhân hai kích thước' },
      { en: 'Answer is in square units!', vi: 'Đáp án là đơn vị vuông!' }
    ],
    vocabularyReview: [
      { word: 'LENGTH', translation: 'Chiều dài', example: { en: 'LENGTH is the longer side', vi: 'CHIỀU DÀI là cạnh dài hơn' } },
      { word: 'WIDTH', translation: 'Chiều rộng', example: { en: 'WIDTH is the shorter side', vi: 'CHIỀU RỘNG là cạnh ngắn hơn' } }
    ]
  }
};

// ============================================================================
// LESSON 4: Understanding Perimeter
// ============================================================================

export const LESSON_G3_M3_L4_CPA: LessonContent = {
  lessonId: 'g3-m3-l4-cpa',
  introduction: {
    title: { en: 'Understanding Perimeter', vi: 'Hiểu về chu vi' },
    content: { en: 'Let\'s learn about perimeter!', vi: 'Hãy học về chu vi!' }
  },
  exercises: [
    {
      id: 'g3-m3-l4-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at a square garden with a fence around it. What does the fence measure?', vi: 'Nhìn một khu vườn vuông có hàng rào xung quanh. Hàng rào đo cái gì?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'The perimeter (distance around)', vi: 'Chu vi (khoảng cách xung quanh)' } },
        { id: 'b', content: { en: 'The area (space inside)', vi: 'Diện tích (không gian bên trong)' } },
        { id: 'c', content: { en: 'The height', vi: 'Chiều cao' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Perimeter is the distance around!', vi: 'Chu vi là khoảng cách xung quanh!' }
    },
    {
      id: 'g3-m3-l4-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A triangle has sides: 3 cm, 4 cm, 5 cm. What is the perimeter?', vi: 'Một tam giác có các cạnh: 3 cm, 4 cm, 5 cm. Chu vi là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '10 cm', vi: '10 cm' } },
        { id: 'b', content: { en: '12 cm', vi: '12 cm' } },
        { id: 'c', content: { en: '15 cm', vi: '15 cm' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Perimeter = 3 + 4 + 5 = 12 cm!', vi: 'Chu vi = 3 + 4 + 5 = 12 cm!' }
    },
    {
      id: 'g3-m3-l4-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A picture shows a square with each side 6 units. What is the perimeter?', vi: 'Một hình cho thấy hình vuông với mỗi cạnh 6 đơn vị. Chu vi là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '12 units', vi: '12 đơn vị' } },
        { id: 'b', content: { en: '18 units', vi: '18 đơn vị' } },
        { id: 'c', content: { en: '24 units', vi: '24 đơn vị' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: 'Perimeter = 6 + 6 + 6 + 6 = 24 units!', vi: 'Chu vi = 6 + 6 + 6 + 6 = 24 đơn vị!' }
    },
    {
      id: 'g3-m3-l4-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match shapes with their perimeters', vi: 'Ghép hình với chu vi' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'peri1', content: '16 units' },
        { id: 'peri2', content: '20 units' },
        { id: 'peri3', content: '24 units' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Square: side = 4', vi: 'Hình vuông: cạnh = 4' }, correctItemIds: ['peri1'] },
        { id: 'zone2', label: { en: 'Square: side = 5', vi: 'Hình vuông: cạnh = 5' }, correctItemIds: ['peri2'] },
        { id: 'zone3', label: { en: 'Square: side = 6', vi: 'Hình vuông: cạnh = 6' }, correctItemIds: ['peri3'] }
      ],
      explanation: { en: 'Perfect! You understand perimeter!', vi: 'Hoàn hảo! Bạn hiểu về chu vi!' }
    },
    {
      id: 'g3-m3-l4-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What does perimeter measure?', vi: 'Chu vi đo lường cái gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Distance around a shape', vi: 'Khoảng cách xung quanh hình' } },
        { id: 'b', content: { en: 'Space inside a shape', vi: 'Không gian bên trong hình' } },
        { id: 'c', content: { en: 'Height of a shape', vi: 'Chiều cao của hình' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Perimeter is distance around!', vi: 'Chu vi là khoảng cách xung quanh!' }
    },
    {
      id: 'g3-m3-l4-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'How do you find perimeter?', vi: 'Làm thế nào để tìm chu vi?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Add all the sides', vi: 'Cộng tất cả các cạnh' } },
        { id: 'b', content: { en: 'Multiply all the sides', vi: 'Nhân tất cả các cạnh' } },
        { id: 'c', content: { en: 'Subtract the sides', vi: 'Trừ các cạnh' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Add all sides to find perimeter!', vi: 'Cộng tất cả các cạnh để tìm chu vi!' }
    },
    {
      id: 'g3-m3-l4-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A rectangular playground is 12 m long and 8 m wide. How much fencing is needed to go around it?', vi: 'Một sân chơi hình chữ nhật dài 12 m và rộng 8 m. Cần bao nhiêu hàng rào để đi xung quanh?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '20 m', vi: '20 m' } },
        { id: 'b', content: { en: '40 m', vi: '40 m' } },
        { id: 'c', content: { en: '96 m', vi: '96 m' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Perimeter = 12 + 8 + 12 + 8 = 40 m!', vi: 'Chu vi = 12 + 8 + 12 + 8 = 40 m!' }
    },
    {
      id: 'g3-m3-l4-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match perimeter concepts', vi: 'Ghép khái niệm chu vi' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Perimeter' },
        { id: 'left2', content: 'Add sides' },
        { id: 'left3', content: 'Fence' },
        { id: 'left4', content: 'Around' }
      ],
      rightItems: [
        { id: 'right1', content: 'Distance around' },
        { id: 'right2', content: 'Find perimeter' },
        { id: 'right3', content: 'Measures perimeter' },
        { id: 'right4', content: 'Outside edge' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You understand perimeter!', vi: 'Xuất sắc! Bạn hiểu về chu vi!' }
    }
  ],
  summary: {
    title: { en: 'Fantastic! 🔲', vi: 'Tuyệt vời! 🔲' },
    keyPoints: [
      { en: 'Perimeter is distance around a shape', vi: 'Chu vi là khoảng cách xung quanh hình' },
      { en: 'Add all the sides to find perimeter', vi: 'Cộng tất cả các cạnh để tìm chu vi' },
      { en: 'Perimeter measures the outside!', vi: 'Chu vi đo bên ngoài!' }
    ],
    vocabularyReview: [
      { word: 'PERIMETER', translation: 'Chu vi', example: { en: 'PERIMETER is distance around', vi: 'CHU VI là khoảng cách xung quanh' } },
      { word: 'AROUND', translation: 'Xung quanh', example: { en: 'Distance AROUND the shape', vi: 'Khoảng cách XUNG QUANH hình' } }
    ]
  }
};

// ============================================================================
// LESSON 5: Calculating Perimeter
// ============================================================================

export const LESSON_G3_M3_L5_CPA: LessonContent = {
  lessonId: 'g3-m3-l5-cpa',
  introduction: {
    title: { en: 'Calculating Perimeter', vi: 'Tính chu vi' },
    content: { en: 'Let\'s calculate perimeter!', vi: 'Hãy tính chu vi!' }
  },
  exercises: [
    {
      id: 'g3-m3-l5-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at a rectangle: length = 7 cm, width = 3 cm. What is the perimeter?', vi: 'Nhìn một hình chữ nhật: dài = 7 cm, rộng = 3 cm. Chu vi là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '10 cm', vi: '10 cm' } },
        { id: 'b', content: { en: '20 cm', vi: '20 cm' } },
        { id: 'c', content: { en: '21 cm', vi: '21 cm' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Perimeter = 7 + 3 + 7 + 3 = 20 cm!', vi: 'Chu vi = 7 + 3 + 7 + 3 = 20 cm!' }
    },
    {
      id: 'g3-m3-l5-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A square has side length 9 m. What is the perimeter?', vi: 'Một hình vuông có cạnh dài 9 m. Chu vi là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '18 m', vi: '18 m' } },
        { id: 'b', content: { en: '27 m', vi: '27 m' } },
        { id: 'c', content: { en: '36 m', vi: '36 m' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: 'Perimeter = 9 + 9 + 9 + 9 = 36 m!', vi: 'Chu vi = 9 + 9 + 9 + 9 = 36 m!' }
    },
    {
      id: 'g3-m3-l5-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A picture shows a rectangle: 10 ft long and 5 ft wide. What is the perimeter?', vi: 'Một hình cho thấy hình chữ nhật: dài 10 ft và rộng 5 ft. Chu vi là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '15 ft', vi: '15 ft' } },
        { id: 'b', content: { en: '30 ft', vi: '30 ft' } },
        { id: 'c', content: { en: '50 ft', vi: '50 ft' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Perimeter = 10 + 5 + 10 + 5 = 30 ft!', vi: 'Chu vi = 10 + 5 + 10 + 5 = 30 ft!' }
    },
    {
      id: 'g3-m3-l5-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match rectangles with perimeters', vi: 'Ghép hình chữ nhật với chu vi' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'peri1', content: '22 units' },
        { id: 'peri2', content: '26 units' },
        { id: 'peri3', content: '32 units' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '8 × 3', vi: '8 × 3' }, correctItemIds: ['peri1'] },
        { id: 'zone2', label: { en: '9 × 4', vi: '9 × 4' }, correctItemIds: ['peri2'] },
        { id: 'zone3', label: { en: '10 × 6', vi: '10 × 6' }, correctItemIds: ['peri3'] }
      ],
      explanation: { en: 'Perfect! You can calculate perimeter!', vi: 'Hoàn hảo! Bạn có thể tính chu vi!' }
    },
    {
      id: 'g3-m3-l5-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What is the formula for perimeter of a rectangle?', vi: 'Công thức chu vi hình chữ nhật là gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '2 × (Length + Width)', vi: '2 × (Dài + Rộng)' } },
        { id: 'b', content: { en: 'Length × Width', vi: 'Dài × Rộng' } },
        { id: 'c', content: { en: 'Length + Width', vi: 'Dài + Rộng' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Perimeter = 2 × (Length + Width)!', vi: 'Chu vi = 2 × (Dài + Rộng)!' }
    },
    {
      id: 'g3-m3-l5-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'For a square, what is the quick formula for perimeter?', vi: 'Với hình vuông, công thức nhanh cho chu vi là gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '4 × side', vi: '4 × cạnh' } },
        { id: 'b', content: { en: '2 × side', vi: '2 × cạnh' } },
        { id: 'c', content: { en: 'side × side', vi: 'cạnh × cạnh' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Square perimeter = 4 × side!', vi: 'Chu vi hình vuông = 4 × cạnh!' }
    },
    {
      id: 'g3-m3-l5-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A picture frame is 15 inches long and 10 inches wide. How much trim is needed to go around the frame?', vi: 'Một khung ảnh dài 15 inch và rộng 10 inch. Cần bao nhiêu viền để đi xung quanh khung?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '25 inches', vi: '25 inch' } },
        { id: 'b', content: { en: '50 inches', vi: '50 inch' } },
        { id: 'c', content: { en: '150 inches', vi: '150 inch' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Perimeter = 2 × (15 + 10) = 50 inches!', vi: 'Chu vi = 2 × (15 + 10) = 50 inch!' }
    },
    {
      id: 'g3-m3-l5-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match dimensions with perimeters', vi: 'Ghép kích thước với chu vi' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Rectangle: 6 × 4' },
        { id: 'left2', content: 'Square: side 7' },
        { id: 'left3', content: 'Rectangle: 9 × 5' },
        { id: 'left4', content: 'Square: side 8' }
      ],
      rightItems: [
        { id: 'right1', content: '20 units' },
        { id: 'right2', content: '28 units' },
        { id: 'right3', content: '28 units' },
        { id: 'right4', content: '32 units' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You mastered perimeter formulas!', vi: 'Xuất sắc! Bạn đã thành thạo công thức chu vi!' }
    }
  ],
  summary: {
    title: { en: 'Superb! 📏', vi: 'Tuyệt hảo! 📏' },
    keyPoints: [
      { en: 'Rectangle perimeter = 2 × (L + W)', vi: 'Chu vi hình chữ nhật = 2 × (D + R)' },
      { en: 'Square perimeter = 4 × side', vi: 'Chu vi hình vuông = 4 × cạnh' },
      { en: 'Add all sides or use formulas!', vi: 'Cộng tất cả các cạnh hoặc dùng công thức!' }
    ],
    vocabularyReview: [
      { word: 'FORMULA', translation: 'Công thức', example: { en: 'Use FORMULA to calculate', vi: 'Dùng CÔNG THỨC để tính' } }
    ]
  }
};

// ============================================================================
// LESSON 6: Area and Perimeter Together
// ============================================================================

export const LESSON_G3_M3_L6_CPA: LessonContent = {
  lessonId: 'g3-m3-l6-cpa',
  introduction: {
    title: { en: 'Area and Perimeter Together', vi: 'Diện tích và chu vi cùng nhau' },
    content: { en: 'Let\'s work with both area and perimeter!', vi: 'Hãy làm việc với cả diện tích và chu vi!' }
  },
  exercises: [
    {
      id: 'g3-m3-l6-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look at a rectangle: 5 × 3. Which is larger: area or perimeter?', vi: 'Nhìn một hình chữ nhật: 5 × 3. Cái nào lớn hơn: diện tích hay chu vi?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'Area (15)', vi: 'Diện tích (15)' } },
        { id: 'b', content: { en: 'Perimeter (16)', vi: 'Chu vi (16)' } },
        { id: 'c', content: { en: 'Same', vi: 'Bằng nhau' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Area = 15, Perimeter = 16. Perimeter is larger!', vi: 'Diện tích = 15, Chu vi = 16. Chu vi lớn hơn!' }
    },
    {
      id: 'g3-m3-l6-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A square has side 4 cm. What is BOTH area AND perimeter?', vi: 'Một hình vuông có cạnh 4 cm. Cả diện tích VÀ chu vi là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'Area = 16, Perimeter = 16', vi: 'Diện tích = 16, Chu vi = 16' } },
        { id: 'b', content: { en: 'Area = 8, Perimeter = 16', vi: 'Diện tích = 8, Chu vi = 16' } },
        { id: 'c', content: { en: 'Area = 16, Perimeter = 8', vi: 'Diện tích = 16, Chu vi = 8' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Area = 4 × 4 = 16, Perimeter = 4 × 4 = 16!', vi: 'Diện tích = 4 × 4 = 16, Chu vi = 4 × 4 = 16!' }
    },
    {
      id: 'g3-m3-l6-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A picture shows a rectangle 8 m × 2 m. Find area and perimeter.', vi: 'Một hình cho thấy hình chữ nhật 8 m × 2 m. Tìm diện tích và chu vi.' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Area = 16, Perimeter = 20', vi: 'Diện tích = 16, Chu vi = 20' } },
        { id: 'b', content: { en: 'Area = 10, Perimeter = 16', vi: 'Diện tích = 10, Chu vi = 16' } },
        { id: 'c', content: { en: 'Area = 20, Perimeter = 16', vi: 'Diện tích = 20, Chu vi = 16' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Area = 8 × 2 = 16, Perimeter = 2(8+2) = 20!', vi: 'Diện tích = 8 × 2 = 16, Chu vi = 2(8+2) = 20!' }
    },
    {
      id: 'g3-m3-l6-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match: Area or Perimeter?', vi: 'Ghép: Diện tích hay Chu vi?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'concept1', content: 'Space inside' },
        { id: 'concept2', content: 'Distance around' },
        { id: 'concept3', content: 'Square units' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Area', vi: 'Diện tích' }, correctItemIds: ['concept1', 'concept3'] },
        { id: 'zone2', label: { en: 'Perimeter', vi: 'Chu vi' }, correctItemIds: ['concept2'] }
      ],
      explanation: { en: 'Perfect! You know the difference!', vi: 'Hoàn hảo! Bạn biết sự khác biệt!' }
    },
    {
      id: 'g3-m3-l6-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'What is the difference between area and perimeter?', vi: 'Sự khác biệt giữa diện tích và chu vi là gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Area = inside, Perimeter = around', vi: 'Diện tích = bên trong, Chu vi = xung quanh' } },
        { id: 'b', content: { en: 'Area = around, Perimeter = inside', vi: 'Diện tích = xung quanh, Chu vi = bên trong' } },
        { id: 'c', content: { en: 'They are the same', vi: 'Chúng giống nhau' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Area measures inside, perimeter measures around!', vi: 'Diện tích đo bên trong, chu vi đo xung quanh!' }
    },
    {
      id: 'g3-m3-l6-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A rectangle has area 24 and perimeter 20. What are the dimensions?', vi: 'Một hình chữ nhật có diện tích 24 và chu vi 20. Kích thước là gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '6 × 4', vi: '6 × 4' } },
        { id: 'b', content: { en: '8 × 3', vi: '8 × 3' } },
        { id: 'c', content: { en: '12 × 2', vi: '12 × 2' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '6 × 4: Area = 24, Perimeter = 20!', vi: '6 × 4: Diện tích = 24, Chu vi = 20!' }
    },
    {
      id: 'g3-m3-l6-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A garden is 12 ft × 5 ft. You need to buy fence (perimeter) and grass seed (area). How much of each?', vi: 'Một khu vườn 12 ft × 5 ft. Bạn cần mua hàng rào (chu vi) và hạt giống cỏ (diện tích). Mỗi loại bao nhiêu?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: 'Fence: 34 ft, Seed: 60 sq ft', vi: 'Hàng rào: 34 ft, Hạt: 60 ft vuông' } },
        { id: 'b', content: { en: 'Fence: 60 ft, Seed: 34 sq ft', vi: 'Hàng rào: 60 ft, Hạt: 34 ft vuông' } },
        { id: 'c', content: { en: 'Fence: 17 ft, Seed: 60 sq ft', vi: 'Hàng rào: 17 ft, Hạt: 60 ft vuông' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Perimeter = 34 ft, Area = 60 sq ft!', vi: 'Chu vi = 34 ft, Diện tích = 60 ft vuông!' }
    },
    {
      id: 'g3-m3-l6-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match rectangles with area AND perimeter', vi: 'Ghép hình chữ nhật với diện tích VÀ chu vi' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '5 × 5' },
        { id: 'left2', content: '7 × 3' },
        { id: 'left3', content: '9 × 2' },
        { id: 'left4', content: '6 × 4' }
      ],
      rightItems: [
        { id: 'right1', content: 'A=25, P=20' },
        { id: 'right2', content: 'A=21, P=20' },
        { id: 'right3', content: 'A=18, P=22' },
        { id: 'right4', content: 'A=24, P=20' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Outstanding! You mastered both concepts!', vi: 'Xuất sắc! Bạn đã thành thạo cả hai khái niệm!' }
    }
  ],
  summary: {
    title: { en: 'Outstanding! 🎯', vi: 'Xuất sắc! 🎯' },
    keyPoints: [
      { en: 'Area = space inside (multiply)', vi: 'Diện tích = không gian bên trong (nhân)' },
      { en: 'Perimeter = distance around (add)', vi: 'Chu vi = khoảng cách xung quanh (cộng)' },
      { en: 'Different concepts, different formulas!', vi: 'Khái niệm khác nhau, công thức khác nhau!' }
    ],
    vocabularyReview: [
      { word: 'INSIDE', translation: 'Bên trong', example: { en: 'Area measures INSIDE', vi: 'Diện tích đo BÊN TRONG' } },
      { word: 'AROUND', translation: 'Xung quanh', example: { en: 'Perimeter measures AROUND', vi: 'Chu vi đo XUNG QUANH' } }
    ]
  }
};

// ============================================================================
// LESSON 7: Mid-Module Review
// ============================================================================

export const LESSON_G3_M3_L7_CPA: LessonContent = {
  lessonId: 'g3-m3-l7-cpa',
  introduction: {
    title: { en: 'Mid-Module Review', vi: 'Ôn tập giữa module' },
    content: { en: 'Let\'s review area and perimeter!', vi: 'Hãy ôn lại diện tích và chu vi!' }
  },
  exercises: [
    {
      id: 'g3-m3-l7-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A shape covers 20 square units. What does this measure?', vi: 'Một hình phủ 20 đơn vị vuông. Điều này đo lường cái gì?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'Area', vi: 'Diện tích' } },
        { id: 'b', content: { en: 'Perimeter', vi: 'Chu vi' } },
        { id: 'c', content: { en: 'Height', vi: 'Chiều cao' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Square units measure area!', vi: 'Đơn vị vuông đo diện tích!' }
    },
    {
      id: 'g3-m3-l7-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A rectangle is 6 cm × 3 cm. What is the area?', vi: 'Một hình chữ nhật 6 cm × 3 cm. Diện tích là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '9 square cm', vi: '9 cm vuông' } },
        { id: 'b', content: { en: '18 square cm', vi: '18 cm vuông' } },
        { id: 'c', content: { en: '36 square cm', vi: '36 cm vuông' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Area = 6 × 3 = 18 square cm!', vi: 'Diện tích = 6 × 3 = 18 cm vuông!' }
    },
    {
      id: 'g3-m3-l7-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A square has side 5 m. What is the perimeter?', vi: 'Một hình vuông có cạnh 5 m. Chu vi là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '10 m', vi: '10 m' } },
        { id: 'b', content: { en: '20 m', vi: '20 m' } },
        { id: 'c', content: { en: '25 m', vi: '25 m' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Perimeter = 4 × 5 = 20 m!', vi: 'Chu vi = 4 × 5 = 20 m!' }
    },
    {
      id: 'g3-m3-l7-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Sort: Area or Perimeter?', vi: 'Sắp xếp: Diện tích hay Chu vi?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'item1', content: 'Multiply L × W' },
        { id: 'item2', content: 'Add all sides' },
        { id: 'item3', content: 'Square units' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Area', vi: 'Diện tích' }, correctItemIds: ['item1', 'item3'] },
        { id: 'zone2', label: { en: 'Perimeter', vi: 'Chu vi' }, correctItemIds: ['item2'] }
      ],
      explanation: { en: 'Perfect! You remember the concepts!', vi: 'Hoàn hảo! Bạn nhớ các khái niệm!' }
    },
    {
      id: 'g3-m3-l7-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A rectangle: 9 ft × 4 ft. What is the perimeter?', vi: 'Một hình chữ nhật: 9 ft × 4 ft. Chu vi là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '13 ft', vi: '13 ft' } },
        { id: 'b', content: { en: '26 ft', vi: '26 ft' } },
        { id: 'c', content: { en: '36 ft', vi: '36 ft' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Perimeter = 2(9+4) = 26 ft!', vi: 'Chu vi = 2(9+4) = 26 ft!' }
    },
    {
      id: 'g3-m3-l7-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which formula finds area of a rectangle?', vi: 'Công thức nào tìm diện tích hình chữ nhật?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Length × Width', vi: 'Dài × Rộng' } },
        { id: 'b', content: { en: '2 × (Length + Width)', vi: '2 × (Dài + Rộng)' } },
        { id: 'c', content: { en: '4 × Side', vi: '4 × Cạnh' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Area = Length × Width!', vi: 'Diện tích = Dài × Rộng!' }
    },
    {
      id: 'g3-m3-l7-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A room is 7 m × 5 m. You need carpet (area) and baseboard (perimeter). How much?', vi: 'Một phòng 7 m × 5 m. Bạn cần thảm (diện tích) và len chân tường (chu vi). Bao nhiêu?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: 'Carpet: 35 sq m, Baseboard: 24 m', vi: 'Thảm: 35 m vuông, Len: 24 m' } },
        { id: 'b', content: { en: 'Carpet: 24 sq m, Baseboard: 35 m', vi: 'Thảm: 24 m vuông, Len: 35 m' } },
        { id: 'c', content: { en: 'Carpet: 12 sq m, Baseboard: 24 m', vi: 'Thảm: 12 m vuông, Len: 24 m' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Area = 35 sq m, Perimeter = 24 m!', vi: 'Diện tích = 35 m vuông, Chu vi = 24 m!' }
    },
    {
      id: 'g3-m3-l7-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Review: Match all concepts', vi: 'Ôn tập: Ghép tất cả khái niệm' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Area' },
        { id: 'left2', content: 'Perimeter' },
        { id: 'left3', content: 'Square units' },
        { id: 'left4', content: 'Formula: L × W' }
      ],
      rightItems: [
        { id: 'right1', content: 'Space inside' },
        { id: 'right2', content: 'Distance around' },
        { id: 'right3', content: 'Measure area' },
        { id: 'right4', content: 'Find area' }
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
      { en: 'Area = space inside (L × W)', vi: 'Diện tích = không gian bên trong (D × R)' },
      { en: 'Perimeter = distance around (add sides)', vi: 'Chu vi = khoảng cách xung quanh (cộng cạnh)' },
      { en: 'Use correct formula for each!', vi: 'Dùng công thức đúng cho mỗi loại!' }
    ],
    vocabularyReview: [
      { word: 'REVIEW', translation: 'Ôn tập', example: { en: 'REVIEW all concepts', vi: 'ÔN TẬP tất cả khái niệm' } }
    ]
  }
};

// ============================================================================
// LESSON 8: Module Assessment
// ============================================================================

export const LESSON_G3_M3_L8_CPA: LessonContent = {
  lessonId: 'g3-m3-l8-cpa',
  introduction: {
    title: { en: 'Module 3 Assessment', vi: 'Đánh giá Module 3' },
    content: { en: 'Show what you learned about area and perimeter!', vi: 'Cho thấy những gì bạn đã học về diện tích và chu vi!' }
  },
  exercises: [
    {
      id: 'g3-m3-l8-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A rectangle covers 30 square units on a grid. What is its area?', vi: 'Một hình chữ nhật phủ 30 đơn vị vuông trên lưới. Diện tích của nó là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '20 square units', vi: '20 đơn vị vuông' } },
        { id: 'b', content: { en: '30 square units', vi: '30 đơn vị vuông' } },
        { id: 'c', content: { en: '40 square units', vi: '40 đơn vị vuông' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Area = 30 square units!', vi: 'Diện tích = 30 đơn vị vuông!' }
    },
    {
      id: 'g3-m3-l8-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A rectangle is 8 cm long and 5 cm wide. What is the area?', vi: 'Một hình chữ nhật dài 8 cm và rộng 5 cm. Diện tích là bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '13 square cm', vi: '13 cm vuông' } },
        { id: 'b', content: { en: '26 square cm', vi: '26 cm vuông' } },
        { id: 'c', content: { en: '40 square cm', vi: '40 cm vuông' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: 'Area = 8 × 5 = 40 square cm!', vi: 'Diện tích = 8 × 5 = 40 cm vuông!' }
    },
    {
      id: 'g3-m3-l8-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A square has side length 7 m. What is the perimeter?', vi: 'Một hình vuông có cạnh dài 7 m. Chu vi là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '14 m', vi: '14 m' } },
        { id: 'b', content: { en: '21 m', vi: '21 m' } },
        { id: 'c', content: { en: '28 m', vi: '28 m' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: 'Perimeter = 4 × 7 = 28 m!', vi: 'Chu vi = 4 × 7 = 28 m!' }
    },
    {
      id: 'g3-m3-l8-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Match rectangles with BOTH area and perimeter', vi: 'Ghép hình chữ nhật với CẢ diện tích và chu vi' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'rect1', content: 'A=20, P=18' },
        { id: 'rect2', content: 'A=32, P=24' },
        { id: 'rect3', content: 'A=36, P=24' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '5 × 4', vi: '5 × 4' }, correctItemIds: ['rect1'] },
        { id: 'zone2', label: { en: '8 × 4', vi: '8 × 4' }, correctItemIds: ['rect2'] },
        { id: 'zone3', label: { en: '6 × 6', vi: '6 × 6' }, correctItemIds: ['rect3'] }
      ],
      explanation: { en: 'Perfect! You can find both!', vi: 'Hoàn hảo! Bạn có thể tìm cả hai!' }
    },
    {
      id: 'g3-m3-l8-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A rectangle: 10 ft × 6 ft. What is the perimeter?', vi: 'Một hình chữ nhật: 10 ft × 6 ft. Chu vi là bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '16 ft', vi: '16 ft' } },
        { id: 'b', content: { en: '32 ft', vi: '32 ft' } },
        { id: 'c', content: { en: '60 ft', vi: '60 ft' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: 'Perimeter = 2(10+6) = 32 ft!', vi: 'Chu vi = 2(10+6) = 32 ft!' }
    },
    {
      id: 'g3-m3-l8-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which measures space inside a shape?', vi: 'Cái nào đo không gian bên trong hình?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Area', vi: 'Diện tích' } },
        { id: 'b', content: { en: 'Perimeter', vi: 'Chu vi' } },
        { id: 'c', content: { en: 'Length', vi: 'Chiều dài' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Area measures space inside!', vi: 'Diện tích đo không gian bên trong!' }
    },
    {
      id: 'g3-m3-l8-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'A swimming pool is 15 m × 8 m. You need tiles for the bottom (area) and a fence around it (perimeter). How much?', vi: 'Một bể bơi 15 m × 8 m. Bạn cần gạch cho đáy (diện tích) và hàng rào xung quanh (chu vi). Bao nhiêu?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: 'Tiles: 120 sq m, Fence: 46 m', vi: 'Gạch: 120 m vuông, Rào: 46 m' } },
        { id: 'b', content: { en: 'Tiles: 46 sq m, Fence: 120 m', vi: 'Gạch: 46 m vuông, Rào: 120 m' } },
        { id: 'c', content: { en: 'Tiles: 23 sq m, Fence: 120 m', vi: 'Gạch: 23 m vuông, Rào: 120 m' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: 'Area = 120 sq m, Perimeter = 46 m!', vi: 'Diện tích = 120 m vuông, Chu vi = 46 m!' }
    },
    {
      id: 'g3-m3-l8-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Final Assessment: Match all concepts', vi: 'Đánh giá cuối: Ghép tất cả khái niệm' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'Area formula' },
        { id: 'left2', content: 'Perimeter formula' },
        { id: 'left3', content: 'Square area' },
        { id: 'left4', content: 'Square perimeter' }
      ],
      rightItems: [
        { id: 'right1', content: 'Length × Width' },
        { id: 'right2', content: '2(L + W)' },
        { id: 'right3', content: 'Side × Side' },
        { id: 'right4', content: '4 × Side' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Outstanding! You mastered area and perimeter!', vi: 'Xuất sắc! Bạn đã thành thạo diện tích và chu vi!' }
    }
  ],
  summary: {
    title: { en: 'Module 3 Complete! 🎉', vi: 'Hoàn thành Module 3! 🎉' },
    keyPoints: [
      { en: 'You understand area and perimeter', vi: 'Bạn hiểu diện tích và chu vi' },
      { en: 'You can calculate both for rectangles', vi: 'Bạn có thể tính cả hai cho hình chữ nhật' },
      { en: 'You know when to use each concept!', vi: 'Bạn biết khi nào dùng mỗi khái niệm!' }
    ],
    vocabularyReview: [
      { word: 'MASTERY', translation: 'Thành thạo', example: { en: 'You achieved MASTERY!', vi: 'Bạn đã đạt được SỰ THÀNH THẠO!' } }
    ]
  }
};

// ============================================================================
// EXPORT ALL LESSONS
// ============================================================================

export const grade3Module3CPALessons = [
  LESSON_G3_M3_L1_CPA,
  LESSON_G3_M3_L2_CPA,
  LESSON_G3_M3_L3_CPA,
  LESSON_G3_M3_L4_CPA,
  LESSON_G3_M3_L5_CPA,
  LESSON_G3_M3_L6_CPA,
  LESSON_G3_M3_L7_CPA,
  LESSON_G3_M3_L8_CPA
];
