/**
 * Grade 1 - Module 1: Numbers to 20
 * 
 * CPA-Aligned Lessons with Visual Models
 * Following Dimensions Math & Math Minute Standards
 * 
 * Module Structure: 8 Lessons
 * - Lesson 1-6: Core lessons (8 exercises each)
 * - Lesson 7: Mid-module review
 * - Lesson 8: Final assessment
 */

import { 
  LessonContent, 
  ExerciseType, 
  DifficultyLevel,
  CPAStage,
  VisualModelType,
  VisualModelPosition,
  EnhancedExerciseBase
} from '../../types/exercise';

// ============================================================================
// LESSON 1: Numbers 1 to 5
// ============================================================================

export const LESSON_G1_M1_L1_CPA: LessonContent = {
  lessonId: 'g1-m1-l1-cpa',
  
  introduction: {
    title: {
      en: 'Numbers 1 to 5',
      vi: 'Số từ 1 đến 5'
    },
    content: {
      en: 'Let\'s learn to count from 1 to 5 using fun pictures and models!',
      vi: 'Hãy học đếm từ 1 đến 5 bằng hình ảnh và mô hình vui nhộn!'
    }
  },

  exercises: [
    // EXERCISE 1: CONCRETE - Count with emojis
    {
      id: 'g1-m1-l1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'How many apples do you see?',
        vi: 'Bạn thấy bao nhiêu quả táo?'
      },
      image: '🍎🍎🍎',
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'TWO apples', vi: 'HAI quả táo' } },
        { id: 'b', content: { en: 'THREE apples', vi: 'BA quả táo' } },
        { id: 'c', content: { en: 'FOUR apples', vi: 'BỐN quả táo' } },
        { id: 'd', content: { en: 'FIVE apples', vi: 'NĂM quả táo' } }
      ],
      correctAnswerId: 'b',
      explanation: {
        en: 'There are THREE apples. We say "three" in English!',
        vi: 'Có BA quả táo. Chúng ta nói "three" trong tiếng Anh!'
      },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['counting', 'numbers-1-5', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 1']
      }
    },

    // EXERCISE 2: CONCRETE - Count and input
    {
      id: 'g1-m1-l1-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: 'Count the stars. How many?',
        vi: 'Đếm các ngôi sao. Có bao nhiêu?'
      },
      image: '⭐⭐⭐⭐⭐',
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 5,
      unit: { en: 'stars', vi: 'ngôi sao' },
      explanation: {
        en: 'There are FIVE stars! The number is 5.',
        vi: 'Có NĂM ngôi sao! Số đó là 5.'
      },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['counting', 'numbers-1-5', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 1']
      }
    },

    // EXERCISE 3: PICTORIAL - Ten frame
    {
      id: 'g1-m1-l1-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'How many circles are filled in the ten frame?',
        vi: 'Có bao nhiêu vòng tròn được tô trong khung mười?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'TWO', vi: 'HAI' } },
        { id: 'b', content: { en: 'THREE', vi: 'BA' } },
        { id: 'c', content: { en: 'FOUR', vi: 'BỐN' } },
        { id: 'd', content: { en: 'FIVE', vi: 'NĂM' } }
      ],
      correctAnswerId: 'c',
      explanation: {
        en: 'There are FOUR filled circles. The ten frame helps us see numbers clearly!',
        vi: 'Có BỐN vòng tròn được tô. Khung mười giúp chúng ta thấy số rõ ràng!'
      },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        visualModels: [
          {
            type: VisualModelType.TEN_FRAME,
            position: VisualModelPosition.QUESTION,
            data: {
              count: 4,
              showNumbers: false
            }
          }
        ],
        conceptTags: ['counting', 'numbers-1-5', 'ten-frame', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 1']
      }
    },

    // EXERCISE 4: PICTORIAL - Number bond
    {
      id: 'g1-m1-l1-ex4',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'Look at the number bond. What is the missing part?',
        vi: 'Nhìn vào liên kết số. Phần còn thiếu là gì?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'ONE', vi: 'MỘT' } },
        { id: 'b', content: { en: 'TWO', vi: 'HAI' } },
        { id: 'c', content: { en: 'THREE', vi: 'BA' } },
        { id: 'd', content: { en: 'FOUR', vi: 'BỐN' } }
      ],
      correctAnswerId: 'b',
      explanation: {
        en: '5 = 3 + 2. The whole is 5, one part is 3, so the other part is 2!',
        vi: '5 = 3 + 2. Tổng là 5, một phần là 3, nên phần còn lại là 2!'
      },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        visualModels: [
          {
            type: VisualModelType.NUMBER_BOND,
            position: VisualModelPosition.QUESTION,
            data: {
              whole: 5,
              part1: 3,
              part2: undefined,
              interactive: false
            }
          },
          {
            type: VisualModelType.NUMBER_BOND,
            position: VisualModelPosition.SOLUTION,
            data: {
              whole: 5,
              part1: 3,
              part2: 2,
              interactive: false
            }
          }
        ],
        conceptTags: ['number-bonds', 'part-whole', 'numbers-1-5', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 1']
      }
    },

    // EXERCISE 5: ABSTRACT - Pure numbers
    {
      id: 'g1-m1-l1-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: 'What is 2 + 1?',
        vi: '2 + 1 bằng bao nhiêu?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 3,
      explanation: {
        en: '2 + 1 = 3',
        vi: '2 + 1 = 3'
      },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['addition', 'numbers-1-5', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 1']
      }
    },

    // EXERCISE 6: ABSTRACT - Number comparison
    {
      id: 'g1-m1-l1-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'Which number is greater?',
        vi: 'Số nào lớn hơn?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '3 is greater than 5', vi: '3 lớn hơn 5' } },
        { id: 'b', content: { en: '5 is greater than 3', vi: '5 lớn hơn 3' } },
        { id: 'c', content: { en: 'They are equal', vi: 'Chúng bằng nhau' } }
      ],
      correctAnswerId: 'b',
      explanation: {
        en: '5 is greater than 3. We write: 5 > 3',
        vi: '5 lớn hơn 3. Chúng ta viết: 5 > 3'
      },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['comparison', 'greater-than', 'numbers-1-5', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 1']
      }
    },

    // EXERCISE 7: WORD PROBLEM
    {
      id: 'g1-m1-l1-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: 'Tom has 2 toy cars. His friend gives him 3 more toy cars. How many toy cars does Tom have now?',
        vi: 'Tom có 2 xe đồ chơi. Bạn của Tom cho thêm 3 xe nữa. Tom có bao nhiêu xe đồ chơi bây giờ?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 5,
      unit: { en: 'toy cars', vi: 'xe đồ chơi' },
      explanation: {
        en: 'Tom started with 2 cars and got 3 more. 2 + 3 = 5 toy cars!',
        vi: 'Tom bắt đầu với 2 xe và nhận thêm 3 xe. 2 + 3 = 5 xe đồ chơi!'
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
              bars: [
                {
                  value: 5,
                  label: 'Total',
                  color: '#10b981',
                  segments: [2, 3]
                }
              ],
              question: '2 + 3 = ?'
            }
          }
        ],
        conceptTags: ['word-problem', 'addition', 'numbers-1-5'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 1']
      }
    },

    // EXERCISE 8: REVIEW - Mixed practice
    {
      id: 'g1-m1-l1-ex8',
      type: ExerciseType.MATCHING,
      question: {
        en: 'Match the numbers with the words',
        vi: 'Ghép số với chữ'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '1' },
        { id: 'left2', content: '2' },
        { id: 'left3', content: '3' },
        { id: 'left4', content: '4' },
        { id: 'left5', content: '5' }
      ],
      rightItems: [
        { id: 'right1', content: 'ONE' },
        { id: 'right2', content: 'TWO' },
        { id: 'right3', content: 'THREE' },
        { id: 'right4', content: 'FOUR' },
        { id: 'right5', content: 'FIVE' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' },
        { leftId: 'left5', rightId: 'right5' }
      ],
      explanation: {
        en: 'Perfect! You know numbers 1-5 in English!',
        vi: 'Hoàn hảo! Bạn biết số 1-5 bằng tiếng Anh!'
      },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.HARD,
        conceptTags: ['review', 'numbers-1-5', 'vocabulary'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 1']
      }
    }
  ],

  summary: {
    title: {
      en: 'Great Job! 🎉',
      vi: 'Làm tốt lắm! 🎉'
    },
    keyPoints: [
      {
        en: 'You learned to count from 1 to 5',
        vi: 'Bạn đã học đếm từ 1 đến 5'
      },
      {
        en: 'You used ten frames and number bonds',
        vi: 'Bạn đã dùng khung mười và liên kết số'
      },
      {
        en: 'You can say: ONE, TWO, THREE, FOUR, FIVE',
        vi: 'Bạn có thể nói: ONE, TWO, THREE, FOUR, FIVE'
      }
    ],
    vocabularyReview: [
      {
        word: 'ONE',
        translation: 'Một',
        example: { en: 'I have ONE apple', vi: 'Tôi có MỘT quả táo' }
      },
      {
        word: 'TWO',
        translation: 'Hai',
        example: { en: 'TWO eyes', vi: 'HAI mắt' }
      },
      {
        word: 'THREE',
        translation: 'Ba',
        example: { en: 'THREE cats', vi: 'BA con mèo' }
      },
      {
        word: 'FOUR',
        translation: 'Bốn',
        example: { en: 'FOUR legs', vi: 'BỐN chân' }
      },
      {
        word: 'FIVE',
        translation: 'Năm',
        example: { en: 'FIVE fingers', vi: 'NĂM ngón tay' }
      }
    ]
  }
};

// ============================================================================
// LESSON 2: Numbers 6 to 10
// ============================================================================

