import { LessonContent, ExerciseType, DifficultyLevel } from '../../types/exercise';

/**
 * GRADE 2 - MODULE 3: SUBTRACTION WITH REGROUPING
 * Learning Objectives:
 * - Subtract 2-digit numbers with regrouping (borrowing)
 * - Understand place value in subtraction
 * - Use vertical subtraction format
 */

// LESSON 1: Regrouping Tens (Borrowing)
export const G2_M3_L1: LessonContent = {
  lessonId: 'g2-m3-l1',
  introduction: {
    title: {
      en: '🎁 Regrouping Tens - Borrowing!',
      vi: '🎁 Mượn Hàng Chục - Mượn!'
    },
    content: {
      en: '🦉 Today we learn BORROWING! When we can\'t subtract ones, we borrow from tens. Example: 42 - 15. Can\'t do 2-5, so borrow 1 ten! Now: 12-5=7 ones. Tens: 3-1=2. Answer: 27!',
      vi: '🦉 Hôm nay học MƯỢN! Khi không trừ được đơn vị, ta mượn từ chục. Ví dụ: 42 - 15. Không trừ được 2-5, nên mượn 1 chục! Bây giờ: 12-5=7 đơn vị. Chục: 3-1=2. Đáp án: 27!'
    }
  },
  exercises: [
    {
      id: 'g2-m3-l1-ex1',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '🤔 Can we subtract 2 - 5 without borrowing?',
        vi: '🤔 Có thể trừ 2 - 5 mà không mượn không?'
      },
      statement: {
        en: 'We can subtract 2 - 5 directly',
        vi: 'Có thể trừ 2 - 5 trực tiếp'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: false,
      explanation: {
        en: '❌ FALSE! We can\'t subtract 2 - 5. We need to BORROW from tens first!',
        vi: '❌ SAI! Không thể trừ 2 - 5. Phải MƯỢN từ hàng chục trước!'
      }
    },
    {
      id: 'g2-m3-l1-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🔢 After borrowing 1 ten:\n2 becomes 12\nNow: 12 - 5 = ?',
        vi: '🔢 Sau khi mượn 1 chục:\n2 thành 12\nBây giờ: 12 - 5 = ?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 7,
      explanation: {
        en: '✅ Correct! 12 - 5 = 7 ones!',
        vi: '✅ Đúng! 12 - 5 = 7 đơn vị!'
      }
    },
    {
      id: 'g2-m3-l1-ex3',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎯 Now solve:\n42 - 15 = ?\nRemember to borrow!',
        vi: '🎯 Bây giờ tính:\n42 - 15 = ?\nNhớ mượn!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 27,
      explanation: {
        en: '🎉 Perfect! 42 - 15 = 27. Borrow 1 ten: 12-5=7 ones. Tens: 3-1=2!',
        vi: '🎉 Hoàn hảo! 42 - 15 = 27. Mượn 1 chục: 12-5=7 đơn vị. Chục: 3-1=2!'
      }
    },
    {
      id: 'g2-m3-l1-ex4',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🔢 What is 53 - 28?',
        vi: '🔢 53 - 28 bằng bao nhiêu?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: '15', isCorrect: false },
        { id: 'opt2', content: '25', isCorrect: true },
        { id: 'opt3', content: '35', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '✅ Correct! 53 - 28 = 25. Borrow: 13-8=5 ones. Tens: 4-2=2!',
        vi: '✅ Đúng! 53 - 28 = 25. Mượn: 13-8=5 đơn vị. Chục: 4-2=2!'
      }
    },
    {
      id: 'g2-m3-l1-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🔢 Solve: 61 - 34 = ?',
        vi: '🔢 Tính: 61 - 34 = ?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 27,
      explanation: {
        en: '🎉 Perfect! 61 - 34 = 27. Borrow: 11-4=7 ones. Tens: 5-3=2!',
        vi: '🎉 Hoàn hảo! 61 - 34 = 27. Mượn: 11-4=7 đơn vị. Chục: 5-3=2!'
      }
    },
    {
      id: 'g2-m3-l1-ex6',
      type: ExerciseType.MATCHING,
      question: {
        en: '🔢 Match each subtraction with its answer!',
        vi: '🔢 Ghép mỗi phép trừ với đáp án!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      leftItems: [
        { id: 'sub1', content: '32 - 15' },
        { id: 'sub2', content: '45 - 27' },
        { id: 'sub3', content: '71 - 38' }
      ],
      rightItems: [
        { id: 'ans1', content: '17' },
        { id: 'ans2', content: '18' },
        { id: 'ans3', content: '33' }
      ],
      correctPairs: [
        { leftId: 'sub1', rightId: 'ans1' },
        { leftId: 'sub2', rightId: 'ans2' },
        { leftId: 'sub3', rightId: 'ans3' }
      ],
      explanation: {
        en: '🎉 Excellent! 32-15=17, 45-27=18, 71-38=33!',
        vi: '🎉 Xuất sắc! 32-15=17, 45-27=18, 71-38=33!'
      }
    },
    {
      id: 'g2-m3-l1-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🔢 Solve: 84 - 56 = ?',
        vi: '🔢 Tính: 84 - 56 = ?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 28,
      explanation: {
        en: '🎉 Great! 84 - 56 = 28. Borrow: 14-6=8 ones. Tens: 7-5=2!',
        vi: '🎉 Giỏi! 84 - 56 = 28. Mượn: 14-6=8 đơn vị. Chục: 7-5=2!'
      }
    },
    {
      id: 'g2-m3-l1-ex8',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎯 Challenge! 92 - 67 = ?',
        vi: '🎯 Thử thách! 92 - 67 = ?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 25,
      explanation: {
        en: '🎉 Amazing! 92 - 67 = 25. Borrow: 12-7=5 ones. Tens: 8-6=2!',
        vi: '🎉 Tuyệt vời! 92 - 67 = 25. Mượn: 12-7=5 đơn vị. Chục: 8-6=2!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 You learned borrowing!',
      vi: '🎉 Bạn đã học mượn!'
    },
    keyPoints: [
      {
        en: '✅ When you can\'t subtract ones, borrow from tens',
        vi: '✅ Khi không trừ được đơn vị, mượn từ chục'
      },
      {
        en: '✅ Borrowing 1 ten = adding 10 to ones',
        vi: '✅ Mượn 1 chục = thêm 10 vào đơn vị'
      }
    ],
    vocabularyReview: [
      {
        word: 'BORROW / REGROUP',
        translation: 'Mượn',
        example: { 
          en: '🎁 "Borrow 1 ten from tens place"', 
          vi: '🎁 "Mượn 1 chục từ hàng chục"' 
        }
      }
    ]
  }
};

// LESSON 2: Vertical Subtraction
export const G2_M3_L2: LessonContent = {
  lessonId: 'g2-m3-l2',
  introduction: {
    title: {
      en: '📝 Vertical Subtraction - Stack and Subtract!',
      vi: '📝 Đặt Tính Trừ - Xếp và Trừ!'
    },
    content: {
      en: '🦉 Let\'s write subtraction VERTICALLY! Stack numbers: ones under ones, tens under tens. Subtract from right to left. Borrow when needed! Example:\n  42\n- 15\n----\n  27',
      vi: '🦉 Viết phép trừ ĐỨNG! Xếp số: đơn vị dưới đơn vị, chục dưới chục. Trừ từ phải sang trái. Mượn khi cần! Ví dụ:\n  42\n- 15\n----\n  27'
    }
  },
  exercises: [
    {
      id: 'g2-m3-l2-ex1',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '📝 Solve:\n  51\n- 23\n----\n  ?',
        vi: '📝 Tính:\n  51\n- 23\n----\n  ?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 28,
      explanation: {
        en: '✅ Perfect! 51 - 23 = 28. Borrow: 11-3=8 ones. Tens: 4-2=2!',
        vi: '✅ Hoàn hảo! 51 - 23 = 28. Mượn: 11-3=8 đơn vị. Chục: 4-2=2!'
      }
    },
    {
      id: 'g2-m3-l2-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '📝 Solve:\n  64\n- 37\n----\n  ?',
        vi: '📝 Tính:\n  64\n- 37\n----\n  ?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 27,
      explanation: {
        en: '🎉 Excellent! 64 - 37 = 27. Borrow: 14-7=7 ones. Tens: 5-3=2!',
        vi: '🎉 Xuất sắc! 64 - 37 = 27. Mượn: 14-7=7 đơn vị. Chục: 5-3=2!'
      }
    },
    {
      id: 'g2-m3-l2-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '📝 What is:\n  82\n- 45\n----',
        vi: '📝 Bằng bao nhiêu:\n  82\n- 45\n----'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: '27', isCorrect: false },
        { id: 'opt2', content: '37', isCorrect: true },
        { id: 'opt3', content: '47', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '✅ Correct! 82 - 45 = 37. Borrow: 12-5=7 ones. Tens: 7-4=3!',
        vi: '✅ Đúng! 82 - 45 = 37. Mượn: 12-5=7 đơn vị. Chục: 7-4=3!'
      }
    },
    {
      id: 'g2-m3-l2-ex4',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '📝 Solve:\n  73\n- 48\n----\n  ?',
        vi: '📝 Tính:\n  73\n- 48\n----\n  ?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 25,
      explanation: {
        en: '✅ Perfect! 73 - 48 = 25. Borrow: 13-8=5 ones. Tens: 6-4=2!',
        vi: '✅ Hoàn hảo! 73 - 48 = 25. Mượn: 13-8=5 đơn vị. Chục: 6-4=2!'
      }
    },
    {
      id: 'g2-m3-l2-ex5',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '📝 Look at this:\n  65\n- 38\n----\n  27\nIs this correct?',
        vi: '📝 Nhìn phép tính:\n  65\n- 38\n----\n  27\nĐúng không?'
      },
      statement: {
        en: '65 - 38 = 27',
        vi: '65 - 38 = 27'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: true,
      explanation: {
        en: '✅ TRUE! Borrow: 15-8=7 ones. Tens: 5-3=2. Answer: 27!',
        vi: '✅ ĐÚNG! Mượn: 15-8=7 đơn vị. Chục: 5-3=2. Đáp án: 27!'
      }
    },
    {
      id: 'g2-m3-l2-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '📝 Solve:\n  91\n- 54\n----\n  ?',
        vi: '📝 Tính:\n  91\n- 54\n----\n  ?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 37,
      explanation: {
        en: '🎉 Great! 91 - 54 = 37. Borrow: 11-4=7 ones. Tens: 8-5=3!',
        vi: '🎉 Giỏi! 91 - 54 = 37. Mượn: 11-4=7 đơn vị. Chục: 8-5=3!'
      }
    },
    {
      id: 'g2-m3-l2-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '📝 What is:\n  86\n- 59\n----',
        vi: '📝 Bằng bao nhiêu:\n  86\n- 59\n----'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'opt1', content: '17', isCorrect: false },
        { id: 'opt2', content: '27', isCorrect: true },
        { id: 'opt3', content: '37', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '✅ Correct! 86 - 59 = 27. Borrow: 16-9=7 ones. Tens: 7-5=2!',
        vi: '✅ Đúng! 86 - 59 = 27. Mượn: 16-9=7 đơn vị. Chục: 7-5=2!'
      }
    },
    {
      id: 'g2-m3-l2-ex8',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎯 Challenge!\n  95\n- 68\n----\n  ?',
        vi: '🎯 Thử thách!\n  95\n- 68\n----\n  ?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 27,
      explanation: {
        en: '🎉 Amazing! 95 - 68 = 27. Borrow: 15-8=7 ones. Tens: 8-6=2!',
        vi: '🎉 Tuyệt vời! 95 - 68 = 27. Mượn: 15-8=7 đơn vị. Chục: 8-6=2!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 You can do vertical subtraction!',
      vi: '🎉 Bạn có thể đặt tính trừ!'
    },
    keyPoints: [
      {
        en: '✅ Stack numbers: ones under ones, tens under tens',
        vi: '✅ Xếp số: đơn vị dưới đơn vị, chục dưới chục'
      },
      {
        en: '✅ Subtract from right to left, borrow when needed',
        vi: '✅ Trừ từ phải sang trái, mượn khi cần'
      }
    ],
    vocabularyReview: [
      {
        word: 'VERTICAL SUBTRACTION',
        translation: 'Đặt tính trừ',
        example: { 
          en: '📝 "Write subtraction vertically"', 
          vi: '📝 "Viết phép trừ theo chiều dọc"' 
        }
      }
    ]
  }
};
