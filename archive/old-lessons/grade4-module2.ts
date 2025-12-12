import { LessonContent, ExerciseType, DifficultyLevel } from '../../types/exercise';

/**
 * GRADE 4 - MODULE 2: MULTI-DIGIT OPERATIONS
 * Learning Objectives:
 * - Add and subtract large numbers with algorithms
 * - Use carrying and borrowing correctly
 * - Solve word problems with large numbers
 * 
 * NOTE: Grade 4 uses PRIMARILY ENGLISH (85% English, 15% Vietnamese)
 */

// LESSON 1: Multi-digit Addition
export const G4_M2_L1: LessonContent = {
  lessonId: 'g4-m2-l1',
  introduction: {
    title: {
      en: '➕ Multi-digit Addition - Adding Big Numbers!',
      vi: '➕ Cộng Nhiều Chữ Số - Cộng Số Lớn!'
    },
    content: {
      en: '🦉 Today we add LARGE NUMBERS! Line them up by place value and add column by column. Remember to CARRY when the sum is 10 or more! Example: 23,456 + 12,345 = 35,801. Let\'s practice!',
      vi: '🦉 Hôm nay cộng SỐ LỚN! Xếp thẳng hàng theo giá trị và cộng từng cột. Nhớ NHỚ khi tổng từ 10 trở lên!'
    }
  },
  exercises: [
    {
      id: 'g4-m2-l1-ex1',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '➕ Add: 12,345 + 23,456 = ?',
        vi: '➕ Cộng: 12,345 + 23,456 = ?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 35801,
      explanation: {
        en: '✅ Correct! 12,345 + 23,456 = 35,801!',
        vi: '✅ Đúng! 12,345 + 23,456 = 35,801!'
      }
    },
    {
      id: 'g4-m2-l1-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '➕ Add: 45,678 + 34,567 = ?',
        vi: '➕ Cộng: 45,678 + 34,567 = ?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 80245,
      explanation: {
        en: '🎉 Excellent! Don\'t forget to carry: 8+7=15 (write 5, carry 1)!',
        vi: '🎉 Xuất sắc! Đừng quên nhớ: 8+7=15 (viết 5, nhớ 1)!'
      }
    },
    {
      id: 'g4-m2-l1-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🏫 A school has 23,456 students. Another school has 18,765 students.\nHow many students in total?',
        vi: '🏫 Trường có 23,456 học sinh. Trường khác có 18,765 học sinh.\nTổng cộng bao nhiêu?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: '41,221', isCorrect: false },
        { id: 'opt2', content: '42,221', isCorrect: true },
        { id: 'opt3', content: '42,121', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '✅ Perfect! 23,456 + 18,765 = 42,221 students!',
        vi: '✅ Hoàn hảo! 23,456 + 18,765 = 42,221 học sinh!'
      }
    },
    {
      id: 'g4-m2-l1-ex4',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '➕ When adding 56,789 + 43,211, you need to carry in the ones place.\nTRUE or FALSE?',
        vi: '➕ Khi cộng 56,789 + 43,211, bạn cần nhớ ở hàng đơn vị.\nTRUE hay FALSE?'
      },
      statement: {
        en: 'Need to carry in ones place',
        vi: 'Cần nhớ ở hàng đơn vị'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: true,
      explanation: {
        en: '✅ TRUE! 9 + 1 = 10, so we carry 1 to the tens place!',
        vi: '✅ ĐÚNG! 9 + 1 = 10, nên ta nhớ 1 sang hàng chục!'
      }
    },
    {
      id: 'g4-m2-l1-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '➕ Add: 67,890 + 23,456 = ?',
        vi: '➕ Cộng: 67,890 + 23,456 = ?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 91346,
      explanation: {
        en: '✅ Great! 67,890 + 23,456 = 91,346!',
        vi: '✅ Giỏi! 67,890 + 23,456 = 91,346!'
      }
    },
    {
      id: 'g4-m2-l1-ex6',
      type: ExerciseType.MATCHING,
      question: {
        en: '➕ Match each addition with its answer!',
        vi: '➕ Ghép mỗi phép cộng với đáp án!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      leftItems: [
        { id: 'add1', content: '10,000 + 20,000' },
        { id: 'add2', content: '25,000 + 15,000' },
        { id: 'add3', content: '30,000 + 45,000' },
        { id: 'add4', content: '50,000 + 25,000' }
      ],
      rightItems: [
        { id: 'ans1', content: '30,000' },
        { id: 'ans2', content: '40,000' },
        { id: 'ans3', content: '75,000' },
        { id: 'ans4', content: '75,000' }
      ],
      correctPairs: [
        { leftId: 'add1', rightId: 'ans1' },
        { leftId: 'add2', rightId: 'ans2' },
        { leftId: 'add3', rightId: 'ans3' },
        { leftId: 'add4', rightId: 'ans4' }
      ],
      explanation: {
        en: '🎉 Excellent! You can add large numbers!',
        vi: '🎉 Xuất sắc! Bạn có thể cộng số lớn!'
      }
    },
    {
      id: 'g4-m2-l1-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '➕ Add: 88,888 + 11,111 = ?',
        vi: '➕ Cộng: 88,888 + 11,111 = ?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 99999,
      explanation: {
        en: '✅ Perfect! 88,888 + 11,111 = 99,999!',
        vi: '✅ Hoàn hảo! 88,888 + 11,111 = 99,999!'
      }
    },
    {
      id: 'g4-m2-l1-ex8',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎯 Challenge! 123,456 + 234,567 = ?',
        vi: '🎯 Thử thách! 123,456 + 234,567 = ?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 358023,
      explanation: {
        en: '🎉 Amazing! 123,456 + 234,567 = 358,023! You\'re an addition expert!',
        vi: '🎉 Tuyệt vời! 123,456 + 234,567 = 358,023! Bạn là chuyên gia cộng!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 You can add large numbers!',
      vi: '🎉 Bạn có thể cộng số lớn!'
    },
    keyPoints: [
      {
        en: '✅ Line up numbers by place value',
        vi: '✅ Xếp thẳng hàng theo giá trị'
      },
      {
        en: '✅ Add column by column from right to left',
        vi: '✅ Cộng từng cột từ phải sang trái'
      },
      {
        en: '✅ Carry when sum is 10 or more',
        vi: '✅ Nhớ khi tổng từ 10 trở lên'
      }
    ],
    vocabularyReview: [
      {
        word: 'ALGORITHM',
        translation: 'Thuật toán',
        example: { 
          en: '➕ "Use the addition algorithm"', 
          vi: '➕ "Dùng thuật toán cộng"' 
        }
      },
      {
        word: 'CARRY',
        translation: 'Nhớ',
        example: { 
          en: '➕ "Carry 1 to the next column"', 
          vi: '➕ "Nhớ 1 sang cột tiếp theo"' 
        }
      },
      {
        word: 'SUM',
        translation: 'Tổng',
        example: { 
          en: '➕ "The sum is 35,801"', 
          vi: '➕ "Tổng là 35,801"' 
        }
      }
    ]
  }
};

// LESSON 2: Multi-digit Subtraction
export const G4_M2_L2: LessonContent = {
  lessonId: 'g4-m2-l2',
  introduction: {
    title: {
      en: '➖ Multi-digit Subtraction - Subtracting Big Numbers!',
      vi: '➖ Trừ Nhiều Chữ Số - Trừ Số Lớn!'
    },
    content: {
      en: '🦉 Today we subtract LARGE NUMBERS! Line them up and subtract column by column. Remember to BORROW from the next column when needed! Example: 45,678 - 23,456 = 22,222. Let\'s practice!',
      vi: '🦉 Hôm nay trừ SỐ LỚN! Xếp thẳng hàng và trừ từng cột. Nhớ MƯỢN từ cột bên cạnh khi cần!'
    }
  },
  exercises: [
    {
      id: 'g4-m2-l2-ex1',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '➖ Subtract: 45,678 - 23,456 = ?',
        vi: '➖ Trừ: 45,678 - 23,456 = ?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 22222,
      explanation: {
        en: '✅ Correct! 45,678 - 23,456 = 22,222!',
        vi: '✅ Đúng! 45,678 - 23,456 = 22,222!'
      }
    },
    {
      id: 'g4-m2-l2-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '➖ Subtract: 50,000 - 23,456 = ?',
        vi: '➖ Trừ: 50,000 - 23,456 = ?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 26544,
      explanation: {
        en: '🎉 Excellent! Remember to borrow when subtracting from zeros!',
        vi: '🎉 Xuất sắc! Nhớ mượn khi trừ từ số 0!'
      }
    },
    {
      id: 'g4-m2-l2-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🏙️ A city had 78,456 people. Then 23,789 people moved away.\nHow many people are left?',
        vi: '🏙️ Thành phố có 78,456 người. Sau đó 23,789 người chuyển đi.\nCòn lại bao nhiêu?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: '54,667', isCorrect: true },
        { id: 'opt2', content: '54,677', isCorrect: false },
        { id: 'opt3', content: '55,667', isCorrect: false }
      ],
      correctAnswerId: 'opt1',
      explanation: {
        en: '✅ Perfect! 78,456 - 23,789 = 54,667 people!',
        vi: '✅ Hoàn hảo! 78,456 - 23,789 = 54,667 người!'
      }
    },
    {
      id: 'g4-m2-l2-ex4',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '➖ When subtracting 60,000 - 34,567, you need to borrow multiple times.\nTRUE or FALSE?',
        vi: '➖ Khi trừ 60,000 - 34,567, bạn cần mượn nhiều lần.\nTRUE hay FALSE?'
      },
      statement: {
        en: 'Need to borrow multiple times',
        vi: 'Cần mượn nhiều lần'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: true,
      explanation: {
        en: '✅ TRUE! You need to borrow from multiple columns when subtracting from zeros!',
        vi: '✅ ĐÚNG! Bạn cần mượn từ nhiều cột khi trừ từ số 0!'
      }
    },
    {
      id: 'g4-m2-l2-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '➖ Subtract: 90,000 - 45,678 = ?',
        vi: '➖ Trừ: 90,000 - 45,678 = ?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 44322,
      explanation: {
        en: '✅ Great! 90,000 - 45,678 = 44,322!',
        vi: '✅ Giỏi! 90,000 - 45,678 = 44,322!'
      }
    },
    {
      id: 'g4-m2-l2-ex6',
      type: ExerciseType.SORTING,
      question: {
        en: '➖ Arrange the steps for subtracting large numbers in order!',
        vi: '➖ Sắp xếp các bước trừ số lớn theo thứ tự!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      items: [
        { id: 's1', content: 'Line up by place value' },
        { id: 's2', content: 'Start from ones place' },
        { id: 's3', content: 'Borrow if top digit is smaller' },
        { id: 's4', content: 'Subtract column by column' }
      ],
      correctOrder: ['s1', 's2', 's3', 's4'],
      sortCriteria: {
        en: 'Correct order',
        vi: 'Thứ tự đúng'
      },
      explanation: {
        en: '🎉 Perfect! You know the subtraction algorithm!',
        vi: '🎉 Hoàn hảo! Bạn biết thuật toán trừ!'
      }
    },
    {
      id: 'g4-m2-l2-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '➖ Subtract: 100,000 - 67,890 = ?',
        vi: '➖ Trừ: 100,000 - 67,890 = ?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 32110,
      explanation: {
        en: '✅ Excellent! 100,000 - 67,890 = 32,110!',
        vi: '✅ Xuất sắc! 100,000 - 67,890 = 32,110!'
      }
    },
    {
      id: 'g4-m2-l2-ex8',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎯 Challenge! 500,000 - 234,567 = ?',
        vi: '🎯 Thử thách! 500,000 - 234,567 = ?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 265433,
      explanation: {
        en: '🎉 Amazing! 500,000 - 234,567 = 265,433! You\'re a subtraction master!',
        vi: '🎉 Tuyệt vời! 500,000 - 234,567 = 265,433! Bạn là bậc thầy trừ!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 You can subtract large numbers!',
      vi: '🎉 Bạn có thể trừ số lớn!'
    },
    keyPoints: [
      {
        en: '✅ Line up numbers by place value',
        vi: '✅ Xếp thẳng hàng theo giá trị'
      },
      {
        en: '✅ Subtract column by column from right to left',
        vi: '✅ Trừ từng cột từ phải sang trái'
      },
      {
        en: '✅ Borrow when top digit is smaller than bottom digit',
        vi: '✅ Mượn khi số trên nhỏ hơn số dưới'
      }
    ],
    vocabularyReview: [
      {
        word: 'BORROW / REGROUP',
        translation: 'Mượn',
        example: { 
          en: '➖ "Borrow 1 from the next column"', 
          vi: '➖ "Mượn 1 từ cột tiếp theo"' 
        }
      },
      {
        word: 'DIFFERENCE',
        translation: 'Hiệu',
        example: { 
          en: '➖ "The difference is 22,222"', 
          vi: '➖ "Hiệu là 22,222"' 
        }
      }
    ]
  }
};
