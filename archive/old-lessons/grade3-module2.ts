import { LessonContent, ExerciseType, DifficultyLevel } from '../../types/exercise';

/**
 * GRADE 3 - MODULE 2: DIVISION
 * Learning Objectives:
 * - Understand division as sharing equally
 * - Learn division facts
 * - Relate division to multiplication
 * 
 * NOTE: Grade 3 uses MORE ENGLISH, less Vietnamese
 */

// LESSON 1: Sharing Equally
export const G3_M2_L1: LessonContent = {
  lessonId: 'g3-m2-l1',
  introduction: {
    title: {
      en: '➗ Division - Sharing Equally!',
      vi: '➗ Phép Chia - Chia Đều!'
    },
    content: {
      en: '🦉 Welcome to DIVISION! Division means "sharing equally". If you have 12 cookies and share them with 3 friends, each gets 4 cookies. We write: 12 ÷ 3 = 4. Say: "Twelve divided by three equals four"!',
      vi: '🦉 Chào mừng đến PHÉP CHIA! Division (chia) nghĩa là "chia đều". Nếu có 12 bánh và chia cho 3 bạn, mỗi người được 4 bánh. Viết: 12 ÷ 3 = 4. Nói: "Twelve divided by three equals four"!'
    }
  },
  exercises: [
    {
      id: 'g3-m2-l1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🍪 You have 10 cookies.\nShare them equally with 2 friends.\nHow many cookies does each person get?',
        vi: '🍪 Bạn có 10 bánh.\nChia đều cho 2 bạn.\nMỗi người được bao nhiêu bánh?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: '3 cookies', isCorrect: false },
        { id: 'opt2', content: '5 cookies', isCorrect: true },
        { id: 'opt3', content: '7 cookies', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '✅ Correct! 10 ÷ 2 = 5. Each person gets 5 cookies!',
        vi: '✅ Đúng! 10 ÷ 2 = 5. Mỗi người được 5 bánh!'
      }
    },
    {
      id: 'g3-m2-l1-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎁 Share 15 gifts equally among 3 children.\nHow many gifts does each child get?\n15 ÷ 3 = ?',
        vi: '🎁 Chia 15 quà đều cho 3 bạn.\nMỗi bạn được bao nhiêu quà?\n15 ÷ 3 = ?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 5,
      unit: { en: 'gifts', vi: 'quà' },
      explanation: {
        en: '🎉 Perfect! 15 ÷ 3 = 5. Each child gets 5 gifts!',
        vi: '🎉 Hoàn hảo! 15 ÷ 3 = 5. Mỗi bạn được 5 quà!'
      }
    },
    {
      id: 'g3-m2-l1-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🍎 20 apples shared equally among 4 baskets.\nHow many apples in each basket?',
        vi: '🍎 20 táo chia đều vào 4 giỏ.\nMỗi giỏ có bao nhiêu táo?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: '4 apples', isCorrect: false },
        { id: 'opt2', content: '5 apples', isCorrect: true },
        { id: 'opt3', content: '6 apples', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '✅ Correct! 20 ÷ 4 = 5. Each basket has 5 apples!',
        vi: '✅ Đúng! 20 ÷ 4 = 5. Mỗi giỏ có 5 táo!'
      }
    },
    {
      id: 'g3-m2-l1-ex4',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '🤔 Is division the same as sharing equally?',
        vi: '🤔 Phép chia có giống chia đều không?'
      },
      statement: {
        en: 'Division = Sharing equally',
        vi: 'Phép chia = Chia đều'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: true,
      explanation: {
        en: '✅ TRUE! Division means sharing equally among groups!',
        vi: '✅ ĐÚNG! Phép chia nghĩa là chia đều cho các nhóm!'
      }
    },
    {
      id: 'g3-m2-l1-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🍪 24 cookies shared equally among 4 friends.\nHow many cookies does each friend get?\n24 ÷ 4 = ?',
        vi: '🍪 24 bánh chia đều cho 4 bạn.\nMỗi bạn được bao nhiêu bánh?\n24 ÷ 4 = ?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 6,
      unit: { en: 'cookies', vi: 'bánh' },
      explanation: {
        en: '✅ Perfect! 24 ÷ 4 = 6. Each friend gets 6 cookies!',
        vi: '✅ Hoàn hảo! 24 ÷ 4 = 6. Mỗi bạn được 6 bánh!'
      }
    },
    {
      id: 'g3-m2-l1-ex6',
      type: ExerciseType.MATCHING,
      question: {
        en: '🎯 Match each division with its answer!',
        vi: '🎯 Ghép mỗi phép chia với đáp án!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      leftItems: [
        { id: 'div1', content: '8 ÷ 2' },
        { id: 'div2', content: '12 ÷ 3' },
        { id: 'div3', content: '16 ÷ 4' },
        { id: 'div4', content: '25 ÷ 5' }
      ],
      rightItems: [
        { id: 'ans1', content: '4' },
        { id: 'ans2', content: '4' },
        { id: 'ans3', content: '4' },
        { id: 'ans4', content: '5' }
      ],
      correctPairs: [
        { leftId: 'div1', rightId: 'ans1' },
        { leftId: 'div2', rightId: 'ans2' },
        { leftId: 'div3', rightId: 'ans3' },
        { leftId: 'div4', rightId: 'ans4' }
      ],
      explanation: {
        en: '🎉 Excellent! 8÷2=4, 12÷3=4, 16÷4=4, 25÷5=5!',
        vi: '🎉 Xuất sắc! 8÷2=4, 12÷3=4, 16÷4=4, 25÷5=5!'
      }
    },
    {
      id: 'g3-m2-l1-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎁 30 gifts shared equally among 5 children.\nHow many gifts does each child get?',
        vi: '🎁 30 quà chia đều cho 5 bạn.\nMỗi bạn được bao nhiêu quà?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 6,
      unit: { en: 'gifts', vi: 'quà' },
      explanation: {
        en: '✅ Great! 30 ÷ 5 = 6. Each child gets 6 gifts!',
        vi: '✅ Giỏi! 30 ÷ 5 = 6. Mỗi bạn được 6 quà!'
      }
    },
    {
      id: 'g3-m2-l1-ex8',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎯 Challenge! 40 ÷ 5 = ?',
        vi: '🎯 Thử thách! 40 ÷ 5 = ?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 8,
      explanation: {
        en: '🎉 Amazing! 40 ÷ 5 = 8!',
        vi: '🎉 Tuyệt vời! 40 ÷ 5 = 8!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 You understand division!',
      vi: '🎉 Bạn hiểu phép chia!'
    },
    keyPoints: [
      {
        en: '✅ Division = sharing equally',
        vi: '✅ Phép chia = chia đều'
      },
      {
        en: '✅ Use ÷ symbol for division',
        vi: '✅ Dùng dấu ÷ cho phép chia'
      },
      {
        en: '✅ Say: "divided by" (12 ÷ 3 = "twelve divided by three")',
        vi: '✅ Nói: "divided by" (12 ÷ 3 = "twelve divided by three")'
      }
    ],
    vocabularyReview: [
      {
        word: 'DIVISION (÷)',
        translation: 'Phép chia',
        example: { 
          en: '➗ "12 ÷ 3 = 4"', 
          vi: '➗ "12 ÷ 3 = 4"' 
        }
      },
      {
        word: 'DIVIDED BY',
        translation: 'Chia cho',
        example: { 
          en: '➗ "12 divided by 3 equals 4"', 
          vi: '➗ "12 chia cho 3 bằng 4"' 
        }
      },
      {
        word: 'SHARE EQUALLY',
        translation: 'Chia đều',
        example: { 
          en: '🎁 "Share 10 gifts equally"', 
          vi: '🎁 "Chia đều 10 quà"' 
        }
      }
    ]
  }
};

// LESSON 2: Division Facts
export const G3_M2_L2: LessonContent = {
  lessonId: 'g3-m2-l2',
  introduction: {
    title: {
      en: '➗ Division Facts - Quick Division!',
      vi: '➗ Phép Chia Cơ Bản - Chia Nhanh!'
    },
    content: {
      en: '🦉 Division is the OPPOSITE of multiplication! If 3 × 4 = 12, then 12 ÷ 3 = 4 and 12 ÷ 4 = 3! Learn division facts to divide quickly!',
      vi: '🦉 Phép chia là NGƯỢC LẠI của phép nhân! Nếu 3 × 4 = 12, thì 12 ÷ 3 = 4 và 12 ÷ 4 = 3! Học phép chia cơ bản để chia nhanh!'
    }
  },
  exercises: [
    {
      id: 'g3-m2-l2-ex1',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎯 What is 12 ÷ 3?',
        vi: '🎯 12 ÷ 3 bằng bao nhiêu?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 4,
      explanation: {
        en: '✅ Correct! 12 ÷ 3 = 4. Think: 3 × 4 = 12!',
        vi: '✅ Đúng! 12 ÷ 3 = 4. Nghĩ: 3 × 4 = 12!'
      }
    },
    {
      id: 'g3-m2-l2-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🎯 If 5 × 6 = 30, what is 30 ÷ 5?',
        vi: '🎯 Nếu 5 × 6 = 30, thì 30 ÷ 5 bằng bao nhiêu?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: '5', isCorrect: false },
        { id: 'opt2', content: '6', isCorrect: true },
        { id: 'opt3', content: '7', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '✅ Perfect! 30 ÷ 5 = 6. Division is the opposite of multiplication!',
        vi: '✅ Hoàn hảo! 30 ÷ 5 = 6. Phép chia ngược với phép nhân!'
      }
    },
    {
      id: 'g3-m2-l2-ex3',
      type: ExerciseType.MATCHING,
      question: {
        en: '🎯 Match each division with its answer!',
        vi: '🎯 Ghép mỗi phép chia với đáp án!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 20,
      leftItems: [
        { id: 'div1', content: '10 ÷ 2' },
        { id: 'div2', content: '15 ÷ 3' },
        { id: 'div3', content: '20 ÷ 4' },
        { id: 'div4', content: '24 ÷ 6' }
      ],
      rightItems: [
        { id: 'ans1', content: '5' },
        { id: 'ans2', content: '5' },
        { id: 'ans3', content: '5' },
        { id: 'ans4', content: '4' }
      ],
      correctPairs: [
        { leftId: 'div1', rightId: 'ans1' },
        { leftId: 'div2', rightId: 'ans2' },
        { leftId: 'div3', rightId: 'ans3' },
        { leftId: 'div4', rightId: 'ans4' }
      ],
      explanation: {
        en: '🎉 Excellent! 10÷2=5, 15÷3=5, 20÷4=5, 24÷6=4!',
        vi: '🎉 Xuất sắc! 10÷2=5, 15÷3=5, 20÷4=5, 24÷6=4!'
      }
    },
    {
      id: 'g3-m2-l2-ex4',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎯 What is 18 ÷ 3?',
        vi: '🎯 18 ÷ 3 bằng bao nhiêu?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 6,
      explanation: {
        en: '✅ Correct! 18 ÷ 3 = 6. Think: 3 × 6 = 18!',
        vi: '✅ Đúng! 18 ÷ 3 = 6. Nghĩ: 3 × 6 = 18!'
      }
    },
    {
      id: 'g3-m2-l2-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎯 What is 20 ÷ 4?',
        vi: '🎯 20 ÷ 4 bằng bao nhiêu?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 5,
      explanation: {
        en: '✅ Correct! 20 ÷ 4 = 5. Think: 4 × 5 = 20!',
        vi: '✅ Đúng! 20 ÷ 4 = 5. Nghĩ: 4 × 5 = 20!'
      }
    },
    {
      id: 'g3-m2-l2-ex6',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '🤔 If 6 × 4 = 24, then 24 ÷ 6 = 4. TRUE or FALSE?',
        vi: '🤔 Nếu 6 × 4 = 24, thì 24 ÷ 6 = 4. TRUE hay FALSE?'
      },
      statement: {
        en: 'If 6 × 4 = 24, then 24 ÷ 6 = 4',
        vi: 'Nếu 6 × 4 = 24, thì 24 ÷ 6 = 4'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: true,
      explanation: {
        en: '✅ TRUE! Division is the opposite of multiplication!',
        vi: '✅ ĐÚNG! Phép chia ngược với phép nhân!'
      }
    },
    {
      id: 'g3-m2-l2-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎯 What is 35 ÷ 5?',
        vi: '🎯 35 ÷ 5 bằng bao nhiêu?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 7,
      explanation: {
        en: '✅ Great! 35 ÷ 5 = 7. Think: 5 × 7 = 35!',
        vi: '✅ Giỏi! 35 ÷ 5 = 7. Nghĩ: 5 × 7 = 35!'
      }
    },
    {
      id: 'g3-m2-l2-ex8',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎯 Challenge! What is 36 ÷ 4?',
        vi: '🎯 Thử thách! 36 ÷ 4 bằng bao nhiêu?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 9,
      explanation: {
        en: '🎉 Amazing! 36 ÷ 4 = 9. Think: 4 × 9 = 36!',
        vi: '🎉 Tuyệt vời! 36 ÷ 4 = 9. Nghĩ: 4 × 9 = 36!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 You know division facts!',
      vi: '🎉 Bạn biết phép chia cơ bản!'
    },
    keyPoints: [
      {
        en: '✅ Division is the opposite of multiplication',
        vi: '✅ Phép chia ngược với phép nhân'
      },
      {
        en: '✅ If 3 × 4 = 12, then 12 ÷ 3 = 4',
        vi: '✅ Nếu 3 × 4 = 12, thì 12 ÷ 3 = 4'
      },
      {
        en: '✅ Use multiplication to check division',
        vi: '✅ Dùng phép nhân để kiểm tra phép chia'
      }
    ],
    vocabularyReview: [
      {
        word: 'DIVISION FACT',
        translation: 'Phép chia cơ bản',
        example: { 
          en: '➗ "12 ÷ 3 = 4 is a division fact"', 
          vi: '➗ "12 ÷ 3 = 4 là phép chia cơ bản"' 
        }
      },
      {
        word: 'OPPOSITE',
        translation: 'Ngược lại',
        example: { 
          en: '↔️ "Division is opposite of multiplication"', 
          vi: '↔️ "Phép chia ngược với phép nhân"' 
        }
      }
    ]
  }
};