export const LESSON_G1_M1_L2_CPA: LessonContent = {
  lessonId: 'g1-m1-l2-cpa',
  
  introduction: {
    title: {
      en: 'Numbers 6 to 10',
      vi: 'Số từ 6 đến 10'
    },
    content: {
      en: 'Great job! Now let\'s learn numbers 6 to 10!',
      vi: 'Giỏi lắm! Bây giờ chúng ta học số 6 đến 10!'
    }
  },

  exercises: [
    // EXERCISE 1: CONCRETE
    {
      id: 'g1-m1-l2-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'How many stars do you see?',
        vi: 'Bạn thấy bao nhiêu ngôi sao?'
      },
      image: '⭐⭐⭐⭐⭐⭐⭐',
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'SIX stars', vi: 'SÁU ngôi sao' } },
        { id: 'b', content: { en: 'SEVEN stars', vi: 'BẢY ngôi sao' } },
        { id: 'c', content: { en: 'EIGHT stars', vi: 'TÁM ngôi sao' } },
        { id: 'd', content: { en: 'NINE stars', vi: 'CHÍN ngôi sao' } }
      ],
      correctAnswerId: 'b',
      explanation: {
        en: 'There are SEVEN stars! Count them: 1, 2, 3, 4, 5, 6, 7!',
        vi: 'Có BẢY ngôi sao! Đếm nhé: 1, 2, 3, 4, 5, 6, 7!'
      },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['counting', 'numbers-6-10', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 2']
      }
    },

    // EXERCISE 2: CONCRETE
    {
      id: 'g1-m1-l2-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: 'Count the balloons. How many?',
        vi: 'Đếm các quả bóng. Có bao nhiêu?'
      },
      image: '🎈🎈🎈🎈🎈🎈🎈🎈🎈',
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 9,
      unit: { en: 'balloons', vi: 'quả bóng' },
      explanation: {
        en: 'There are NINE balloons! 9 is a big number!',
        vi: 'Có CHÍN quả bóng! 9 là một số lớn!'
      },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['counting', 'numbers-6-10', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 2']
      }
    },

    // EXERCISE 3: PICTORIAL
    {
      id: 'g1-m1-l2-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'Look at the ten frame. How many circles are filled?',
        vi: 'Nhìn vào khung mười. Có bao nhiêu vòng tròn được tô?'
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
        en: 'There are EIGHT filled circles! The ten frame shows 8 clearly.',
        vi: 'Có TÁM vòng tròn được tô! Khung mười cho thấy 8 rõ ràng.'
      },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        visualModels: [
          {
            type: VisualModelType.TEN_FRAME,
            position: VisualModelPosition.QUESTION,
            data: {
              count: 8,
              showNumbers: false
            }
          }
        ],
        conceptTags: ['counting', 'numbers-6-10', 'ten-frame', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 2']
      }
    },

    // EXERCISE 4: PICTORIAL
    {
      id: 'g1-m1-l2-ex4',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'What is the missing part in this number bond?',
        vi: 'Phần còn thiếu trong liên kết số này là gì?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'TWO', vi: 'HAI' } },
        { id: 'b', content: { en: 'THREE', vi: 'BA' } },
        { id: 'c', content: { en: 'FOUR', vi: 'BỐN' } },
        { id: 'd', content: { en: 'FIVE', vi: 'NĂM' } }
      ],
      correctAnswerId: 'c',
      explanation: {
        en: '10 = 6 + 4. The whole is 10, one part is 6, so the other part is 4!',
        vi: '10 = 6 + 4. Tổng là 10, một phần là 6, nên phần còn lại là 4!'
      },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        visualModels: [
          {
            type: VisualModelType.NUMBER_BOND,
            position: VisualModelPosition.QUESTION,
            data: {
              whole: 10,
              part1: 6,
              part2: undefined,
              interactive: false
            }
          },
          {
            type: VisualModelType.NUMBER_BOND,
            position: VisualModelPosition.SOLUTION,
            data: {
              whole: 10,
              part1: 6,
              part2: 4,
              interactive: false
            }
          }
        ],
        conceptTags: ['number-bonds', 'part-whole', 'numbers-6-10', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 2']
      }
    },

    // EXERCISE 5: ABSTRACT
    {
      id: 'g1-m1-l2-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: 'What is 5 + 3?',
        vi: '5 + 3 bằng bao nhiêu?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 8,
      explanation: {
        en: '5 + 3 = 8',
        vi: '5 + 3 = 8'
      },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['addition', 'numbers-6-10', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 2']
      }
    },

    // EXERCISE 6: ABSTRACT
    {
      id: 'g1-m1-l2-ex6',
      type: ExerciseType.SORTING,
      question: {
        en: 'Put these numbers in order from smallest to largest',
        vi: 'Sắp xếp các số này từ nhỏ đến lớn'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      items: [
        { id: 'item10', content: '10' },
        { id: 'item6', content: '6' },
        { id: 'item8', content: '8' },
        { id: 'item7', content: '7' },
        { id: 'item9', content: '9' }
      ],
      correctOrder: ['item6', 'item7', 'item8', 'item9', 'item10'],
      sortCriteria: {
        en: 'Smallest to Largest',
        vi: 'Từ nhỏ đến lớn'
      },
      explanation: {
        en: 'Perfect! The order is: 6, 7, 8, 9, 10',
        vi: 'Hoàn hảo! Thứ tự là: 6, 7, 8, 9, 10'
      },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['ordering', 'numbers-6-10', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 2']
      }
    },

    // EXERCISE 7: WORD PROBLEM
    {
      id: 'g1-m1-l2-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: 'Sarah has 4 red flowers and 3 yellow flowers. How many flowers does Sarah have in total?',
        vi: 'Sarah có 4 bông hoa đỏ và 3 bông hoa vàng. Sarah có tổng cộng bao nhiêu bông hoa?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 7,
      unit: { en: 'flowers', vi: 'bông hoa' },
      explanation: {
        en: 'Sarah has 4 red flowers and 3 yellow flowers. 4 + 3 = 7 flowers in total!',
        vi: 'Sarah có 4 bông hoa đỏ và 3 bông hoa vàng. 4 + 3 = 7 bông hoa tổng cộng!'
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
              bars: [
                {
                  value: 7,
                  label: 'Total flowers',
                  color: '#ec4899',
                  segments: [4, 3]
                }
              ],
              question: '4 + 3 = ?'
            }
          }
        ],
        conceptTags: ['word-problem', 'addition', 'numbers-6-10'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 2']
      }
    },

    // EXERCISE 8: REVIEW
    {
      id: 'g1-m1-l2-ex8',
      type: ExerciseType.MATCHING,
      question: {
        en: 'Match the numbers with the words',
        vi: 'Ghép số với chữ'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left6', content: '6' },
        { id: 'left7', content: '7' },
        { id: 'left8', content: '8' },
        { id: 'left9', content: '9' },
        { id: 'left10', content: '10' }
      ],
      rightItems: [
        { id: 'right6', content: 'SIX' },
        { id: 'right7', content: 'SEVEN' },
        { id: 'right8', content: 'EIGHT' },
        { id: 'right9', content: 'NINE' },
        { id: 'right10', content: 'TEN' }
      ],
      correctPairs: [
        { leftId: 'left6', rightId: 'right6' },
        { leftId: 'left7', rightId: 'right7' },
        { leftId: 'left8', rightId: 'right8' },
        { leftId: 'left9', rightId: 'right9' },
        { leftId: 'left10', rightId: 'right10' }
      ],
      explanation: {
        en: 'Excellent! You know numbers 6-10 in English!',
        vi: 'Xuất sắc! Bạn biết số 6-10 bằng tiếng Anh!'
      },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.HARD,
        conceptTags: ['review', 'numbers-6-10', 'vocabulary'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 2']
      }
    }
  ],

  summary: {
    title: {
      en: 'Well Done! 🌟',
      vi: 'Làm tốt lắm! 🌟'
    },
    keyPoints: [
      {
        en: 'You learned numbers 6 to 10',
        vi: 'Bạn đã học số 6 đến 10'
      },
      {
        en: 'You can say: SIX, SEVEN, EIGHT, NINE, TEN',
        vi: 'Bạn có thể nói: SIX, SEVEN, EIGHT, NINE, TEN'
      },
      {
        en: 'You used ten frames and number bonds',
        vi: 'Bạn đã dùng khung mười và liên kết số'
      }
    ],
    vocabularyReview: [
      {
        word: 'SIX',
        translation: 'Sáu',
        example: { en: 'I have SIX pencils', vi: 'Tôi có SÁU cây bút chì' }
      },
      {
        word: 'SEVEN',
        translation: 'Bảy',
        example: { en: 'SEVEN days in a week', vi: 'BẢY ngày trong tuần' }
      },
      {
        word: 'EIGHT',
        translation: 'Tám',
        example: { en: 'EIGHT legs on a spider', vi: 'TÁM chân của nhện' }
      },
      {
        word: 'NINE',
        translation: 'Chín',
        example: { en: 'NINE cats', vi: 'CHÍN con mèo' }
      },
      {
        word: 'TEN',
        translation: 'Mười',
        example: { en: 'TEN fingers', vi: 'MƯỜI ngón tay' }
      }
    ]
  }
};

// ============================================================================
// LESSON 3: Numbers 11 to 15
// ============================================================================

