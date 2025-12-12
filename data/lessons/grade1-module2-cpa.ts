/**
 * Grade 1 - Module 2: Addition and Subtraction within 10
 * CPA-Aligned Lessons with Visual Models
 */

import { 
  LessonContent, 
  ExerciseType, 
  DifficultyLevel,
  CPAStage,
  VisualModelType,
  VisualModelPosition
} from '../../types/exercise';

// ============================================================================
// LESSON 1: Addition Stories (Putting Together)
// ============================================================================

export const LESSON_G1_M2_L1_CPA: LessonContent = {
  lessonId: 'g1-m2-l1-cpa',
  
  introduction: {
    title: {
      en: 'Addition Stories - Putting Together',
      vi: 'Câu chuyện cộng - Ghép lại với nhau'
    },
    content: {
      en: 'Let\'s learn to add by putting things together!',
      vi: 'Hãy học cộng bằng cách ghép các vật lại với nhau!'
    }
  },

  exercises: [
    // EXERCISE 1: CONCRETE
    {
      id: 'g1-m2-l1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'I have 🍎🍎 apples. My friend gives me 🍎🍎🍎 more. How many apples now?',
        vi: 'Tôi có 🍎🍎 quả táo. Bạn tôi cho thêm 🍎🍎🍎 quả. Bây giờ có bao nhiêu quả táo?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'THREE', vi: 'BA' } },
        { id: 'b', content: { en: 'FOUR', vi: 'BỐN' } },
        { id: 'c', content: { en: 'FIVE', vi: 'NĂM' } },
        { id: 'd', content: { en: 'SIX', vi: 'SÁU' } }
      ],
      correctAnswerId: 'c',
      explanation: {
        en: 'You had 2 apples and got 3 more. 2 + 3 = 5 apples!',
        vi: 'Bạn có 2 quả táo và nhận thêm 3 quả. 2 + 3 = 5 quả táo!'
      },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['addition', 'putting-together', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 1']
      }
    },

    // EXERCISE 2: CONCRETE
    {
      id: 'g1-m2-l1-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: 'Count all: ⭐⭐⭐ and ⭐⭐⭐⭐. How many stars total?',
        vi: 'Đếm tất cả: ⭐⭐⭐ và ⭐⭐⭐⭐. Tổng cộng bao nhiêu ngôi sao?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 7,
      unit: { en: 'stars', vi: 'ngôi sao' },
      explanation: {
        en: '3 stars and 4 stars. 3 + 4 = 7 stars!',
        vi: '3 ngôi sao và 4 ngôi sao. 3 + 4 = 7 ngôi sao!'
      },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['addition', 'counting', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 1']
      }
    },

    // EXERCISE 3: PICTORIAL
    {
      id: 'g1-m2-l1-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'Look at the ten frame. The top row has 5 circles filled, and the bottom row has 1 circle filled. What addition does it show?',
        vi: 'Nhìn khung mười. Hàng trên có 5 ô tô màu, hàng dưới có 1 ô tô màu. Phép cộng nào được thể hiện?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '2 + 3 = 5', vi: '2 + 3 = 5' } },
        { id: 'b', content: { en: '3 + 3 = 6', vi: '3 + 3 = 6' } },
        { id: 'c', content: { en: '5 + 1 = 6', vi: '5 + 1 = 6' } },
        { id: 'd', content: { en: '4 + 2 = 6', vi: '4 + 2 = 6' } }
      ],
      correctAnswerId: 'c',
      explanation: {
        en: 'The ten frame shows 5 filled in the top row and 1 in the bottom row. 5 + 1 = 6!',
        vi: 'Khung mười cho thấy 5 ô ở hàng trên và 1 ô ở hàng dưới. 5 + 1 = 6!'
      },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        visualModels: [
          {
            type: VisualModelType.TEN_FRAME,
            position: VisualModelPosition.QUESTION,
            data: { count: 6, showNumbers: false }
          }
        ],
        conceptTags: ['addition', 'ten-frame', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 1']
      }
    },

    // EXERCISE 4: PICTORIAL
    {
      id: 'g1-m2-l1-ex4',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'Look at this number bond. What addition sentence does it show?',
        vi: 'Nhìn liên kết số này. Phép cộng nào được thể hiện?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '3 + 5 = 8', vi: '3 + 5 = 8' } },
        { id: 'b', content: { en: '4 + 4 = 8', vi: '4 + 4 = 8' } },
        { id: 'c', content: { en: '2 + 6 = 8', vi: '2 + 6 = 8' } },
        { id: 'd', content: { en: '1 + 7 = 8', vi: '1 + 7 = 8' } }
      ],
      correctAnswerId: 'a',
      explanation: {
        en: 'The number bond shows 8 = 3 + 5. The whole is 8, and the two parts are 3 and 5!',
        vi: 'Liên kết số cho thấy 8 = 3 + 5. Tổng là 8, và hai phần là 3 và 5!'
      },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        visualModels: [
          {
            type: VisualModelType.NUMBER_BOND,
            position: VisualModelPosition.QUESTION,
            data: { whole: 8, part1: 3, part2: 5, interactive: false }
          }
        ],
        conceptTags: ['addition', 'number-bonds', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 1']
      }
    },

    // EXERCISE 5: ABSTRACT
    {
      id: 'g1-m2-l1-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: 'What is 3 + 5?',
        vi: '3 + 5 bằng bao nhiêu?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 8,
      explanation: {
        en: '3 + 5 = 8',
        vi: '3 + 5 = 8'
      },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['addition', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 1']
      }
    },

    // EXERCISE 6: ABSTRACT
    {
      id: 'g1-m2-l1-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'Which addition equals 9?',
        vi: 'Phép cộng nào bằng 9?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '3 + 5', vi: '3 + 5' } },
        { id: 'b', content: { en: '4 + 5', vi: '4 + 5' } },
        { id: 'c', content: { en: '5 + 5', vi: '5 + 5' } },
        { id: 'd', content: { en: '6 + 4', vi: '6 + 4' } }
      ],
      correctAnswerId: 'b',
      explanation: {
        en: '4 + 5 = 9. Others: 3+5=8, 5+5=10, 6+4=10',
        vi: '4 + 5 = 9. Các đáp án khác: 3+5=8, 5+5=10, 6+4=10'
      },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['addition', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 1']
      }
    },

    // EXERCISE 7: WORD PROBLEM
    {
      id: 'g1-m2-l1-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '4 birds on a tree. 3 more birds fly to the tree. How many birds now?',
        vi: '4 con chim trên cây. Thêm 3 con chim bay đến. Bây giờ có bao nhiêu con chim?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 7,
      unit: { en: 'birds', vi: 'con chim' },
      explanation: {
        en: '4 birds, then 3 more came. 4 + 3 = 7 birds!',
        vi: '4 con chim, sau đó thêm 3 con. 4 + 3 = 7 con chim!'
      },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.HARD,
        visualModels: [
          {
            type: VisualModelType.BAR_MODEL,
            position: VisualModelPosition.SOLUTION,
            data: {
              type: 'part-whole',
              bars: [{ value: 7, label: 'Total', color: '#3b82f6', segments: [4, 3] }],
              question: '4 + 3 = ?'
            }
          }
        ],
        conceptTags: ['word-problem', 'addition'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 1']
      }
    },

    // EXERCISE 8: REVIEW
    {
      id: 'g1-m2-l1-ex8',
      type: ExerciseType.MATCHING,
      question: {
        en: 'Match the addition problems with answers',
        vi: 'Ghép các phép cộng với đáp án'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '2 + 3' },
        { id: 'left2', content: '4 + 4' },
        { id: 'left3', content: '5 + 2' },
        { id: 'left4', content: '3 + 6' }
      ],
      rightItems: [
        { id: 'right1', content: '5' },
        { id: 'right2', content: '7' },
        { id: 'right3', content: '8' },
        { id: 'right4', content: '9' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right3' },
        { leftId: 'left3', rightId: 'right2' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: {
        en: 'Great! 2+3=5, 4+4=8, 5+2=7, 3+6=9!',
        vi: 'Tuyệt! 2+3=5, 4+4=8, 5+2=7, 3+6=9!'
      },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.HARD,
        conceptTags: ['review', 'addition', 'fluency'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 1']
      }
    }
  ],

  summary: {
    title: {
      en: 'Great Job! 🎉',
      vi: 'Làm tốt lắm! 🎉'
    },
    keyPoints: [
      { en: 'You learned to add by putting things together', vi: 'Bạn đã học cộng bằng cách ghép vật lại' },
      { en: 'Addition means combining groups', vi: 'Cộng có nghĩa là kết hợp các nhóm' },
      { en: 'You can use ten frames and number bonds', vi: 'Bạn có thể dùng khung mười và liên kết số' }
    ],
    vocabularyReview: [
      { word: 'ADD', translation: 'Cộng', example: { en: 'ADD 2 and 3', vi: 'CỘNG 2 và 3' } },
      { word: 'PLUS', translation: 'Cộng', example: { en: '2 PLUS 3 equals 5', vi: '2 CỘNG 3 bằng 5' } },
      { word: 'TOTAL', translation: 'Tổng', example: { en: 'The TOTAL is 5', vi: 'TỔNG là 5' } }
    ]
  }
};

