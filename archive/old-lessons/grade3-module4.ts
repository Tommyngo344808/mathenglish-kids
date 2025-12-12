import { LessonContent, ExerciseType, DifficultyLevel } from '../../types/exercise';

/**
 * GRADE 3 - MODULE 4: MEASUREMENT
 * Learning Objectives:
 * - Measure length in meters and centimeters
 * - Measure mass in kilograms and grams
 * - Convert between units
 * 
 * NOTE: Grade 3 uses MORE ENGLISH, less Vietnamese
 */

// LESSON 1: Length in Meters
export const G3_M4_L1: LessonContent = {
  lessonId: 'g3-m4-l1',
  introduction: {
    title: {
      en: '📏 Length in Meters - Measuring Big Things!',
      vi: '📏 Chiều Dài Bằng Mét - Đo Đồ Vật Lớn!'
    },
    content: {
      en: '🦉 Today we learn to measure LENGTH! We use CENTIMETERS (cm) for small things and METERS (m) for big things. Remember: 1 meter = 100 centimeters. A pencil is about 15 cm. A door is about 2 meters tall!',
      vi: '🦉 Hôm nay học đo CHIỀU DÀI! Dùng CENTIMÉT (cm) cho đồ nhỏ và MÉT (m) cho đồ lớn. Nhớ: 1 mét = 100 centimét. Bút chì dài khoảng 15 cm. Cánh cửa cao khoảng 2 mét!'
    }
  },
  exercises: [
    {
      id: 'g3-m4-l1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '📏 How many centimeters are in 1 meter?',
        vi: '📏 1 mét bằng bao nhiêu centimét?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: '10 cm', isCorrect: false },
        { id: 'opt2', content: '50 cm', isCorrect: false },
        { id: 'opt3', content: '100 cm', isCorrect: true },
        { id: 'opt4', content: '1000 cm', isCorrect: false }
      ],
      correctAnswerId: 'opt3',
      explanation: {
        en: '✅ Correct! 1 meter = 100 centimeters. Say: "One meter equals one hundred centimeters"!',
        vi: '✅ Đúng! 1 mét = 100 centimét. Nói: "One meter equals one hundred centimeters"!'
      }
    },
    {
      id: 'g3-m4-l1-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '📏 A rope is 3 meters long.\nHow many centimeters is that?\n3 m = ? cm',
        vi: '📏 Sợi dây dài 3 mét.\nBằng bao nhiêu centimét?\n3 m = ? cm'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 300,
      unit: { en: 'cm', vi: 'cm' },
      explanation: {
        en: '🎉 Excellent! 3 m = 3 × 100 = 300 cm!',
        vi: '🎉 Xuất sắc! 3 m = 3 × 100 = 300 cm!'
      }
    },
    {
      id: 'g3-m4-l1-ex3',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '📏 Convert 250 cm to meters.\n250 cm = ? m (write the whole number)',
        vi: '📏 Đổi 250 cm sang mét.\n250 cm = ? m (viết số nguyên)'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 2,
      unit: { en: 'm', vi: 'm' },
      explanation: {
        en: '✅ Perfect! 250 cm = 2 m 50 cm, or 2 meters (whole number)!',
        vi: '✅ Hoàn hảo! 250 cm = 2 m 50 cm, hoặc 2 mét (số nguyên)!'
      }
    },
    {
      id: 'g3-m4-l1-ex4',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '📏 A classroom is about 8 meters long.\nIs this reasonable? TRUE or FALSE?',
        vi: '📏 Lớp học dài khoảng 8 mét.\nĐiều này hợp lý không? TRUE hay FALSE?'
      },
      statement: {
        en: 'A classroom is about 8 meters long',
        vi: 'Lớp học dài khoảng 8 mét'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: true,
      explanation: {
        en: '✅ TRUE! A typical classroom is 7-10 meters long. That\'s reasonable!',
        vi: '✅ ĐÚNG! Lớp học thông thường dài 7-10 mét. Điều đó hợp lý!'
      }
    },
    {
      id: 'g3-m4-l1-ex5',
      type: ExerciseType.MATCHING,
      question: {
        en: '📏 Match each object with the best unit to measure it!',
        vi: '📏 Ghép mỗi vật với đơn vị đo phù hợp!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      leftItems: [
        { id: 'obj1', content: 'Pencil ✏️' },
        { id: 'obj2', content: 'Door 🚪' },
        { id: 'obj3', content: 'Eraser 🧹' },
        { id: 'obj4', content: 'Classroom 🏫' }
      ],
      rightItems: [
        { id: 'unit1', content: 'Centimeters (cm)' },
        { id: 'unit2', content: 'Meters (m)' },
        { id: 'unit3', content: 'Centimeters (cm)' },
        { id: 'unit4', content: 'Meters (m)' }
      ],
      correctPairs: [
        { leftId: 'obj1', rightId: 'unit1' },
        { leftId: 'obj2', rightId: 'unit2' },
        { leftId: 'obj3', rightId: 'unit3' },
        { leftId: 'obj4', rightId: 'unit4' }
      ],
      explanation: {
        en: '🎉 Great! Small things: cm. Big things: m!',
        vi: '🎉 Giỏi! Đồ nhỏ: cm. Đồ lớn: m!'
      }
    },
    {
      id: 'g3-m4-l1-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '📏 How many centimeters in 5 meters?\n5 m = ? cm',
        vi: '📏 5 mét bằng bao nhiêu centimét?\n5 m = ? cm'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 500,
      unit: { en: 'cm', vi: 'cm' },
      explanation: {
        en: '✅ Perfect! 5 m = 5 × 100 = 500 cm!',
        vi: '✅ Hoàn hảo! 5 m = 5 × 100 = 500 cm!'
      }
    },
    {
      id: 'g3-m4-l1-ex7',
      type: ExerciseType.SORTING,
      question: {
        en: '📏 Put these lengths in order from SHORTEST to LONGEST!',
        vi: '📏 Sắp xếp các chiều dài từ NGẮN đến DÀI!'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      items: [
        { id: 'len1', content: '50 cm' },
        { id: 'len2', content: '2 m' },
        { id: 'len3', content: '150 cm' },
        { id: 'len4', content: '1 m' }
      ],
      correctOrder: ['len1', 'len4', 'len3', 'len2'],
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
      id: 'g3-m4-l1-ex8',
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
        en: '🎉 Amazing! 4 m = 4 × 100 = 400 cm!',
        vi: '🎉 Tuyệt vời! 4 m = 4 × 100 = 400 cm!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 You can measure length!',
      vi: '🎉 Bạn có thể đo chiều dài!'
    },
    keyPoints: [
      {
        en: '✅ 1 meter = 100 centimeters',
        vi: '✅ 1 mét = 100 centimét'
      },
      {
        en: '✅ Use cm for small things, m for big things',
        vi: '✅ Dùng cm cho đồ nhỏ, m cho đồ lớn'
      },
      {
        en: '✅ To convert: m to cm (multiply by 100), cm to m (divide by 100)',
        vi: '✅ Để đổi: m sang cm (nhân 100), cm sang m (chia 100)'
      }
    ],
    vocabularyReview: [
      {
        word: 'CENTIMETER (cm)',
        translation: 'Centimét',
        example: { 
          en: '📏 "A pencil is 15 centimeters long"', 
          vi: '📏 "Bút chì dài 15 centimét"' 
        }
      },
      {
        word: 'METER (m)',
        translation: 'Mét',
        example: { 
          en: '📐 "A door is 2 meters tall"', 
          vi: '📐 "Cánh cửa cao 2 mét"' 
        }
      },
      {
        word: 'LENGTH',
        translation: 'Chiều dài',
        example: { 
          en: '↔️ "Measure the length"', 
          vi: '↔️ "Đo chiều dài"' 
        }
      }
    ]
  }
};

