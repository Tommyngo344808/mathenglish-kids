import { LessonContent, ExerciseType, DifficultyLevel } from '../../types/exercise';

// LESSON 2: Numbers 6 to 10
export const LESSON_G1_M1_L2: LessonContent = {
  lessonId: 'g1-m1-l2',
  introduction: {
    title: {
      en: 'Numbers 6 to 10',
      vi: 'Số từ 6 đến 10'
    },
    content: {
      en: 'Great job learning 1-5! Now let\'s continue counting to 10!',
      vi: 'Giỏi lắm! Bây giờ chúng ta tiếp tục đếm đến 10 nhé!'
    }
  },
  exercises: [
    {
      id: 'g1-m1-l2-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'How many stars do you see?',
        vi: 'Bạn nhìn thấy bao nhiêu ngôi sao?'
      },
      image: '⭐⭐⭐⭐⭐⭐',
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: { en: 'Five', vi: 'Năm' }, isCorrect: false },
        { id: 'opt2', content: { en: 'Six', vi: 'Sáu' }, isCorrect: true },
        { id: 'opt3', content: { en: 'Seven', vi: 'Bảy' }, isCorrect: false },
        { id: 'opt4', content: { en: 'Eight', vi: 'Tám' }, isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: 'There are SIX stars. We say "six" in English!',
        vi: 'Có SÁU ngôi sao. Chúng ta nói "six" trong tiếng Anh!'
      }
    },
    {
      id: 'g1-m1-l2-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: 'Count the flowers and type the number',
        vi: 'Đếm số hoa và gõ số'
      },
      image: '🌸🌸🌸🌸🌸🌸🌸',
      difficulty: DifficultyLevel.EASY,
      xpReward: 12,
      correctAnswer: 7,
      unit: { en: 'flowers', vi: 'bông hoa' },
      explanation: {
        en: 'There are SEVEN flowers. The number is 7!',
        vi: 'Có BẢY bông hoa. Số đó là 7!'
      }
    },
    {
      id: 'g1-m1-l2-ex3',
      type: ExerciseType.MATCHING,
      question: {
        en: 'Match the number with the word',
        vi: 'Ghép số với chữ'
      },
      difficulty: DifficultyLevel.MEDIUM,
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
        en: 'Perfect! You know numbers 6-10 in English!',
        vi: 'Hoàn hảo! Bạn đã biết số 6-10 bằng tiếng Anh!'
      }
    },
    {
      id: 'g1-m1-l2-ex4',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'How many balloons?',
        vi: 'Có bao nhiêu quả bóng?'
      },
      image: '🎈🎈🎈🎈🎈🎈🎈🎈🎈',
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: { en: 'Seven', vi: 'Bảy' }, isCorrect: false },
        { id: 'opt2', content: { en: 'Eight', vi: 'Tám' }, isCorrect: false },
        { id: 'opt3', content: { en: 'Nine', vi: 'Chín' }, isCorrect: true },
        { id: 'opt4', content: { en: 'Ten', vi: 'Mười' }, isCorrect: false }
      ],
      correctAnswerId: 'opt3',
      explanation: {
        en: 'There are NINE balloons!',
        vi: 'Có CHÍN quả bóng!'
      }
    },
    {
      id: 'g1-m1-l2-ex5',
      type: ExerciseType.SORTING,
      question: {
        en: 'Put the numbers in order from smallest to largest',
        vi: 'Sắp xếp các số từ nhỏ đến lớn'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 18,
      items: [
        { id: 'item10', content: '10' },
        { id: 'item7', content: '7' },
        { id: 'item9', content: '9' },
        { id: 'item6', content: '6' },
        { id: 'item8', content: '8' }
      ],
      correctOrder: ['item6', 'item7', 'item8', 'item9', 'item10'],
      sortCriteria: {
        en: 'Smallest to Largest',
        vi: 'Từ nhỏ đến lớn'
      },
      explanation: {
        en: 'Excellent! The correct order is 6, 7, 8, 9, 10!',
        vi: 'Xuất sắc! Thứ tự đúng là 6, 7, 8, 9, 10!'
      }
    }
  ],
  summary: {
    title: {
      en: 'Well Done! 🎉',
      vi: 'Làm tốt lắm! 🎉'
    },
    keyPoints: [
      {
        en: 'You learned to count from 6 to 10',
        vi: 'Bạn đã học đếm từ 6 đến 10'
      },
      {
        en: 'You can say: SIX, SEVEN, EIGHT, NINE, TEN',
        vi: 'Bạn có thể nói: SIX, SEVEN, EIGHT, NINE, TEN'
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
        example: { en: 'There are SEVEN days in a week', vi: 'Có BẢY ngày trong một tuần' }
      },
      {
        word: 'EIGHT',
        translation: 'Tám',
        example: { en: 'I see EIGHT birds', vi: 'Tôi thấy TÁM con chim' }
      },
      {
        word: 'NINE',
        translation: 'Chín',
        example: { en: 'NINE cats are playing', vi: 'CHÍN con mèo đang chơi' }
      },
      {
        word: 'TEN',
        translation: 'Mười',
        example: { en: 'I have TEN fingers', vi: 'Tôi có MƯỜI ngón tay' }
      }
    ]
  }
};