// ============================================================================
// LESSON 2: Subtraction Stories (Taking Away)
// ============================================================================

export const LESSON_G1_M2_L2_CPA: LessonContent = {
  lessonId: 'g1-m2-l2-cpa',
  
  introduction: {
    title: {
      en: 'Subtraction Stories - Taking Away',
      vi: 'Câu chuyện trừ - Lấy đi'
    },
    content: {
      en: 'Let\'s learn to subtract by taking things away!',
      vi: 'Hãy học trừ bằng cách lấy các vật đi!'
    }
  },

  exercises: [
    // EXERCISE 1: CONCRETE
    {
      id: 'g1-m2-l2-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'I have 🍎🍎🍎🍎🍎 apples. I eat 🍎🍎 apples. How many left?',
        vi: 'Tôi có 🍎🍎🍎🍎🍎 quả táo. Tôi ăn 🍎🍎 quả. Còn lại bao nhiêu?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'TWO', vi: 'HAI' } },
        { id: 'b', content: { en: 'THREE', vi: 'BA' } },
        { id: 'c', content: { en: 'FOUR', vi: 'BỐN' } },
        { id: 'd', content: { en: 'FIVE', vi: 'NĂM' } }
      ],
      correctAnswerId: 'b',
      explanation: {
        en: 'You had 5 apples and ate 2. 5 - 2 = 3 apples left!',
        vi: 'Bạn có 5 quả táo và ăn 2 quả. 5 - 2 = 3 quả còn lại!'
      },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['subtraction', 'taking-away', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 2']
      }
    },

    // EXERCISE 2: CONCRETE
    {
      id: 'g1-m2-l2-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: 'There are ⭐⭐⭐⭐⭐⭐⭐ stars. Cross out ⭐⭐⭐. How many left?',
        vi: 'Có ⭐⭐⭐⭐⭐⭐⭐ ngôi sao. Gạch bỏ ⭐⭐⭐. Còn lại bao nhiêu?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 4,
      unit: { en: 'stars', vi: 'ngôi sao' },
      explanation: {
        en: '7 stars take away 3 stars. 7 - 3 = 4 stars!',
        vi: '7 ngôi sao bớt đi 3 ngôi sao. 7 - 3 = 4 ngôi sao!'
      },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['subtraction', 'taking-away', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 2']
      }
    },

    // EXERCISE 3: PICTORIAL
    {
      id: 'g1-m2-l2-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'Look at the ten frame. What subtraction does it show?',
        vi: 'Nhìn khung mười. Phép trừ nào được thể hiện?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '8 - 2 = 6', vi: '8 - 2 = 6' } },
        { id: 'b', content: { en: '7 - 2 = 5', vi: '7 - 2 = 5' } },
        { id: 'c', content: { en: '6 - 2 = 4', vi: '6 - 2 = 4' } },
        { id: 'd', content: { en: '9 - 3 = 6', vi: '9 - 3 = 6' } }
      ],
      correctAnswerId: 'a',
      explanation: {
        en: 'Started with 8, took away 2. 8 - 2 = 6!',
        vi: 'Bắt đầu với 8, bớt đi 2. 8 - 2 = 6!'
      },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        visualModels: [
          {
            type: VisualModelType.TEN_FRAME,
            position: VisualModelPosition.QUESTION,
            data: { count: 6, showNumbers: false }
          }
        ],
        conceptTags: ['subtraction', 'ten-frame', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 2']
      }
    },

    // EXERCISE 4: PICTORIAL
    {
      id: 'g1-m2-l2-ex4',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: 'The number bond shows 9. One part is 4. What is the other part?',
        vi: 'Liên kết số cho thấy 9. Một phần là 4. Phần còn lại là gì?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 5,
      explanation: {
        en: '9 - 4 = 5. The other part is 5!',
        vi: '9 - 4 = 5. Phần còn lại là 5!'
      },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        visualModels: [
          {
            type: VisualModelType.NUMBER_BOND,
            position: VisualModelPosition.QUESTION,
            data: { whole: 9, part1: 4, part2: undefined, interactive: false }
          },
          {
            type: VisualModelType.NUMBER_BOND,
            position: VisualModelPosition.SOLUTION,
            data: { whole: 9, part1: 4, part2: 5, interactive: false }
          }
        ],
        conceptTags: ['subtraction', 'number-bonds', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 2']
      }
    },

    // EXERCISE 5: ABSTRACT
    {
      id: 'g1-m2-l2-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: 'What is 8 - 3?',
        vi: '8 - 3 bằng bao nhiêu?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 5,
      explanation: {
        en: '8 - 3 = 5',
        vi: '8 - 3 = 5'
      },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['subtraction', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 2']
      }
    },

    // EXERCISE 6: ABSTRACT
    {
      id: 'g1-m2-l2-ex6',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: 'Is this correct?',
        vi: 'Điều này có đúng không?'
      },
      statement: {
        en: '10 - 4 = 6',
        vi: '10 - 4 = 6'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: true,
      explanation: {
        en: 'YES! 10 - 4 = 6 is correct!',
        vi: 'ĐÚNG! 10 - 4 = 6 là đúng!'
      },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['subtraction', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 2']
      }
    },

    // EXERCISE 7: WORD PROBLEM
    {
      id: 'g1-m2-l2-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: 'There are 9 balloons. 4 balloons pop. How many balloons are left?',
        vi: 'Có 9 quả bóng. 4 quả bóng bị vỡ. Còn lại bao nhiêu quả bóng?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 5,
      unit: { en: 'balloons', vi: 'quả bóng' },
      explanation: {
        en: '9 balloons, 4 popped. 9 - 4 = 5 balloons left!',
        vi: '9 quả bóng, 4 quả vỡ. 9 - 4 = 5 quả còn lại!'
      },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.HARD,
        visualModels: [
          {
            type: VisualModelType.BAR_MODEL,
            position: VisualModelPosition.SOLUTION,
            data: {
              type: 'part-whole',
              bars: [{ value: 9, label: 'Total', color: '#ec4899', segments: [5, 4] }],
              question: '9 - 4 = ?'
            }
          }
        ],
        conceptTags: ['word-problem', 'subtraction'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 2']
      }
    },

    // EXERCISE 8: REVIEW
    {
      id: 'g1-m2-l2-ex8',
      type: ExerciseType.MATCHING,
      question: {
        en: 'Match the subtraction problems with answers',
        vi: 'Ghép các phép trừ với đáp án'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '5 - 2' },
        { id: 'left2', content: '8 - 3' },
        { id: 'left3', content: '7 - 4' },
        { id: 'left4', content: '10 - 6' }
      ],
      rightItems: [
        { id: 'right1', content: '3' },
        { id: 'right2', content: '4' },
        { id: 'right3', content: '5' },
        { id: 'right4', content: '6' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right3' },
        { leftId: 'left3', rightId: 'right1' },
        { leftId: 'left4', rightId: 'right2' }
      ],
      explanation: {
        en: 'Perfect! 5-2=3, 8-3=5, 7-4=3, 10-6=4!',
        vi: 'Hoàn hảo! 5-2=3, 8-3=5, 7-4=3, 10-6=4!'
      },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.HARD,
        conceptTags: ['review', 'subtraction', 'fluency'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 2']
      }
    }
  ],

  summary: {
    title: {
      en: 'Well Done! 🌟',
      vi: 'Làm tốt lắm! 🌟'
    },
    keyPoints: [
      { en: 'You learned to subtract by taking away', vi: 'Bạn đã học trừ bằng cách lấy đi' },
      { en: 'Subtraction means removing from a group', vi: 'Trừ có nghĩa là bớt đi từ nhóm' },
      { en: 'You can use ten frames and number bonds', vi: 'Bạn có thể dùng khung mười và liên kết số' }
    ],
    vocabularyReview: [
      { word: 'SUBTRACT', translation: 'Trừ', example: { en: 'SUBTRACT 2 from 5', vi: 'TRỪ 2 từ 5' } },
      { word: 'MINUS', translation: 'Trừ', example: { en: '5 MINUS 2 equals 3', vi: '5 TRỪ 2 bằng 3' } },
      { word: 'LEFT', translation: 'Còn lại', example: { en: '3 LEFT', vi: '3 CÒN LẠI' } }
    ]
  }
};