export const LESSON_G1_M1_L3_CPA: LessonContent = {
  lessonId: 'g1-m1-l3-cpa',
  
  introduction: {
    title: {
      en: 'Numbers 11 to 15',
      vi: 'Số từ 11 đến 15'
    },
    content: {
      en: 'Now let\'s learn the teen numbers! We start with 11 to 15.',
      vi: 'Bây giờ chúng ta học các số teen! Bắt đầu với 11 đến 15.'
    }
  },

  exercises: [
    // EXERCISE 1: CONCRETE
    {
      id: 'g1-m1-l3-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'Count the hearts. How many?',
        vi: 'Đếm các trái tim. Có bao nhiêu?'
      },
      image: '❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️',
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'TEN hearts', vi: 'MƯỜI trái tim' } },
        { id: 'b', content: { en: 'ELEVEN hearts', vi: 'MƯỜI MỘT trái tim' } },
        { id: 'c', content: { en: 'TWELVE hearts', vi: 'MƯỜI HAI trái tim' } },
        { id: 'd', content: { en: 'THIRTEEN hearts', vi: 'MƯỜI BA trái tim' } }
      ],
      correctAnswerId: 'b',
      explanation: {
        en: 'There are ELEVEN hearts! 11 is more than 10!',
        vi: 'Có MƯỜI MỘT trái tim! 11 lớn hơn 10!'
      },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['counting', 'numbers-11-15', 'teen-numbers', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 3']
      }
    },

    // EXERCISE 2: CONCRETE
    {
      id: 'g1-m1-l3-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: 'Count all the stars. How many?',
        vi: 'Đếm tất cả các ngôi sao. Có bao nhiêu?'
      },
      image: '⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐',
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 14,
      unit: { en: 'stars', vi: 'ngôi sao' },
      explanation: {
        en: 'There are FOURTEEN stars! That\'s 10 + 4!',
        vi: 'Có MƯỜI BỐN ngôi sao! Đó là 10 + 4!'
      },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['counting', 'numbers-11-15', 'teen-numbers', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 3']
      }
    },

    // EXERCISE 3: PICTORIAL
    {
      id: 'g1-m1-l3-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'Look at the ten frames. How many circles in total?',
        vi: 'Nhìn vào các khung mười. Tổng cộng có bao nhiêu vòng tròn?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'ELEVEN', vi: 'MƯỜI MỘT' } },
        { id: 'b', content: { en: 'TWELVE', vi: 'MƯỜI HAI' } },
        { id: 'c', content: { en: 'THIRTEEN', vi: 'MƯỜI BA' } },
        { id: 'd', content: { en: 'FOURTEEN', vi: 'MƯỜI BỐN' } }
      ],
      correctAnswerId: 'c',
      explanation: {
        en: 'There are THIRTEEN circles! One full ten frame (10) plus 3 more = 13!',
        vi: 'Có MƯỜI BA vòng tròn! Một khung mười đầy (10) cộng thêm 3 = 13!'
      },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        visualModels: [
          {
            type: VisualModelType.TEN_FRAME,
            position: VisualModelPosition.QUESTION,
            data: {
              count: 13,
              showNumbers: false
            }
          }
        ],
        conceptTags: ['counting', 'numbers-11-15', 'ten-frame', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 3']
      }
    },

    // EXERCISE 4: PICTORIAL
    {
      id: 'g1-m1-l3-ex4',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'This number bond shows 15. What is the missing part?',
        vi: 'Liên kết số này cho thấy 15. Phần còn thiếu là gì?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'THREE', vi: 'BA' } },
        { id: 'b', content: { en: 'FOUR', vi: 'BỐN' } },
        { id: 'c', content: { en: 'FIVE', vi: 'NĂM' } },
        { id: 'd', content: { en: 'SIX', vi: 'SÁU' } }
      ],
      correctAnswerId: 'c',
      explanation: {
        en: '15 = 10 + 5. The whole is 15, one part is 10, so the other part is 5!',
        vi: '15 = 10 + 5. Tổng là 15, một phần là 10, nên phần còn lại là 5!'
      },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        visualModels: [
          {
            type: VisualModelType.NUMBER_BOND,
            position: VisualModelPosition.QUESTION,
            data: {
              whole: 15,
              part1: 10,
              part2: undefined,
              interactive: false
            }
          },
          {
            type: VisualModelType.NUMBER_BOND,
            position: VisualModelPosition.SOLUTION,
            data: {
              whole: 15,
              part1: 10,
              part2: 5,
              interactive: false
            }
          }
        ],
        conceptTags: ['number-bonds', 'part-whole', 'numbers-11-15', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 3']
      }
    },

    // EXERCISE 5: ABSTRACT
    {
      id: 'g1-m1-l3-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: 'What is 10 + 2?',
        vi: '10 + 2 bằng bao nhiêu?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 12,
      explanation: {
        en: '10 + 2 = 12. TWELVE!',
        vi: '10 + 2 = 12. MƯỜI HAI!'
      },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['addition', 'numbers-11-15', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 3']
      }
    },

    // EXERCISE 6: ABSTRACT
    {
      id: 'g1-m1-l3-ex6',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: 'Is this correct?',
        vi: 'Điều này có đúng không?'
      },
      statement: {
        en: '13 is greater than 11',
        vi: '13 lớn hơn 11'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: true,
      explanation: {
        en: 'Yes! 13 > 11. THIRTEEN is greater than ELEVEN!',
        vi: 'Đúng! 13 > 11. MƯỜI BA lớn hơn MƯỜI MỘT!'
      },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['comparison', 'greater-than', 'numbers-11-15', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 3']
      }
    },

    // EXERCISE 7: WORD PROBLEM
    {
      id: 'g1-m1-l3-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: 'There are 10 children playing in the park. 3 more children join them. How many children are playing now?',
        vi: 'Có 10 em nhỏ đang chơi trong công viên. Thêm 3 em nữa tham gia. Bây giờ có bao nhiêu em đang chơi?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 13,
      unit: { en: 'children', vi: 'em nhỏ' },
      explanation: {
        en: 'There were 10 children, then 3 more joined. 10 + 3 = 13 children!',
        vi: 'Có 10 em nhỏ, sau đó thêm 3 em nữa. 10 + 3 = 13 em nhỏ!'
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
              bars: [
                {
                  value: 13,
                  label: 'Total children',
                  color: '#3b82f6',
                  segments: [10, 3]
                }
              ],
              question: '10 + 3 = ?'
            }
          }
        ],
        conceptTags: ['word-problem', 'addition', 'numbers-11-15'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 3']
      }
    },

    // EXERCISE 8: REVIEW
    {
      id: 'g1-m1-l3-ex8',
      type: ExerciseType.MATCHING,
      question: {
        en: 'Match the numbers with the words',
        vi: 'Ghép số với chữ'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left11', content: '11' },
        { id: 'left12', content: '12' },
        { id: 'left13', content: '13' },
        { id: 'left14', content: '14' },
        { id: 'left15', content: '15' }
      ],
      rightItems: [
        { id: 'right11', content: 'ELEVEN' },
        { id: 'right12', content: 'TWELVE' },
        { id: 'right13', content: 'THIRTEEN' },
        { id: 'right14', content: 'FOURTEEN' },
        { id: 'right15', content: 'FIFTEEN' }
      ],
      correctPairs: [
        { leftId: 'left11', rightId: 'right11' },
        { leftId: 'left12', rightId: 'right12' },
        { leftId: 'left13', rightId: 'right13' },
        { leftId: 'left14', rightId: 'right14' },
        { leftId: 'left15', rightId: 'right15' }
      ],
      explanation: {
        en: 'Perfect! You know the teen numbers 11-15!',
        vi: 'Hoàn hảo! Bạn biết các số teen 11-15!'
      },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.HARD,
        conceptTags: ['review', 'numbers-11-15', 'teen-numbers', 'vocabulary'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 3']
      }
    }
  ],

  summary: {
    title: {
      en: 'Amazing! 🎯',
      vi: 'Tuyệt vời! 🎯'
    },
    keyPoints: [
      {
        en: 'You learned teen numbers 11 to 15',
        vi: 'Bạn đã học các số teen 11 đến 15'
      },
      {
        en: 'Teen numbers are 10 plus more',
        vi: 'Các số teen là 10 cộng thêm'
      },
      {
        en: 'You can say: ELEVEN, TWELVE, THIRTEEN, FOURTEEN, FIFTEEN',
        vi: 'Bạn có thể nói: ELEVEN, TWELVE, THIRTEEN, FOURTEEN, FIFTEEN'
      }
    ],
    vocabularyReview: [
      {
        word: 'ELEVEN',
        translation: 'Mười một',
        example: { en: 'ELEVEN players on a team', vi: 'MƯỜI MỘT cầu thủ trong đội' }
      },
      {
        word: 'TWELVE',
        translation: 'Mười hai',
        example: { en: 'TWELVE months in a year', vi: 'MƯỜI HAI tháng trong năm' }
      },
      {
        word: 'THIRTEEN',
        translation: 'Mười ba',
        example: { en: 'THIRTEEN cookies', vi: 'MƯỜI BA cái bánh' }
      },
      {
        word: 'FOURTEEN',
        translation: 'Mười bốn',
        example: { en: 'FOURTEEN days', vi: 'MƯỜI BỐN ngày' }
      },
      {
        word: 'FIFTEEN',
        translation: 'Mười lăm',
        example: { en: 'FIFTEEN minutes', vi: 'MƯỜI LĂM phút' }
      }
    ]
  }
};

// Lessons 1-3 completed

// ============================================================================
// LESSON 4: Numbers 16 to 20
// ============================================================================