// LESSON 3 (REVIEW): Review Numbers 1-10
export const LESSON_G1_M1_R1: LessonContent = {
  lessonId: 'g1-m1-r1',
  introduction: {
    title: {
      en: 'Review Time! Numbers 1-10',
      vi: 'Giờ ôn tập! Số 1-10'
    },
    content: {
      en: 'Let\'s practice everything we learned about numbers 1 to 10!',
      vi: 'Hãy luyện tập tất cả những gì chúng ta đã học về số 1 đến 10!'
    }
  },
  exercises: [
    {
      id: 'g1-m1-r1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'What comes after FIVE?',
        vi: 'Số nào đứng sau NĂM?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: { en: 'Four', vi: 'Bốn' }, isCorrect: false },
        { id: 'opt2', content: { en: 'Six', vi: 'Sáu' }, isCorrect: true },
        { id: 'opt3', content: { en: 'Seven', vi: 'Bảy' }, isCorrect: false },
        { id: 'opt4', content: { en: 'Three', vi: 'Ba' }, isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: 'After FIVE comes SIX!',
        vi: 'Sau NĂM là SÁU!'
      }
    },
    {
      id: 'g1-m1-r1-ex2',
      type: ExerciseType.DRAG_DROP,
      question: {
        en: 'Match the numbers with the correct groups',
        vi: 'Ghép số với nhóm đúng'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'num3', content: '3' },
        { id: 'num7', content: '7' },
        { id: 'num10', content: '10' }
      ],
      dropZones: [
        {
          id: 'zone1',
          label: { en: '🐶🐶🐶', vi: '🐶🐶🐶' },
          correctItemIds: ['num3']
        },
        {
          id: 'zone2',
          label: { en: '🌟🌟🌟🌟🌟🌟🌟', vi: '🌟🌟🌟🌟🌟🌟🌟' },
          correctItemIds: ['num7']
        },
        {
          id: 'zone3',
          label: { en: '🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈', vi: '🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈' },
          correctItemIds: ['num10']
        }
      ],
      explanation: {
        en: 'Great matching!',
        vi: 'Ghép tuyệt vời!'
      }
    },
    {
      id: 'g1-m1-r1-ex3',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: 'Is this correct?',
        vi: 'Điều này có đúng không?'
      },
      statement: {
        en: '🍎🍎🍎🍎🍎🍎🍎🍎 = EIGHT apples',
        vi: '🍎🍎🍎🍎🍎🍎🍎🍎 = TÁM quả táo'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: true,
      explanation: {
        en: 'Yes! Eight apples = 8. Correct!',
        vi: 'Đúng rồi! Tám quả táo = 8. Chính xác!'
      }
    },
    {
      id: 'g1-m1-r1-ex4',
      type: ExerciseType.SORTING,
      question: {
        en: 'Put these numbers in order',
        vi: 'Sắp xếp các số này theo thứ tự'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 20,
      items: [
        { id: 'item2', content: '2' },
        { id: 'item8', content: '8' },
        { id: 'item5', content: '5' },
        { id: 'item1', content: '1' },
        { id: 'item10', content: '10' }
      ],
      correctOrder: ['item1', 'item2', 'item5', 'item8', 'item10'],
      sortCriteria: {
        en: 'Smallest to Largest',
        vi: 'Từ nhỏ đến lớn'
      },
      explanation: {
        en: 'Perfect order: 1, 2, 5, 8, 10!',
        vi: 'Thứ tự hoàn hảo: 1, 2, 5, 8, 10!'
      }
    }
  ],
  summary: {
    title: {
      en: 'Review Complete! 🌟',
      vi: 'Hoàn thành ôn tập! 🌟'
    },
    keyPoints: [
      {
        en: 'You reviewed all numbers from 1 to 10',
        vi: 'Bạn đã ôn tập tất cả số từ 1 đến 10'
      },
      {
        en: 'You can count and recognize numbers in English',
        vi: 'Bạn có thể đếm và nhận biết số bằng tiếng Anh'
      }
    ],
    vocabularyReview: []
  }
};

