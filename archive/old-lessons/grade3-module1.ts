import { LessonContent, ExerciseType, DifficultyLevel } from '../../types/exercise';

/**
 * GRADE 3 - MODULE 1: MULTIPLICATION TABLES
 * Learning Objectives:
 * - Master multiplication tables 2-5
 * - Understand multiplication as repeated addition
 * - Use multiplication vocabulary fluently in English
 * 
 * NOTE: Grade 3 uses MORE ENGLISH, less Vietnamese
 */

// LESSON 1: 2 Times Table
export const G3_M1_L1: LessonContent = {
  lessonId: 'g3-m1-l1',
  introduction: {
    title: {
      en: '✖️ The 2 Times Table - Doubling Fun!',
      vi: '✖️ Bảng Nhân 2 - Nhân Đôi Thú Vị!'
    },
    content: {
      en: '🦉 Welcome to Multiplication Mountain! Today we learn the 2 times table. Multiplication means "groups of". For example: 3 times 2 means "3 groups of 2". Let\'s count: 2, 4, 6! It\'s like doubling! Ready to become a multiplication master?',
      vi: '🦉 Chào mừng đến Núi Phép Nhân! Hôm nay học bảng nhân 2. Multiplication (phép nhân) nghĩa là "nhóm". Ví dụ: 3 times 2 (3 nhân 2) nghĩa là "3 nhóm, mỗi nhóm 2". Đếm nào: 2, 4, 6! Giống như nhân đôi! Sẵn sàng trở thành cao thủ phép nhân chưa?'
    }
  },
  exercises: [
    {
      id: 'g3-m1-l1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '👟 You have 2 pairs of shoes. Each pair has 2 shoes.\nHow many shoes in total?\n👟👟 + 👟👟 = ?',
        vi: '👟 Bạn có 2 đôi giày. Mỗi đôi có 2 chiếc.\nTổng cộng bao nhiêu chiếc giày?\n👟👟 + 👟👟 = ?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: '2 shoes', isCorrect: false },
        { id: 'opt2', content: '4 shoes', isCorrect: true },
        { id: 'opt3', content: '6 shoes', isCorrect: false },
        { id: 'opt4', content: '8 shoes', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      hints: [
        {
          text: { 
            en: '🦉 Count: 2 + 2 = 4. Or say: "2 times 2 equals 4" (2 × 2 = 4)', 
            vi: '🦉 Đếm: 2 + 2 = 4. Hoặc nói: "2 times 2 equals 4" (2 × 2 = 4)' 
          },
          cost: 2
        }
      ],
      explanation: {
        en: '✅ Excellent! 2 × 2 = 4. We say: "Two times two equals four" or "Two multiplied by two is four". This is the start of your 2 times table!',
        vi: '✅ Xuất sắc! 2 × 2 = 4. Nói: "Two times two equals four" hoặc "Two multiplied by two is four". Đây là khởi đầu bảng nhân 2!'
      }
    },
    {
      id: 'g3-m1-l1-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🍎 There are 5 baskets. Each basket has 2 apples.\nHow many apples in total?\n5 × 2 = ?',
        vi: '🍎 Có 5 giỏ. Mỗi giỏ có 2 quả táo.\nTổng cộng bao nhiêu quả táo?\n5 × 2 = ?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: '7 apples', isCorrect: false },
        { id: 'opt2', content: '8 apples', isCorrect: false },
        { id: 'opt3', content: '10 apples', isCorrect: true },
        { id: 'opt4', content: '12 apples', isCorrect: false }
      ],
      correctAnswerId: 'opt3',
      hints: [
        {
          text: { 
            en: '🦉 Count by 2s: 2, 4, 6, 8, 10! Or add: 2+2+2+2+2 = 10', 
            vi: '🦉 Đếm nhảy 2: 2, 4, 6, 8, 10! Hoặc cộng: 2+2+2+2+2 = 10' 
          },
          cost: 3
        }
      ],
      explanation: {
        en: '🎉 Perfect! 5 × 2 = 10. Say: "Five times two equals ten". Remember: multiplication is faster than adding many times!',
        vi: '🎉 Hoàn hảo! 5 × 2 = 10. Nói: "Five times two equals ten". Nhớ: phép nhân nhanh hơn cộng nhiều lần!'
      }
    },
    {
      id: 'g3-m1-l1-ex3',
      type: ExerciseType.MATCHING,
      question: {
        en: '🎯 Match each multiplication with its answer. Practice saying them out loud!',
        vi: '🎯 Ghép mỗi phép nhân với đáp án. Luyện nói to lên!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 20,
      leftItems: [
        { id: 'q1', content: '1 × 2' },
        { id: 'q2', content: '3 × 2' },
        { id: 'q3', content: '4 × 2' },
        { id: 'q4', content: '6 × 2' }
      ],
      rightItems: [
        { id: 'a1', content: '2' },
        { id: 'a2', content: '6' },
        { id: 'a3', content: '8' },
        { id: 'a4', content: '12' }
      ],
      correctPairs: [
        { leftId: 'q1', rightId: 'a1' },
        { leftId: 'q2', rightId: 'a2' },
        { leftId: 'q3', rightId: 'a3' },
        { leftId: 'q4', rightId: 'a4' }
      ],
      hints: [
        {
          text: { 
            en: '🦉 Remember: 1×2=2, 2×2=4, 3×2=6, 4×2=8, 5×2=10, 6×2=12', 
            vi: '🦉 Nhớ: 1×2=2, 2×2=4, 3×2=6, 4×2=8, 5×2=10, 6×2=12' 
          },
          cost: 5
        }
      ],
      explanation: {
        en: '🌟 Fantastic! You\'re learning the 2 times table! Practice saying: "One times two is two, three times two is six, four times two is eight, six times two is twelve!"',
        vi: '🌟 Tuyệt vời! Bạn đang học bảng nhân 2! Luyện nói: "One times two is two, three times two is six, four times two is eight, six times two is twelve!"'
      }
    },
    {
      id: 'g3-m1-l1-ex4',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🚗 A car has 4 wheels. How many wheels do 2 cars have?\nWrite your answer: 2 × 4 = ?',
        vi: '🚗 Một xe có 4 bánh. 2 xe có bao nhiêu bánh?\nViết đáp án: 2 × 4 = ?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 8,
      unit: { en: 'wheels', vi: 'bánh xe' },
      hints: [
        {
          text: { 
            en: '🦉 Think: 4 + 4 = ? Or count: 4, 8!', 
            vi: '🦉 Nghĩ: 4 + 4 = ? Hoặc đếm: 4, 8!' 
          },
          cost: 3
        }
      ],
      explanation: {
        en: '🚗 Correct! 2 × 4 = 8 wheels. Say: "Two times four equals eight" or "Two fours are eight". Great job!',
        vi: '🚗 Đúng! 2 × 4 = 8 bánh xe. Nói: "Two times four equals eight" hoặc "Two fours are eight". Giỏi lắm!'
      }
    },
    {
      id: 'g3-m1-l1-ex5',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '🤔 Your friend says: "7 × 2 = 12"\nIs this correct? TRUE or FALSE?',
        vi: '🤔 Bạn của bạn nói: "7 × 2 = 12"\nĐiều này đúng không? TRUE hay FALSE?'
      },
      statement: {
        en: '7 × 2 = 12',
        vi: '7 × 2 = 12'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: false,
      explanation: {
        en: '❌ FALSE! 7 × 2 = 14, not 12. Count: 2, 4, 6, 8, 10, 12, 14. Seven groups of 2 equals 14. Say: "Seven times two equals fourteen".',
        vi: '❌ SAI! 7 × 2 = 14, không phải 12. Đếm: 2, 4, 6, 8, 10, 12, 14. Bảy nhóm 2 bằng 14. Nói: "Seven times two equals fourteen".'
      }
    },
    {
      id: 'g3-m1-l1-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎯 What is 8 × 2?',
        vi: '🎯 8 × 2 bằng bao nhiêu?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 16,
      explanation: {
        en: '✅ Correct! 8 × 2 = 16. Say: "Eight times two equals sixteen"!',
        vi: '✅ Đúng! 8 × 2 = 16. Nói: "Eight times two equals sixteen"!'
      }
    },
    {
      id: 'g3-m1-l1-ex7',
      type: ExerciseType.SORTING,
      question: {
        en: '📊 Put these 2 times table facts in order from SMALLEST to BIGGEST!',
        vi: '📊 Sắp xếp các phép nhân bảng 2 từ NHỎ đến LỚN!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      items: [
        { id: 'fact1', content: '3 × 2 = 6' },
        { id: 'fact2', content: '9 × 2 = 18' },
        { id: 'fact3', content: '5 × 2 = 10' },
        { id: 'fact4', content: '7 × 2 = 14' }
      ],
      correctOrder: ['fact1', 'fact3', 'fact4', 'fact2'],
      sortCriteria: {
        en: 'Smallest to Biggest',
        vi: 'Từ nhỏ đến lớn'
      },
      explanation: {
        en: '🎉 Perfect! Correct order: 6, 10, 14, 18!',
        vi: '🎉 Hoàn hảo! Thứ tự đúng: 6, 10, 14, 18!'
      }
    },
    {
      id: 'g3-m1-l1-ex8',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎯 Challenge! What is 10 × 2?',
        vi: '🎯 Thử thách! 10 × 2 bằng bao nhiêu?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 20,
      explanation: {
        en: '🎉 Amazing! 10 × 2 = 20. Say: "Ten times two equals twenty"!',
        vi: '🎉 Tuyệt vời! 10 × 2 = 20. Nói: "Ten times two equals twenty"!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 Congratulations! You mastered the 2 times table!',
      vi: '🎉 Chúc mừng! Bạn đã thành thạo bảng nhân 2!'
    },
    keyPoints: [
      {
        en: '✅ Multiplication means "groups of" (3 × 2 = three groups of 2)',
        vi: '✅ Multiplication nghĩa là "nhóm" (3 × 2 = ba nhóm 2)'
      },
      {
        en: '✅ The 2 times table: 2, 4, 6, 8, 10, 12, 14, 16, 18, 20',
        vi: '✅ Bảng nhân 2: 2, 4, 6, 8, 10, 12, 14, 16, 18, 20'
      },
      {
        en: '✅ Say: "times" or "multiplied by" (5 × 2 = "five times two")',
        vi: '✅ Nói: "times" hoặc "multiplied by" (5 × 2 = "five times two")'
      }
    ],
    vocabularyReview: [
      {
        word: 'MULTIPLY / TIMES',
        translation: 'Nhân',
        example: { 
          en: '✖️ "3 times 2 equals 6" or "3 multiplied by 2 is 6"', 
          vi: '✖️ "3 times 2 equals 6" hoặc "3 multiplied by 2 is 6"' 
        }
      },
      {
        word: 'EQUALS',
        translation: 'Bằng',
        example: { 
          en: '= "Five times two equals ten" (5 × 2 = 10)', 
          vi: '= "Five times two equals ten" (5 × 2 = 10)' 
        }
      },
      {
        word: 'GROUPS OF',
        translation: 'Nhóm',
        example: { 
          en: '👥 "4 groups of 2 means 4 × 2"', 
          vi: '👥 "4 groups of 2" nghĩa là 4 × 2' 
        }
      }
    ]
  }
};


// LESSON 2: 3 Times Table
export const G3_M1_L2: LessonContent = {
  lessonId: 'g3-m1-l2',
  introduction: {
    title: {
      en: '✖️ The 3 Times Table - Counting by 3s!',
      vi: '✖️ Bảng Nhân 3 - Đếm Nhảy 3!'
    },
    content: {
      en: '🦉 Now learn the 3 times table! Count by 3s: 3, 6, 9, 12, 15! It\'s like adding 3 each time. 4 × 3 means "4 groups of 3". Let\'s master this table!',
      vi: '🦉 Bây giờ học bảng nhân 3! Đếm nhảy 3: 3, 6, 9, 12, 15! Giống như cộng 3 mỗi lần. 4 × 3 nghĩa là "4 nhóm 3". Thành thạo bảng này nào!'
    }
  },
  exercises: [
    {
      id: 'g3-m1-l2-ex1',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎯 What is 3 × 3?',
        vi: '🎯 3 × 3 bằng bao nhiêu?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 9,
      explanation: {
        en: '✅ Correct! 3 × 3 = 9. Say: "Three times three equals nine"!',
        vi: '✅ Đúng! 3 × 3 = 9. Nói: "Three times three equals nine"!'
      }
    },
    {
      id: 'g3-m1-l2-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🍎 There are 5 baskets. Each has 3 apples.\nHow many apples in total?\n5 × 3 = ?',
        vi: '🍎 Có 5 giỏ. Mỗi giỏ có 3 táo.\nTổng cộng bao nhiêu táo?\n5 × 3 = ?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: '12', isCorrect: false },
        { id: 'opt2', content: '15', isCorrect: true },
        { id: 'opt3', content: '18', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '🎉 Perfect! 5 × 3 = 15. Count: 3, 6, 9, 12, 15!',
        vi: '🎉 Hoàn hảo! 5 × 3 = 15. Đếm: 3, 6, 9, 12, 15!'
      }
    },
    {
      id: 'g3-m1-l2-ex3',
      type: ExerciseType.MATCHING,
      question: {
        en: '🎯 Match the 3 times table!',
        vi: '🎯 Ghép bảng nhân 3!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 20,
      leftItems: [
        { id: 'q1', content: '2 × 3' },
        { id: 'q2', content: '4 × 3' },
        { id: 'q3', content: '6 × 3' },
        { id: 'q4', content: '8 × 3' }
      ],
      rightItems: [
        { id: 'a1', content: '6' },
        { id: 'a2', content: '12' },
        { id: 'a3', content: '18' },
        { id: 'a4', content: '24' }
      ],
      correctPairs: [
        { leftId: 'q1', rightId: 'a1' },
        { leftId: 'q2', rightId: 'a2' },
        { leftId: 'q3', rightId: 'a3' },
        { leftId: 'q4', rightId: 'a4' }
      ],
      explanation: {
        en: '🌟 Excellent! 2×3=6, 4×3=12, 6×3=18, 8×3=24!',
        vi: '🌟 Xuất sắc! 2×3=6, 4×3=12, 6×3=18, 8×3=24!'
      }
    },
    {
      id: 'g3-m1-l2-ex4',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎯 What is 7 × 3?',
        vi: '🎯 7 × 3 bằng bao nhiêu?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 21,
      explanation: {
        en: '✅ Correct! 7 × 3 = 21. Say: "Seven times three equals twenty-one"!',
        vi: '✅ Đúng! 7 × 3 = 21. Nói: "Seven times three equals twenty-one"!'
      }
    },
    {
      id: 'g3-m1-l2-ex5',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '🤔 Is 9 × 3 = 27? TRUE or FALSE?',
        vi: '🤔 9 × 3 = 27 đúng không? TRUE hay FALSE?'
      },
      statement: {
        en: '9 × 3 = 27',
        vi: '9 × 3 = 27'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: true,
      explanation: {
        en: '✅ TRUE! 9 × 3 = 27. Count: 3, 6, 9, 12, 15, 18, 21, 24, 27!',
        vi: '✅ ĐÚNG! 9 × 3 = 27. Đếm: 3, 6, 9, 12, 15, 18, 21, 24, 27!'
      }
    },
    {
      id: 'g3-m1-l2-ex6',
      type: ExerciseType.DRAG_DROP,
      question: {
        en: '🎯 Complete the 3 times table! Drag the correct answers:',
        vi: '🎯 Hoàn thành bảng nhân 3! Kéo đáp án đúng:'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'ans9', content: '9' },
        { id: 'ans15', content: '15' },
        { id: 'ans18', content: '18' },
        { id: 'wrong1', content: '12' },
        { id: 'wrong2', content: '20' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '3 × 3 = ?', vi: '3 × 3 = ?' }, correctItemIds: ['ans9'] },
        { id: 'zone2', label: { en: '5 × 3 = ?', vi: '5 × 3 = ?' }, correctItemIds: ['ans15'] }
      ],
      explanation: {
        en: '🎉 Great! 3×3=9, 5×3=15!',
        vi: '🎉 Giỏi! 3×3=9, 5×3=15!'
      }
    },
    {
      id: 'g3-m1-l2-ex7',
      type: ExerciseType.SORTING,
      question: {
        en: '📊 Put these 3 times table facts in order!',
        vi: '📊 Sắp xếp các phép nhân bảng 3 theo thứ tự!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      items: [
        { id: 'f1', content: '4 × 3 = 12' },
        { id: 'f2', content: '7 × 3 = 21' },
        { id: 'f3', content: '2 × 3 = 6' },
        { id: 'f4', content: '10 × 3 = 30' }
      ],
      correctOrder: ['f3', 'f1', 'f2', 'f4'],
      sortCriteria: {
        en: 'Smallest to Biggest',
        vi: 'Từ nhỏ đến lớn'
      },
      explanation: {
        en: '🎉 Perfect! 6, 12, 21, 30!',
        vi: '🎉 Hoàn hảo! 6, 12, 21, 30!'
      }
    },
    {
      id: 'g3-m1-l2-ex8',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎯 Challenge! What is 10 × 3?',
        vi: '🎯 Thử thách! 10 × 3 bằng bao nhiêu?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 30,
      explanation: {
        en: '🎉 Amazing! 10 × 3 = 30. Say: "Ten times three equals thirty"!',
        vi: '🎉 Tuyệt vời! 10 × 3 = 30. Nói: "Ten times three equals thirty"!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 You mastered the 3 times table!',
      vi: '🎉 Bạn đã thành thạo bảng nhân 3!'
    },
    keyPoints: [
      {
        en: '✅ The 3 times table: 3, 6, 9, 12, 15, 18, 21, 24, 27, 30',
        vi: '✅ Bảng nhân 3: 3, 6, 9, 12, 15, 18, 21, 24, 27, 30'
      }
    ],
    vocabularyReview: [
      {
        word: 'TIMES TABLE',
        translation: 'Bảng nhân',
        example: { 
          en: '✖️ "Learn the 3 times table"', 
          vi: '✖️ "Học bảng nhân 3"' 
        }
      }
    ]
  }
};

// LESSON 3: 4 & 5 Times Tables
export const G3_M1_L3: LessonContent = {
  lessonId: 'g3-m1-l3',
  introduction: {
    title: {
      en: '✖️ The 4 & 5 Times Tables!',
      vi: '✖️ Bảng Nhân 4 & 5!'
    },
    content: {
      en: '🦉 Let\'s learn TWO tables today! The 4 times table: 4, 8, 12, 16, 20! The 5 times table is easy - it always ends in 0 or 5: 5, 10, 15, 20, 25! Practice both!',
      vi: '🦉 Học HAI bảng hôm nay! Bảng nhân 4: 4, 8, 12, 16, 20! Bảng nhân 5 dễ - luôn kết thúc bằng 0 hoặc 5: 5, 10, 15, 20, 25! Luyện cả hai!'
    }
  },
  exercises: [
    {
      id: 'g3-m1-l3-ex1',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎯 What is 4 × 5?',
        vi: '🎯 4 × 5 bằng bao nhiêu?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 20,
      explanation: {
        en: '✅ Correct! 4 × 5 = 20!',
        vi: '✅ Đúng! 4 × 5 = 20!'
      }
    },
    {
      id: 'g3-m1-l3-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🚗 A car has 4 wheels. How many wheels do 6 cars have?',
        vi: '🚗 Một xe có 4 bánh. 6 xe có bao nhiêu bánh?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: '20 wheels', isCorrect: false },
        { id: 'opt2', content: '24 wheels', isCorrect: true },
        { id: 'opt3', content: '28 wheels', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '🎉 Perfect! 6 × 4 = 24 wheels!',
        vi: '🎉 Hoàn hảo! 6 × 4 = 24 bánh xe!'
      }
    },
    {
      id: 'g3-m1-l3-ex3',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '✋ You have 5 fingers on each hand.\nHow many fingers on 7 hands?\n7 × 5 = ?',
        vi: '✋ Mỗi tay có 5 ngón.\n7 tay có bao nhiêu ngón?\n7 × 5 = ?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 35,
      unit: { en: 'fingers', vi: 'ngón' },
      explanation: {
        en: '✅ Excellent! 7 × 5 = 35 fingers!',
        vi: '✅ Xuất sắc! 7 × 5 = 35 ngón tay!'
      }
    },
    {
      id: 'g3-m1-l3-ex4',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎯 What is 8 × 4?',
        vi: '🎯 8 × 4 bằng bao nhiêu?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 32,
      explanation: {
        en: '✅ Correct! 8 × 4 = 32!',
        vi: '✅ Đúng! 8 × 4 = 32!'
      }
    },
    {
      id: 'g3-m1-l3-ex5',
      type: ExerciseType.MATCHING,
      question: {
        en: '🎯 Match the 4 and 5 times tables!',
        vi: '🎯 Ghép bảng nhân 4 và 5!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      leftItems: [
        { id: 'q1', content: '3 × 4' },
        { id: 'q2', content: '6 × 5' },
        { id: 'q3', content: '7 × 4' },
        { id: 'q4', content: '9 × 5' }
      ],
      rightItems: [
        { id: 'a1', content: '12' },
        { id: 'a2', content: '30' },
        { id: 'a3', content: '28' },
        { id: 'a4', content: '45' }
      ],
      correctPairs: [
        { leftId: 'q1', rightId: 'a1' },
        { leftId: 'q2', rightId: 'a2' },
        { leftId: 'q3', rightId: 'a3' },
        { leftId: 'q4', rightId: 'a4' }
      ],
      explanation: {
        en: '🎉 Excellent! 3×4=12, 6×5=30, 7×4=28, 9×5=45!',
        vi: '🎉 Xuất sắc! 3×4=12, 6×5=30, 7×4=28, 9×5=45!'
      }
    },
    {
      id: 'g3-m1-l3-ex6',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '🤔 Is 10 × 5 = 50? TRUE or FALSE?',
        vi: '🤔 10 × 5 = 50 đúng không? TRUE hay FALSE?'
      },
      statement: {
        en: '10 × 5 = 50',
        vi: '10 × 5 = 50'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: true,
      explanation: {
        en: '✅ TRUE! 10 × 5 = 50!',
        vi: '✅ ĐÚNG! 10 × 5 = 50!'
      }
    },
    {
      id: 'g3-m1-l3-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎯 What is 9 × 4?',
        vi: '🎯 9 × 4 bằng bao nhiêu?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 36,
      explanation: {
        en: '✅ Great! 9 × 4 = 36!',
        vi: '✅ Giỏi! 9 × 4 = 36!'
      }
    },
    {
      id: 'g3-m1-l3-ex8',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎯 Challenge! What is 8 × 5?',
        vi: '🎯 Thử thách! 8 × 5 bằng bao nhiêu?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 40,
      explanation: {
        en: '🎉 Amazing! 8 × 5 = 40!',
        vi: '🎉 Tuyệt vời! 8 × 5 = 40!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 You know the 4 & 5 times tables!',
      vi: '🎉 Bạn biết bảng nhân 4 & 5!'
    },
    keyPoints: [
      {
        en: '✅ 4 times table: 4, 8, 12, 16, 20, 24, 28, 32, 36, 40',
        vi: '✅ Bảng nhân 4: 4, 8, 12, 16, 20, 24, 28, 32, 36, 40'
      },
      {
        en: '✅ 5 times table: 5, 10, 15, 20, 25, 30, 35, 40, 45, 50',
        vi: '✅ Bảng nhân 5: 5, 10, 15, 20, 25, 30, 35, 40, 45, 50'
      },
      {
        en: '✅ Tip: 5 times table always ends in 0 or 5!',
        vi: '✅ Mẹo: Bảng nhân 5 luôn kết thúc bằng 0 hoặc 5!'
      }
    ],
    vocabularyReview: [
      {
        word: 'MULTIPLY',
        translation: 'Nhân',
        example: { 
          en: '✖️ "Multiply 4 by 5"', 
          vi: '✖️ "Nhân 4 với 5"' 
        }
      }
    ]
  }
};