export const LESSON_G1_M1_L4_CPA: LessonContent = {
  lessonId: 'g1-m1-l4-cpa',
  
  introduction: {
    title: {
      en: 'Numbers 16 to 20',
      vi: 'Số từ 16 đến 20'
    },
    content: {
      en: 'Let\'s complete the teen numbers! We\'ll learn 16 to 20!',
      vi: 'Hãy hoàn thành các số teen! Chúng ta sẽ học 16 đến 20!'
    }
  },

  exercises: [
    // EXERCISE 1: CONCRETE
    {
      id: 'g1-m1-l4-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'Count the apples. How many?',
        vi: 'Đếm các quả táo. Có bao nhiêu?'
      },
      image: '🍎🍎🍎🍎🍎🍎🍎🍎🍎🍎🍎🍎🍎🍎🍎🍎🍎🍎',
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'SIXTEEN apples', vi: 'MƯỜI SÁU quả táo' } },
        { id: 'b', content: { en: 'SEVENTEEN apples', vi: 'MƯỜI BẢY quả táo' } },
        { id: 'c', content: { en: 'EIGHTEEN apples', vi: 'MƯỜI TÁM quả táo' } },
        { id: 'd', content: { en: 'NINETEEN apples', vi: 'MƯỜI CHÍN quả táo' } }
      ],
      correctAnswerId: 'c',
      explanation: {
        en: 'There are EIGHTEEN apples! Count carefully: 18!',
        vi: 'Có MƯỜI TÁM quả táo! Đếm cẩn thận: 18!'
      },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['counting', 'numbers-16-20', 'teen-numbers', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 4']
      }
    },

    // EXERCISE 2: CONCRETE
    {
      id: 'g1-m1-l4-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: 'Count all the flowers. How many?',
        vi: 'Đếm tất cả các bông hoa. Có bao nhiêu?'
      },
      image: '🌸🌸🌸🌸🌸🌸🌸🌸🌸🌸🌸🌸🌸🌸🌸🌸🌸🌸🌸🌸',
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 20,
      unit: { en: 'flowers', vi: 'bông hoa' },
      explanation: {
        en: 'There are TWENTY flowers! That\'s 2 groups of 10!',
        vi: 'Có HAI MƯƠI bông hoa! Đó là 2 nhóm 10!'
      },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['counting', 'numbers-16-20', 'twenty', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 4']
      }
    },

    // EXERCISE 3: PICTORIAL
    {
      id: 'g1-m1-l4-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'Look at the ten frames. How many circles in total?',
        vi: 'Nhìn vào các khung mười. Tổng cộng có bao nhiêu vòng tròn?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'FIFTEEN', vi: 'MƯỜI LĂM' } },
        { id: 'b', content: { en: 'SIXTEEN', vi: 'MƯỜI SÁU' } },
        { id: 'c', content: { en: 'SEVENTEEN', vi: 'MƯỜI BẢY' } },
        { id: 'd', content: { en: 'EIGHTEEN', vi: 'MƯỜI TÁM' } }
      ],
      correctAnswerId: 'c',
      explanation: {
        en: 'There are SEVENTEEN circles! One full ten frame (10) plus 7 more = 17!',
        vi: 'Có MƯỜI BẢY vòng tròn! Một khung mười đầy (10) cộng thêm 7 = 17!'
      },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        visualModels: [
          {
            type: VisualModelType.TEN_FRAME,
            position: VisualModelPosition.QUESTION,
            data: {
              count: 17,
              showNumbers: false
            }
          }
        ],
        conceptTags: ['counting', 'numbers-16-20', 'ten-frame', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 4']
      }
    },

    // EXERCISE 4: PICTORIAL
    {
      id: 'g1-m1-l4-ex4',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'This number bond shows 20. What is the missing part?',
        vi: 'Liên kết số này cho thấy 20. Phần còn thiếu là gì?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'EIGHT', vi: 'TÁM' } },
        { id: 'b', content: { en: 'NINE', vi: 'CHÍN' } },
        { id: 'c', content: { en: 'TEN', vi: 'MƯỜI' } },
        { id: 'd', content: { en: 'ELEVEN', vi: 'MƯỜI MỘT' } }
      ],
      correctAnswerId: 'c',
      explanation: {
        en: '20 = 10 + 10. The whole is 20, one part is 10, so the other part is also 10!',
        vi: '20 = 10 + 10. Tổng là 20, một phần là 10, nên phần còn lại cũng là 10!'
      },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        visualModels: [
          {
            type: VisualModelType.NUMBER_BOND,
            position: VisualModelPosition.QUESTION,
            data: {
              whole: 20,
              part1: 10,
              part2: undefined,
              interactive: false
            }
          },
          {
            type: VisualModelType.NUMBER_BOND,
            position: VisualModelPosition.SOLUTION,
            data: {
              whole: 20,
              part1: 10,
              part2: 10,
              interactive: false
            }
          }
        ],
        conceptTags: ['number-bonds', 'part-whole', 'numbers-16-20', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 4']
      }
    },

    // EXERCISE 5: ABSTRACT
    {
      id: 'g1-m1-l4-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: 'What is 10 + 9?',
        vi: '10 + 9 bằng bao nhiêu?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 19,
      explanation: {
        en: '10 + 9 = 19. NINETEEN!',
        vi: '10 + 9 = 19. MƯỜI CHÍN!'
      },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['addition', 'numbers-16-20', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 4']
      }
    },

    // EXERCISE 6: ABSTRACT
    {
      id: 'g1-m1-l4-ex6',
      type: ExerciseType.SORTING,
      question: {
        en: 'Put these numbers in order from smallest to largest',
        vi: 'Sắp xếp các số này từ nhỏ đến lớn'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      items: [
        { id: 'item20', content: '20' },
        { id: 'item16', content: '16' },
        { id: 'item18', content: '18' },
        { id: 'item17', content: '17' },
        { id: 'item19', content: '19' }
      ],
      correctOrder: ['item16', 'item17', 'item18', 'item19', 'item20'],
      sortCriteria: {
        en: 'Smallest to Largest',
        vi: 'Từ nhỏ đến lớn'
      },
      explanation: {
        en: 'Perfect! The order is: 16, 17, 18, 19, 20',
        vi: 'Hoàn hảo! Thứ tự là: 16, 17, 18, 19, 20'
      },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['ordering', 'numbers-16-20', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 4']
      }
    },

    // EXERCISE 7: WORD PROBLEM
    {
      id: 'g1-m1-l4-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: 'A teacher has 10 red pencils and 8 blue pencils. How many pencils does the teacher have in total?',
        vi: 'Một giáo viên có 10 cây bút chì đỏ và 8 cây bút chì xanh. Giáo viên có tổng cộng bao nhiêu cây bút chì?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 18,
      unit: { en: 'pencils', vi: 'cây bút chì' },
      explanation: {
        en: 'The teacher has 10 red pencils and 8 blue pencils. 10 + 8 = 18 pencils!',
        vi: 'Giáo viên có 10 cây bút chì đỏ và 8 cây bút chì xanh. 10 + 8 = 18 cây bút chì!'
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
              bars: [
                {
                  value: 18,
                  label: 'Total pencils',
                  color: '#f59e0b',
                  segments: [10, 8]
                }
              ],
              question: '10 + 8 = ?'
            }
          }
        ],
        conceptTags: ['word-problem', 'addition', 'numbers-16-20'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 4']
      }
    },

    // EXERCISE 8: REVIEW
    {
      id: 'g1-m1-l4-ex8',
      type: ExerciseType.MATCHING,
      question: {
        en: 'Match the numbers with the words',
        vi: 'Ghép số với chữ'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left16', content: '16' },
        { id: 'left17', content: '17' },
        { id: 'left18', content: '18' },
        { id: 'left19', content: '19' },
        { id: 'left20', content: '20' }
      ],
      rightItems: [
        { id: 'right16', content: 'SIXTEEN' },
        { id: 'right17', content: 'SEVENTEEN' },
        { id: 'right18', content: 'EIGHTEEN' },
        { id: 'right19', content: 'NINETEEN' },
        { id: 'right20', content: 'TWENTY' }
      ],
      correctPairs: [
        { leftId: 'left16', rightId: 'right16' },
        { leftId: 'left17', rightId: 'right17' },
        { leftId: 'left18', rightId: 'right18' },
        { leftId: 'left19', rightId: 'right19' },
        { leftId: 'left20', rightId: 'right20' }
      ],
      explanation: {
        en: 'Excellent! You know all numbers from 1 to 20!',
        vi: 'Xuất sắc! Bạn biết tất cả số từ 1 đến 20!'
      },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.HARD,
        conceptTags: ['review', 'numbers-16-20', 'vocabulary'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 4']
      }
    }
  ],

  summary: {
    title: {
      en: 'Fantastic! 🌟',
      vi: 'Tuyệt vời! 🌟'
    },
    keyPoints: [
      {
        en: 'You learned numbers 16 to 20',
        vi: 'Bạn đã học số 16 đến 20'
      },
      {
        en: 'You now know ALL numbers from 1 to 20!',
        vi: 'Bạn giờ biết TẤT CẢ số từ 1 đến 20!'
      },
      {
        en: 'You can say: SIXTEEN, SEVENTEEN, EIGHTEEN, NINETEEN, TWENTY',
        vi: 'Bạn có thể nói: SIXTEEN, SEVENTEEN, EIGHTEEN, NINETEEN, TWENTY'
      }
    ],
    vocabularyReview: [
      {
        word: 'SIXTEEN',
        translation: 'Mười sáu',
        example: { en: 'SIXTEEN crayons', vi: 'MƯỜI SÁU bút màu' }
      },
      {
        word: 'SEVENTEEN',
        translation: 'Mười bảy',
        example: { en: 'SEVENTEEN books', vi: 'MƯỜI BẢY quyển sách' }
      },
      {
        word: 'EIGHTEEN',
        translation: 'Mười tám',
        example: { en: 'EIGHTEEN students', vi: 'MƯỜI TÁM học sinh' }
      },
      {
        word: 'NINETEEN',
        translation: 'Mười chín',
        example: { en: 'NINETEEN chairs', vi: 'MƯỜI CHÍN cái ghế' }
      },
      {
        word: 'TWENTY',
        translation: 'Hai mươi',
        example: { en: 'TWENTY fingers and toes', vi: 'HAI MƯƠI ngón tay và chân' }
      }
    ]
  }
};

// ============================================================================
// LESSON 5: Comparing Numbers 0-20
// ============================================================================