// LESSON 4: Writing Numbers
export const LESSON_G1_M1_L3: LessonContent = {
  lessonId: 'g1-m1-l3',
  introduction: {
    title: {
      en: 'Writing Numbers 0-9',
      vi: 'Tập viết số 0-9'
    },
    content: {
      en: 'Now let\'s learn to write numbers! We\'ll practice writing digits 0 through 9.',
      vi: 'Bây giờ chúng ta học viết số! Chúng ta sẽ luyện viết các chữ số từ 0 đến 9.'
    }
  },
  exercises: [
    {
      id: 'g1-m1-l3-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'Which number is this: ZERO?',
        vi: 'Số nào là ZERO (không)?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: '0', isCorrect: true },
        { id: 'opt2', content: '1', isCorrect: false },
        { id: 'opt3', content: '10', isCorrect: false },
        { id: 'opt4', content: '8', isCorrect: false }
      ],
      correctAnswerId: 'opt1',
      explanation: {
        en: 'ZERO is written as 0!',
        vi: 'ZERO được viết là 0!'
      }
    },
    {
      id: 'g1-m1-l3-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: 'Write the number for FIVE',
        vi: 'Viết số cho FIVE (năm)'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 12,
      correctAnswer: 5,
      explanation: {
        en: 'FIVE is written as 5!',
        vi: 'FIVE được viết là 5!'
      }
    },
    {
      id: 'g1-m1-l3-ex3',
      type: ExerciseType.MATCHING,
      question: {
        en: 'Match the word with the number',
        vi: 'Ghép chữ với số'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 20,
      leftItems: [
        { id: 'left0', content: 'ZERO' },
        { id: 'left3', content: 'THREE' },
        { id: 'left6', content: 'SIX' },
        { id: 'left9', content: 'NINE' }
      ],
      rightItems: [
        { id: 'right0', content: '0' },
        { id: 'right3', content: '3' },
        { id: 'right6', content: '6' },
        { id: 'right9', content: '9' }
      ],
      correctPairs: [
        { leftId: 'left0', rightId: 'right0' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left6', rightId: 'right6' },
        { leftId: 'left9', rightId: 'right9' }
      ],
      explanation: {
        en: 'Great! You can match words with numbers!',
        vi: 'Tuyệt! Bạn có thể ghép chữ với số!'
      }
    },
    {
      id: 'g1-m1-l3-ex4',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: 'Write the number for EIGHT',
        vi: 'Viết số cho EIGHT (tám)'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 12,
      correctAnswer: 8,
      explanation: {
        en: 'EIGHT is written as 8!',
        vi: 'EIGHT được viết là 8!'
      }
    },
    {
      id: 'g1-m1-l3-ex5',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: 'Is this correct?',
        vi: 'Điều này có đúng không?'
      },
      statement: {
        en: 'SEVEN = 7',
        vi: 'SEVEN = 7'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: true,
      explanation: {
        en: 'Yes! SEVEN is written as 7!',
        vi: 'Đúng! SEVEN được viết là 7!'
      }
    }
  ],
  summary: {
    title: {
      en: 'You Can Write Numbers! ✍️',
      vi: 'Bạn có thể viết số! ✍️'
    },
    keyPoints: [
      {
        en: 'You learned to write digits 0-9',
        vi: 'Bạn đã học viết các chữ số 0-9'
      },
      {
        en: 'You can match English words with numbers',
        vi: 'Bạn có thể ghép chữ tiếng Anh với số'
      }
    ],
    vocabularyReview: [
      {
        word: 'ZERO',
        translation: 'Không',
        example: { en: 'I have ZERO cookies left', vi: 'Tôi không còn bánh quy nào' }
      }
    ]
  }
};

// LESSON 5: Zero and Counting Backwards
export const LESSON_G1_M1_L4: LessonContent = {
  lessonId: 'g1-m1-l4',
  introduction: {
    title: {
      en: 'Zero and Counting Backwards',
      vi: 'Số 0 và Đếm ngược'
    },
    content: {
      en: 'Let\'s learn about ZERO and how to count backwards like a rocket countdown!',
      vi: 'Hãy học về số KHÔNG và cách đếm ngược như đếm ngược tên lửa!'
    }
  },
  exercises: [
    {
      id: 'g1-m1-l4-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'How many cookies are left?',
        vi: 'Còn lại bao nhiêu cái bánh?'
      },
      image: '(empty plate)',
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: { en: 'Zero', vi: 'Không' }, isCorrect: true },
        { id: 'opt2', content: { en: 'One', vi: 'Một' }, isCorrect: false },
        { id: 'opt3', content: { en: 'Two', vi: 'Hai' }, isCorrect: false },
        { id: 'opt4', content: { en: 'Three', vi: 'Ba' }, isCorrect: false }
      ],
      correctAnswerId: 'opt1',
      explanation: {
        en: 'When there is nothing, we say ZERO!',
        vi: 'Khi không có gì, chúng ta nói KHÔNG!'
      }
    },
    {
      id: 'g1-m1-l4-ex2',
      type: ExerciseType.SORTING,
      question: {
        en: 'Count backwards from 5 to 0',
        vi: 'Đếm ngược từ 5 về 0'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 20,
      items: [
        { id: 'item0', content: '0' },
        { id: 'item2', content: '2' },
        { id: 'item5', content: '5' },
        { id: 'item3', content: '3' },
        { id: 'item1', content: '1' },
        { id: 'item4', content: '4' }
      ],
      correctOrder: ['item5', 'item4', 'item3', 'item2', 'item1', 'item0'],
      sortCriteria: {
        en: 'Largest to Smallest (Countdown)',
        vi: 'Từ lớn đến nhỏ (Đếm ngược)'
      },
      explanation: {
        en: 'Perfect countdown: 5, 4, 3, 2, 1, 0... Blast off! 🚀',
        vi: 'Đếm ngược hoàn hảo: 5, 4, 3, 2, 1, 0... Phóng! 🚀'
      }
    },
    {
      id: 'g1-m1-l4-ex3',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: 'Is this correct?',
        vi: 'Điều này có đúng không?'
      },
      statement: {
        en: 'ZERO means nothing or empty',
        vi: 'ZERO nghĩa là không có gì hoặc trống'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: true,
      explanation: {
        en: 'Yes! ZERO means we have nothing!',
        vi: 'Đúng! ZERO nghĩa là chúng ta không có gì!'
      }
    },
    {
      id: 'g1-m1-l4-ex4',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'What comes before ONE?',
        vi: 'Số nào đứng trước MỘT?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: { en: 'Zero', vi: 'Không' }, isCorrect: true },
        { id: 'opt2', content: { en: 'Two', vi: 'Hai' }, isCorrect: false },
        { id: 'opt3', content: { en: 'Ten', vi: 'Mười' }, isCorrect: false },
        { id: 'opt4', content: { en: 'Five', vi: 'Năm' }, isCorrect: false }
      ],
      correctAnswerId: 'opt1',
      explanation: {
        en: 'Before ONE comes ZERO!',
        vi: 'Trước MỘT là KHÔNG!'
      }
    }
  ],
  summary: {
    title: {
      en: 'You Know Zero! 🚀',
      vi: 'Bạn biết số Không! 🚀'
    },
    keyPoints: [
      {
        en: 'ZERO means nothing or empty',
        vi: 'ZERO nghĩa là không có gì hoặc trống'
      },
      {
        en: 'You can count backwards: 5, 4, 3, 2, 1, 0',
        vi: 'Bạn có thể đếm ngược: 5, 4, 3, 2, 1, 0'
      }
    ],
    vocabularyReview: [
      {
        word: 'ZERO',
        translation: 'Không',
        example: { en: 'ZERO apples', vi: 'KHÔNG có táo' }
      },
      {
        word: 'COUNTDOWN',
        translation: 'Đếm ngược',
        example: { en: 'Rocket countdown: 3, 2, 1, 0!', vi: 'Đếm ngược tên lửa: 3, 2, 1, 0!' }
      }
    ]
  }
};

