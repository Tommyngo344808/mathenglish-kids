import { LessonContent, ExerciseType, DifficultyLevel } from '../../types/exercise';

/**
 * GRADE 3 - MODULE 3: FRACTIONS
 * Learning Objectives:
 * - Understand fractions as parts of a whole
 * - Learn halves, thirds, quarters, fifths
 * - Compare simple fractions
 * 
 * NOTE: Grade 3 uses MORE ENGLISH, less Vietnamese
 */

// LESSON 1: Halves and Quarters
export const G3_M3_L1: LessonContent = {
  lessonId: 'g3-m3-l1',
  introduction: {
    title: {
      en: '🍕 Fractions - Halves and Quarters!',
      vi: '🍕 Phân Số - Một Nửa và Một Phần Tư!'
    },
    content: {
      en: '🦉 Welcome to FRACTIONS! A fraction is PART of a WHOLE. Cut a pizza in 2 equal parts = HALVES (1/2). Cut it in 4 equal parts = QUARTERS (1/4). The top number shows how many parts we have. The bottom shows total parts!',
      vi: '🦉 Chào mừng đến PHÂN SỐ! Phân số là MỘT PHẦN của TOÀN BỘ. Cắt pizza thành 2 phần bằng nhau = MỘT NỬA (1/2). Cắt thành 4 phần = MỘT PHẦN TƯ (1/4). Số trên cho biết có bao nhiêu phần. Số dưới cho biết tổng số phần!'
    }
  },
  exercises: [
    {
      id: 'g3-m3-l1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🍕 A pizza is cut into 2 equal parts.\nYou eat 1 part.\nWhat fraction did you eat?',
        vi: '🍕 Pizza cắt thành 2 phần bằng nhau.\nBạn ăn 1 phần.\nBạn ăn phân số nào?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: '1/2 (one half)', isCorrect: true },
        { id: 'opt2', content: '1/4 (one quarter)', isCorrect: false },
        { id: 'opt3', content: '2/2 (two halves)', isCorrect: false }
      ],
      correctAnswerId: 'opt1',
      explanation: {
        en: '✅ Correct! 1/2 (one half). Say: "One half" or "One out of two"!',
        vi: '✅ Đúng! 1/2 (một nửa). Nói: "One half" hoặc "One out of two"!'
      }
    },
    {
      id: 'g3-m3-l1-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🍰 A cake is cut into 4 equal parts.\nYou eat 1 part.\nWhat fraction did you eat?',
        vi: '🍰 Bánh cắt thành 4 phần bằng nhau.\nBạn ăn 1 phần.\nBạn ăn phân số nào?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: '1/2', isCorrect: false },
        { id: 'opt2', content: '1/4 (one quarter)', isCorrect: true },
        { id: 'opt3', content: '1/3', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '✅ Perfect! 1/4 (one quarter). Say: "One quarter" or "One fourth"!',
        vi: '✅ Hoàn hảo! 1/4 (một phần tư). Nói: "One quarter" hoặc "One fourth"!'
      }
    },
    {
      id: 'g3-m3-l1-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🍫 A chocolate bar has 4 pieces.\nYou eat 3 pieces.\nWhat fraction did you eat?',
        vi: '🍫 Thanh sô cô la có 4 miếng.\nBạn ăn 3 miếng.\nBạn ăn phân số nào?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: '1/4', isCorrect: false },
        { id: 'opt2', content: '3/4 (three quarters)', isCorrect: true },
        { id: 'opt3', content: '4/3', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '✅ Correct! 3/4 (three quarters). You ate 3 out of 4 pieces!',
        vi: '✅ Đúng! 3/4 (ba phần tư). Bạn ăn 3 trong 4 miếng!'
      }
    },
    {
      id: 'g3-m3-l1-ex4',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '🤔 Is 1/2 bigger than 1/4?',
        vi: '🤔 1/2 có lớn hơn 1/4 không?'
      },
      statement: {
        en: '1/2 > 1/4',
        vi: '1/2 > 1/4'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: true,
      explanation: {
        en: '✅ TRUE! 1/2 is bigger than 1/4. Half is bigger than a quarter!',
        vi: '✅ ĐÚNG! 1/2 lớn hơn 1/4. Một nửa lớn hơn một phần tư!'
      }
    },
    {
      id: 'g3-m3-l1-ex5',
      type: ExerciseType.MATCHING,
      question: {
        en: '🍕 Match each fraction with its name!',
        vi: '🍕 Ghép mỗi phân số với tên của nó!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      leftItems: [
        { id: 'frac1', content: '1/2' },
        { id: 'frac2', content: '1/4' },
        { id: 'frac3', content: '3/4' },
        { id: 'frac4', content: '2/4' }
      ],
      rightItems: [
        { id: 'name1', content: 'One half' },
        { id: 'name2', content: 'One quarter' },
        { id: 'name3', content: 'Three quarters' },
        { id: 'name4', content: 'Two quarters' }
      ],
      correctPairs: [
        { leftId: 'frac1', rightId: 'name1' },
        { leftId: 'frac2', rightId: 'name2' },
        { leftId: 'frac3', rightId: 'name3' },
        { leftId: 'frac4', rightId: 'name4' }
      ],
      explanation: {
        en: '🎉 Excellent! You know fraction names!',
        vi: '🎉 Xuất sắc! Bạn biết tên phân số!'
      }
    },
    {
      id: 'g3-m3-l1-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🍰 A cake is cut into 4 equal parts.\nYou eat 2 parts.\nWrite the fraction: ?/4',
        vi: '🍰 Bánh cắt thành 4 phần bằng nhau.\nBạn ăn 2 phần.\nViết phân số: ?/4'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 2,
      explanation: {
        en: '✅ Perfect! 2/4 (two quarters). You ate 2 out of 4 pieces!',
        vi: '✅ Hoàn hảo! 2/4 (hai phần tư). Bạn ăn 2 trong 4 miếng!'
      }
    },
    {
      id: 'g3-m3-l1-ex7',
      type: ExerciseType.SORTING,
      question: {
        en: '📊 Put these fractions in order from SMALLEST to BIGGEST!',
        vi: '📊 Sắp xếp các phân số từ NHỎ đến LỚN!'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      items: [
        { id: 'f1', content: '1/4' },
        { id: 'f2', content: '3/4' },
        { id: 'f3', content: '1/2' },
        { id: 'f4', content: '2/4' }
      ],
      correctOrder: ['f1', 'f4', 'f3', 'f2'],
      sortCriteria: {
        en: 'Smallest to Biggest',
        vi: 'Từ nhỏ đến lớn'
      },
      explanation: {
        en: '🎉 Perfect! 1/4, 2/4 (=1/2), 1/2, 3/4!',
        vi: '🎉 Hoàn hảo! 1/4, 2/4 (=1/2), 1/2, 3/4!'
      }
    },
    {
      id: 'g3-m3-l1-ex8',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '🤔 Is 2/4 the same as 1/2? TRUE or FALSE?',
        vi: '🤔 2/4 có bằng 1/2 không? TRUE hay FALSE?'
      },
      statement: {
        en: '2/4 = 1/2',
        vi: '2/4 = 1/2'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: true,
      explanation: {
        en: '✅ TRUE! 2/4 = 1/2. Two quarters equals one half!',
        vi: '✅ ĐÚNG! 2/4 = 1/2. Hai phần tư bằng một nửa!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 You understand fractions!',
      vi: '🎉 Bạn hiểu phân số!'
    },
    keyPoints: [
      {
        en: '✅ Fraction = part of a whole',
        vi: '✅ Phân số = một phần của toàn bộ'
      },
      {
        en: '✅ 1/2 = one half (2 equal parts)',
        vi: '✅ 1/2 = một nửa (2 phần bằng nhau)'
      },
      {
        en: '✅ 1/4 = one quarter (4 equal parts)',
        vi: '✅ 1/4 = một phần tư (4 phần bằng nhau)'
      },
      {
        en: '✅ Top number = parts we have, Bottom = total parts',
        vi: '✅ Số trên = phần có, Số dưới = tổng số phần'
      }
    ],
    vocabularyReview: [
      {
        word: 'FRACTION',
        translation: 'Phân số',
        example: { 
          en: '🍕 "1/2 is a fraction"', 
          vi: '🍕 "1/2 là phân số"' 
        }
      },
      {
        word: 'HALF (1/2)',
        translation: 'Một nửa',
        example: { 
          en: '➗ "One half of the pizza"', 
          vi: '➗ "Một nửa chiếc pizza"' 
        }
      },
      {
        word: 'QUARTER (1/4)',
        translation: 'Một phần tư',
        example: { 
          en: '➗ "One quarter of the cake"', 
          vi: '➗ "Một phần tư chiếc bánh"' 
        }
      }
    ]
  }
};

// LESSON 2: Thirds and Fifths
export const G3_M3_L2: LessonContent = {
  lessonId: 'g3-m3-l2',
  introduction: {
    title: {
      en: '🍰 Thirds and Fifths!',
      vi: '🍰 Một Phần Ba và Một Phần Năm!'
    },
    content: {
      en: '🦉 Let\'s learn more fractions! Cut something into 3 equal parts = THIRDS (1/3). Cut into 5 equal parts = FIFTHS (1/5). Remember: The bigger the bottom number, the smaller each piece!',
      vi: '🦉 Học thêm phân số! Cắt thành 3 phần bằng nhau = MỘT PHẦN BA (1/3). Cắt thành 5 phần = MỘT PHẦN NĂM (1/5). Nhớ: Số dưới càng lớn, mỗi phần càng nhỏ!'
    }
  },
  exercises: [
    {
      id: 'g3-m3-l2-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🍕 A pizza is cut into 3 equal parts.\nYou eat 1 part.\nWhat fraction?',
        vi: '🍕 Pizza cắt thành 3 phần bằng nhau.\nBạn ăn 1 phần.\nPhân số nào?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: '1/2', isCorrect: false },
        { id: 'opt2', content: '1/3 (one third)', isCorrect: true },
        { id: 'opt3', content: '1/4', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '✅ Correct! 1/3 (one third). Say: "One third"!',
        vi: '✅ Đúng! 1/3 (một phần ba). Nói: "One third"!'
      }
    },
    {
      id: 'g3-m3-l2-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🍫 A chocolate bar has 5 pieces.\nYou eat 2 pieces.\nWrite the fraction: ?/5',
        vi: '🍫 Thanh sô cô la có 5 miếng.\nBạn ăn 2 miếng.\nViết phân số: ?/5'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 2,
      explanation: {
        en: '✅ Perfect! 2/5 (two fifths). You ate 2 out of 5 pieces!',
        vi: '✅ Hoàn hảo! 2/5 (hai phần năm). Bạn ăn 2 trong 5 miếng!'
      }
    },
    {
      id: 'g3-m3-l2-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🤔 Which is BIGGER?\n1/3 or 1/5?',
        vi: '🤔 Cái nào LỚN HƠN?\n1/3 hay 1/5?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: '1/3 is bigger', isCorrect: true },
        { id: 'opt2', content: '1/5 is bigger', isCorrect: false },
        { id: 'opt3', content: 'Same size', isCorrect: false }
      ],
      correctAnswerId: 'opt1',
      explanation: {
        en: '✅ Correct! 1/3 > 1/5. Bigger bottom number = smaller pieces!',
        vi: '✅ Đúng! 1/3 > 1/5. Số dưới lớn hơn = phần nhỏ hơn!'
      }
    },
    {
      id: 'g3-m3-l2-ex4',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🍕 A pizza is cut into 5 equal parts.\nYou eat 3 parts.\nWrite the fraction: ?/5',
        vi: '🍕 Pizza cắt thành 5 phần bằng nhau.\nBạn ăn 3 phần.\nViết phân số: ?/5'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 3,
      explanation: {
        en: '✅ Perfect! 3/5 (three fifths). You ate 3 out of 5 pieces!',
        vi: '✅ Hoàn hảo! 3/5 (ba phần năm). Bạn ăn 3 trong 5 miếng!'
      }
    },
    {
      id: 'g3-m3-l2-ex5',
      type: ExerciseType.MATCHING,
      question: {
        en: '🎯 Match each fraction with its name!',
        vi: '🎯 Ghép mỗi phân số với tên của nó!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      leftItems: [
        { id: 'frac1', content: '1/3' },
        { id: 'frac2', content: '2/3' },
        { id: 'frac3', content: '1/5' },
        { id: 'frac4', content: '4/5' }
      ],
      rightItems: [
        { id: 'name1', content: 'One third' },
        { id: 'name2', content: 'Two thirds' },
        { id: 'name3', content: 'One fifth' },
        { id: 'name4', content: 'Four fifths' }
      ],
      correctPairs: [
        { leftId: 'frac1', rightId: 'name1' },
        { leftId: 'frac2', rightId: 'name2' },
        { leftId: 'frac3', rightId: 'name3' },
        { leftId: 'frac4', rightId: 'name4' }
      ],
      explanation: {
        en: '🎉 Excellent! You know thirds and fifths!',
        vi: '🎉 Xuất sắc! Bạn biết phần ba và phần năm!'
      }
    },
    {
      id: 'g3-m3-l2-ex6',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '🤔 Is 1/2 bigger than 1/3? TRUE or FALSE?',
        vi: '🤔 1/2 có lớn hơn 1/3 không? TRUE hay FALSE?'
      },
      statement: {
        en: '1/2 > 1/3',
        vi: '1/2 > 1/3'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: true,
      explanation: {
        en: '✅ TRUE! 1/2 > 1/3. Smaller bottom number = bigger pieces!',
        vi: '✅ ĐÚNG! 1/2 > 1/3. Số dưới nhỏ hơn = phần lớn hơn!'
      }
    },
    {
      id: 'g3-m3-l2-ex7',
      type: ExerciseType.SORTING,
      question: {
        en: '📊 Put these fractions in order from SMALLEST to BIGGEST!',
        vi: '📊 Sắp xếp các phân số từ NHỎ đến LỚN!'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      items: [
        { id: 'f1', content: '1/2' },
        { id: 'f2', content: '1/5' },
        { id: 'f3', content: '1/3' },
        { id: 'f4', content: '1/4' }
      ],
      correctOrder: ['f2', 'f4', 'f3', 'f1'],
      sortCriteria: {
        en: 'Smallest to Biggest',
        vi: 'Từ nhỏ đến lớn'
      },
      explanation: {
        en: '🎉 Perfect! 1/5, 1/4, 1/3, 1/2!',
        vi: '🎉 Hoàn hảo! 1/5, 1/4, 1/3, 1/2!'
      }
    },
    {
      id: 'g3-m3-l2-ex8',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎯 Challenge! A chocolate bar has 3 pieces.\nYou eat 2 pieces.\nWrite the fraction: ?/3',
        vi: '🎯 Thử thách! Thanh sô cô la có 3 miếng.\nBạn ăn 2 miếng.\nViết phân số: ?/3'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 2,
      explanation: {
        en: '🎉 Amazing! 2/3 (two thirds). You ate 2 out of 3 pieces!',
        vi: '🎉 Tuyệt vời! 2/3 (hai phần ba). Bạn ăn 2 trong 3 miếng!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 You know thirds and fifths!',
      vi: '🎉 Bạn biết phần ba và phần năm!'
    },
    keyPoints: [
      {
        en: '✅ 1/3 = one third (3 equal parts)',
        vi: '✅ 1/3 = một phần ba (3 phần bằng nhau)'
      },
      {
        en: '✅ 1/5 = one fifth (5 equal parts)',
        vi: '✅ 1/5 = một phần năm (5 phần bằng nhau)'
      },
      {
        en: '✅ Bigger bottom number = smaller pieces',
        vi: '✅ Số dưới lớn hơn = phần nhỏ hơn'
      }
    ],
    vocabularyReview: [
      {
        word: 'THIRD (1/3)',
        translation: 'Một phần ba',
        example: { 
          en: '🍕 "One third of the pizza"', 
          vi: '🍕 "Một phần ba chiếc pizza"' 
        }
      },
      {
        word: 'FIFTH (1/5)',
        translation: 'Một phần năm',
        example: { 
          en: '🍫 "One fifth of the chocolate"', 
          vi: '🍫 "Một phần năm thanh sô cô la"' 
        }
      }
    ]
  }
};