export const LESSON_G1_M1_L5_CPA: LessonContent = {
  lessonId: 'g1-m1-l5-cpa',
  
  introduction: {
    title: {
      en: 'Comparing Numbers',
      vi: 'So sánh các số'
    },
    content: {
      en: 'Let\'s learn to compare numbers! Which is greater? Which is less?',
      vi: 'Hãy học cách so sánh số! Số nào lớn hơn? Số nào nhỏ hơn?'
    }
  },

  exercises: [
    // EXERCISE 1: CONCRETE
    {
      id: 'g1-m1-l5-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'Tom has 🍎🍎🍎 apples. Lisa has 🍎🍎🍎🍎🍎 apples. Who has more apples?',
        vi: 'Tom có 🍎🍎🍎 quả táo. Lisa có 🍎🍎🍎🍎🍎 quả táo. Ai có nhiều táo hơn?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: 'Tom has more', vi: 'Tom có nhiều hơn' } },
        { id: 'b', content: { en: 'Lisa has more', vi: 'Lisa có nhiều hơn' } },
        { id: 'c', content: { en: 'They have the same', vi: 'Họ có bằng nhau' } }
      ],
      correctAnswerId: 'b',
      explanation: {
        en: 'Lisa has MORE apples! Tom has 3, Lisa has 5. 5 is greater than 3!',
        vi: 'Lisa có NHIỀU táo hơn! Tom có 3, Lisa có 5. 5 lớn hơn 3!'
      },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['comparison', 'greater-than', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 5']
      }
    },

    // EXERCISE 2: CONCRETE
    {
      id: 'g1-m1-l5-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'Look at the groups. Which group has FEWER items?',
        vi: 'Nhìn vào các nhóm. Nhóm nào có ÍT vật hơn?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '⭐⭐⭐⭐⭐⭐⭐ (7 stars)', vi: '⭐⭐⭐⭐⭐⭐⭐ (7 ngôi sao)' } },
        { id: 'b', content: { en: '🎈🎈🎈🎈 (4 balloons)', vi: '🎈🎈🎈🎈 (4 quả bóng)' } },
        { id: 'c', content: { en: 'They are equal', vi: 'Chúng bằng nhau' } }
      ],
      correctAnswerId: 'b',
      explanation: {
        en: 'The balloon group has FEWER! 4 is less than 7!',
        vi: 'Nhóm bóng bay có ÍT hơn! 4 nhỏ hơn 7!'
      },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['comparison', 'less-than', 'fewer', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 5']
      }
    },

    // EXERCISE 3: PICTORIAL
    {
      id: 'g1-m1-l5-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'Look at the bar model. Which number is greater?',
        vi: 'Nhìn vào mô hình thanh. Số nào lớn hơn?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '12 is greater', vi: '12 lớn hơn' } },
        { id: 'b', content: { en: '8 is greater', vi: '8 lớn hơn' } },
        { id: 'c', content: { en: 'They are equal', vi: 'Chúng bằng nhau' } }
      ],
      correctAnswerId: 'a',
      explanation: {
        en: '12 is GREATER than 8! The longer bar shows the bigger number!',
        vi: '12 LỚN HƠN 8! Thanh dài hơn cho thấy số lớn hơn!'
      },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        visualModels: [
          {
            type: VisualModelType.BAR_MODEL,
            position: VisualModelPosition.QUESTION,
            data: {
              type: 'comparison',
              bars: [
                { value: 12, label: '12', color: '#3b82f6' },
                { value: 8, label: '8', color: '#ec4899' }
              ]
            }
          }
        ],
        conceptTags: ['comparison', 'greater-than', 'bar-model', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 5']
      }
    },

    // EXERCISE 4: PICTORIAL
    {
      id: 'g1-m1-l5-ex4',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'Compare the ten frames. Which shows MORE?',
        vi: 'So sánh các khung mười. Cái nào cho thấy NHIỀU HƠN?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'First ten frame (15)', vi: 'Khung mười thứ nhất (15)' } },
        { id: 'b', content: { en: 'Second ten frame (9)', vi: 'Khung mười thứ hai (9)' } },
        { id: 'c', content: { en: 'They are equal', vi: 'Chúng bằng nhau' } }
      ],
      correctAnswerId: 'a',
      explanation: {
        en: 'The first ten frame shows MORE! 15 is greater than 9!',
        vi: 'Khung mười thứ nhất cho thấy NHIỀU HƠN! 15 lớn hơn 9!'
      },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        visualModels: [
          {
            type: VisualModelType.TEN_FRAME,
            position: VisualModelPosition.QUESTION,
            data: {
              count: 15,
              showNumbers: true
            }
          }
        ],
        conceptTags: ['comparison', 'greater-than', 'ten-frame', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 5']
      }
    },

    // EXERCISE 5: ABSTRACT
    {
      id: 'g1-m1-l5-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'Which symbol is correct? 17 ___ 14',
        vi: 'Ký hiệu nào đúng? 17 ___ 14'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '17 > 14 (greater than)', vi: '17 > 14 (lớn hơn)' } },
        { id: 'b', content: { en: '17 < 14 (less than)', vi: '17 < 14 (nhỏ hơn)' } },
        { id: 'c', content: { en: '17 = 14 (equal)', vi: '17 = 14 (bằng)' } }
      ],
      correctAnswerId: 'a',
      explanation: {
        en: '17 > 14. SEVENTEEN is GREATER THAN FOURTEEN!',
        vi: '17 > 14. MƯỜI BẢY LỚN HƠN MƯỜI BỐN!'
      },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['comparison', 'greater-than', 'symbols', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 5']
      }
    },

    // EXERCISE 6: ABSTRACT
    {
      id: 'g1-m1-l5-ex6',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: 'Is this correct?',
        vi: 'Điều này có đúng không?'
      },
      statement: {
        en: '11 < 19',
        vi: '11 < 19'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: true,
      explanation: {
        en: 'YES! 11 is LESS THAN 19. The symbol < means "less than"!',
        vi: 'ĐÚNG! 11 NHỎ HƠN 19. Ký hiệu < nghĩa là "nhỏ hơn"!'
      },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['comparison', 'less-than', 'symbols', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 5']
      }
    },

    // EXERCISE 7: WORD PROBLEM
    {
      id: 'g1-m1-l5-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'Maria collected 13 seashells. Her brother collected 16 seashells. Who collected more seashells?',
        vi: 'Maria thu thập được 13 vỏ sò. Anh trai cô ấy thu thập được 16 vỏ sò. Ai thu thập được nhiều vỏ sò hơn?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: 'Maria collected more', vi: 'Maria thu thập nhiều hơn' } },
        { id: 'b', content: { en: 'Her brother collected more', vi: 'Anh trai cô ấy thu thập nhiều hơn' } },
        { id: 'c', content: { en: 'They collected the same', vi: 'Họ thu thập bằng nhau' } }
      ],
      correctAnswerId: 'b',
      explanation: {
        en: 'Her brother collected MORE! 16 is greater than 13. 16 > 13!',
        vi: 'Anh trai cô ấy thu thập NHIỀU HƠN! 16 lớn hơn 13. 16 > 13!'
      },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.HARD,
        visualModels: [
          {
            type: VisualModelType.BAR_MODEL,
            position: VisualModelPosition.SOLUTION,
            data: {
              type: 'comparison',
              bars: [
                { value: 13, label: 'Maria', color: '#ec4899' },
                { value: 16, label: 'Brother', color: '#3b82f6' }
              ]
            }
          }
        ],
        conceptTags: ['word-problem', 'comparison', 'greater-than'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 5']
      }
    },

    // EXERCISE 8: REVIEW
    {
      id: 'g1-m1-l5-ex8',
      type: ExerciseType.DRAG_DROP,
      question: {
        en: 'Drag the correct symbol to compare these numbers',
        vi: 'Kéo ký hiệu đúng để so sánh các số này'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      draggableItems: [
        { id: 'greater', content: '>' },
        { id: 'less', content: '<' },
        { id: 'equal', content: '=' }
      ],
      dropZones: [
        {
          id: 'zone1',
          label: { en: '8 ___ 12', vi: '8 ___ 12' },
          correctItemIds: ['less']
        },
        {
          id: 'zone2',
          label: { en: '15 ___ 10', vi: '15 ___ 10' },
          correctItemIds: ['greater']
        },
        {
          id: 'zone3',
          label: { en: '7 ___ 7', vi: '7 ___ 7' },
          correctItemIds: ['equal']
        }
      ],
      explanation: {
        en: 'Perfect! 8 < 12, 15 > 10, and 7 = 7!',
        vi: 'Hoàn hảo! 8 < 12, 15 > 10, và 7 = 7!'
      },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.HARD,
        conceptTags: ['review', 'comparison', 'symbols'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 5']
      }
    }
  ],

  summary: {
    title: {
      en: 'You Can Compare! 📊',
      vi: 'Bạn có thể so sánh! 📊'
    },
    keyPoints: [
      {
        en: 'You learned to compare numbers',
        vi: 'Bạn đã học cách so sánh số'
      },
      {
        en: 'You know: > means "greater than", < means "less than", = means "equal"',
        vi: 'Bạn biết: > nghĩa là "lớn hơn", < nghĩa là "nhỏ hơn", = nghĩa là "bằng"'
      },
      {
        en: 'You can use bar models to compare',
        vi: 'Bạn có thể dùng mô hình thanh để so sánh'
      }
    ],
    vocabularyReview: [
      {
        word: 'GREATER THAN',
        translation: 'Lớn hơn',
        example: { en: '10 is GREATER THAN 5', vi: '10 LỚN HƠN 5' }
      },
      {
        word: 'LESS THAN',
        translation: 'Nhỏ hơn',
        example: { en: '3 is LESS THAN 8', vi: '3 NHỎ HƠN 8' }
      },
      {
        word: 'EQUAL',
        translation: 'Bằng',
        example: { en: '7 is EQUAL to 7', vi: '7 BẰNG 7' }
      },
      {
        word: 'MORE',
        translation: 'Nhiều hơn',
        example: { en: 'I have MORE apples', vi: 'Tôi có NHIỀU táo hơn' }
      },
      {
        word: 'FEWER',
        translation: 'Ít hơn',
        example: { en: 'You have FEWER toys', vi: 'Bạn có ÍT đồ chơi hơn' }
      }
    ]
  }
};