// TEST 1: Forest Quiz (Mid-chapter test)
export const LESSON_G1_M1_T1: LessonContent = {
  lessonId: 'g1-m1-t1',
  introduction: {
    title: {
      en: 'Forest Quiz Time! 🌲',
      vi: 'Giờ kiểm tra Khu Rừng! 🌲'
    },
    content: {
      en: 'Let\'s see how much you\'ve learned! Do your best!',
      vi: 'Hãy xem bạn đã học được bao nhiêu! Cố gắng hết sức nhé!'
    }
  },
  exercises: [
    {
      id: 'g1-m1-t1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'Count the trees',
        vi: 'Đếm số cây'
      },
      image: '🌲🌲🌲🌲🌲🌲🌲',
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: { en: 'Six', vi: 'Sáu' }, isCorrect: false },
        { id: 'opt2', content: { en: 'Seven', vi: 'Bảy' }, isCorrect: true },
        { id: 'opt3', content: { en: 'Eight', vi: 'Tám' }, isCorrect: false },
        { id: 'opt4', content: { en: 'Nine', vi: 'Chín' }, isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: 'There are SEVEN trees!',
        vi: 'Có BẢY cây!'
      }
    },
    {
      id: 'g1-m1-t1-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: 'How many animals?',
        vi: 'Có bao nhiêu con vật?'
      },
      image: '🦊🦊🦊🦊',
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 4,
      unit: { en: 'animals', vi: 'con vật' },
      explanation: {
        en: 'There are FOUR animals!',
        vi: 'Có BỐN con vật!'
      }
    },
    {
      id: 'g1-m1-t1-ex3',
      type: ExerciseType.MATCHING,
      question: {
        en: 'Match numbers with words',
        vi: 'Ghép số với chữ'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 20,
      leftItems: [
        { id: 'left0', content: '0' },
        { id: 'left5', content: '5' },
        { id: 'left10', content: '10' }
      ],
      rightItems: [
        { id: 'right0', content: 'ZERO' },
        { id: 'right5', content: 'FIVE' },
        { id: 'right10', content: 'TEN' }
      ],
      correctPairs: [
        { leftId: 'left0', rightId: 'right0' },
        { leftId: 'left5', rightId: 'right5' },
        { leftId: 'left10', rightId: 'right10' }
      ],
      explanation: {
        en: 'Perfect matching!',
        vi: 'Ghép hoàn hảo!'
      }
    },
    {
      id: 'g1-m1-t1-ex4',
      type: ExerciseType.SORTING,
      question: {
        en: 'Put in order from smallest to largest',
        vi: 'Sắp xếp từ nhỏ đến lớn'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 25,
      items: [
        { id: 'item7', content: '7' },
        { id: 'item2', content: '2' },
        { id: 'item9', content: '9' },
        { id: 'item4', content: '4' },
        { id: 'item0', content: '0' }
      ],
      correctOrder: ['item0', 'item2', 'item4', 'item7', 'item9'],
      sortCriteria: {
        en: 'Smallest to Largest',
        vi: 'Từ nhỏ đến lớn'
      },
      explanation: {
        en: 'Excellent! 0, 2, 4, 7, 9!',
        vi: 'Xuất sắc! 0, 2, 4, 7, 9!'
      }
    },
    {
      id: 'g1-m1-t1-ex5',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: 'Is this correct?',
        vi: 'Điều này có đúng không?'
      },
      statement: {
        en: '🌸🌸🌸🌸🌸🌸🌸🌸🌸🌸 = TEN flowers',
        vi: '🌸🌸🌸🌸🌸🌸🌸🌸🌸🌸 = MƯỜI bông hoa'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: true,
      explanation: {
        en: 'Yes! TEN flowers = 10!',
        vi: 'Đúng! MƯỜI bông hoa = 10!'
      }
    }
  ],
  summary: {
    title: {
      en: 'Quiz Complete! 🎯',
      vi: 'Hoàn thành kiểm tra! 🎯'
    },
    keyPoints: [
      {
        en: 'You showed what you know about numbers 0-10',
        vi: 'Bạn đã thể hiện những gì bạn biết về số 0-10'
      },
      {
        en: 'Keep practicing to get even better!',
        vi: 'Tiếp tục luyện tập để giỏi hơn nữa!'
      }
    ],
    vocabularyReview: []
  }
};

