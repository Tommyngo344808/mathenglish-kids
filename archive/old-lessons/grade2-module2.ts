import { LessonContent, ExerciseType, DifficultyLevel } from '../../types/exercise';

/**
 * GRADE 2 - MODULE 2: ADDITION WITH REGROUPING
 * Learning Objectives:
 * - Add 2-digit numbers with regrouping (carrying)
 * - Understand place value in addition
 * - Use vertical addition format
 */

// LESSON 1: Regrouping Ones
export const G2_M2_L1: LessonContent = {
  lessonId: 'g2-m2-l1',
  introduction: {
    title: {
      en: '🎒 Regrouping Ones - Carrying Over!',
      vi: '🎒 Nhớ Hàng Đơn Vị - Nhớ Sang!'
    },
    content: {
      en: '🦉 Today we learn REGROUPING! When ones add up to 10 or more, we "carry" to tens. Example: 27 + 15. Ones: 7+5=12 (that\'s 1 ten and 2 ones). Carry the 1 to tens! Tens: 2+1+1=4. Answer: 42!',
      vi: '🦉 Hôm nay học NHỚ! Khi đơn vị cộng lại được 10 trở lên, ta "nhớ" sang chục. Ví dụ: 27 + 15. Đơn vị: 7+5=12 (là 1 chục 2 đơn vị). Nhớ 1 sang chục! Chục: 2+1+1=4. Đáp án: 42!'
    }
  },
  exercises: [
    {
      id: 'g2-m2-l1-ex1',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🔢 Add the ones first:\n7 + 5 = ?\nHow many ones?',
        vi: '🔢 Cộng đơn vị trước:\n7 + 5 = ?\nBao nhiêu đơn vị?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 12,
      explanation: {
        en: '✅ Correct! 7 + 5 = 12. That\'s 1 ten and 2 ones!',
        vi: '✅ Đúng! 7 + 5 = 12. Đó là 1 chục và 2 đơn vị!'
      }
    },
    {
      id: 'g2-m2-l1-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎯 Now solve:\n27 + 15 = ?\nRemember to carry!',
        vi: '🎯 Bây giờ tính:\n27 + 15 = ?\nNhớ nhớ sang chục!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 42,
      explanation: {
        en: '🎉 Perfect! 27 + 15 = 42. Ones: 7+5=12 (write 2, carry 1). Tens: 2+1+1=4!',
        vi: '🎉 Hoàn hảo! 27 + 15 = 42. Đơn vị: 7+5=12 (viết 2, nhớ 1). Chục: 2+1+1=4!'
      }
    },
    {
      id: 'g2-m2-l1-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🔢 What is 38 + 24?',
        vi: '🔢 38 + 24 bằng bao nhiêu?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: '52', isCorrect: false },
        { id: 'opt2', content: '62', isCorrect: true },
        { id: 'opt3', content: '72', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '✅ Correct! 38 + 24 = 62. Ones: 8+4=12 (write 2, carry 1). Tens: 3+2+1=6!',
        vi: '✅ Đúng! 38 + 24 = 62. Đơn vị: 8+4=12 (viết 2, nhớ 1). Chục: 3+2+1=6!'
      }
    },
    {
      id: 'g2-m2-l1-ex4',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🔢 Solve: 46 + 37 = ?',
        vi: '🔢 Tính: 46 + 37 = ?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 83,
      explanation: {
        en: '🎉 Perfect! 46 + 37 = 83. Ones: 6+7=13 (write 3, carry 1). Tens: 4+3+1=8!',
        vi: '🎉 Hoàn hảo! 46 + 37 = 83. Đơn vị: 6+7=13 (viết 3, nhớ 1). Chục: 4+3+1=8!'
      }
    },
    {
      id: 'g2-m2-l1-ex5',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '🔢 Look at this:\n29 + 13 = 42\nIs this correct?',
        vi: '🔢 Nhìn câu này:\n29 + 13 = 42\nĐúng không?'
      },
      statement: {
        en: '29 + 13 = 42',
        vi: '29 + 13 = 42'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: true,
      explanation: {
        en: '✅ TRUE! Ones: 9+3=12 (write 2, carry 1). Tens: 2+1+1=4. Answer: 42!',
        vi: '✅ ĐÚNG! Đơn vị: 9+3=12 (viết 2, nhớ 1). Chục: 2+1+1=4. Đáp án: 42!'
      }
    },
    {
      id: 'g2-m2-l1-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🔢 What is 57 + 28?',
        vi: '🔢 57 + 28 bằng bao nhiêu?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: '75', isCorrect: false },
        { id: 'opt2', content: '85', isCorrect: true },
        { id: 'opt3', content: '95', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '✅ Correct! 57 + 28 = 85. Ones: 7+8=15 (write 5, carry 1). Tens: 5+2+1=8!',
        vi: '✅ Đúng! 57 + 28 = 85. Đơn vị: 7+8=15 (viết 5, nhớ 1). Chục: 5+2+1=8!'
      }
    },
    {
      id: 'g2-m2-l1-ex7',
      type: ExerciseType.MATCHING,
      question: {
        en: '🔢 Match each addition with its answer!',
        vi: '🔢 Ghép mỗi phép cộng với đáp án!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      leftItems: [
        { id: 'add1', content: '18 + 14' },
        { id: 'add2', content: '25 + 17' },
        { id: 'add3', content: '36 + 28' }
      ],
      rightItems: [
        { id: 'ans1', content: '32' },
        { id: 'ans2', content: '42' },
        { id: 'ans3', content: '64' }
      ],
      correctPairs: [
        { leftId: 'add1', rightId: 'ans1' },
        { leftId: 'add2', rightId: 'ans2' },
        { leftId: 'add3', rightId: 'ans3' }
      ],
      explanation: {
        en: '🎉 Excellent! 18+14=32, 25+17=42, 36+28=64!',
        vi: '🎉 Xuất sắc! 18+14=32, 25+17=42, 36+28=64!'
      }
    },
    {
      id: 'g2-m2-l1-ex8',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎯 Challenge! 68 + 25 = ?',
        vi: '🎯 Thử thách! 68 + 25 = ?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 93,
      explanation: {
        en: '🎉 Amazing! 68 + 25 = 93. Ones: 8+5=13 (write 3, carry 1). Tens: 6+2+1=9!',
        vi: '🎉 Tuyệt vời! 68 + 25 = 93. Đơn vị: 8+5=13 (viết 3, nhớ 1). Chục: 6+2+1=9!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 You learned regrouping!',
      vi: '🎉 Bạn đã học nhớ!'
    },
    keyPoints: [
      {
        en: '✅ When ones add to 10 or more, carry to tens',
        vi: '✅ Khi đơn vị cộng được 10 trở lên, nhớ sang chục'
      },
      {
        en: '✅ Add ones first, then tens',
        vi: '✅ Cộng đơn vị trước, rồi cộng chục'
      }
    ],
    vocabularyReview: [
      {
        word: 'REGROUP / CARRY',
        translation: 'Nhớ',
        example: { 
          en: '🎒 "7+5=12, carry 1 to tens"', 
          vi: '🎒 "7+5=12, nhớ 1 sang chục"' 
        }
      }
    ]
  }
};

// LESSON 2: Vertical Addition
export const G2_M2_L2: LessonContent = {
  lessonId: 'g2-m2-l2',
  introduction: {
    title: {
      en: '📝 Vertical Addition - Stack and Add!',
      vi: '📝 Đặt Tính - Xếp và Cộng!'
    },
    content: {
      en: '🦉 Let\'s write addition VERTICALLY! Stack numbers: ones under ones, tens under tens. Add from right to left. Example:\n  27\n+ 15\n----\n  42',
      vi: '🦉 Viết phép cộng ĐỨNG! Xếp số: đơn vị dưới đơn vị, chục dưới chục. Cộng từ phải sang trái. Ví dụ:\n  27\n+ 15\n----\n  42'
    }
  },
  exercises: [
    {
      id: 'g2-m2-l2-ex1',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '📝 Solve:\n  34\n+ 28\n----\n  ?',
        vi: '📝 Tính:\n  34\n+ 28\n----\n  ?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 62,
      explanation: {
        en: '✅ Perfect! 34 + 28 = 62. Ones: 4+8=12 (write 2, carry 1). Tens: 3+2+1=6!',
        vi: '✅ Hoàn hảo! 34 + 28 = 62. Đơn vị: 4+8=12 (viết 2, nhớ 1). Chục: 3+2+1=6!'
      }
    },
    {
      id: 'g2-m2-l2-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '📝 Solve:\n  56\n+ 37\n----\n  ?',
        vi: '📝 Tính:\n  56\n+ 37\n----\n  ?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 93,
      explanation: {
        en: '🎉 Excellent! 56 + 37 = 93. Ones: 6+7=13 (write 3, carry 1). Tens: 5+3+1=9!',
        vi: '🎉 Xuất sắc! 56 + 37 = 93. Đơn vị: 6+7=13 (viết 3, nhớ 1). Chục: 5+3+1=9!'
      }
    },
    {
      id: 'g2-m2-l2-ex3',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '📝 Solve:\n  47\n+ 26\n----\n  ?',
        vi: '📝 Tính:\n  47\n+ 26\n----\n  ?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 73,
      explanation: {
        en: '✅ Perfect! 47 + 26 = 73. Ones: 7+6=13 (write 3, carry 1). Tens: 4+2+1=7!',
        vi: '✅ Hoàn hảo! 47 + 26 = 73. Đơn vị: 7+6=13 (viết 3, nhớ 1). Chục: 4+2+1=7!'
      }
    },
    {
      id: 'g2-m2-l2-ex4',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '📝 What is:\n  29\n+ 35\n----',
        vi: '📝 Bằng bao nhiêu:\n  29\n+ 35\n----'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: '54', isCorrect: false },
        { id: 'opt2', content: '64', isCorrect: true },
        { id: 'opt3', content: '74', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '✅ Correct! 29 + 35 = 64. Ones: 9+5=14 (write 4, carry 1). Tens: 2+3+1=6!',
        vi: '✅ Đúng! 29 + 35 = 64. Đơn vị: 9+5=14 (viết 4, nhớ 1). Chục: 2+3+1=6!'
      }
    },
    {
      id: 'g2-m2-l2-ex5',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '📝 Look at this:\n  38\n+ 45\n----\n  83\nIs this correct?',
        vi: '📝 Nhìn phép tính:\n  38\n+ 45\n----\n  83\nĐúng không?'
      },
      statement: {
        en: '38 + 45 = 83',
        vi: '38 + 45 = 83'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: true,
      explanation: {
        en: '✅ TRUE! Ones: 8+5=13 (write 3, carry 1). Tens: 3+4+1=8. Answer: 83!',
        vi: '✅ ĐÚNG! Đơn vị: 8+5=13 (viết 3, nhớ 1). Chục: 3+4+1=8. Đáp án: 83!'
      }
    },
    {
      id: 'g2-m2-l2-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '📝 Solve:\n  67\n+ 18\n----\n  ?',
        vi: '📝 Tính:\n  67\n+ 18\n----\n  ?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 85,
      explanation: {
        en: '🎉 Great! 67 + 18 = 85. Ones: 7+8=15 (write 5, carry 1). Tens: 6+1+1=8!',
        vi: '🎉 Giỏi! 67 + 18 = 85. Đơn vị: 7+8=15 (viết 5, nhớ 1). Chục: 6+1+1=8!'
      }
    },
    {
      id: 'g2-m2-l2-ex7',
      type: ExerciseType.DRAG_DROP,
      question: {
        en: '📝 Complete this addition! Drag the correct digits:',
        vi: '📝 Hoàn thành phép cộng! Kéo các chữ số đúng:'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      draggableItems: [
        { id: 'd7', content: '7' },
        { id: 'd8', content: '8' },
        { id: 'd9', content: '9' },
        { id: 'wrong1', content: '6' },
        { id: 'wrong2', content: '5' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '49 + 38 = _?', vi: '49 + 38 = _?' } }
      ],
      correctPlacements: [
        { itemId: 'd8', zoneId: 'zone1' }
      ],
      explanation: {
        en: '🎉 Perfect! 49 + 38 = 87. Ones: 9+8=17 (write 7, carry 1). Tens: 4+3+1=8!',
        vi: '🎉 Hoàn hảo! 49 + 38 = 87. Đơn vị: 9+8=17 (viết 7, nhớ 1). Chục: 4+3+1=8!'
      }
    },
    {
      id: 'g2-m2-l2-ex8',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎯 Challenge!\n  78\n+ 16\n----\n  ?',
        vi: '🎯 Thử thách!\n  78\n+ 16\n----\n  ?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 94,
      explanation: {
        en: '🎉 Amazing! 78 + 16 = 94. Ones: 8+6=14 (write 4, carry 1). Tens: 7+1+1=9!',
        vi: '🎉 Tuyệt vời! 78 + 16 = 94. Đơn vị: 8+6=14 (viết 4, nhớ 1). Chục: 7+1+1=9!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 You can do vertical addition!',
      vi: '🎉 Bạn có thể đặt tính!'
    },
    keyPoints: [
      {
        en: '✅ Stack numbers: ones under ones, tens under tens',
        vi: '✅ Xếp số: đơn vị dưới đơn vị, chục dưới chục'
      },
      {
        en: '✅ Add from right to left',
        vi: '✅ Cộng từ phải sang trái'
      }
    ],
    vocabularyReview: [
      {
        word: 'VERTICAL',
        translation: 'Đứng / Dọc',
        example: { 
          en: '📝 "Write numbers vertically"', 
          vi: '📝 "Viết số theo chiều dọc"' 
        }
      }
    ]
  }
};
