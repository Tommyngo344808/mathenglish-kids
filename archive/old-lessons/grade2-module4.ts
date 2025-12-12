import { LessonContent, ExerciseType, DifficultyLevel } from '../../types/exercise';

/**
 * GRADE 2 - MODULE 4: MEASUREMENT
 * Learning Objectives:
 * - Measure length using rulers
 * - Understand units: cm, m
 * - Compare lengths
 */

// LESSON 1: Measuring Length
export const G2_M4_L1: LessonContent = {
  lessonId: 'g2-m4-l1',
  introduction: {
    title: {
      en: '📏 Measuring Length - Using a Ruler!',
      vi: '📏 Đo Chiều Dài - Dùng Thước Kẻ!'
    },
    content: {
      en: '🦉 Today we learn to MEASURE! We use a RULER to measure length. The unit is CENTIMETER (cm). A pencil might be 15 cm long. A book might be 20 cm long. Let\'s practice measuring!',
      vi: '🦉 Hôm nay học ĐO! Dùng THƯỚC KẺ để đo chiều dài. Đơn vị là CENTIMÉT (cm). Cây bút chì dài khoảng 15 cm. Quyển sách dài khoảng 20 cm. Luyện đo nào!'
    }
  },
  exercises: [
    {
      id: 'g2-m4-l1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '📏 A pencil is 12 cm long.\nWhich unit did we use?',
        vi: '📏 Cây bút chì dài 12 cm.\nChúng ta dùng đơn vị gì?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: 'Centimeter (cm)', isCorrect: true },
        { id: 'opt2', content: 'Meter (m)', isCorrect: false },
        { id: 'opt3', content: 'Kilometer (km)', isCorrect: false }
      ],
      correctAnswerId: 'opt1',
      explanation: {
        en: '✅ Correct! We use CENTIMETER (cm) for small things like pencils!',
        vi: '✅ Đúng! Dùng CENTIMÉT (cm) cho đồ vật nhỏ như bút chì!'
      }
    },
    {
      id: 'g2-m4-l1-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '📏 Which is LONGER?\nPencil A: 15 cm\nPencil B: 12 cm',
        vi: '📏 Cái nào DÀI HƠN?\nBút A: 15 cm\nBút B: 12 cm'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: 'Pencil A (15 cm)', isCorrect: true },
        { id: 'opt2', content: 'Pencil B (12 cm)', isCorrect: false },
        { id: 'opt3', content: 'Same length', isCorrect: false }
      ],
      correctAnswerId: 'opt1',
      explanation: {
        en: '✅ Perfect! Pencil A is longer. 15 cm > 12 cm!',
        vi: '✅ Hoàn hảo! Bút A dài hơn. 15 cm > 12 cm!'
      }
    },
    {
      id: 'g2-m4-l1-ex3',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '📏 A book is 18 cm long.\nA ruler is 30 cm long.\nHow much longer is the ruler?',
        vi: '📏 Quyển sách dài 18 cm.\nThước kẻ dài 30 cm.\nThước dài hơn bao nhiêu?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 12,
      unit: { en: 'cm', vi: 'cm' },
      explanation: {
        en: '🎉 Excellent! 30 - 18 = 12 cm. The ruler is 12 cm longer!',
        vi: '🎉 Xuất sắc! 30 - 18 = 12 cm. Thước dài hơn 12 cm!'
      }
    },
    {
      id: 'g2-m4-l1-ex4',
      type: ExerciseType.SORTING,
      question: {
        en: '📏 Put these objects in order from SHORTEST to LONGEST!',
        vi: '📏 Sắp xếp các vật từ NGẮN đến DÀI!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 20,
      items: [
        { id: 'obj1', content: 'Eraser: 5 cm' },
        { id: 'obj2', content: 'Pencil: 15 cm' },
        { id: 'obj3', content: 'Book: 25 cm' },
        { id: 'obj4', content: 'Ruler: 30 cm' }
      ],
      correctOrder: ['obj1', 'obj2', 'obj3', 'obj4'],
      sortCriteria: {
        en: 'Shortest to Longest',
        vi: 'Từ ngắn đến dài'
      },
      explanation: {
        en: '🎉 Perfect! Correct order: 5 cm, 15 cm, 25 cm, 30 cm!',
        vi: '🎉 Hoàn hảo! Thứ tự đúng: 5 cm, 15 cm, 25 cm, 30 cm!'
      }
    },
    {
      id: 'g2-m4-l1-ex5',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '📏 A crayon is 8 cm long.\nA pencil is 12 cm long.\nIs the crayon longer?',
        vi: '📏 Bút sáp dài 8 cm.\nBút chì dài 12 cm.\nBút sáp dài hơn phải không?'
      },
      statement: {
        en: 'The crayon is longer than the pencil',
        vi: 'Bút sáp dài hơn bút chì'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: false,
      explanation: {
        en: '❌ FALSE! The crayon is shorter. 8 cm < 12 cm!',
        vi: '❌ SAI! Bút sáp ngắn hơn. 8 cm < 12 cm!'
      }
    },
    {
      id: 'g2-m4-l1-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '📏 Two pencils together are 30 cm long.\nEach pencil is the same length.\nHow long is one pencil?',
        vi: '📏 Hai bút chì ghép lại dài 30 cm.\nMỗi bút dài bằng nhau.\nMột bút dài bao nhiêu?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 15,
      unit: { en: 'cm', vi: 'cm' },
      explanation: {
        en: '🎉 Excellent! 30 ÷ 2 = 15 cm. Each pencil is 15 cm long!',
        vi: '🎉 Xuất sắc! 30 ÷ 2 = 15 cm. Mỗi bút dài 15 cm!'
      }
    },
    {
      id: 'g2-m4-l1-ex7',
      type: ExerciseType.MATCHING,
      question: {
        en: '📏 Match each object with a reasonable length!',
        vi: '📏 Ghép mỗi vật với chiều dài hợp lý!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      leftItems: [
        { id: 'obj1', content: 'Eraser 🧹' },
        { id: 'obj2', content: 'Pencil ✏️' },
        { id: 'obj3', content: 'Notebook 📓' }
      ],
      rightItems: [
        { id: 'len1', content: '5 cm' },
        { id: 'len2', content: '15 cm' },
        { id: 'len3', content: '25 cm' }
      ],
      correctPairs: [
        { leftId: 'obj1', rightId: 'len1' },
        { leftId: 'obj2', rightId: 'len2' },
        { leftId: 'obj3', rightId: 'len3' }
      ],
      explanation: {
        en: '🎉 Great! Eraser: 5 cm, Pencil: 15 cm, Notebook: 25 cm!',
        vi: '🎉 Giỏi! Tẩy: 5 cm, Bút: 15 cm, Vở: 25 cm!'
      }
    },
    {
      id: 'g2-m4-l1-ex8',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎯 Challenge! A ribbon is 50 cm long.\nYou cut off 18 cm.\nHow much ribbon is left?',
        vi: '🎯 Thử thách! Dải ruy băng dài 50 cm.\nBạn cắt bỏ 18 cm.\nCòn lại bao nhiêu?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 32,
      unit: { en: 'cm', vi: 'cm' },
      explanation: {
        en: '🎉 Amazing! 50 - 18 = 32 cm left!',
        vi: '🎉 Tuyệt vời! 50 - 18 = 32 cm còn lại!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 You learned to measure length!',
      vi: '🎉 Bạn đã học đo chiều dài!'
    },
    keyPoints: [
      {
        en: '✅ Use a ruler to measure length',
        vi: '✅ Dùng thước kẻ để đo chiều dài'
      },
      {
        en: '✅ Centimeter (cm) is used for small objects',
        vi: '✅ Centimét (cm) dùng cho đồ vật nhỏ'
      },
      {
        en: '✅ Compare lengths: longer, shorter, same',
        vi: '✅ So sánh: dài hơn, ngắn hơn, bằng nhau'
      }
    ],
    vocabularyReview: [
      {
        word: 'LENGTH',
        translation: 'Chiều dài',
        example: { 
          en: '📏 "The pencil\'s length is 15 cm"', 
          vi: '📏 "Chiều dài cây bút là 15 cm"' 
        }
      },
      {
        word: 'CENTIMETER (cm)',
        translation: 'Centimét',
        example: { 
          en: '📐 "The book is 20 centimeters long"', 
          vi: '📐 "Quyển sách dài 20 centimét"' 
        }
      },
      {
        word: 'LONGER / SHORTER',
        translation: 'Dài hơn / Ngắn hơn',
        example: { 
          en: '↔️ "15 cm is longer than 12 cm"', 
          vi: '↔️ "15 cm dài hơn 12 cm"' 
        }
      }
    ]
  }
};