// ============================================================================
// LESSON 3: Addition within 10 (Fluency)
// ============================================================================

export const LESSON_G1_M2_L3_CPA: LessonContent = {
  lessonId: 'g1-m2-l3-cpa',
  
  introduction: {
    title: {
      en: 'Addition within 10',
      vi: 'Cộng trong phạm vi 10'
    },
    content: {
      en: 'Let\'s practice adding numbers up to 10 quickly!',
      vi: 'Hãy luyện tập cộng các số đến 10 nhanh chóng!'
    }
  },

  exercises: [
    {
      id: 'g1-m2-l3-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'Look at the groups: 🎈🎈🎈 and 🎈🎈. How many altogether?',
        vi: 'Nhìn các nhóm: 🎈🎈🎈 và 🎈🎈. Tất cả có bao nhiêu?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'FOUR', vi: 'BỐN' } },
        { id: 'b', content: { en: 'FIVE', vi: 'NĂM' } },
        { id: 'c', content: { en: 'SIX', vi: 'SÁU' } },
        { id: 'd', content: { en: 'SEVEN', vi: 'BẢY' } }
      ],
      correctAnswerId: 'b',
      explanation: {
        en: '3 + 2 = 5. FIVE altogether!',
        vi: '3 + 2 = 5. TẤT CẢ là NĂM!'
      },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['addition', 'within-10', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 3']
      }
    },

    {
      id: 'g1-m2-l3-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: 'Count: 🌟🌟🌟🌟 and 🌟🌟🌟🌟🌟. Total?',
        vi: 'Đếm: 🌟🌟🌟🌟 và 🌟🌟🌟🌟🌟. Tổng?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 9,
      unit: { en: 'stars', vi: 'ngôi sao' },
      explanation: {
        en: '4 + 5 = 9 stars!',
        vi: '4 + 5 = 9 ngôi sao!'
      },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['addition', 'within-10', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 3']
      }
    },

    {
      id: 'g1-m2-l3-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'The ten frame shows addition. What is the answer?',
        vi: 'Khung mười cho thấy phép cộng. Đáp án là gì?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'SIX', vi: 'SÁU' } },
        { id: 'b', content: { en: 'SEVEN', vi: 'BẢY' } },
        { id: 'c', content: { en: 'EIGHT', vi: 'TÁM' } },
        { id: 'd', content: { en: 'NINE', vi: 'CHÍN' } }
      ],
      correctAnswerId: 'c',
      explanation: {
        en: 'The ten frame shows 8. 5 + 3 = 8!',
        vi: 'Khung mười cho thấy 8. 5 + 3 = 8!'
      },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        visualModels: [
          {
            type: VisualModelType.TEN_FRAME,
            position: VisualModelPosition.QUESTION,
            data: { count: 8, showNumbers: false }
          }
        ],
        conceptTags: ['addition', 'ten-frame', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 3']
      }
    },

    {
      id: 'g1-m2-l3-ex4',
      type: ExerciseType.DRAG_DROP,
      question: {
        en: 'Complete the number bonds',
        vi: 'Hoàn thành liên kết số'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'num2', content: '2' },
        { id: 'num3', content: '3' },
        { id: 'num4', content: '4' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '6 = 4 + ?', vi: '6 = 4 + ?' }, correctItemIds: ['num2'] },
        { id: 'zone2', label: { en: '7 = 4 + ?', vi: '7 = 4 + ?' }, correctItemIds: ['num3'] },
        { id: 'zone3', label: { en: '8 = 4 + ?', vi: '8 = 4 + ?' }, correctItemIds: ['num4'] }
      ],
      explanation: {
        en: 'Perfect! 6=4+2, 7=4+3, 8=4+4!',
        vi: 'Hoàn hảo! 6=4+2, 7=4+3, 8=4+4!'
      },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['addition', 'number-bonds', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 3']
      }
    },

    {
      id: 'g1-m2-l3-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: 'What is 6 + 3?',
        vi: '6 + 3 bằng bao nhiêu?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 9,
      explanation: {
        en: '6 + 3 = 9',
        vi: '6 + 3 = 9'
      },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['addition', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 3']
      }
    },

    {
      id: 'g1-m2-l3-ex6',
      type: ExerciseType.SORTING,
      question: {
        en: 'Sort these additions by their answers',
        vi: 'Sắp xếp các phép cộng theo đáp án'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      items: [
        { id: 'eq1', content: '2 + 3' },
        { id: 'eq2', content: '4 + 4' },
        { id: 'eq3', content: '5 + 5' },
        { id: 'eq4', content: '1 + 4' }
      ],
      correctOrder: ['eq4', 'eq1', 'eq2', 'eq3'],
      sortCriteria: {
        en: 'Smallest to Largest Answer',
        vi: 'Đáp án từ nhỏ đến lớn'
      },
      explanation: {
        en: 'Perfect! 1+4=5, 2+3=5, 4+4=8, 5+5=10!',
        vi: 'Hoàn hảo! 1+4=5, 2+3=5, 4+4=8, 5+5=10!'
      },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['addition', 'ordering', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 3']
      }
    },

    {
      id: 'g1-m2-l3-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: 'A basket has 3 red apples and 5 green apples. How many apples in total?',
        vi: 'Một giỏ có 3 táo đỏ và 5 táo xanh. Tổng cộng có bao nhiêu quả táo?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 8,
      unit: { en: 'apples', vi: 'quả táo' },
      explanation: {
        en: '3 red + 5 green = 8 apples total!',
        vi: '3 táo đỏ + 5 táo xanh = 8 quả táo tổng cộng!'
      },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.HARD,
        visualModels: [
          {
            type: VisualModelType.BAR_MODEL,
            position: VisualModelPosition.SOLUTION,
            data: {
              type: 'part-whole',
              bars: [{ value: 8, label: 'Total', color: '#10b981', segments: [3, 5] }],
              question: '3 + 5 = ?'
            }
          }
        ],
        conceptTags: ['word-problem', 'addition'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 3']
      }
    },

    {
      id: 'g1-m2-l3-ex8',
      type: ExerciseType.MATCHING,
      question: {
        en: 'Match additions that equal 10',
        vi: 'Ghép các phép cộng bằng 10'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '1 + ?' },
        { id: 'left2', content: '3 + ?' },
        { id: 'left3', content: '5 + ?' },
        { id: 'left4', content: '7 + ?' }
      ],
      rightItems: [
        { id: 'right1', content: '9' },
        { id: 'right2', content: '7' },
        { id: 'right3', content: '5' },
        { id: 'right4', content: '3' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: {
        en: 'Excellent! 1+9=10, 3+7=10, 5+5=10, 7+3=10!',
        vi: 'Xuất sắc! 1+9=10, 3+7=10, 5+5=10, 7+3=10!'
      },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.HARD,
        conceptTags: ['review', 'addition', 'make-10'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 3']
      }
    }
  ],

  summary: {
    title: {
      en: 'Fantastic! 🎯',
      vi: 'Tuyệt vời! 🎯'
    },
    keyPoints: [
      { en: 'You practiced adding within 10', vi: 'Bạn đã luyện cộng trong phạm vi 10' },
      { en: 'You learned to make 10', vi: 'Bạn đã học cách tạo thành 10' },
      { en: 'You can add quickly now!', vi: 'Bạn có thể cộng nhanh rồi!' }
    ],
    vocabularyReview: [
      { word: 'WITHIN', translation: 'Trong phạm vi', example: { en: 'WITHIN 10', vi: 'TRONG PHẠM VI 10' } },
      { word: 'MAKE TEN', translation: 'Tạo thành 10', example: { en: '7 + 3 MAKES TEN', vi: '7 + 3 TẠO THÀNH 10' } }
    ]
  }
};

