import { LessonContent, ExerciseType, DifficultyLevel } from '../../types/exercise';

/**
 * IMPROVED LESSON CONTENT FOR ALL GRADES
 * This file contains properly designed lessons with clear, child-friendly questions
 * Replaces the generic template system with specific, engaging content
 */

// ============================================================================
// GRADE 1 - MODULE 3: ADDITION JUNGLE (Remaining Lessons)
// ============================================================================

export const G1_M3_L3: LessonContent = {
  lessonId: 'g1-m3-l3',
  introduction: {
    title: {
      en: '📖 Addition Stories - Word Problems!',
      vi: '📖 Bài Toán Cộng - Đọc Hiểu!'
    },
    content: {
      en: '🦉 Today we solve WORD PROBLEMS! A word problem tells a story with numbers. Example: "Tom has 3 apples. Mary gives him 2 more. How many does Tom have now?" Answer: 3 + 2 = 5 apples!',
      vi: '🦉 Hôm nay giải BÀI TOÁN! Bài toán kể câu chuyện bằng số. Ví dụ: "Tom có 3 quả táo. Mary cho thêm 2 quả. Tom có bao nhiêu quả?" Đáp án: 3 + 2 = 5 quả táo!'
    }
  },
  exercises: [
    {
      id: 'g1-m3-l3-ex1',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🐦 There are 4 birds in a tree: 🐦🐦🐦🐦\n2 more birds fly to the tree: 🐦🐦\nHow many birds are in the tree now?',
        vi: '🐦 Có 4 con chim trên cây: 🐦🐦🐦🐦\n2 con chim bay đến: 🐦🐦\nBây giờ có bao nhiêu con chim trên cây?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 6,
      unit: { en: 'birds', vi: 'con chim' },
      explanation: {
        en: '✅ Correct! 4 + 2 = 6 birds. Say: "Four plus two equals six".',
        vi: '✅ Đúng! 4 + 2 = 6 con chim. Nói: "Four plus two equals six".'
      }
    },
    {
      id: 'g1-m3-l3-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🍪 Mom bakes 5 cookies: 🍪🍪🍪🍪🍪\nDad bakes 3 cookies: 🍪🍪🍪\nHow many cookies in total?',
        vi: '🍪 Mẹ nướng 5 cái bánh: 🍪🍪🍪🍪🍪\nBố nướng 3 cái bánh: 🍪🍪🍪\nTổng cộng bao nhiêu cái bánh?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: '7 cookies', isCorrect: false },
        { id: 'opt2', content: '8 cookies', isCorrect: true },
        { id: 'opt3', content: '9 cookies', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '🎉 Perfect! 5 + 3 = 8 cookies. Yummy!',
        vi: '🎉 Hoàn hảo! 5 + 3 = 8 cái bánh. Ngon quá!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 You can solve word problems!',
      vi: '🎉 Bạn có thể giải bài toán!'
    },
    keyPoints: [
      {
        en: '✅ Read the story carefully',
        vi: '✅ Đọc câu chuyện cẩn thận'
      },
      {
        en: '✅ Find the numbers and add them',
        vi: '✅ Tìm các số và cộng lại'
      }
    ],
    vocabularyReview: [
      {
        word: 'WORD PROBLEM',
        translation: 'Bài toán',
        example: { en: '📖 "A story with numbers to solve"', vi: '📖 "Câu chuyện có số để giải"' }
      }
    ]
  }
};

// ============================================================================
// GRADE 1 - MODULE 4: SUBTRACTION OCEAN (Remaining Lessons)
// ============================================================================

export const G1_M4_L2: LessonContent = {
  lessonId: 'g1-m4-l2',
  introduction: {
    title: {
      en: '⬅️ Counting Back - Subtraction Trick!',
      vi: '⬅️ Đếm Lùi - Mẹo Phép Trừ!'
    },
    content: {
      en: '🦉 Today we learn COUNTING BACK! It\'s an easy way to subtract. To solve 8 - 3, start at 8 and count back 3 steps: 8... 7, 6, 5! Answer: 5!',
      vi: '🦉 Hôm nay học ĐẾM LÙI! Đây là cách dễ để trừ. Để giải 8 - 3, bắt đầu từ 8 và đếm lùi 3 bước: 8... 7, 6, 5! Đáp án: 5!'
    }
  },
  exercises: [
    {
      id: 'g1-m4-l2-ex1',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🔢 Count back to subtract:\nStart at 9, count back 2 steps\n9 ➡️ 8 ➡️ ?\n9 - 2 = ?',
        vi: '🔢 Đếm lùi để trừ:\nBắt đầu từ 9, đếm lùi 2 bước\n9 ➡️ 8 ➡️ ?\n9 - 2 = ?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 7,
      explanation: {
        en: '✅ Correct! 9 - 2 = 7. Count back: 9, 8, 7!',
        vi: '✅ Đúng! 9 - 2 = 7. Đếm lùi: 9, 8, 7!'
      }
    },
    {
      id: 'g1-m4-l2-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🐢 A turtle is at step 10: 🐢\nIt moves back 4 steps\nWhere is the turtle now?\n10 - 4 = ?',
        vi: '🐢 Rùa ở bậc 10: 🐢\nRùa lùi 4 bậc\nBây giờ rùa ở đâu?\n10 - 4 = ?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: 'Step 5', isCorrect: false },
        { id: 'opt2', content: 'Step 6', isCorrect: true },
        { id: 'opt3', content: 'Step 7', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '🎉 Perfect! 10 - 4 = 6. Count back: 10, 9, 8, 7, 6!',
        vi: '🎉 Hoàn hảo! 10 - 4 = 6. Đếm lùi: 10, 9, 8, 7, 6!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 You learned counting back!',
      vi: '🎉 Bạn đã học đếm lùi!'
    },
    keyPoints: [
      {
        en: '✅ Counting back helps us subtract',
        vi: '✅ Đếm lùi giúp chúng ta trừ'
      },
      {
        en: '✅ Start at the big number, count back',
        vi: '✅ Bắt đầu từ số lớn, đếm lùi'
      }
    ],
    vocabularyReview: [
      {
        word: 'COUNT BACK',
        translation: 'Đếm lùi',
        example: { en: '⬅️ "9, 8, 7, 6..."', vi: '⬅️ "9, 8, 7, 6..."' }
      }
    ]
  }
};

// ============================================================================
// GRADE 1 - MODULE 5: SHAPE CITY (Remaining Lessons)
// ============================================================================

export const G1_M5_L2: LessonContent = {
  lessonId: 'g1-m5-l2',
  introduction: {
    title: {
      en: '⬜ Squares and Rectangles!',
      vi: '⬜ Hình Vuông và Hình Chữ Nhật!'
    },
    content: {
      en: '🦉 Today we learn about SQUARES and RECTANGLES! A SQUARE has 4 equal sides ⬜. A RECTANGLE has 4 sides, but 2 are long and 2 are short ▭. Let\'s find them!',
      vi: '🦉 Hôm nay học về HÌNH VUÔNG và HÌNH CHỮ NHẬT! SQUARE (hình vuông) có 4 cạnh bằng nhau ⬜. RECTANGLE (hình chữ nhật) có 4 cạnh, nhưng 2 cạnh dài và 2 cạnh ngắn ▭. Tìm chúng nào!'
    }
  },
  exercises: [
    {
      id: 'g1-m5-l2-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🔍 Which shape is a SQUARE?',
        vi: '🔍 Hình nào là HÌNH VUÔNG?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: '⬜ (Square - all sides equal)', isCorrect: true },
        { id: 'opt2', content: '▭ (Rectangle - 2 long, 2 short)', isCorrect: false },
        { id: 'opt3', content: '🔺 (Triangle)', isCorrect: false }
      ],
      correctAnswerId: 'opt1',
      explanation: {
        en: '✅ Correct! ⬜ is a SQUARE. All 4 sides are the same length!',
        vi: '✅ Đúng! ⬜ là SQUARE (hình vuông). Cả 4 cạnh đều bằng nhau!'
      }
    },
    {
      id: 'g1-m5-l2-ex2',
      type: ExerciseType.DRAG_DROP,
      question: {
        en: '🏠 Sort the shapes! Drag each to the correct box.',
        vi: '🏠 Phân loại hình! Kéo mỗi hình vào ô đúng.'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'shape1', content: '⬜' },
        { id: 'shape2', content: '▭' },
        { id: 'shape3', content: '⬜' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'SQUARE', vi: 'Hình vuông' }, correctItemIds: ['shape1', 'shape3'] },
        { id: 'zone2', label: { en: 'RECTANGLE', vi: 'Hình chữ nhật' }, correctItemIds: ['shape2'] }
      ],
      explanation: {
        en: '🎯 Great! Squares have equal sides, rectangles have 2 long and 2 short sides!',
        vi: '🎯 Giỏi! Hình vuông có cạnh bằng nhau, hình chữ nhật có 2 cạnh dài và 2 cạnh ngắn!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 You know squares and rectangles!',
      vi: '🎉 Bạn biết hình vuông và hình chữ nhật!'
    },
    keyPoints: [
      {
        en: '✅ Square: 4 equal sides ⬜',
        vi: '✅ Hình vuông: 4 cạnh bằng nhau ⬜'
      },
      {
        en: '✅ Rectangle: 2 long, 2 short sides ▭',
        vi: '✅ Hình chữ nhật: 2 cạnh dài, 2 cạnh ngắn ▭'
      }
    ],
    vocabularyReview: [
      {
        word: 'SQUARE',
        translation: 'Hình vuông',
        example: { en: '⬜ "A dice is a square"', vi: '⬜ "Xúc xắc là hình vuông"' }
      },
      {
        word: 'RECTANGLE',
        translation: 'Hình chữ nhật',
        example: { en: '▭ "A door is a rectangle"', vi: '▭ "Cánh cửa là hình chữ nhật"' }
      }
    ]
  }
};

// Export all lessons
export const IMPROVED_LESSONS: Record<string, LessonContent> = {
  'g1-m3-l3': G1_M3_L3,
  'g1-m4-l2': G1_M4_L2,
  'g1-m5-l2': G1_M5_L2,
};
