import { LessonContent, ExerciseType, DifficultyLevel } from '../../types/exercise';

/**
 * GRADE 4 - MODULE 3: FRACTIONS & DECIMALS
 * Learning Objectives:
 * - Understand equivalent fractions
 * - Add fractions with same denominators
 * - Introduction to decimals
 * 
 * NOTE: Grade 4 uses PRIMARILY ENGLISH (85% English, 15% Vietnamese)
 */

// LESSON 1: Equivalent Fractions
export const G4_M3_L1: LessonContent = {
  lessonId: 'g4-m3-l1',
  introduction: {
    title: {
      en: '🍕 Equivalent Fractions - Same Amount, Different Look!',
      vi: '🍕 Phân Số Bằng Nhau - Cùng Lượng, Khác Hình!'
    },
    content: {
      en: '🦉 Today we learn EQUIVALENT FRACTIONS! These are different fractions that represent the SAME amount. Example: 1/2 = 2/4 = 3/6 = 4/8 (all equal to one half). Multiply or divide both numerator and denominator by the same number to find equivalent fractions!',
      vi: '🦉 Hôm nay học PHÂN SỐ BẰNG NHAU! Đây là các phân số khác nhau nhưng biểu thị CÙNG lượng.'
    }
  },
  exercises: [
    {
      id: 'g4-m3-l1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🍕 Which fraction is equivalent to 1/2?',
        vi: '🍕 Phân số nào bằng 1/2?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: '2/3', isCorrect: false },
        { id: 'opt2', content: '3/6', isCorrect: true },
        { id: 'opt3', content: '2/5', isCorrect: false },
        { id: 'opt4', content: '1/3', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '✅ Correct! 1/2 = 3/6 (multiply both numerator and denominator by 3)!',
        vi: '✅ Đúng! 1/2 = 3/6 (nhân cả tử và mẫu với 3)!'
      }
    },
    {
      id: 'g4-m3-l1-ex2',
      type: ExerciseType.MATCHING,
      question: {
        en: '🎯 Match equivalent fractions!',
        vi: '🎯 Ghép các phân số bằng nhau!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      leftItems: [
        { id: 'frac1', content: '1/3' },
        { id: 'frac2', content: '2/4' },
        { id: 'frac3', content: '3/9' },
        { id: 'frac4', content: '4/8' }
      ],
      rightItems: [
        { id: 'equiv1', content: '2/6' },
        { id: 'equiv2', content: '1/2' },
        { id: 'equiv3', content: '1/3' },
        { id: 'equiv4', content: '1/2' }
      ],
      correctPairs: [
        { leftId: 'frac1', rightId: 'equiv1' },
        { leftId: 'frac2', rightId: 'equiv2' },
        { leftId: 'frac3', rightId: 'equiv3' },
        { leftId: 'frac4', rightId: 'equiv4' }
      ],
      explanation: {
        en: '🎉 Excellent! You understand equivalent fractions!',
        vi: '🎉 Xuất sắc! Bạn hiểu phân số bằng nhau!'
      }
    },
    {
      id: 'g4-m3-l1-ex3',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '🍰 2/5 is equivalent to 4/10.\nTRUE or FALSE?',
        vi: '🍰 2/5 tương đương với 4/10.\nTRUE hay FALSE?'
      },
      statement: {
        en: '2/5 = 4/10',
        vi: '2/5 = 4/10'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: true,
      explanation: {
        en: '✅ TRUE! 2/5 = 4/10 (multiply both by 2: 2×2=4, 5×2=10)!',
        vi: '✅ ĐÚNG! 2/5 = 4/10 (nhân cả hai với 2)!'
      }
    },
    {
      id: 'g4-m3-l1-ex4',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎯 Simplify 6/12 to its simplest form.\nNumerator = ?',
        vi: '🎯 Rút gọn 6/12 về dạng đơn giản nhất.\nTử số = ?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 1,
      explanation: {
        en: '✅ Perfect! 6/12 = 1/2 (divide both by 6)!',
        vi: '✅ Hoàn hảo! 6/12 = 1/2 (chia cả hai cho 6)!'
      }
    },
    {
      id: 'g4-m3-l1-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🍕 Which fraction is NOT equivalent to 2/3?',
        vi: '🍕 Phân số nào KHÔNG bằng 2/3?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: '4/6', isCorrect: false },
        { id: 'opt2', content: '6/9', isCorrect: false },
        { id: 'opt3', content: '8/10', isCorrect: true },
        { id: 'opt4', content: '8/12', isCorrect: false }
      ],
      correctAnswerId: 'opt3',
      explanation: {
        en: '✅ Correct! 8/10 = 4/5, not 2/3. The others are all equivalent to 2/3!',
        vi: '✅ Đúng! 8/10 = 4/5, không phải 2/3!'
      }
    },
    {
      id: 'g4-m3-l1-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎯 Find the missing number:\n3/4 = ?/8\nNumerator = ?',
        vi: '🎯 Tìm số còn thiếu:\n3/4 = ?/8\nTử số = ?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 6,
      explanation: {
        en: '✅ Perfect! 3/4 = 6/8 (multiply both by 2: 3×2=6, 4×2=8)!',
        vi: '✅ Hoàn hảo! 3/4 = 6/8 (nhân cả hai với 2)!'
      }
    },
    {
      id: 'g4-m3-l1-ex7',
      type: ExerciseType.SORTING,
      question: {
        en: '📊 Put these fractions in order from SMALLEST to LARGEST!',
        vi: '📊 Sắp xếp các phân số từ NHỎ đến LỚN!'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      items: [
        { id: 'f1', content: '1/4' },
        { id: 'f2', content: '1/2' },
        { id: 'f3', content: '3/4' },
        { id: 'f4', content: '1/8' }
      ],
      correctOrder: ['f4', 'f1', 'f2', 'f3'],
      sortCriteria: {
        en: 'Smallest to Largest',
        vi: 'Từ nhỏ đến lớn'
      },
      explanation: {
        en: '🎉 Perfect! 1/8, 1/4, 1/2, 3/4!',
        vi: '🎉 Hoàn hảo! 1/8, 1/4, 1/2, 3/4!'
      }
    },
    {
      id: 'g4-m3-l1-ex8',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎯 Challenge! Simplify 12/16.\nNumerator = ?',
        vi: '🎯 Thử thách! Rút gọn 12/16.\nTử số = ?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 3,
      explanation: {
        en: '🎉 Amazing! 12/16 = 3/4 (divide both by 4)!',
        vi: '🎉 Tuyệt vời! 12/16 = 3/4 (chia cả hai cho 4)!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 You mastered equivalent fractions!',
      vi: '🎉 Bạn đã thành thạo phân số bằng nhau!'
    },
    keyPoints: [
      {
        en: '✅ Equivalent fractions = same amount, different look',
        vi: '✅ Phân số bằng nhau = cùng lượng, khác hình'
      },
      {
        en: '✅ Multiply or divide both numerator and denominator by same number',
        vi: '✅ Nhân hoặc chia cả tử và mẫu với cùng số'
      },
      {
        en: '✅ Simplify by dividing by greatest common factor',
        vi: '✅ Rút gọn bằng cách chia cho ước chung lớn nhất'
      }
    ],
    vocabularyReview: [
      {
        word: 'EQUIVALENT',
        translation: 'Tương đương',
        example: { 
          en: '🍕 "1/2 is equivalent to 2/4"', 
          vi: '🍕 "1/2 tương đương với 2/4"' 
        }
      },
      {
        word: 'NUMERATOR',
        translation: 'Tử số',
        example: { 
          en: '🔢 "In 3/4, the numerator is 3"', 
          vi: '🔢 "Trong 3/4, tử số là 3"' 
        }
      },
      {
        word: 'DENOMINATOR',
        translation: 'Mẫu số',
        example: { 
          en: '🔢 "In 3/4, the denominator is 4"', 
          vi: '🔢 "Trong 3/4, mẫu số là 4"' 
        }
      },
      {
        word: 'SIMPLIFY',
        translation: 'Rút gọn',
        example: { 
          en: '🎯 "Simplify 6/12 to 1/2"', 
          vi: '🎯 "Rút gọn 6/12 thành 1/2"' 
        }
      }
    ]
  }
};


// LESSON 2: Adding Fractions
export const G4_M3_L2: LessonContent = {
  lessonId: 'g4-m3-l2',
  introduction: {
    title: {
      en: '➕ Adding Fractions - Same Denominator!',
      vi: '➕ Cộng Phân Số - Cùng Mẫu!'
    },
    content: {
      en: '🦉 Today we ADD FRACTIONS! When fractions have the SAME denominator, just add the numerators and keep the denominator. Example: 1/4 + 2/4 = 3/4. Easy!',
      vi: '🦉 Hôm nay CỘNG PHÂN SỐ! Khi phân số CÙNG mẫu, chỉ cộng tử số và giữ mẫu.'
    }
  },
  exercises: [
    {
      id: 'g4-m3-l2-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '➕ Add: 1/5 + 2/5 = ?',
        vi: '➕ Cộng: 1/5 + 2/5 = ?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: '3/10', isCorrect: false },
        { id: 'opt2', content: '3/5', isCorrect: true },
        { id: 'opt3', content: '2/5', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '✅ Correct! 1/5 + 2/5 = 3/5 (add numerators: 1+2=3, keep denominator 5)!',
        vi: '✅ Đúng! 1/5 + 2/5 = 3/5 (cộng tử: 1+2=3, giữ mẫu 5)!'
      }
    },
    {
      id: 'g4-m3-l2-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '➕ Add: 2/8 + 3/8 = ?/8\nNumerator = ?',
        vi: '➕ Cộng: 2/8 + 3/8 = ?/8\nTử số = ?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 5,
      explanation: {
        en: '✅ Perfect! 2/8 + 3/8 = 5/8!',
        vi: '✅ Hoàn hảo! 2/8 + 3/8 = 5/8!'
      }
    },
    {
      id: 'g4-m3-l2-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '➕ Add: 1/4 + 1/4 = ?',
        vi: '➕ Cộng: 1/4 + 1/4 = ?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: '2/4 or 1/2', isCorrect: true },
        { id: 'opt2', content: '2/8', isCorrect: false },
        { id: 'opt3', content: '1/4', isCorrect: false }
      ],
      correctAnswerId: 'opt1',
      explanation: {
        en: '✅ Correct! 1/4 + 1/4 = 2/4 = 1/2!',
        vi: '✅ Đúng! 1/4 + 1/4 = 2/4 = 1/2!'
      }
    },
    {
      id: 'g4-m3-l2-ex4',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '➕ When adding fractions with same denominator, you add both numerators AND denominators.\nTRUE or FALSE?',
        vi: '➕ Khi cộng phân số cùng mẫu, bạn cộng cả tử VÀ mẫu.\nTRUE hay FALSE?'
      },
      statement: {
        en: 'Add both numerators and denominators',
        vi: 'Cộng cả tử và mẫu'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: false,
      explanation: {
        en: '❌ FALSE! Only add numerators. Keep the denominator the same!',
        vi: '❌ SAI! Chỉ cộng tử số. Giữ nguyên mẫu số!'
      }
    },
    {
      id: 'g4-m3-l2-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '➕ Add: 3/10 + 4/10 = ?/10\nNumerator = ?',
        vi: '➕ Cộng: 3/10 + 4/10 = ?/10\nTử số = ?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 7,
      explanation: {
        en: '✅ Great! 3/10 + 4/10 = 7/10!',
        vi: '✅ Giỏi! 3/10 + 4/10 = 7/10!'
      }
    },
    {
      id: 'g4-m3-l2-ex6',
      type: ExerciseType.MATCHING,
      question: {
        en: '➕ Match each addition with its answer!',
        vi: '➕ Ghép mỗi phép cộng với đáp án!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      leftItems: [
        { id: 'add1', content: '1/6 + 2/6' },
        { id: 'add2', content: '2/7 + 3/7' },
        { id: 'add3', content: '3/8 + 4/8' },
        { id: 'add4', content: '1/9 + 5/9' }
      ],
      rightItems: [
        { id: 'ans1', content: '3/6 or 1/2' },
        { id: 'ans2', content: '5/7' },
        { id: 'ans3', content: '7/8' },
        { id: 'ans4', content: '6/9 or 2/3' }
      ],
      correctPairs: [
        { leftId: 'add1', rightId: 'ans1' },
        { leftId: 'add2', rightId: 'ans2' },
        { leftId: 'add3', rightId: 'ans3' },
        { leftId: 'add4', rightId: 'ans4' }
      ],
      explanation: {
        en: '🎉 Excellent! You can add fractions!',
        vi: '🎉 Xuất sắc! Bạn có thể cộng phân số!'
      }
    },
    {
      id: 'g4-m3-l2-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '➕ Add and simplify: 2/6 + 1/6 = ?\nSimplified numerator = ?',
        vi: '➕ Cộng và rút gọn: 2/6 + 1/6 = ?\nTử số rút gọn = ?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 1,
      explanation: {
        en: '✅ Perfect! 2/6 + 1/6 = 3/6 = 1/2!',
        vi: '✅ Hoàn hảo! 2/6 + 1/6 = 3/6 = 1/2!'
      }
    },
    {
      id: 'g4-m3-l2-ex8',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎯 Challenge! 5/12 + 4/12 = ?/12\nNumerator = ?',
        vi: '🎯 Thử thách! 5/12 + 4/12 = ?/12\nTử số = ?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 9,
      explanation: {
        en: '🎉 Amazing! 5/12 + 4/12 = 9/12 = 3/4!',
        vi: '🎉 Tuyệt vời! 5/12 + 4/12 = 9/12 = 3/4!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 You can add fractions!',
      vi: '🎉 Bạn có thể cộng phân số!'
    },
    keyPoints: [
      {
        en: '✅ Same denominator: add numerators, keep denominator',
        vi: '✅ Cùng mẫu: cộng tử, giữ mẫu'
      },
      {
        en: '✅ Simplify the answer if possible',
        vi: '✅ Rút gọn đáp án nếu có thể'
      }
    ],
    vocabularyReview: [
      {
        word: 'ADD',
        translation: 'Cộng',
        example: { 
          en: '➕ "Add the numerators"', 
          vi: '➕ "Cộng các tử số"' 
        }
      },
      {
        word: 'COMMON DENOMINATOR',
        translation: 'Mẫu chung',
        example: { 
          en: '🔢 "Fractions with common denominator"', 
          vi: '🔢 "Phân số có mẫu chung"' 
        }
      }
    ]
  }
};


// LESSON 3: Introduction to Decimals
export const G4_M3_L3: LessonContent = {
  lessonId: 'g4-m3-l3',
  introduction: {
    title: {
      en: '🔢 Decimals - Another Way to Write Fractions!',
      vi: '🔢 Số Thập Phân - Cách Khác Viết Phân Số!'
    },
    content: {
      en: '🦉 Today we learn DECIMALS! Decimals are another way to write fractions. The decimal point separates whole numbers from parts. Example: 0.5 = 5/10 = 1/2. Let\'s explore decimals!',
      vi: '🦉 Hôm nay học SỐ THẬP PHÂN! Số thập phân là cách khác để viết phân số. Dấu thập phân ngăn cách số nguyên và phần lẻ.'
    }
  },
  exercises: [
    {
      id: 'g4-m3-l3-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🔢 What fraction is equal to 0.5?',
        vi: '🔢 Phân số nào bằng 0.5?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: '1/5', isCorrect: false },
        { id: 'opt2', content: '5/10 or 1/2', isCorrect: true },
        { id: 'opt3', content: '1/10', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '✅ Correct! 0.5 = 5/10 = 1/2 (five tenths = one half)!',
        vi: '✅ Đúng! 0.5 = 5/10 = 1/2!'
      }
    },
    {
      id: 'g4-m3-l3-ex2',
      type: ExerciseType.MATCHING,
      question: {
        en: '🔢 Match decimals with fractions!',
        vi: '🔢 Ghép số thập phân với phân số!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      leftItems: [
        { id: 'dec1', content: '0.1' },
        { id: 'dec2', content: '0.25' },
        { id: 'dec3', content: '0.5' },
        { id: 'dec4', content: '0.75' }
      ],
      rightItems: [
        { id: 'frac1', content: '1/10' },
        { id: 'frac2', content: '1/4' },
        { id: 'frac3', content: '1/2' },
        { id: 'frac4', content: '3/4' }
      ],
      correctPairs: [
        { leftId: 'dec1', rightId: 'frac1' },
        { leftId: 'dec2', rightId: 'frac2' },
        { leftId: 'dec3', rightId: 'frac3' },
        { leftId: 'dec4', rightId: 'frac4' }
      ],
      explanation: {
        en: '🎉 Great! You understand decimals and fractions!',
        vi: '🎉 Giỏi! Bạn hiểu thập phân và phân số!'
      }
    },
    {
      id: 'g4-m3-l3-ex3',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '🔢 0.3 is greater than 0.25.\nTRUE or FALSE?',
        vi: '🔢 0.3 lớn hơn 0.25.\nTRUE hay FALSE?'
      },
      statement: {
        en: '0.3 > 0.25',
        vi: '0.3 > 0.25'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: true,
      explanation: {
        en: '✅ TRUE! 0.3 = 0.30, which is greater than 0.25!',
        vi: '✅ ĐÚNG! 0.3 = 0.30, lớn hơn 0.25!'
      }
    },
    {
      id: 'g4-m3-l3-ex4',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🔢 Which decimal represents "three tenths"?',
        vi: '🔢 Số thập phân nào biểu thị "ba phần mười"?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: '0.03', isCorrect: false },
        { id: 'opt2', content: '0.3', isCorrect: true },
        { id: 'opt3', content: '3.0', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '✅ Correct! Three tenths = 3/10 = 0.3!',
        vi: '✅ Đúng! Ba phần mười = 3/10 = 0.3!'
      }
    },
    {
      id: 'g4-m3-l3-ex5',
      type: ExerciseType.SORTING,
      question: {
        en: '📊 Put these decimals in order from SMALLEST to LARGEST!',
        vi: '📊 Sắp xếp các số thập phân từ NHỎ đến LỚN!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      items: [
        { id: 'd1', content: '0.5' },
        { id: 'd2', content: '0.25' },
        { id: 'd3', content: '0.75' },
        { id: 'd4', content: '0.1' }
      ],
      correctOrder: ['d4', 'd2', 'd1', 'd3'],
      sortCriteria: {
        en: 'Smallest to Largest',
        vi: 'Từ nhỏ đến lớn'
      },
      explanation: {
        en: '🎉 Perfect! 0.1, 0.25, 0.5, 0.75!',
        vi: '🎉 Hoàn hảo! 0.1, 0.25, 0.5, 0.75!'
      }
    },
    {
      id: 'g4-m3-l3-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🔢 What is 0.7 as a fraction?',
        vi: '🔢 0.7 viết thành phân số là gì?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: '7/100', isCorrect: false },
        { id: 'opt2', content: '7/10', isCorrect: true },
        { id: 'opt3', content: '1/7', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '✅ Correct! 0.7 = 7/10 (seven tenths)!',
        vi: '✅ Đúng! 0.7 = 7/10 (bảy phần mười)!'
      }
    },
    {
      id: 'g4-m3-l3-ex7',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '🔢 0.50 is the same as 0.5.\nTRUE or FALSE?',
        vi: '🔢 0.50 giống với 0.5.\nTRUE hay FALSE?'
      },
      statement: {
        en: '0.50 = 0.5',
        vi: '0.50 = 0.5'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: true,
      explanation: {
        en: '✅ TRUE! 0.50 = 0.5 (the zero at the end doesn\'t change the value)!',
        vi: '✅ ĐÚNG! 0.50 = 0.5 (số 0 ở cuối không thay đổi giá trị)!'
      }
    },
    {
      id: 'g4-m3-l3-ex8',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🎯 Challenge! Which is LARGEST?\n0.6, 0.06, or 0.60?',
        vi: '🎯 Thử thách! Số nào LỚN NHẤT?\n0.6, 0.06, hay 0.60?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'opt1', content: '0.6', isCorrect: true },
        { id: 'opt2', content: '0.06', isCorrect: false },
        { id: 'opt3', content: '0.60', isCorrect: false },
        { id: 'opt4', content: '0.6 and 0.60 are equal (largest)', isCorrect: true }
      ],
      correctAnswerId: 'opt4',
      explanation: {
        en: '🎉 Amazing! 0.6 = 0.60 (both are 6 tenths), and both are larger than 0.06 (6 hundredths)!',
        vi: '🎉 Tuyệt vời! 0.6 = 0.60 (đều là 6 phần mười), và cả hai lớn hơn 0.06!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 You understand decimals!',
      vi: '🎉 Bạn hiểu số thập phân!'
    },
    keyPoints: [
      {
        en: '✅ Decimals are another way to write fractions',
        vi: '✅ Số thập phân là cách khác viết phân số'
      },
      {
        en: '✅ 0.1 = 1/10 (one tenth), 0.5 = 5/10 = 1/2',
        vi: '✅ 0.1 = 1/10, 0.5 = 5/10 = 1/2'
      },
      {
        en: '✅ Compare decimals by place value',
        vi: '✅ So sánh số thập phân theo giá trị hàng'
      }
    ],
    vocabularyReview: [
      {
        word: 'DECIMAL',
        translation: 'Số thập phân',
        example: { 
          en: '🔢 "0.5 is a decimal"', 
          vi: '🔢 "0.5 là số thập phân"' 
        }
      },
      {
        word: 'DECIMAL POINT',
        translation: 'Dấu thập phân',
        example: { 
          en: '🔢 "The decimal point separates whole and parts"', 
          vi: '🔢 "Dấu thập phân ngăn cách phần nguyên và phần lẻ"' 
        }
      },
      {
        word: 'TENTH',
        translation: 'Phần mười',
        example: { 
          en: '🔢 "0.3 = three tenths"', 
          vi: '🔢 "0.3 = ba phần mười"' 
        }
      },
      {
        word: 'HUNDREDTH',
        translation: 'Phần trăm',
        example: { 
          en: '🔢 "0.25 = twenty-five hundredths"', 
          vi: '🔢 "0.25 = hai mươi lăm phần trăm"' 
        }
      }
    ]
  }
};