// ============================================================================
// LESSON 4: Subtraction within 10 (Fluency)
// ============================================================================

export const LESSON_G1_M2_L4_CPA: LessonContent = {
  lessonId: 'g1-m2-l4-cpa',
  introduction: {
    title: { en: 'Subtraction within 10', vi: 'Trừ trong phạm vi 10' },
    content: { en: 'Let\'s practice subtracting quickly!', vi: 'Hãy luyện trừ nhanh chóng!' }
  },
  exercises: [
    {
      id: 'g1-m2-l4-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'I have 🍪🍪🍪🍪🍪🍪 cookies. I eat 🍪🍪. How many left?', vi: 'Tôi có 🍪🍪🍪🍪🍪🍪 bánh. Tôi ăn 🍪🍪. Còn lại bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'THREE', vi: 'BA' } },
        { id: 'b', content: { en: 'FOUR', vi: 'BỐN' } },
        { id: 'c', content: { en: 'FIVE', vi: 'NĂM' } },
        { id: 'd', content: { en: 'SIX', vi: 'SÁU' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '6 - 2 = 4 cookies left!', vi: '6 - 2 = 4 bánh còn lại!' },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['subtraction', 'within-10', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 4']
      }
    },
    {
      id: 'g1-m2-l4-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'There are 🎈🎈🎈🎈🎈🎈🎈🎈 balloons. 3 pop. How many left?', vi: 'Có 🎈🎈🎈🎈🎈🎈🎈🎈 quả bóng. 3 quả vỡ. Còn lại bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 5,
      unit: { en: 'balloons', vi: 'quả bóng' },
      explanation: { en: '8 - 3 = 5 balloons!', vi: '8 - 3 = 5 quả bóng!' },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['subtraction', 'within-10', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 4']
      }
    },
    {
      id: 'g1-m2-l4-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'The ten frame shows subtraction. What is it?', vi: 'Khung mười cho thấy phép trừ. Đó là gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '9 - 3 = 6', vi: '9 - 3 = 6' } },
        { id: 'b', content: { en: '8 - 2 = 6', vi: '8 - 2 = 6' } },
        { id: 'c', content: { en: '7 - 1 = 6', vi: '7 - 1 = 6' } },
        { id: 'd', content: { en: '10 - 4 = 6', vi: '10 - 4 = 6' } }
      ],
      correctAnswerId: 'd',
      explanation: { en: 'Started with 10, took away 4. 10 - 4 = 6!', vi: 'Bắt đầu với 10, bớt 4. 10 - 4 = 6!' },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        visualModels: [{ type: VisualModelType.TEN_FRAME, position: VisualModelPosition.QUESTION, data: { count: 6, showNumbers: false } }],
        conceptTags: ['subtraction', 'ten-frame', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 4']
      }
    },
    {
      id: 'g1-m2-l4-ex4',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Number bond: 10 = ? + 3. Find the missing part.', vi: 'Liên kết số: 10 = ? + 3. Tìm phần còn thiếu.' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 7,
      explanation: { en: '10 - 3 = 7. The missing part is 7!', vi: '10 - 3 = 7. Phần còn thiếu là 7!' },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        visualModels: [
          { type: VisualModelType.NUMBER_BOND, position: VisualModelPosition.QUESTION, data: { whole: 10, part1: undefined, part2: 3, interactive: false } },
          { type: VisualModelType.NUMBER_BOND, position: VisualModelPosition.SOLUTION, data: { whole: 10, part1: 7, part2: 3, interactive: false } }
        ],
        conceptTags: ['subtraction', 'number-bonds', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 4']
      }
    },
    {
      id: 'g1-m2-l4-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 9 - 4?', vi: '9 - 4 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 5,
      explanation: { en: '9 - 4 = 5', vi: '9 - 4 = 5' },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['subtraction', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 4']
      }
    },
    {
      id: 'g1-m2-l4-ex6',
      type: ExerciseType.TRUE_FALSE,
      question: { en: 'Is this correct?', vi: 'Điều này có đúng không?' },
      statement: { en: '10 - 7 = 3', vi: '10 - 7 = 3' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: true,
      explanation: { en: 'YES! 10 - 7 = 3 is correct!', vi: 'ĐÚNG! 10 - 7 = 3 là đúng!' },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['subtraction', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 4']
      }
    },
    {
      id: 'g1-m2-l4-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A tree has 10 birds. 6 birds fly away. How many birds are left?', vi: 'Một cây có 10 con chim. 6 con bay đi. Còn lại bao nhiêu con chim?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 4,
      unit: { en: 'birds', vi: 'con chim' },
      explanation: { en: '10 - 6 = 4 birds left!', vi: '10 - 6 = 4 con chim còn lại!' },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.HARD,
        visualModels: [{ type: VisualModelType.BAR_MODEL, position: VisualModelPosition.SOLUTION, data: { type: 'part-whole', bars: [{ value: 10, label: 'Total', color: '#3b82f6', segments: [4, 6] }], question: '10 - 6 = ?' } }],
        conceptTags: ['word-problem', 'subtraction'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 4']
      }
    },
    {
      id: 'g1-m2-l4-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match subtractions with answers', vi: 'Ghép phép trừ với đáp án' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '10 - 1' },
        { id: 'left2', content: '10 - 3' },
        { id: 'left3', content: '10 - 5' },
        { id: 'left4', content: '10 - 8' }
      ],
      rightItems: [
        { id: 'right1', content: '2' },
        { id: 'right2', content: '5' },
        { id: 'right3', content: '7' },
        { id: 'right4', content: '9' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right4' },
        { leftId: 'left2', rightId: 'right3' },
        { leftId: 'left3', rightId: 'right2' },
        { leftId: 'left4', rightId: 'right1' }
      ],
      explanation: { en: 'Perfect! 10-1=9, 10-3=7, 10-5=5, 10-8=2!', vi: 'Hoàn hảo! 10-1=9, 10-3=7, 10-5=5, 10-8=2!' },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.HARD,
        conceptTags: ['review', 'subtraction', 'from-10'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 4']
      }
    }
  ],
  summary: {
    title: { en: 'Excellent! 🌟', vi: 'Xuất sắc! 🌟' },
    keyPoints: [
      { en: 'You practiced subtracting within 10', vi: 'Bạn đã luyện trừ trong phạm vi 10' },
      { en: 'You learned to subtract from 10', vi: 'Bạn đã học trừ từ 10' },
      { en: 'You can subtract quickly!', vi: 'Bạn có thể trừ nhanh!' }
    ],
    vocabularyReview: [
      { word: 'TAKE AWAY', translation: 'Lấy đi', example: { en: 'TAKE AWAY 3', vi: 'LẤY ĐI 3' } },
      { word: 'DIFFERENCE', translation: 'Hiệu', example: { en: 'The DIFFERENCE is 5', vi: 'HIỆU là 5' } }
    ]
  }
};