// ============================================================================
// LESSON 6: Ordering Numbers 0-20
// ============================================================================

export const LESSON_G1_M1_L6_CPA: LessonContent = {
  lessonId: 'g1-m1-l6-cpa',
  
  introduction: {
    title: {
      en: 'Ordering Numbers',
      vi: 'Sắp xếp các số'
    },
    content: {
      en: 'Let\'s learn to put numbers in order! From smallest to largest!',
      vi: 'Hãy học cách sắp xếp số! Từ nhỏ đến lớn!'
    }
  },

  exercises: [
    // EXERCISE 1: CONCRETE
    {
      id: 'g1-m1-l6-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'Which group comes FIRST when we count from smallest to largest?',
        vi: 'Nhóm nào đến TRƯỚC khi chúng ta đếm từ nhỏ đến lớn?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '🍎🍎🍎🍎🍎🍎🍎 (7 apples)', vi: '🍎🍎🍎🍎🍎🍎🍎 (7 táo)' } },
        { id: 'b', content: { en: '🍎🍎🍎 (3 apples)', vi: '🍎🍎🍎 (3 táo)' } },
        { id: 'c', content: { en: '🍎🍎🍎🍎🍎 (5 apples)', vi: '🍎🍎🍎🍎🍎 (5 táo)' } }
      ],
      correctAnswerId: 'b',
      explanation: {
        en: 'The group with 3 apples comes FIRST! 3 is the smallest number!',
        vi: 'Nhóm có 3 táo đến TRƯỚC! 3 là số nhỏ nhất!'
      },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['ordering', 'smallest', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 6']
      }
    },

    // EXERCISE 2: CONCRETE
    {
      id: 'g1-m1-l6-ex2',
      type: ExerciseType.SORTING,
      question: {
        en: 'Put these groups in order from SMALLEST to LARGEST',
        vi: 'Sắp xếp các nhóm này từ NHỎ NHẤT đến LỚN NHẤT'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      items: [
        { id: 'item8', content: '⭐⭐⭐⭐⭐⭐⭐⭐' },
        { id: 'item4', content: '⭐⭐⭐⭐' },
        { id: 'item12', content: '⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐' }
      ],
      correctOrder: ['item4', 'item8', 'item12'],
      sortCriteria: {
        en: 'Smallest to Largest',
        vi: 'Từ nhỏ đến lớn'
      },
      explanation: {
        en: 'Perfect! The order is: 4, 8, 12!',
        vi: 'Hoàn hảo! Thứ tự là: 4, 8, 12!'
      },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['ordering', 'sorting', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 6']
      }
    },

    // EXERCISE 3: PICTORIAL
    {
      id: 'g1-m1-l6-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'What number comes BETWEEN 7 and 9?',
        vi: 'Số nào nằm GIỮA 7 và 9?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'SIX', vi: 'SÁU' } },
        { id: 'b', content: { en: 'EIGHT', vi: 'TÁM' } },
        { id: 'c', content: { en: 'TEN', vi: 'MƯỜI' } }
      ],
      correctAnswerId: 'b',
      explanation: {
        en: 'EIGHT comes between 7 and 9! The order is: 7, 8, 9!',
        vi: 'TÁM nằm giữa 7 và 9! Thứ tự là: 7, 8, 9!'
      },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['ordering', 'between', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 6']
      }
    },

    // EXERCISE 4: PICTORIAL
    {
      id: 'g1-m1-l6-ex4',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'What number comes AFTER 15?',
        vi: 'Số nào đến SAU 15?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'FOURTEEN', vi: 'MƯỜI BỐN' } },
        { id: 'b', content: { en: 'SIXTEEN', vi: 'MƯỜI SÁU' } },
        { id: 'c', content: { en: 'SEVENTEEN', vi: 'MƯỜI BẢY' } }
      ],
      correctAnswerId: 'b',
      explanation: {
        en: 'SIXTEEN comes after 15! 15, 16, 17...!',
        vi: 'MƯỜI SÁU đến sau 15! 15, 16, 17...!'
      },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['ordering', 'after', 'sequence', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 6']
      }
    },

    // EXERCISE 5: ABSTRACT
    {
      id: 'g1-m1-l6-ex5',
      type: ExerciseType.SORTING,
      question: {
        en: 'Put these numbers in order from SMALLEST to LARGEST',
        vi: 'Sắp xếp các số này từ NHỎ NHẤT đến LỚN NHẤT'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      items: [
        { id: 'item14', content: '14' },
        { id: 'item7', content: '7' },
        { id: 'item19', content: '19' },
        { id: 'item2', content: '2' },
        { id: 'item11', content: '11' }
      ],
      correctOrder: ['item2', 'item7', 'item11', 'item14', 'item19'],
      sortCriteria: {
        en: 'Smallest to Largest',
        vi: 'Từ nhỏ đến lớn'
      },
      explanation: {
        en: 'Excellent! The order is: 2, 7, 11, 14, 19!',
        vi: 'Xuất sắc! Thứ tự là: 2, 7, 11, 14, 19!'
      },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['ordering', 'sorting', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 6']
      }
    },

    // EXERCISE 6: ABSTRACT
    {
      id: 'g1-m1-l6-ex6',
      type: ExerciseType.SORTING,
      question: {
        en: 'Put these numbers in order from LARGEST to SMALLEST (countdown!)',
        vi: 'Sắp xếp các số này từ LỚN NHẤT đến NHỎ NHẤT (đếm ngược!)'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      items: [
        { id: 'item5', content: '5' },
        { id: 'item10', content: '10' },
        { id: 'item15', content: '15' },
        { id: 'item20', content: '20' }
      ],
      correctOrder: ['item20', 'item15', 'item10', 'item5'],
      sortCriteria: {
        en: 'Largest to Smallest (Countdown)',
        vi: 'Từ lớn đến nhỏ (Đếm ngược)'
      },
      explanation: {
        en: 'Perfect countdown! 20, 15, 10, 5... Blast off! 🚀',
        vi: 'Đếm ngược hoàn hảo! 20, 15, 10, 5... Phóng! 🚀'
      },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['ordering', 'countdown', 'descending', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 6']
      }
    },

    // EXERCISE 7: WORD PROBLEM
    {
      id: 'g1-m1-l6-ex7',
      type: ExerciseType.SORTING,
      question: {
        en: 'Three friends are racing. Anna finished in 12 seconds, Ben in 8 seconds, and Cara in 15 seconds. Who came FIRST (fastest)?',
        vi: 'Ba người bạn đang đua. Anna hoàn thành trong 12 giây, Ben trong 8 giây, và Cara trong 15 giây. Ai về NHẤT (nhanh nhất)?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      items: [
        { id: 'anna', content: 'Anna (12 seconds)' },
        { id: 'ben', content: 'Ben (8 seconds)' },
        { id: 'cara', content: 'Cara (15 seconds)' }
      ],
      correctOrder: ['ben', 'anna', 'cara'],
      sortCriteria: {
        en: 'Fastest to Slowest (Smallest time first)',
        vi: 'Nhanh nhất đến chậm nhất (Thời gian nhỏ nhất trước)'
      },
      explanation: {
        en: 'Ben came FIRST! 8 seconds is the smallest time. Order: Ben (8), Anna (12), Cara (15)!',
        vi: 'Ben về NHẤT! 8 giây là thời gian nhỏ nhất. Thứ tự: Ben (8), Anna (12), Cara (15)!'
      },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.HARD,
        conceptTags: ['word-problem', 'ordering', 'real-world'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 6']
      }
    },

    // EXERCISE 8: REVIEW
    {
      id: 'g1-m1-l6-ex8',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'Fill in the blank: 13, 14, ___, 16, 17',
        vi: 'Điền vào chỗ trống: 13, 14, ___, 16, 17'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: 'TWELVE', vi: 'MƯỜI HAI' } },
        { id: 'b', content: { en: 'FIFTEEN', vi: 'MƯỜI LĂM' } },
        { id: 'c', content: { en: 'EIGHTEEN', vi: 'MƯỜI TÁM' } }
      ],
      correctAnswerId: 'b',
      explanation: {
        en: 'FIFTEEN! The sequence is: 13, 14, 15, 16, 17!',
        vi: 'MƯỜI LĂM! Dãy số là: 13, 14, 15, 16, 17!'
      },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.HARD,
        conceptTags: ['review', 'ordering', 'sequence', 'missing-number'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 6']
      }
    }
  ],

  summary: {
    title: {
      en: 'You Can Order Numbers! 🎯',
      vi: 'Bạn có thể sắp xếp số! 🎯'
    },
    keyPoints: [
      {
        en: 'You learned to put numbers in order',
        vi: 'Bạn đã học cách sắp xếp số theo thứ tự'
      },
      {
        en: 'You know what comes BEFORE, AFTER, and BETWEEN',
        vi: 'Bạn biết số nào đến TRƯỚC, SAU, và GIỮA'
      },
      {
        en: 'You can count forwards and backwards',
        vi: 'Bạn có thể đếm xuôi và ngược'
      }
    ],
    vocabularyReview: [
      {
        word: 'BEFORE',
        translation: 'Trước',
        example: { en: '4 comes BEFORE 5', vi: '4 đến TRƯỚC 5' }
      },
      {
        word: 'AFTER',
        translation: 'Sau',
        example: { en: '8 comes AFTER 7', vi: '8 đến SAU 7' }
      },
      {
        word: 'BETWEEN',
        translation: 'Giữa',
        example: { en: '5 is BETWEEN 4 and 6', vi: '5 nằm GIỮA 4 và 6' }
      },
      {
        word: 'FIRST',
        translation: 'Đầu tiên',
        example: { en: '1 is FIRST', vi: '1 là ĐẦU TIÊN' }
      },
      {
        word: 'LAST',
        translation: 'Cuối cùng',
        example: { en: '20 is LAST', vi: '20 là CUỐI CÙNG' }
      }
    ]
  }
};