// LESSON 2: Mass in Kilograms
export const G3_M4_L2: LessonContent = {
  lessonId: 'g3-m4-l2',
  introduction: {
    title: {
      en: '⚖️ Mass in Kilograms - Measuring Weight!',
      vi: '⚖️ Khối Lượng Bằng Kilogram - Đo Cân Nặng!'
    },
    content: {
      en: '🦉 Today we learn to measure MASS (weight)! We use GRAMS (g) for light things and KILOGRAMS (kg) for heavy things. Remember: 1 kilogram = 1000 grams. An apple weighs about 200 g. A bag of rice weighs 5 kg!',
      vi: '🦉 Hôm nay học đo KHỐI LƯỢNG (cân nặng)! Dùng GRAMS (g) cho đồ nhẹ và KILOGRAMS (kg) cho đồ nặng. Nhớ: 1 kilogram = 1000 grams. Táo nặng khoảng 200 g. Túi gạo nặng 5 kg!'
    }
  },
  exercises: [
    {
      id: 'g3-m4-l2-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '⚖️ How many grams are in 1 kilogram?',
        vi: '⚖️ 1 kilogram bằng bao nhiêu grams?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: '10 g', isCorrect: false },
        { id: 'opt2', content: '100 g', isCorrect: false },
        { id: 'opt3', content: '1000 g', isCorrect: true },
        { id: 'opt4', content: '10000 g', isCorrect: false }
      ],
      correctAnswerId: 'opt3',
      explanation: {
        en: '✅ Correct! 1 kilogram = 1000 grams. Say: "One kilogram equals one thousand grams"!',
        vi: '✅ Đúng! 1 kilogram = 1000 grams. Nói: "One kilogram equals one thousand grams"!'
      }
    },
    {
      id: 'g3-m4-l2-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🍉 A watermelon weighs 4 kg.\nHow many grams is that?\n4 kg = ? g',
        vi: '🍉 Dưa hấu nặng 4 kg.\nBằng bao nhiêu grams?\n4 kg = ? g'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 4000,
      unit: { en: 'g', vi: 'g' },
      explanation: {
        en: '🎉 Excellent! 4 kg = 4 × 1000 = 4000 g!',
        vi: '🎉 Xuất sắc! 4 kg = 4 × 1000 = 4000 g!'
      }
    },
    {
      id: 'g3-m4-l2-ex3',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '⚖️ Convert 3500 g to kilograms.\n3500 g = ? kg (write the whole number)',
        vi: '⚖️ Đổi 3500 g sang kilograms.\n3500 g = ? kg (viết số nguyên)'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 3,
      unit: { en: 'kg', vi: 'kg' },
      explanation: {
        en: '✅ Perfect! 3500 g = 3 kg 500 g, or 3 kilograms (whole number)!',
        vi: '✅ Hoàn hảo! 3500 g = 3 kg 500 g, hoặc 3 kilograms (số nguyên)!'
      }
    },
    {
      id: 'g3-m4-l2-ex4',
      type: ExerciseType.MATCHING,
      question: {
        en: '⚖️ Match each item with its approximate weight!',
        vi: '⚖️ Ghép mỗi vật với cân nặng gần đúng!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      leftItems: [
        { id: 'obj1', content: '🍎 Apple' },
        { id: 'obj2', content: '📚 Textbook' },
        { id: 'obj3', content: '🎒 Backpack' },
        { id: 'obj4', content: '🚗 Car' }
      ],
      rightItems: [
        { id: 'wt1', content: '200 g' },
        { id: 'wt2', content: '500 g' },
        { id: 'wt3', content: '3 kg' },
        { id: 'wt4', content: '1000 kg' }
      ],
      correctPairs: [
        { leftId: 'obj1', rightId: 'wt1' },
        { leftId: 'obj2', rightId: 'wt2' },
        { leftId: 'obj3', rightId: 'wt3' },
        { leftId: 'obj4', rightId: 'wt4' }
      ],
      explanation: {
        en: '🎉 Great! Apple: 200g, Book: 500g, Backpack: 3kg, Car: 1000kg!',
        vi: '🎉 Giỏi! Táo: 200g, Sách: 500g, Ba lô: 3kg, Xe: 1000kg!'
      }
    },
    {
      id: 'g3-m4-l2-ex5',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '⚖️ An apple weighs about 2 kilograms.\nIs this reasonable? TRUE or FALSE?',
        vi: '⚖️ Táo nặng khoảng 2 kilograms.\nĐiều này hợp lý không? TRUE hay FALSE?'
      },
      statement: {
        en: 'An apple weighs about 2 kg',
        vi: 'Táo nặng khoảng 2 kg'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: false,
      explanation: {
        en: '❌ FALSE! An apple weighs about 200 grams, not 2 kilograms. That would be too heavy!',
        vi: '❌ SAI! Táo nặng khoảng 200 grams, không phải 2 kilograms. Nặng quá!'
      }
    },
    {
      id: 'g3-m4-l2-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '⚖️ How many grams in 2 kilograms?\n2 kg = ? g',
        vi: '⚖️ 2 kilograms bằng bao nhiêu grams?\n2 kg = ? g'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 2000,
      unit: { en: 'g', vi: 'g' },
      explanation: {
        en: '✅ Perfect! 2 kg = 2 × 1000 = 2000 g!',
        vi: '✅ Hoàn hảo! 2 kg = 2 × 1000 = 2000 g!'
      }
    },
    {
      id: 'g3-m4-l2-ex7',
      type: ExerciseType.SORTING,
      question: {
        en: '⚖️ Put these weights in order from LIGHTEST to HEAVIEST!',
        vi: '⚖️ Sắp xếp các cân nặng từ NHẸ đến NẶNG!'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      items: [
        { id: 'wt1', content: '500 g' },
        { id: 'wt2', content: '2 kg' },
        { id: 'wt3', content: '1500 g' },
        { id: 'wt4', content: '1 kg' }
      ],
      correctOrder: ['wt1', 'wt4', 'wt3', 'wt2'],
      sortCriteria: {
        en: 'Lightest to Heaviest',
        vi: 'Từ nhẹ đến nặng'
      },
      explanation: {
        en: '🎉 Perfect! 500 g, 1 kg (1000 g), 1500 g, 2 kg (2000 g)!',
        vi: '🎉 Hoàn hảo! 500 g, 1 kg (1000 g), 1500 g, 2 kg (2000 g)!'
      }
    },
    {
      id: 'g3-m4-l2-ex8',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎯 Challenge! A bag of rice weighs 5 kg.\nHow many grams is that?\n5 kg = ? g',
        vi: '🎯 Thử thách! Túi gạo nặng 5 kg.\nBằng bao nhiêu grams?\n5 kg = ? g'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 5000,
      unit: { en: 'g', vi: 'g' },
      explanation: {
        en: '🎉 Amazing! 5 kg = 5 × 1000 = 5000 g!',
        vi: '🎉 Tuyệt vời! 5 kg = 5 × 1000 = 5000 g!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 You can measure mass!',
      vi: '🎉 Bạn có thể đo khối lượng!'
    },
    keyPoints: [
      {
        en: '✅ 1 kilogram = 1000 grams',
        vi: '✅ 1 kilogram = 1000 grams'
      },
      {
        en: '✅ Use g for light things, kg for heavy things',
        vi: '✅ Dùng g cho đồ nhẹ, kg cho đồ nặng'
      },
      {
        en: '✅ To convert: kg to g (multiply by 1000), g to kg (divide by 1000)',
        vi: '✅ Để đổi: kg sang g (nhân 1000), g sang kg (chia 1000)'
      }
    ],
    vocabularyReview: [
      {
        word: 'GRAM (g)',
        translation: 'Gram',
        example: { 
          en: '⚖️ "An apple weighs 200 grams"', 
          vi: '⚖️ "Táo nặng 200 grams"' 
        }
      },
      {
        word: 'KILOGRAM (kg)',
        translation: 'Kilogram',
        example: { 
          en: '⚖️ "A bag of rice weighs 5 kilograms"', 
          vi: '⚖️ "Túi gạo nặng 5 kilograms"' 
        }
      },
      {
        word: 'MASS / WEIGHT',
        translation: 'Khối lượng / Cân nặng',
        example: { 
          en: '⚖️ "Measure the weight"', 
          vi: '⚖️ "Đo cân nặng"' 
        }
      }
    ]
  }
};