// ============================================================================
// LESSON 5: Fact Families
// ============================================================================

export const LESSON_G1_M2_L5_CPA: LessonContent = {
  lessonId: 'g1-m2-l5-cpa',
  introduction: {
    title: { en: 'Fact Families', vi: 'Họ phép tính' },
    content: { en: 'Learn how addition and subtraction are related!', vi: 'Học cách cộng và trừ liên quan với nhau!' }
  },
  exercises: [
    {
      id: 'g1-m2-l5-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Look: 🍎🍎 and 🍎🍎🍎 make 🍎🍎🍎🍎🍎. Which fact family?', vi: 'Nhìn: 🍎🍎 và 🍎🍎🍎 tạo thành 🍎🍎🍎🍎🍎. Họ phép tính nào?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '2, 3, 5', vi: '2, 3, 5' } },
        { id: 'b', content: { en: '1, 4, 5', vi: '1, 4, 5' } },
        { id: 'c', content: { en: '2, 2, 4', vi: '2, 2, 4' } },
        { id: 'd', content: { en: '3, 3, 6', vi: '3, 3, 6' } }
      ],
      correctAnswerId: 'a',
      explanation: { en: '2 + 3 = 5, so the fact family is 2, 3, 5!', vi: '2 + 3 = 5, nên họ phép tính là 2, 3, 5!' },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['fact-families', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 5']
      }
    },
    {
      id: 'g1-m2-l5-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'If 3 + 4 = 7, which is also true?', vi: 'Nếu 3 + 4 = 7, câu nào cũng đúng?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '4 + 3 = 7', vi: '4 + 3 = 7' } },
        { id: 'b', content: { en: '7 - 3 = 4', vi: '7 - 3 = 4' } },
        { id: 'c', content: { en: '7 - 4 = 3', vi: '7 - 4 = 3' } },
        { id: 'd', content: { en: 'All of the above', vi: 'Tất cả các câu trên' } }
      ],
      correctAnswerId: 'd',
      explanation: { en: 'All are true! They are in the same fact family!', vi: 'Tất cả đều đúng! Chúng trong cùng họ phép tính!' },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['fact-families', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 5']
      }
    },
    {
      id: 'g1-m2-l5-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'The number bond shows 6 = 2 + 4. Which fact belongs?', vi: 'Liên kết số cho thấy 6 = 2 + 4. Phép tính nào thuộc họ này?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '6 - 2 = 4', vi: '6 - 2 = 4' } },
        { id: 'b', content: { en: '6 - 4 = 2', vi: '6 - 4 = 2' } },
        { id: 'c', content: { en: '4 + 2 = 6', vi: '4 + 2 = 6' } },
        { id: 'd', content: { en: 'All of them', vi: 'Tất cả' } }
      ],
      correctAnswerId: 'd',
      explanation: { en: 'All belong to the 2-4-6 fact family!', vi: 'Tất cả thuộc họ phép tính 2-4-6!' },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        visualModels: [{ type: VisualModelType.NUMBER_BOND, position: VisualModelPosition.QUESTION, data: { whole: 6, part1: 2, part2: 4, interactive: false } }],
        conceptTags: ['fact-families', 'number-bonds', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 5']
      }
    },
    {
      id: 'g1-m2-l5-ex4',
      type: ExerciseType.DRAG_DROP,
      question: { en: 'Complete the fact family for 3, 5, 8', vi: 'Hoàn thành họ phép tính cho 3, 5, 8' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'fact1', content: '3 + 5 = 8' },
        { id: 'fact2', content: '5 + 3 = 8' },
        { id: 'fact3', content: '8 - 3 = 5' },
        { id: 'fact4', content: '8 - 5 = 3' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Addition 1', vi: 'Phép cộng 1' }, correctItemIds: ['fact1'] },
        { id: 'zone2', label: { en: 'Addition 2', vi: 'Phép cộng 2' }, correctItemIds: ['fact2'] },
        { id: 'zone3', label: { en: 'Subtraction 1', vi: 'Phép trừ 1' }, correctItemIds: ['fact3'] },
        { id: 'zone4', label: { en: 'Subtraction 2', vi: 'Phép trừ 2' }, correctItemIds: ['fact4'] }
      ],
      explanation: { en: 'Perfect! The fact family is complete!', vi: 'Hoàn hảo! Họ phép tính đã đầy đủ!' },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['fact-families', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 5']
      }
    },
    {
      id: 'g1-m2-l5-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'If 4 + 5 = 9, what is 9 - 5?', vi: 'Nếu 4 + 5 = 9, thì 9 - 5 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 4,
      explanation: { en: '9 - 5 = 4. They are in the same fact family!', vi: '9 - 5 = 4. Chúng trong cùng họ phép tính!' },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['fact-families', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 5']
      }
    },
    {
      id: 'g1-m2-l5-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Which does NOT belong to the 2-7-9 fact family?', vi: 'Câu nào KHÔNG thuộc họ phép tính 2-7-9?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '2 + 7 = 9', vi: '2 + 7 = 9' } },
        { id: 'b', content: { en: '7 + 2 = 9', vi: '7 + 2 = 9' } },
        { id: 'c', content: { en: '9 - 2 = 7', vi: '9 - 2 = 7' } },
        { id: 'd', content: { en: '9 - 3 = 6', vi: '9 - 3 = 6' } }
      ],
      correctAnswerId: 'd',
      explanation: { en: '9 - 3 = 6 uses different numbers!', vi: '9 - 3 = 6 dùng các số khác!' },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['fact-families', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 5']
      }
    },
    {
      id: 'g1-m2-l5-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Tom has 6 toy cars. He gets 3 more. Then he gives 3 away. How many does he have now?', vi: 'Tom có 6 xe đồ chơi. Anh ấy nhận thêm 3 xe. Sau đó cho đi 3 xe. Bây giờ anh ấy có bao nhiêu xe?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 6,
      unit: { en: 'cars', vi: 'xe' },
      explanation: { en: '6 + 3 = 9, then 9 - 3 = 6. Back to 6 cars!', vi: '6 + 3 = 9, sau đó 9 - 3 = 6. Trở lại 6 xe!' },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.HARD,
        conceptTags: ['word-problem', 'fact-families'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 5']
      }
    },
    {
      id: 'g1-m2-l5-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match fact families', vi: 'Ghép các họ phép tính' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '3 + 4 = 7' },
        { id: 'left2', content: '2 + 6 = 8' },
        { id: 'left3', content: '5 + 4 = 9' },
        { id: 'left4', content: '1 + 9 = 10' }
      ],
      rightItems: [
        { id: 'right1', content: '7 - 3 = 4' },
        { id: 'right2', content: '8 - 2 = 6' },
        { id: 'right3', content: '9 - 5 = 4' },
        { id: 'right4', content: '10 - 1 = 9' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'Excellent! You understand fact families!', vi: 'Xuất sắc! Bạn hiểu họ phép tính!' },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.HARD,
        conceptTags: ['review', 'fact-families'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 5']
      }
    }
  ],
  summary: {
    title: { en: 'Amazing! 🎯', vi: 'Tuyệt vời! 🎯' },
    keyPoints: [
      { en: 'You learned about fact families', vi: 'Bạn đã học về họ phép tính' },
      { en: 'Addition and subtraction are related', vi: 'Cộng và trừ có liên quan với nhau' },
      { en: 'You can use one fact to find another!', vi: 'Bạn có thể dùng một phép tính để tìm phép khác!' }
    ],
    vocabularyReview: [
      { word: 'FACT FAMILY', translation: 'Họ phép tính', example: { en: '2, 3, 5 is a FACT FAMILY', vi: '2, 3, 5 là một HỌ PHÉP TÍNH' } },
      { word: 'RELATED', translation: 'Liên quan', example: { en: 'Addition and subtraction are RELATED', vi: 'Cộng và trừ có LIÊN QUAN' } }
    ]
  }
};