// ============================================================================
// LESSON 7: Mid-Module Review
// ============================================================================

export const LESSON_G1_M1_L7_CPA: LessonContent = {
  lessonId: 'g1-m1-l7-cpa',
  
  introduction: {
    title: {
      en: 'Mid-Module Review',
      vi: 'Ôn tập giữa Module'
    },
    content: {
      en: 'Let\'s review everything we learned! You\'re doing great!',
      vi: 'Hãy ôn tập tất cả những gì chúng ta đã học! Bạn làm rất tốt!'
    }
  },

  exercises: [
    // EXERCISE 1: CONCRETE - Counting review
    {
      id: 'g1-m1-l7-ex1',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: 'Count all the animals. How many?',
        vi: 'Đếm tất cả các con vật. Có bao nhiêu?'
      },
      image: '🐶🐶🐶🐶🐶🐶🐶🐶🐶🐶🐶🐶🐶🐶🐶',
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 15,
      unit: { en: 'animals', vi: 'con vật' },
      explanation: {
        en: 'There are FIFTEEN animals! Great counting!',
        vi: 'Có MƯỜI LĂM con vật! Đếm tuyệt vời!'
      },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['review', 'counting', 'numbers-11-20', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Review']
      }
    },

    // EXERCISE 2: CONCRETE - Comparison with objects
    {
      id: 'g1-m1-l7-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'Which group has MORE?',
        vi: 'Nhóm nào có NHIỀU HƠN?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '🍎🍎🍎🍎🍎🍎🍎🍎🍎🍎🍎 (11 apples)', vi: '🍎🍎🍎🍎🍎🍎🍎🍎🍎🍎🍎 (11 táo)' } },
        { id: 'b', content: { en: '🎈🎈🎈🎈🎈🎈🎈 (7 balloons)', vi: '🎈🎈🎈🎈🎈🎈🎈 (7 bóng)' } },
        { id: 'c', content: { en: 'They are equal', vi: 'Chúng bằng nhau' } }
      ],
      correctAnswerId: 'a',
      explanation: {
        en: 'The apple group has MORE! 11 is greater than 7!',
        vi: 'Nhóm táo có NHIỀU HƠN! 11 lớn hơn 7!'
      },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['review', 'comparison', 'greater-than', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Review']
      }
    },

    // EXERCISE 3: PICTORIAL - Ten frames
    {
      id: 'g1-m1-l7-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'Look at the ten frames. How many circles?',
        vi: 'Nhìn vào các khung mười. Có bao nhiêu vòng tròn?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'SIXTEEN', vi: 'MƯỜI SÁU' } },
        { id: 'b', content: { en: 'SEVENTEEN', vi: 'MƯỜI BẢY' } },
        { id: 'c', content: { en: 'EIGHTEEN', vi: 'MƯỜI TÁM' } },
        { id: 'd', content: { en: 'NINETEEN', vi: 'MƯỜI CHÍN' } }
      ],
      correctAnswerId: 'd',
      explanation: {
        en: 'There are NINETEEN circles! Almost 20!',
        vi: 'Có MƯỜI CHÍN vòng tròn! Gần 20 rồi!'
      },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        visualModels: [
          {
            type: VisualModelType.TEN_FRAME,
            position: VisualModelPosition.QUESTION,
            data: {
              count: 19,
              showNumbers: false
            }
          }
        ],
        conceptTags: ['review', 'counting', 'ten-frame', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Review']
      }
    },

    // EXERCISE 4: PICTORIAL - Number bonds
    {
      id: 'g1-m1-l7-ex4',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: 'Look at the number bond. What is the missing part?',
        vi: 'Nhìn vào liên kết số. Phần còn thiếu là gì?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 7,
      explanation: {
        en: '12 = 5 + 7. The missing part is 7!',
        vi: '12 = 5 + 7. Phần còn thiếu là 7!'
      },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        visualModels: [
          {
            type: VisualModelType.NUMBER_BOND,
            position: VisualModelPosition.QUESTION,
            data: {
              whole: 12,
              part1: 5,
              part2: undefined,
              interactive: false
            }
          },
          {
            type: VisualModelType.NUMBER_BOND,
            position: VisualModelPosition.SOLUTION,
            data: {
              whole: 12,
              part1: 5,
              part2: 7,
              interactive: false
            }
          }
        ],
        conceptTags: ['review', 'number-bonds', 'part-whole', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Review']
      }
    },

    // EXERCISE 5: ABSTRACT - Addition
    {
      id: 'g1-m1-l7-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: 'What is 10 + 7?',
        vi: '10 + 7 bằng bao nhiêu?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 17,
      explanation: {
        en: '10 + 7 = 17. SEVENTEEN!',
        vi: '10 + 7 = 17. MƯỜI BẢY!'
      },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['review', 'addition', 'teen-numbers', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Review']
      }
    },

    // EXERCISE 6: ABSTRACT - Ordering
    {
      id: 'g1-m1-l7-ex6',
      type: ExerciseType.SORTING,
      question: {
        en: 'Put these numbers in order from smallest to largest',
        vi: 'Sắp xếp các số này từ nhỏ đến lớn'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      items: [
        { id: 'item18', content: '18' },
        { id: 'item5', content: '5' },
        { id: 'item12', content: '12' },
        { id: 'item0', content: '0' },
        { id: 'item20', content: '20' }
      ],
      correctOrder: ['item0', 'item5', 'item12', 'item18', 'item20'],
      sortCriteria: {
        en: 'Smallest to Largest',
        vi: 'Từ nhỏ đến lớn'
      },
      explanation: {
        en: 'Perfect! The order is: 0, 5, 12, 18, 20!',
        vi: 'Hoàn hảo! Thứ tự là: 0, 5, 12, 18, 20!'
      },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['review', 'ordering', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Review']
      }
    },

    // EXERCISE 7: WORD PROBLEM - Complex
    {
      id: 'g1-m1-l7-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: 'There are 8 red birds and 6 blue birds in a tree. How many birds are in the tree in total?',
        vi: 'Có 8 con chim đỏ và 6 con chim xanh trên cây. Tổng cộng có bao nhiêu con chim trên cây?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 14,
      unit: { en: 'birds', vi: 'con chim' },
      explanation: {
        en: 'There are 8 red birds and 6 blue birds. 8 + 6 = 14 birds in total!',
        vi: 'Có 8 con chim đỏ và 6 con chim xanh. 8 + 6 = 14 con chim tổng cộng!'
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
              bars: [
                {
                  value: 14,
                  label: 'Total birds',
                  color: '#3b82f6',
                  segments: [8, 6]
                }
              ],
              question: '8 + 6 = ?'
            }
          }
        ],
        conceptTags: ['review', 'word-problem', 'addition'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Review']
      }
    },

    // EXERCISE 8: REVIEW - Mixed
    {
      id: 'g1-m1-l7-ex8',
      type: ExerciseType.MATCHING,
      question: {
        en: 'Match the numbers with the words - Final review!',
        vi: 'Ghép số với chữ - Ôn tập cuối cùng!'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left0', content: '0' },
        { id: 'left10', content: '10' },
        { id: 'left15', content: '15' },
        { id: 'left20', content: '20' }
      ],
      rightItems: [
        { id: 'right0', content: 'ZERO' },
        { id: 'right10', content: 'TEN' },
        { id: 'right15', content: 'FIFTEEN' },
        { id: 'right20', content: 'TWENTY' }
      ],
      correctPairs: [
        { leftId: 'left0', rightId: 'right0' },
        { leftId: 'left10', rightId: 'right10' },
        { leftId: 'left15', rightId: 'right15' },
        { leftId: 'left20', rightId: 'right20' }
      ],
      explanation: {
        en: 'Amazing! You know all the key numbers!',
        vi: 'Tuyệt vời! Bạn biết tất cả các số quan trọng!'
      },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.HARD,
        conceptTags: ['review', 'vocabulary', 'key-numbers'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Review']
      }
    }
  ],

  summary: {
    title: {
      en: 'Great Review! 🎊',
      vi: 'Ôn tập tuyệt vời! 🎊'
    },
    keyPoints: [
      {
        en: 'You reviewed counting, comparing, and ordering',
        vi: 'Bạn đã ôn tập đếm, so sánh và sắp xếp'
      },
      {
        en: 'You practiced with ten frames and number bonds',
        vi: 'Bạn đã luyện tập với khung mười và liên kết số'
      },
      {
        en: 'You\'re ready for the final assessment!',
        vi: 'Bạn đã sẵn sàng cho bài kiểm tra cuối!'
      }
    ],
    vocabularyReview: []
  }
};

// ============================================================================
// LESSON 8: Module Assessment
// ============================================================================