// LESSON 7: Numbers 11-20
export const LESSON_G1_M1_L5: LessonContent = {
  lessonId: 'g1-m1-l5',
  introduction: {
    title: {
      en: 'Numbers 11 to 20',
      vi: 'Số từ 11 đến 20'
    },
    content: {
      en: 'Great job! Now let\'s learn the teen numbers: 11 to 20!',
      vi: 'Giỏi lắm! Bây giờ chúng ta học các số teen: 11 đến 20!'
    }
  },
  exercises: [
    {
      id: 'g1-m1-l5-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'What comes after TEN?',
        vi: 'Số nào đứng sau MƯỜI?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: { en: 'Nine', vi: 'Chín' }, isCorrect: false },
        { id: 'opt2', content: { en: 'Eleven', vi: 'Mười một' }, isCorrect: true },
        { id: 'opt3', content: { en: 'Twenty', vi: 'Hai mươi' }, isCorrect: false },
        { id: 'opt4', content: { en: 'Twelve', vi: 'Mười hai' }, isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: 'After TEN comes ELEVEN!',
        vi: 'Sau MƯỜI là MƯỜI MỘT!'
      }
    },
    {
      id: 'g1-m1-l5-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: 'Count the stars',
        vi: 'Đếm số ngôi sao'
      },
      image: '⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐',
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 15,
      unit: { en: 'stars', vi: 'ngôi sao' },
      explanation: {
        en: 'There are FIFTEEN stars!',
        vi: 'Có MƯỜI LĂM ngôi sao!'
      }
    },
    {
      id: 'g1-m1-l5-ex3',
      type: ExerciseType.MATCHING,
      question: {
        en: 'Match the teen numbers',
        vi: 'Ghép các số teen'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 20,
      leftItems: [
        { id: 'left11', content: '11' },
        { id: 'left13', content: '13' },
        { id: 'left15', content: '15' },
        { id: 'left18', content: '18' },
        { id: 'left20', content: '20' }
      ],
      rightItems: [
        { id: 'right11', content: 'ELEVEN' },
        { id: 'right13', content: 'THIRTEEN' },
        { id: 'right15', content: 'FIFTEEN' },
        { id: 'right18', content: 'EIGHTEEN' },
        { id: 'right20', content: 'TWENTY' }
      ],
      correctPairs: [
        { leftId: 'left11', rightId: 'right11' },
        { leftId: 'left13', rightId: 'right13' },
        { leftId: 'left15', rightId: 'right15' },
        { leftId: 'left18', rightId: 'right18' },
        { leftId: 'left20', rightId: 'right20' }
      ],
      explanation: {
        en: 'Excellent! You know the teen numbers!',
        vi: 'Xuất sắc! Bạn biết các số teen!'
      }
    },
    {
      id: 'g1-m1-l5-ex4',
      type: ExerciseType.SORTING,
      question: {
        en: 'Put these teen numbers in order',
        vi: 'Sắp xếp các số teen theo thứ tự'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 20,
      items: [
        { id: 'item20', content: '20' },
        { id: 'item12', content: '12' },
        { id: 'item16', content: '16' },
        { id: 'item11', content: '11' },
        { id: 'item19', content: '19' }
      ],
      correctOrder: ['item11', 'item12', 'item16', 'item19', 'item20'],
      sortCriteria: {
        en: 'Smallest to Largest',
        vi: 'Từ nhỏ đến lớn'
      },
      explanation: {
        en: 'Perfect! 11, 12, 16, 19, 20!',
        vi: 'Hoàn hảo! 11, 12, 16, 19, 20!'
      }
    },
    {
      id: 'g1-m1-l5-ex5',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: 'Is this correct?',
        vi: 'Điều này có đúng không?'
      },
      statement: {
        en: 'SEVENTEEN = 17',
        vi: 'SEVENTEEN = 17'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: true,
      explanation: {
        en: 'Yes! SEVENTEEN is 17!',
        vi: 'Đúng! SEVENTEEN là 17!'
      }
    }
  ],
  summary: {
    title: {
      en: 'You Know Teen Numbers! 🎉',
      vi: 'Bạn biết các số teen! 🎉'
    },
    keyPoints: [
      {
        en: 'You learned numbers 11-20',
        vi: 'Bạn đã học số 11-20'
      },
      {
        en: 'Teen numbers: ELEVEN, TWELVE, THIRTEEN... TWENTY',
        vi: 'Các số teen: ELEVEN, TWELVE, THIRTEEN... TWENTY'
      }
    ],
    vocabularyReview: [
      {
        word: 'ELEVEN',
        translation: 'Mười một',
        example: { en: 'I have ELEVEN toys', vi: 'Tôi có MƯỜI MỘT đồ chơi' }
      },
      {
        word: 'FIFTEEN',
        translation: 'Mười lăm',
        example: { en: 'FIFTEEN minutes', vi: 'MƯỜI LĂM phút' }
      },
      {
        word: 'TWENTY',
        translation: 'Hai mươi',
        example: { en: 'I count to TWENTY', vi: 'Tôi đếm đến HAI MƯƠI' }
      }
    ]
  }
};

// FINAL TEST: Forest Challenge
export const LESSON_G1_M1_FINAL: LessonContent = {
  lessonId: 'g1-m1-final',
  introduction: {
    title: {
      en: 'Forest Challenge - Final Test! 🏆',
      vi: 'Thử thách Khu Rừng - Bài kiểm tra cuối! 🏆'
    },
    content: {
      en: 'This is the big challenge! Show everything you learned about numbers 0-20!',
      vi: 'Đây là thử thách lớn! Thể hiện tất cả những gì bạn đã học về số 0-20!'
    }
  },
  exercises: [
    {
      id: 'g1-m1-final-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'What is the smallest number?',
        vi: 'Số nào là số nhỏ nhất?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 15,
      options: [
        { id: 'opt1', content: { en: 'Zero', vi: 'Không' }, isCorrect: true },
        { id: 'opt2', content: { en: 'One', vi: 'Một' }, isCorrect: false },
        { id: 'opt3', content: { en: 'Ten', vi: 'Mười' }, isCorrect: false },
        { id: 'opt4', content: { en: 'Twenty', vi: 'Hai mươi' }, isCorrect: false }
      ],
      correctAnswerId: 'opt1',
      explanation: {
        en: 'ZERO is the smallest number!',
        vi: 'KHÔNG là số nhỏ nhất!'
      }
    },
    {
      id: 'g1-m1-final-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: 'Count all the animals',
        vi: 'Đếm tất cả các con vật'
      },
      image: '🐻🐻🐻🐻🐻🐻🐻🐻🐻🐻🐻🐻🐻🐻🐻🐻🐻🐻',
      difficulty: DifficultyLevel.HARD,
      xpReward: 25,
      correctAnswer: 18,
      unit: { en: 'animals', vi: 'con vật' },
      explanation: {
        en: 'There are EIGHTEEN animals!',
        vi: 'Có MƯỜI TÁM con vật!'
      }
    },
    {
      id: 'g1-m1-final-ex3',
      type: ExerciseType.SORTING,
      question: {
        en: 'Put ALL these numbers in order',
        vi: 'Sắp xếp TẤT CẢ các số này theo thứ tự'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 30,
      items: [
        { id: 'item15', content: '15' },
        { id: 'item3', content: '3' },
        { id: 'item20', content: '20' },
        { id: 'item7', content: '7' },
        { id: 'item0', content: '0' },
        { id: 'item11', content: '11' }
      ],
      correctOrder: ['item0', 'item3', 'item7', 'item11', 'item15', 'item20'],
      sortCriteria: {
        en: 'Smallest to Largest',
        vi: 'Từ nhỏ đến lớn'
      },
      explanation: {
        en: 'Amazing! 0, 3, 7, 11, 15, 20!',
        vi: 'Tuyệt vời! 0, 3, 7, 11, 15, 20!'
      }
    },
    {
      id: 'g1-m1-final-ex4',
      type: ExerciseType.MATCHING,
      question: {
        en: 'Match ALL the numbers with words',
        vi: 'Ghép TẤT CẢ số với chữ'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 30,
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
        en: 'Perfect! You mastered all numbers!',
        vi: 'Hoàn hảo! Bạn đã thành thạo tất cả các số!'
      }
    },
    {
      id: 'g1-m1-final-ex5',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: 'Is this correct?',
        vi: 'Điều này có đúng không?'
      },
      statement: {
        en: 'NINETEEN comes before TWENTY',
        vi: 'NINETEEN đứng trước TWENTY'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 20,
      correctAnswer: true,
      explanation: {
        en: 'Yes! 19 comes before 20!',
        vi: 'Đúng! 19 đứng trước 20!'
      }
    },
    {
      id: 'g1-m1-final-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: 'What number is between 11 and 13?',
        vi: 'Số nào nằm giữa 11 và 13?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 20,
      options: [
        { id: 'opt1', content: { en: 'Ten', vi: 'Mười' }, isCorrect: false },
        { id: 'opt2', content: { en: 'Twelve', vi: 'Mười hai' }, isCorrect: true },
        { id: 'opt3', content: { en: 'Fourteen', vi: 'Mười bốn' }, isCorrect: false },
        { id: 'opt4', content: { en: 'Eleven', vi: 'Mười một' }, isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: 'TWELVE (12) is between 11 and 13!',
        vi: 'MƯỜI HAI (12) nằm giữa 11 và 13!'
      }
    },
    {
      id: 'g1-m1-final-ex7',
      type: ExerciseType.DRAG_DROP,
      question: {
        en: 'Match the groups with correct numbers',
        vi: 'Ghép các nhóm với số đúng'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 25,
      draggableItems: [
        { id: 'num8', content: '8' },
        { id: 'num14', content: '14' },
        { id: 'num20', content: '20' }
      ],
      dropZones: [
        {
          id: 'zone1',
          label: { en: '🎈🎈🎈🎈🎈🎈🎈🎈', vi: '🎈🎈🎈🎈🎈🎈🎈🎈' },
          correctItemIds: ['num8']
        },
        {
          id: 'zone2',
          label: { en: '⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐', vi: '⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐' },
          correctItemIds: ['num14']
        },
        {
          id: 'zone3',
          label: { en: '🌟🌟🌟🌟🌟🌟🌟🌟🌟🌟🌟🌟🌟🌟🌟🌟🌟🌟🌟🌟', vi: '🌟🌟🌟🌟🌟🌟🌟🌟🌟🌟🌟🌟🌟🌟🌟🌟🌟🌟🌟🌟' },
          correctItemIds: ['num20']
        }
      ],
      explanation: {
        en: 'Excellent counting!',
        vi: 'Đếm xuất sắc!'
      }
    },
    {
      id: 'g1-m1-final-ex8',
      type: ExerciseType.SORTING,
      question: {
        en: 'Count backwards from 10 to 0',
        vi: 'Đếm ngược từ 10 về 0'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 30,
      items: [
        { id: 'item0', content: '0' },
        { id: 'item3', content: '3' },
        { id: 'item6', content: '6' },
        { id: 'item10', content: '10' }
      ],
      correctOrder: ['item10', 'item6', 'item3', 'item0'],
      sortCriteria: {
        en: 'Largest to Smallest (Countdown)',
        vi: 'Từ lớn đến nhỏ (Đếm ngược)'
      },
      explanation: {
        en: 'Perfect countdown! 10, 6, 3, 0!',
        vi: 'Đếm ngược hoàn hảo! 10, 6, 3, 0!'
      }
    }
  ],
  summary: {
    title: {
      en: 'YOU ARE A NUMBER MASTER! 🏆👑',
      vi: 'BẠN LÀ BẬC THẦY VỀ SỐ! 🏆👑'
    },
    keyPoints: [
      {
        en: 'You completed the Number Forest!',
        vi: 'Bạn đã hoàn thành Khu Rừng Số Đếm!'
      },
      {
        en: 'You can count from 0 to 20 in English',
        vi: 'Bạn có thể đếm từ 0 đến 20 bằng tiếng Anh'
      },
      {
        en: 'You can count forwards and backwards',
        vi: 'Bạn có thể đếm xuôi và ngược'
      },
      {
        en: 'You know all number words in English',
        vi: 'Bạn biết tất cả các chữ số bằng tiếng Anh'
      }
    ],
    vocabularyReview: [
      {
        word: 'NUMBERS 0-20',
        translation: 'Các số 0-20',
        example: { en: 'I can count to TWENTY!', vi: 'Tôi có thể đếm đến HAI MƯƠI!' }
      }
    ]
  }
};