// ============================================================================
// LESSON 6: Missing Numbers
// ============================================================================

export const LESSON_G1_M2_L6_CPA: LessonContent = {
  lessonId: 'g1-m2-l6-cpa',
  introduction: {
    title: { en: 'Missing Numbers', vi: 'Số còn thiếu' },
    content: { en: 'Let\'s find the missing numbers in equations!', vi: 'Hãy tìm các số còn thiếu trong phương trình!' }
  },
  exercises: [
    {
      id: 'g1-m2-l6-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: '🍎🍎 + 🍎🍎🍎 = 🍎🍎🍎🍎🍎. What is the missing number? 2 + ? = 5', vi: '🍎🍎 + 🍎🍎🍎 = 🍎🍎🍎🍎🍎. Số còn thiếu là gì? 2 + ? = 5' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'TWO', vi: 'HAI' } },
        { id: 'b', content: { en: 'THREE', vi: 'BA' } },
        { id: 'c', content: { en: 'FOUR', vi: 'BỐN' } },
        { id: 'd', content: { en: 'FIVE', vi: 'NĂM' } }
      ],
      correctAnswerId: 'b',
      explanation: { en: '2 + 3 = 5. The missing number is 3!', vi: '2 + 3 = 5. Số còn thiếu là 3!' },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['missing-numbers', 'addition', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 6']
      }
    },
    {
      id: 'g1-m2-l6-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: '⭐⭐⭐⭐⭐⭐⭐ - ⭐⭐ = ⭐⭐⭐⭐⭐. What is 7 - ?', vi: '⭐⭐⭐⭐⭐⭐⭐ - ⭐⭐ = ⭐⭐⭐⭐⭐. 7 - ? bằng bao nhiêu' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 2,
      explanation: { en: '7 - 2 = 5. The missing number is 2!', vi: '7 - 2 = 5. Số còn thiếu là 2!' },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['missing-numbers', 'subtraction', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 6']
      }
    },
    {
      id: 'g1-m2-l6-ex3',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Look at the ten frame. ? + 3 = 8. Find the missing number.', vi: 'Nhìn khung mười. ? + 3 = 8. Tìm số còn thiếu.' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 5,
      explanation: { en: '5 + 3 = 8. The missing number is 5!', vi: '5 + 3 = 8. Số còn thiếu là 5!' },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        visualModels: [{ type: VisualModelType.TEN_FRAME, position: VisualModelPosition.QUESTION, data: { count: 8, showNumbers: false } }],
        conceptTags: ['missing-numbers', 'ten-frame', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 6']
      }
    },
    {
      id: 'g1-m2-l6-ex4',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Number bond: 9 = 4 + ?. Find the missing part.', vi: 'Liên kết số: 9 = 4 + ?. Tìm phần còn thiếu.' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 5,
      explanation: { en: '9 = 4 + 5. The missing part is 5!', vi: '9 = 4 + 5. Phần còn thiếu là 5!' },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        visualModels: [
          { type: VisualModelType.NUMBER_BOND, position: VisualModelPosition.QUESTION, data: { whole: 9, part1: 4, part2: undefined, interactive: false } },
          { type: VisualModelType.NUMBER_BOND, position: VisualModelPosition.SOLUTION, data: { whole: 9, part1: 4, part2: 5, interactive: false } }
        ],
        conceptTags: ['missing-numbers', 'number-bonds', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 6']
      }
    },
    {
      id: 'g1-m2-l6-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Find the missing number: 6 + ? = 10', vi: 'Tìm số còn thiếu: 6 + ? = 10' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 4,
      explanation: { en: '6 + 4 = 10', vi: '6 + 4 = 10' },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['missing-numbers', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 6']
      }
    },
    {
      id: 'g1-m2-l6-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Find the missing number: 10 - ? = 3', vi: 'Tìm số còn thiếu: 10 - ? = 3' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 7,
      explanation: { en: '10 - 7 = 3', vi: '10 - 7 = 3' },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['missing-numbers', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 6']
      }
    },
    {
      id: 'g1-m2-l6-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A box has some pencils. I add 4 pencils. Now there are 9 pencils. How many were in the box at first?', vi: 'Một hộp có một số bút chì. Tôi thêm 4 bút. Bây giờ có 9 bút. Lúc đầu có bao nhiêu bút trong hộp?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 5,
      unit: { en: 'pencils', vi: 'bút chì' },
      explanation: { en: '? + 4 = 9, so ? = 5. There were 5 pencils at first!', vi: '? + 4 = 9, nên ? = 5. Lúc đầu có 5 bút chì!' },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.HARD,
        visualModels: [{ type: VisualModelType.BAR_MODEL, position: VisualModelPosition.SOLUTION, data: { type: 'part-whole', bars: [{ value: 9, label: 'Total', color: '#f59e0b', segments: [5, 4] }], question: '? + 4 = 9' } }],
        conceptTags: ['word-problem', 'missing-numbers'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 6']
      }
    },
    {
      id: 'g1-m2-l6-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match equations with missing numbers', vi: 'Ghép phương trình với số còn thiếu' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '3 + ? = 7' },
        { id: 'left2', content: '? + 5 = 9' },
        { id: 'left3', content: '10 - ? = 6' },
        { id: 'left4', content: '8 - ? = 3' }
      ],
      rightItems: [
        { id: 'right1', content: '4' },
        { id: 'right2', content: '5' },
        { id: 'right3', content: '4' },
        { id: 'right4', content: '5' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right1' },
        { leftId: 'left3', rightId: 'right1' },
        { leftId: 'left4', rightId: 'right2' }
      ],
      explanation: { en: 'Great! 3+4=7, 4+5=9, 10-4=6, 8-5=3!', vi: 'Tuyệt! 3+4=7, 4+5=9, 10-4=6, 8-5=3!' },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.HARD,
        conceptTags: ['review', 'missing-numbers'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Lesson 6']
      }
    }
  ],
  summary: {
    title: { en: 'Fantastic! 🔍', vi: 'Tuyệt vời! 🔍' },
    keyPoints: [
      { en: 'You learned to find missing numbers', vi: 'Bạn đã học tìm số còn thiếu' },
      { en: 'You can solve equations', vi: 'Bạn có thể giải phương trình' },
      { en: 'You are a math detective!', vi: 'Bạn là thám tử toán học!' }
    ],
    vocabularyReview: [
      { word: 'MISSING', translation: 'Còn thiếu', example: { en: 'Find the MISSING number', vi: 'Tìm số CÒN THIẾU' } },
      { word: 'EQUATION', translation: 'Phương trình', example: { en: 'Solve the EQUATION', vi: 'Giải PHƯƠNG TRÌNH' } }
    ]
  }
};