export const LESSON_G1_M1_L8_CPA: LessonContent = {
  lessonId: 'g1-m1-l8-cpa',
  
  introduction: {
    title: {
      en: 'Module 1 Assessment 🏆',
      vi: 'Đánh giá Module 1 🏆'
    },
    content: {
      en: 'This is your final test! Show everything you learned about numbers 0-20! You can do it!',
      vi: 'Đây là bài kiểm tra cuối cùng! Thể hiện tất cả những gì bạn đã học về số 0-20! Bạn làm được!'
    }
  },

  exercises: [
    // EXERCISE 1: CONCRETE - Advanced counting
    {
      id: 'g1-m1-l8-ex1',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: 'Count ALL the stars carefully. How many?',
        vi: 'Đếm TẤT CẢ các ngôi sao cẩn thận. Có bao nhiêu?'
      },
      image: '⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐',
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 20,
      unit: { en: 'stars', vi: 'ngôi sao' },
      explanation: {
        en: 'There are TWENTY stars! You counted to 20 perfectly!',
        vi: 'Có HAI MƯƠI ngôi sao! Bạn đã đếm đến 20 hoàn hảo!'
      },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['assessment', 'counting', 'twenty', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Assessment']
      }
    },

    // EXERCISE 2: CONCRETE - Comparison
    {
      id: 'g1-m1-l8-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'Which group has the MOST items?',
        vi: 'Nhóm nào có NHIỀU vật nhất?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '🍎🍎🍎🍎🍎🍎🍎🍎🍎🍎🍎🍎🍎 (13 apples)', vi: '🍎🍎🍎🍎🍎🍎🍎🍎🍎🍎🍎🍎🍎 (13 táo)' } },
        { id: 'b', content: { en: '🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈 (17 balloons)', vi: '🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈 (17 bóng)' } },
        { id: 'c', content: { en: '🌸🌸🌸🌸🌸🌸🌸🌸🌸🌸 (10 flowers)', vi: '🌸🌸🌸🌸🌸🌸🌸🌸🌸🌸 (10 hoa)' } }
      ],
      correctAnswerId: 'b',
      explanation: {
        en: 'The balloon group has the MOST! 17 is the greatest number!',
        vi: 'Nhóm bóng bay có NHIỀU NHẤT! 17 là số lớn nhất!'
      },
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        conceptTags: ['assessment', 'comparison', 'greatest', 'concrete'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Assessment']
      }
    },

    // EXERCISE 3: PICTORIAL - Ten frames mastery
    {
      id: 'g1-m1-l8-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'Look at the ten frames. How many circles are there?',
        vi: 'Nhìn vào các khung mười. Có bao nhiêu vòng tròn?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'FIFTEEN', vi: 'MƯỜI LĂM' } },
        { id: 'b', content: { en: 'SIXTEEN', vi: 'MƯỜI SÁU' } },
        { id: 'c', content: { en: 'SEVENTEEN', vi: 'MƯỜI BẢY' } },
        { id: 'd', content: { en: 'EIGHTEEN', vi: 'MƯỜI TÁM' } }
      ],
      correctAnswerId: 'd',
      explanation: {
        en: 'There are EIGHTEEN circles! You can see it clearly with ten frames!',
        vi: 'Có MƯỜI TÁM vòng tròn! Bạn có thể thấy rõ với khung mười!'
      },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        visualModels: [
          {
            type: VisualModelType.TEN_FRAME,
            position: VisualModelPosition.QUESTION,
            data: {
              count: 18,
              showNumbers: false
            }
          }
        ],
        conceptTags: ['assessment', 'counting', 'ten-frame', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Assessment']
      }
    },

    // EXERCISE 4: PICTORIAL - Number bonds challenge
    {
      id: 'g1-m1-l8-ex4',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: 'This number bond shows 18. What is the missing part?',
        vi: 'Liên kết số này cho thấy 18. Phần còn thiếu là gì?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 9,
      explanation: {
        en: '18 = 9 + 9. The missing part is 9! 18 is made of two 9s!',
        vi: '18 = 9 + 9. Phần còn thiếu là 9! 18 được tạo thành từ hai số 9!'
      },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        visualModels: [
          {
            type: VisualModelType.NUMBER_BOND,
            position: VisualModelPosition.QUESTION,
            data: {
              whole: 18,
              part1: 9,
              part2: undefined,
              interactive: false
            }
          },
          {
            type: VisualModelType.NUMBER_BOND,
            position: VisualModelPosition.SOLUTION,
            data: {
              whole: 18,
              part1: 9,
              part2: 9,
              interactive: false
            }
          }
        ],
        conceptTags: ['assessment', 'number-bonds', 'part-whole', 'pictorial'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Assessment']
      }
    },

    // EXERCISE 5: ABSTRACT - Addition challenge
    {
      id: 'g1-m1-l8-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: 'What is 10 + 10?',
        vi: '10 + 10 bằng bao nhiêu?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 20,
      explanation: {
        en: '10 + 10 = 20. TWENTY! Two tens make twenty!',
        vi: '10 + 10 = 20. HAI MƯƠI! Hai mười tạo thành hai mươi!'
      },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['assessment', 'addition', 'doubles', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Assessment']
      }
    },

    // EXERCISE 6: ABSTRACT - Complex ordering
    {
      id: 'g1-m1-l8-ex6',
      type: ExerciseType.SORTING,
      question: {
        en: 'Put ALL these numbers in order from smallest to largest',
        vi: 'Sắp xếp TẤT CẢ các số này từ nhỏ đến lớn'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      items: [
        { id: 'item20', content: '20' },
        { id: 'item3', content: '3' },
        { id: 'item15', content: '15' },
        { id: 'item0', content: '0' },
        { id: 'item9', content: '9' },
        { id: 'item17', content: '17' }
      ],
      correctOrder: ['item0', 'item3', 'item9', 'item15', 'item17', 'item20'],
      sortCriteria: {
        en: 'Smallest to Largest',
        vi: 'Từ nhỏ đến lớn'
      },
      explanation: {
        en: 'Perfect! The order is: 0, 3, 9, 15, 17, 20! You mastered ordering!',
        vi: 'Hoàn hảo! Thứ tự là: 0, 3, 9, 15, 17, 20! Bạn đã thành thạo sắp xếp!'
      },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['assessment', 'ordering', 'complex', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Assessment']
      }
    },

    // EXERCISE 7: WORD PROBLEM - Multi-step
    {
      id: 'g1-m1-l8-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: 'A library has 10 books on the first shelf and 8 books on the second shelf. How many books are there in total on both shelves?',
        vi: 'Một thư viện có 10 quyển sách trên kệ thứ nhất và 8 quyển sách trên kệ thứ hai. Tổng cộng có bao nhiêu quyển sách trên cả hai kệ?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 18,
      unit: { en: 'books', vi: 'quyển sách' },
      explanation: {
        en: 'There are 10 books on the first shelf and 8 on the second. 10 + 8 = 18 books in total!',
        vi: 'Có 10 quyển sách trên kệ thứ nhất và 8 quyển trên kệ thứ hai. 10 + 8 = 18 quyển sách tổng cộng!'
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
              bars: [
                {
                  value: 18,
                  label: 'Total books',
                  color: '#8b5cf6',
                  segments: [10, 8]
                }
              ],
              question: '10 + 8 = ?'
            }
          }
        ],
        conceptTags: ['assessment', 'word-problem', 'addition', 'real-world'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Assessment']
      }
    },

    // EXERCISE 8: COMPREHENSIVE REVIEW
    {
      id: 'g1-m1-l8-ex8',
      type: ExerciseType.MATCHING,
      question: {
        en: 'Final Challenge! Match ALL the numbers with the words!',
        vi: 'Thử thách cuối cùng! Ghép TẤT CẢ số với chữ!'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'left0', content: '0' },
        { id: 'left5', content: '5' },
        { id: 'left10', content: '10' },
        { id: 'left15', content: '15' },
        { id: 'left20', content: '20' }
      ],
      rightItems: [
        { id: 'right0', content: 'ZERO' },
        { id: 'right5', content: 'FIVE' },
        { id: 'right10', content: 'TEN' },
        { id: 'right15', content: 'FIFTEEN' },
        { id: 'right20', content: 'TWENTY' }
      ],
      correctPairs: [
        { leftId: 'left0', rightId: 'right0' },
        { leftId: 'left5', rightId: 'right5' },
        { leftId: 'left10', rightId: 'right10' },
        { leftId: 'left15', rightId: 'right15' },
        { leftId: 'left20', rightId: 'right20' }
      ],
      explanation: {
        en: 'PERFECT! You are a NUMBER MASTER! You know all numbers from 0 to 20!',
        vi: 'HOÀN HẢO! Bạn là BẬC THẦY VỀ SỐ! Bạn biết tất cả số từ 0 đến 20!'
      },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.HARD,
        conceptTags: ['assessment', 'vocabulary', 'mastery', 'comprehensive'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Assessment']
      }
    }
  ],

  summary: {
    title: {
      en: 'YOU DID IT! 🏆👑🎉',
      vi: 'BẠN ĐÃ LÀM ĐƯỢC! 🏆👑🎉'
    },
    keyPoints: [
      {
        en: 'You completed Module 1: Numbers to 20!',
        vi: 'Bạn đã hoàn thành Module 1: Số đến 20!'
      },
      {
        en: 'You can count, compare, and order numbers 0-20',
        vi: 'Bạn có thể đếm, so sánh và sắp xếp số 0-20'
      },
      {
        en: 'You know all number words in English!',
        vi: 'Bạn biết tất cả các chữ số bằng tiếng Anh!'
      },
      {
        en: 'You used ten frames, number bonds, and bar models!',
        vi: 'Bạn đã dùng khung mười, liên kết số và mô hình thanh!'
      },
      {
        en: 'You are ready for Module 2!',
        vi: 'Bạn đã sẵn sàng cho Module 2!'
      }
    ],
    vocabularyReview: [
      {
        word: 'NUMBERS 0-20',
        translation: 'Các số 0-20',
        example: { en: 'I can count to TWENTY!', vi: 'Tôi có thể đếm đến HAI MƯƠI!' }
      },
      {
        word: 'GREATER THAN / LESS THAN',
        translation: 'Lớn hơn / Nhỏ hơn',
        example: { en: '15 > 10 and 5 < 10', vi: '15 > 10 và 5 < 10' }
      },
      {
        word: 'BEFORE / AFTER / BETWEEN',
        translation: 'Trước / Sau / Giữa',
        example: { en: '5 is BETWEEN 4 and 6', vi: '5 nằm GIỮA 4 và 6' }
      }
    ]
  }
};

// ============================================================================
// EXPORT ALL LESSONS
// ============================================================================

export const grade1Module1CPALessons = [
  LESSON_G1_M1_L1_CPA,
  LESSON_G1_M1_L2_CPA,
  LESSON_G1_M1_L3_CPA,
  LESSON_G1_M1_L4_CPA,
  LESSON_G1_M1_L5_CPA,
  LESSON_G1_M1_L6_CPA,
  LESSON_G1_M1_L7_CPA,
  LESSON_G1_M1_L8_CPA
];

// Export for easy import
export default grade1Module1CPALessons;