// LESSON 2: Meters and Centimeters
export const G2_M4_L2: LessonContent = {
  lessonId: 'g2-m4-l2',
  introduction: {
    title: {
      en: '📐 Meters - Measuring Big Things!',
      vi: '📐 Mét - Đo Đồ Vật Lớn!'
    },
    content: {
      en: '🦉 For BIG things, we use METERS (m)! 1 meter = 100 centimeters. A door is about 2 meters tall. A classroom is about 8 meters long. Remember: 1 m = 100 cm!',
      vi: '🦉 Với đồ vật LỚN, dùng MÉT (m)! 1 mét = 100 centimét. Cánh cửa cao khoảng 2 mét. Lớp học dài khoảng 8 mét. Nhớ: 1 m = 100 cm!'
    }
  },
  exercises: [
    {
      id: 'g2-m4-l2-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '📐 How many centimeters in 1 meter?',
        vi: '📐 1 mét bằng bao nhiêu centimét?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: '10 cm', isCorrect: false },
        { id: 'opt2', content: '100 cm', isCorrect: true },
        { id: 'opt3', content: '1000 cm', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '✅ Correct! 1 meter = 100 centimeters!',
        vi: '✅ Đúng! 1 mét = 100 centimét!'
      }
    },
    {
      id: 'g2-m4-l2-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '📐 A door is 2 meters tall.\nHow many centimeters is that?\n2 m = ? cm',
        vi: '📐 Cánh cửa cao 2 mét.\nBằng bao nhiêu centimét?\n2 m = ? cm'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 200,
      unit: { en: 'cm', vi: 'cm' },
      explanation: {
        en: '🎉 Perfect! 2 m = 200 cm. (2 × 100 = 200)',
        vi: '🎉 Hoàn hảo! 2 m = 200 cm. (2 × 100 = 200)'
      }
    },
    {
      id: 'g2-m4-l2-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '📐 Which unit should we use to measure a classroom?',
        vi: '📐 Nên dùng đơn vị nào để đo lớp học?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: 'Centimeters (cm)', isCorrect: false },
        { id: 'opt2', content: 'Meters (m)', isCorrect: true }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '✅ Correct! Use METERS for big things like classrooms!',
        vi: '✅ Đúng! Dùng MÉT cho đồ vật lớn như lớp học!'
      }
    },
    {
      id: 'g2-m4-l2-ex4',
      type: ExerciseType.MATCHING,
      question: {
        en: '📐 Match each object with the best unit to measure it!',
        vi: '📐 Ghép mỗi vật với đơn vị đo phù hợp!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 20,
      leftItems: [
        { id: 'obj1', content: 'Pencil ✏️' },
        { id: 'obj2', content: 'Door 🚪' },
        { id: 'obj3', content: 'Eraser 🧹' }
      ],
      rightItems: [
        { id: 'unit1', content: 'Centimeters (cm)' },
        { id: 'unit2', content: 'Meters (m)' },
        { id: 'unit3', content: 'Centimeters (cm)' }
      ],
      correctPairs: [
        { leftId: 'obj1', rightId: 'unit1' },
        { leftId: 'obj2', rightId: 'unit2' },
        { leftId: 'obj3', rightId: 'unit3' }
      ],
      explanation: {
        en: '🎉 Great! Small things: cm. Big things: m!',
        vi: '🎉 Giỏi! Đồ nhỏ: cm. Đồ lớn: m!'
      }
    },
    {
      id: 'g2-m4-l2-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '📐 How many centimeters in 3 meters?\n3 m = ? cm',
        vi: '📐 3 mét bằng bao nhiêu centimét?\n3 m = ? cm'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 300,
      unit: { en: 'cm', vi: 'cm' },
      explanation: {
        en: '✅ Perfect! 3 m = 300 cm. (3 × 100 = 300)',
        vi: '✅ Hoàn hảo! 3 m = 300 cm. (3 × 100 = 300)'
      }
    },
    {
      id: 'g2-m4-l2-ex6',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '📐 Look at this:\n5 meters = 500 centimeters\nIs this correct?',
        vi: '📐 Nhìn câu này:\n5 mét = 500 centimét\nĐúng không?'
      },
      statement: {
        en: '5 m = 500 cm',
        vi: '5 m = 500 cm'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: true,
      explanation: {
        en: '✅ TRUE! 5 m = 500 cm. (5 × 100 = 500)',
        vi: '✅ ĐÚNG! 5 m = 500 cm. (5 × 100 = 500)'
      }
    },
    {
      id: 'g2-m4-l2-ex7',
      type: ExerciseType.SORTING,
      question: {
        en: '📐 Put these lengths in order from SHORTEST to LONGEST!',
        vi: '📐 Sắp xếp các chiều dài từ NGẮN đến DÀI!'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      items: [
        { id: 'len1', content: '150 cm' },
        { id: 'len2', content: '2 m' },
        { id: 'len3', content: '50 cm' },
        { id: 'len4', content: '1 m' }
      ],
      correctOrder: ['len3', 'len4', 'len1', 'len2'],
      sortCriteria: {
        en: 'Shortest to Longest',
        vi: 'Từ ngắn đến dài'
      },
      explanation: {
        en: '🎉 Perfect! 50 cm, 1 m (100 cm), 150 cm, 2 m (200 cm)!',
        vi: '🎉 Hoàn hảo! 50 cm, 1 m (100 cm), 150 cm, 2 m (200 cm)!'
      }
    },
    {
      id: 'g2-m4-l2-ex8',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎯 Challenge! A rope is 4 meters long.\nHow many centimeters is that?\n4 m = ? cm',
        vi: '🎯 Thử thách! Sợi dây dài 4 mét.\nBằng bao nhiêu centimét?\n4 m = ? cm'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 400,
      unit: { en: 'cm', vi: 'cm' },
      explanation: {
        en: '🎉 Amazing! 4 m = 400 cm. (4 × 100 = 400)',
        vi: '🎉 Tuyệt vời! 4 m = 400 cm. (4 × 100 = 400)'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 You know meters and centimeters!',
      vi: '🎉 Bạn biết mét và centimét!'
    },
    keyPoints: [
      {
        en: '✅ 1 meter = 100 centimeters',
        vi: '✅ 1 mét = 100 centimét'
      },
      {
        en: '✅ Use cm for small things, m for big things',
        vi: '✅ Dùng cm cho đồ nhỏ, m cho đồ lớn'
      }
    ],
    vocabularyReview: [
      {
        word: 'METER (m)',
        translation: 'Mét',
        example: { 
          en: '📐 "The door is 2 meters tall"', 
          vi: '📐 "Cánh cửa cao 2 mét"' 
        }
      },
      {
        word: 'CONVERT',
        translation: 'Chuyển đổi',
        example: { 
          en: '🔄 "Convert 3 m to cm: 3 m = 300 cm"', 
          vi: '🔄 "Chuyển 3 m sang cm: 3 m = 300 cm"' 
        }
      }
    ]
  }
};