// ============================================================================
// LESSON 7: Mid-Module Review
// ============================================================================

export const LESSON_G1_M2_L7_CPA: LessonContent = {
  lessonId: 'g1-m2-l7-cpa',
  introduction: {
    title: { en: 'Mid-Module Review', vi: 'Ôn tập giữa Module' },
    content: { en: 'Let\'s review everything we learned!', vi: 'Hãy ôn tập tất cả những gì chúng ta đã học!' }
  },
  exercises: [
    {
      id: 'g1-m2-l7-ex1',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Add: 🎈🎈🎈🎈 and 🎈🎈🎈. How many total?', vi: 'Cộng: 🎈🎈🎈🎈 và 🎈🎈🎈. Tổng cộng bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 7,
      unit: { en: 'balloons', vi: 'quả bóng' },
      explanation: { en: '4 + 3 = 7 balloons!', vi: '4 + 3 = 7 quả bóng!' },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['review', 'addition', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Review']
      }
    },
    {
      id: 'g1-m2-l7-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Subtract: 🍪🍪🍪🍪🍪🍪🍪🍪 take away 🍪🍪🍪. How many left?', vi: 'Trừ: 🍪🍪🍪🍪🍪🍪🍪🍪 bớt đi 🍪🍪🍪. Còn lại bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 5,
      unit: { en: 'cookies', vi: 'bánh' },
      explanation: { en: '8 - 3 = 5 cookies!', vi: '8 - 3 = 5 bánh!' },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['review', 'subtraction', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Review']
      }
    },
    {
      id: 'g1-m2-l7-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'The ten frame shows a number. What is it?', vi: 'Khung mười cho thấy một số. Đó là số nào?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'SIX', vi: 'SÁU' } },
        { id: 'b', content: { en: 'SEVEN', vi: 'BẢY' } },
        { id: 'c', content: { en: 'EIGHT', vi: 'TÁM' } },
        { id: 'd', content: { en: 'NINE', vi: 'CHÍN' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: 'The ten frame shows 8!', vi: 'Khung mười cho thấy 8!' },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        visualModels: [{ type: VisualModelType.TEN_FRAME, position: VisualModelPosition.QUESTION, data: { count: 8, showNumbers: false } }],
        conceptTags: ['review', 'ten-frame', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Review']
      }
    },
    {
      id: 'g1-m2-l7-ex4',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Number bond: 10 = 6 + ?. Find the missing part.', vi: 'Liên kết số: 10 = 6 + ?. Tìm phần còn thiếu.' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 4,
      explanation: { en: '10 = 6 + 4!', vi: '10 = 6 + 4!' },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        visualModels: [
          { type: VisualModelType.NUMBER_BOND, position: VisualModelPosition.QUESTION, data: { whole: 10, part1: 6, part2: undefined, interactive: false } },
          { type: VisualModelType.NUMBER_BOND, position: VisualModelPosition.SOLUTION, data: { whole: 10, part1: 6, part2: 4, interactive: false } }
        ],
        conceptTags: ['review', 'number-bonds', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Review']
      }
    },
    {
      id: 'g1-m2-l7-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 5 + 4?', vi: '5 + 4 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 9,
      explanation: { en: '5 + 4 = 9', vi: '5 + 4 = 9' },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['review', 'addition', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Review']
      }
    },
    {
      id: 'g1-m2-l7-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 10 - 6?', vi: '10 - 6 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 4,
      explanation: { en: '10 - 6 = 4', vi: '10 - 6 = 4' },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['review', 'subtraction', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Review']
      }
    },
    {
      id: 'g1-m2-l7-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'There are 5 red flowers and 4 yellow flowers in a vase. How many flowers in total?', vi: 'Có 5 bông hoa đỏ và 4 bông hoa vàng trong lọ. Tổng cộng có bao nhiêu bông hoa?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 9,
      unit: { en: 'flowers', vi: 'bông hoa' },
      explanation: { en: '5 + 4 = 9 flowers!', vi: '5 + 4 = 9 bông hoa!' },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.HARD,
        visualModels: [{ type: VisualModelType.BAR_MODEL, position: VisualModelPosition.SOLUTION, data: { type: 'part-whole', bars: [{ value: 9, label: 'Total', color: '#ec4899', segments: [5, 4] }], question: '5 + 4 = ?' } }],
        conceptTags: ['review', 'word-problem', 'addition'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Review']
      }
    },
    {
      id: 'g1-m2-l7-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Match the problems with answers', vi: 'Ghép các bài toán với đáp án' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '3 + 6' },
        { id: 'left2', content: '10 - 2' },
        { id: 'left3', content: '4 + 5' },
        { id: 'left4', content: '9 - 3' }
      ],
      rightItems: [
        { id: 'right1', content: '6' },
        { id: 'right2', content: '8' },
        { id: 'right3', content: '9' },
        { id: 'right4', content: '10' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right3' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right1' }
      ],
      explanation: { en: 'Perfect! 3+6=9, 10-2=8, 4+5=9, 9-3=6!', vi: 'Hoàn hảo! 3+6=9, 10-2=8, 4+5=9, 9-3=6!' },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.HARD,
        conceptTags: ['review', 'mixed-operations'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Review']
      }
    }
  ],
  summary: {
    title: { en: 'Great Review! 🎊', vi: 'Ôn tập tuyệt vời! 🎊' },
    keyPoints: [
      { en: 'You reviewed addition and subtraction', vi: 'Bạn đã ôn tập cộng và trừ' },
      { en: 'You practiced with visual models', vi: 'Bạn đã luyện tập với mô hình trực quan' },
      { en: 'You are ready for the assessment!', vi: 'Bạn đã sẵn sàng cho bài kiểm tra!' }
    ],
    vocabularyReview: []
  }
};

