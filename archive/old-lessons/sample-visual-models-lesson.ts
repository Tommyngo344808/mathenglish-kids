/**
 * Sample Lesson with Visual Models
 * 
 * This demonstrates how to use visual models in exercises following
 * the Dimensions Math CPA (Concrete-Pictorial-Abstract) progression.
 * 
 * Grade 1, Module 1, Lesson 1: Numbers to 10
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

export const sampleVisualModelsLesson: LessonContent = {
  lessonId: 'sample-visual-models',
  
  introduction: {
    title: {
      en: 'Numbers to 10 with Visual Models',
      vi: 'Số đến 10 với Mô hình Trực quan'
    },
    content: {
      en: 'Today we will learn about numbers using ten frames, number bonds, and bar models!',
      vi: 'Hôm nay chúng ta sẽ học về số bằng khung mười, liên kết số và mô hình thanh!'
    }
  },

  exercises: [
    // Exercise 1: CONCRETE - Ten Frame (Question)
    {
      id: 'vm-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'How many circles do you see?',
        vi: 'Bạn thấy bao nhiêu vòng tròn?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'a', content: { en: '5', vi: '5' } },
        { id: 'b', content: { en: '7', vi: '7' } },
        { id: 'c', content: { en: '8', vi: '8' } },
        { id: 'd', content: { en: '10', vi: '10' } }
      ],
      correctAnswerId: 'b',
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        visualModels: [
          {
            type: VisualModelType.TEN_FRAME,
            position: VisualModelPosition.QUESTION,
            data: {
              count: 7,
              showNumbers: false
            }
          }
        ],
        conceptTags: ['counting', 'numbers-to-10', 'ten-frame'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 1']
      }
    } as EnhancedExerciseBase,

    // Exercise 2: CONCRETE - Ten Frame with Highlight
    {
      id: 'vm-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: 'Count the highlighted circles. How many?',
        vi: 'Đếm các vòng tròn được tô sáng. Có bao nhiêu?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 5,
      metadata: {
        cpaStage: CPAStage.CONCRETE,
        difficultyLevel: DifficultyLevel.EASY,
        visualModels: [
          {
            type: VisualModelType.TEN_FRAME,
            position: VisualModelPosition.QUESTION,
            data: {
              count: 8,
              highlightCount: 5,
              showNumbers: false
            }
          }
        ],
        conceptTags: ['counting', 'numbers-to-10', 'ten-frame'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 1']
      }
    } as EnhancedExerciseBase,

    // Exercise 3: PICTORIAL - Number Bond (Question)
    {
      id: 'vm-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'What is the missing part?',
        vi: 'Phần còn thiếu là gì?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: '2', vi: '2' } },
        { id: 'b', content: { en: '3', vi: '3' } },
        { id: 'c', content: { en: '4', vi: '4' } },
        { id: 'd', content: { en: '5', vi: '5' } }
      ],
      correctAnswerId: 'b',
      explanation: {
        en: '7 = 4 + 3. The whole is 7, one part is 4, so the other part must be 3.',
        vi: '7 = 4 + 3. Tổng là 7, một phần là 4, nên phần còn lại phải là 3.'
      },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.MEDIUM,
        visualModels: [
          {
            type: VisualModelType.NUMBER_BOND,
            position: VisualModelPosition.QUESTION,
            data: {
              whole: 7,
              part1: 4,
              part2: undefined, // Missing part
              interactive: false
            }
          },
          {
            type: VisualModelType.NUMBER_BOND,
            position: VisualModelPosition.SOLUTION,
            data: {
              whole: 7,
              part1: 4,
              part2: 3,
              interactive: false
            }
          }
        ],
        conceptTags: ['number-bonds', 'part-whole', 'addition'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 2']
      }
    } as EnhancedExerciseBase,

    // Exercise 4: PICTORIAL - Bar Model (Comparison)
    {
      id: 'vm-ex4',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'Tom has 5 apples. Sarah has 8 apples. Who has more?',
        vi: 'Tom có 5 quả táo. Sarah có 8 quả táo. Ai có nhiều hơn?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'a', content: { en: 'Tom', vi: 'Tom' } },
        { id: 'b', content: { en: 'Sarah', vi: 'Sarah' } },
        { id: 'c', content: { en: 'Same', vi: 'Bằng nhau' } }
      ],
      correctAnswerId: 'b',
      explanation: {
        en: 'Sarah has 8 apples and Tom has 5 apples. 8 is greater than 5, so Sarah has more.',
        vi: 'Sarah có 8 quả táo và Tom có 5 quả táo. 8 lớn hơn 5, nên Sarah có nhiều hơn.'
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
                { value: 5, label: 'Tom', color: '#3b82f6' },
                { value: 8, label: 'Sarah', color: '#ec4899' }
              ]
            }
          }
        ],
        conceptTags: ['comparison', 'greater-than', 'word-problem'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 3']
      }
    } as EnhancedExerciseBase,

    // Exercise 5: ABSTRACT - Pure Numbers
    {
      id: 'vm-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: 'What is 4 + 3?',
        vi: '4 + 3 bằng bao nhiêu?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 7,
      explanation: {
        en: '4 + 3 = 7',
        vi: '4 + 3 = 7'
      },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        conceptTags: ['addition', 'numbers-to-10', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 4']
      }
    } as EnhancedExerciseBase,

    // Exercise 6: ABSTRACT - With Solution Visual
    {
      id: 'vm-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: 'What is 9 - 4?',
        vi: '9 - 4 bằng bao nhiêu?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 5,
      explanation: {
        en: '9 - 4 = 5. We can think of this as: 9 is made of 4 and 5.',
        vi: '9 - 4 = 5. Chúng ta có thể nghĩ: 9 được tạo thành từ 4 và 5.'
      },
      metadata: {
        cpaStage: CPAStage.ABSTRACT,
        difficultyLevel: DifficultyLevel.MEDIUM,
        visualModels: [
          {
            type: VisualModelType.NUMBER_BOND,
            position: VisualModelPosition.SOLUTION,
            data: {
              whole: 9,
              part1: 4,
              part2: 5,
              interactive: false
            }
          }
        ],
        conceptTags: ['subtraction', 'numbers-to-10', 'abstract'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 4']
      }
    } as EnhancedExerciseBase,

    // Exercise 7: WORD PROBLEM - Bar Model
    {
      id: 'vm-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: 'Maria has 6 stickers. Her friend gives her 3 more stickers. How many stickers does Maria have now?',
        vi: 'Maria có 6 nhãn dán. Bạn của cô ấy cho thêm 3 nhãn dán nữa. Maria có bao nhiêu nhãn dán bây giờ?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 9,
      explanation: {
        en: 'Maria started with 6 stickers and got 3 more. 6 + 3 = 9 stickers.',
        vi: 'Maria bắt đầu với 6 nhãn dán và nhận thêm 3 cái. 6 + 3 = 9 nhãn dán.'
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
                  value: 9, 
                  label: 'Total', 
                  color: '#10b981',
                  segments: [6, 3]
                }
              ],
              question: '6 + 3 = ?'
            }
          }
        ],
        conceptTags: ['word-problem', 'addition', 'part-whole'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Lesson 5']
      }
    } as EnhancedExerciseBase,

    // Exercise 8: REVIEW - Mixed Practice
    {
      id: 'vm-ex8',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'Which number sentence matches this ten frame?',
        vi: 'Phép tính nào phù hợp với khung mười này?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'a', content: { en: '5 + 3 = 8', vi: '5 + 3 = 8' } },
        { id: 'b', content: { en: '4 + 4 = 8', vi: '4 + 4 = 8' } },
        { id: 'c', content: { en: '6 + 2 = 8', vi: '6 + 2 = 8' } },
        { id: 'd', content: { en: '7 + 1 = 8', vi: '7 + 1 = 8' } }
      ],
      correctAnswerId: 'c',
      explanation: {
        en: 'The ten frame shows 8 circles total. Looking at the arrangement, we can see 6 in the first row and 2 in the second row. So 6 + 2 = 8.',
        vi: 'Khung mười cho thấy tổng cộng 8 vòng tròn. Nhìn vào cách sắp xếp, chúng ta thấy 6 ở hàng đầu và 2 ở hàng thứ hai. Vậy 6 + 2 = 8.'
      },
      metadata: {
        cpaStage: CPAStage.PICTORIAL,
        difficultyLevel: DifficultyLevel.HARD,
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
        conceptTags: ['review', 'addition', 'ten-frame', 'number-sentences'],
        standardsAlignment: ['Dimensions Math Grade 1 Module 1 Review']
      }
    } as EnhancedExerciseBase
  ],

  summary: {
    title: {
      en: 'Great Job! 🎉',
      vi: 'Làm tốt lắm! 🎉'
    },
    keyPoints: [
      {
        en: 'We used ten frames to count numbers',
        vi: 'Chúng ta đã dùng khung mười để đếm số'
      },
      {
        en: 'We learned about number bonds (part-whole relationships)',
        vi: 'Chúng ta đã học về liên kết số (quan hệ phần-tổng)'
      },
      {
        en: 'We used bar models to compare and solve word problems',
        vi: 'Chúng ta đã dùng mô hình thanh để so sánh và giải bài toán có lời văn'
      }
    ],
    vocabularyReview: [
      {
        word: 'ten frame',
        translation: 'khung mười',
        example: {
          en: 'A ten frame helps us see numbers clearly',
          vi: 'Khung mười giúp chúng ta thấy số rõ ràng'
        }
      },
      {
        word: 'number bond',
        translation: 'liên kết số',
        example: {
          en: 'A number bond shows how numbers are made of parts',
          vi: 'Liên kết số cho thấy số được tạo thành từ các phần'
        }
      },
      {
        word: 'bar model',
        translation: 'mô hình thanh',
        example: {
          en: 'A bar model helps us solve word problems',
          vi: 'Mô hình thanh giúp chúng ta giải bài toán có lời văn'
        }
      }
    ]
  }
};