// ============================================================================
// LESSON 8: Module Assessment
// ============================================================================

export const LESSON_G1_M2_L8_CPA: LessonContent = {
  lessonId: 'g1-m2-l8-cpa',
  introduction: {
    title: { en: 'Module 2 Assessment 🏆', vi: 'Đánh giá Module 2 🏆' },
    content: { en: 'Show what you learned about addition and subtraction!', vi: 'Thể hiện những gì bạn đã học về cộng và trừ!' }
  },
  exercises: [
    {
      id: 'g1-m2-l8-ex1',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Count all: 🌟🌟🌟🌟🌟 and 🌟🌟🌟🌟. Total?', vi: 'Đếm tất cả: 🌟🌟🌟🌟🌟 và 🌟🌟🌟🌟. Tổng?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 9,
      unit: { en: 'stars', vi: 'ngôi sao' },
      explanation: { en: '5 + 4 = 9 stars!', vi: '5 + 4 = 9 ngôi sao!' },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['assessment', 'addition', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Assessment']
      }
    },
    {
      id: 'g1-m2-l8-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'There are 🍎🍎🍎🍎🍎🍎🍎🍎🍎🍎 apples. Take away 🍎🍎🍎🍎. How many left?', vi: 'Có 🍎🍎🍎🍎🍎🍎🍎🍎🍎🍎 quả táo. Bớt đi 🍎🍎🍎🍎. Còn lại bao nhiêu?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 6,
      unit: { en: 'apples', vi: 'quả táo' },
      explanation: { en: '10 - 4 = 6 apples!', vi: '10 - 4 = 6 quả táo!' },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['assessment', 'subtraction', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Assessment']
      }
    },
    {
      id: 'g1-m2-l8-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'The ten frame shows addition. What is the answer?', vi: 'Khung mười cho thấy phép cộng. Đáp án là gì?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'SEVEN', vi: 'BẢY' } },
        { id: 'b', content: { en: 'EIGHT', vi: 'TÁM' } },
        { id: 'c', content: { en: 'NINE', vi: 'CHÍN' } },
        { id: 'd', content: { en: 'TEN', vi: 'MƯỜI' } }
      ],
      correctAnswerId: 'c',
      explanation: { en: 'The ten frame shows 9!', vi: 'Khung mười cho thấy 9!' },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        visualModels: [{ type: VisualModelType.TEN_FRAME, position: VisualModelPosition.QUESTION, data: { count: 9, showNumbers: false } }],
        conceptTags: ['assessment', 'ten-frame', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Assessment']
      }
    },
    {
      id: 'g1-m2-l8-ex4',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Number bond: 10 = 7 + ?. Find the missing part.', vi: 'Liên kết số: 10 = 7 + ?. Tìm phần còn thiếu.' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 3,
      explanation: { en: '10 = 7 + 3!', vi: '10 = 7 + 3!' },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        visualModels: [
          { type: VisualModelType.NUMBER_BOND, position: VisualModelPosition.QUESTION, data: { whole: 10, part1: 7, part2: undefined, interactive: false } },
          { type: VisualModelType.NUMBER_BOND, position: VisualModelPosition.SOLUTION, data: { whole: 10, part1: 7, part2: 3, interactive: false } }
        ],
        conceptTags: ['assessment', 'number-bonds', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Assessment']
      }
    },
    {
      id: 'g1-m2-l8-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'What is 6 + 4?', vi: '6 + 4 bằng bao nhiêu?' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 10,
      explanation: { en: '6 + 4 = 10. You made 10!', vi: '6 + 4 = 10. Bạn đã tạo thành 10!' },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['assessment', 'addition', 'make-10', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Assessment']
      }
    },
    {
      id: 'g1-m2-l8-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'Find the missing number: ? + 5 = 9', vi: 'Tìm số còn thiếu: ? + 5 = 9' },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 4,
      explanation: { en: '4 + 5 = 9', vi: '4 + 5 = 9' },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['assessment', 'missing-numbers', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Assessment']
      }
    },
    {
      id: 'g1-m2-l8-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: { en: 'A pond has 8 ducks. 3 ducks swim away. How many ducks are left in the pond?', vi: 'Một ao có 8 con vịt. 3 con vịt bơi đi. Còn lại bao nhiêu con vịt trong ao?' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 5,
      unit: { en: 'ducks', vi: 'con vịt' },
      explanation: { en: '8 - 3 = 5 ducks left!', vi: '8 - 3 = 5 con vịt còn lại!' },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.HARD,
        visualModels: [{ type: VisualModelType.BAR_MODEL, position: VisualModelPosition.SOLUTION, data: { type: 'part-whole', bars: [{ value: 8, label: 'Total', color: '#3b82f6', segments: [5, 3] }], question: '8 - 3 = ?' } }],
        conceptTags: ['assessment', 'word-problem', 'subtraction'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Assessment']
      }
    },
    {
      id: 'g1-m2-l8-ex8',
      type: ExerciseType.MATCHING,
      question: { en: 'Final Challenge! Match fact families', vi: 'Thử thách cuối! Ghép họ phép tính' },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '2 + 7 = 9' },
        { id: 'left2', content: '4 + 6 = 10' },
        { id: 'left3', content: '3 + 5 = 8' },
        { id: 'left4', content: '1 + 8 = 9' }
      ],
      rightItems: [
        { id: 'right1', content: '9 - 2 = 7' },
        { id: 'right2', content: '10 - 4 = 6' },
        { id: 'right3', content: '8 - 3 = 5' },
        { id: 'right4', content: '9 - 1 = 8' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' }
      ],
      explanation: { en: 'PERFECT! You are an addition and subtraction master!', vi: 'HOÀN HẢO! Bạn là bậc thầy về cộng và trừ!' },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.HARD,
        conceptTags: ['assessment', 'fact-families', 'mastery'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 2 Assessment']
      }
    }
  ],
  summary: {
    title: { en: 'YOU DID IT! 🏆👑🎉', vi: 'BẠN ĐÃ LÀM ĐƯỢC! 🏆👑🎉' },
    keyPoints: [
      { en: 'You completed Module 2: Addition and Subtraction!', vi: 'Bạn đã hoàn thành Module 2: Cộng và Trừ!' },
      { en: 'You can add and subtract within 10', vi: 'Bạn có thể cộng và trừ trong phạm vi 10' },
      { en: 'You understand fact families', vi: 'Bạn hiểu họ phép tính' },
      { en: 'You are ready for Module 3!', vi: 'Bạn đã sẵn sàng cho Module 3!' }
    ],
    vocabularyReview: []
  }
};

// ============================================================================
// EXPORT ALL LESSONS
// ============================================================================

export const grade1Module2CPALessons = [
  LESSON_G1_M2_L1_CPA,
  LESSON_G1_M2_L2_CPA,
  LESSON_G1_M2_L3_CPA,
  LESSON_G1_M2_L4_CPA,
  LESSON_G1_M2_L5_CPA,
  LESSON_G1_M2_L6_CPA,
  LESSON_G1_M2_L7_CPA,
  LESSON_G1_M2_L8_CPA
];

export default grade1Module2CPALessons;
