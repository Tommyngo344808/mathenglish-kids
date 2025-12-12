import { LessonContent, ExerciseType, DifficultyLevel } from '../../types/exercise';

/**
 * GRADE 2 - MODULE 5: TIME & MONEY
 * Learning Objectives:
 * - Tell time to the hour and half hour
 * - Count money (coins and bills)
 * - Solve simple money problems
 */

// LESSON 1: Telling Time
export const G2_M5_L1: LessonContent = {
  lessonId: 'g2-m5-l1',
  introduction: {
    title: {
      en: '🕐 Telling Time - Reading the Clock!',
      vi: '🕐 Xem Giờ - Đọc Đồng Hồ!'
    },
    content: {
      en: '🦉 Today we learn to TELL TIME! A clock has 2 hands: SHORT hand shows HOURS, LONG hand shows MINUTES. When the long hand points to 12, it\'s "o\'clock". When it points to 6, it\'s "half past". Let\'s practice!',
      vi: '🦉 Hôm nay học XEM GIỜ! Đồng hồ có 2 kim: Kim NGẮN chỉ GIỜ, kim DÀI chỉ PHÚT. Khi kim dài chỉ 12, là "giờ đúng". Khi chỉ 6, là "rưỡi". Luyện tập!'
    }
  },
  exercises: [
    {
      id: 'g2-m5-l1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🕐 The short hand points to 3.\nThe long hand points to 12.\nWhat time is it?',
        vi: '🕐 Kim ngắn chỉ 3.\nKim dài chỉ 12.\nMấy giờ?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: '3 o\'clock (3 giờ)', isCorrect: true },
        { id: 'opt2', content: '12 o\'clock (12 giờ)', isCorrect: false },
        { id: 'opt3', content: 'Half past 3 (3 giờ rưỡi)', isCorrect: false }
      ],
      correctAnswerId: 'opt1',
      explanation: {
        en: '✅ Correct! It\'s 3 o\'clock. Say: "Three o\'clock"!',
        vi: '✅ Đúng! 3 giờ đúng. Nói: "Three o\'clock"!'
      }
    },
    {
      id: 'g2-m5-l1-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🕐 The short hand is between 7 and 8.\nThe long hand points to 6.\nWhat time is it?',
        vi: '🕐 Kim ngắn ở giữa 7 và 8.\nKim dài chỉ 6.\nMấy giờ?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: '7 o\'clock', isCorrect: false },
        { id: 'opt2', content: 'Half past 7 (7:30)', isCorrect: true },
        { id: 'opt3', content: '8 o\'clock', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '✅ Perfect! It\'s half past 7 (7:30). Say: "Half past seven" or "Seven thirty"!',
        vi: '✅ Hoàn hảo! 7 giờ rưỡi (7:30). Nói: "Half past seven" hoặc "Seven thirty"!'
      }
    },
    {
      id: 'g2-m5-l1-ex3',
      type: ExerciseType.MATCHING,
      question: {
        en: '🕐 Match each clock description with the correct time!',
        vi: '🕐 Ghép mỗi mô tả với giờ đúng!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 20,
      leftItems: [
        { id: 'time1', content: 'Short hand at 5, long hand at 12' },
        { id: 'time2', content: 'Short hand between 9 and 10, long hand at 6' },
        { id: 'time3', content: 'Short hand at 12, long hand at 12' }
      ],
      rightItems: [
        { id: 'ans1', content: '5:00 (5 o\'clock)' },
        { id: 'ans2', content: '9:30 (half past 9)' },
        { id: 'ans3', content: '12:00 (12 o\'clock)' }
      ],
      correctPairs: [
        { leftId: 'time1', rightId: 'ans1' },
        { leftId: 'time2', rightId: 'ans2' },
        { leftId: 'time3', rightId: 'ans3' }
      ],
      explanation: {
        en: '🎉 Excellent! You can read the clock!',
        vi: '🎉 Xuất sắc! Bạn có thể đọc đồng hồ!'
      }
    },
    {
      id: 'g2-m5-l1-ex4',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '🕐 Look at the time: 4:30\nIs this "half past 4"?',
        vi: '🕐 Nhìn giờ: 4:30\nĐây có phải "4 giờ rưỡi" không?'
      },
      statement: {
        en: '4:30 is half past 4',
        vi: '4:30 là 4 giờ rưỡi'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: true,
      explanation: {
        en: '✅ TRUE! 4:30 = half past 4. The :30 means 30 minutes = half hour!',
        vi: '✅ ĐÚNG! 4:30 = 4 giờ rưỡi. :30 nghĩa là 30 phút = nửa giờ!'
      }
    },
    {
      id: 'g2-m5-l1-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🕐 What time is it?\nShort hand at 10, long hand at 12',
        vi: '🕐 Mấy giờ?\nKim ngắn chỉ 10, kim dài chỉ 12'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: '10:00 (10 o\'clock)', isCorrect: true },
        { id: 'opt2', content: '10:30 (half past 10)', isCorrect: false },
        { id: 'opt3', content: '12:00 (12 o\'clock)', isCorrect: false }
      ],
      correctAnswerId: 'opt1',
      explanation: {
        en: '✅ Correct! It\'s 10 o\'clock. Say: "Ten o\'clock"!',
        vi: '✅ Đúng! 10 giờ đúng. Nói: "Ten o\'clock"!'
      }
    },
    {
      id: 'g2-m5-l1-ex6',
      type: ExerciseType.DRAG_DROP,
      question: {
        en: '🕐 Match the clock times! Drag the correct time:',
        vi: '🕐 Ghép giờ đúng! Kéo giờ đúng:'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 't1', content: '2:00' },
        { id: 't2', content: '2:30' },
        { id: 't3', content: '3:00' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Half past 2', vi: '2 giờ rưỡi' }, correctItemIds: ['t2'] },
        { id: 'zone2', label: { en: '2 o\'clock', vi: '2 giờ đúng' }, correctItemIds: ['t1'] }
      ],
      explanation: {
        en: '🎉 Great! 2:30 = half past 2, 2:00 = 2 o\'clock!',
        vi: '🎉 Giỏi! 2:30 = 2 giờ rưỡi, 2:00 = 2 giờ đúng!'
      }
    },
    {
      id: 'g2-m5-l1-ex7',
      type: ExerciseType.SORTING,
      question: {
        en: '🕐 Put these times in order from EARLIEST to LATEST!',
        vi: '🕐 Sắp xếp các giờ từ SỚM đến MUỘN!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      items: [
        { id: 't1', content: '8:00' },
        { id: 't2', content: '10:30' },
        { id: 't3', content: '9:00' },
        { id: 't4', content: '11:00' }
      ],
      correctOrder: ['t1', 't3', 't2', 't4'],
      sortCriteria: {
        en: 'Earliest to Latest',
        vi: 'Từ sớm đến muộn'
      },
      explanation: {
        en: '🎉 Perfect! 8:00, 9:00, 10:30, 11:00!',
        vi: '🎉 Hoàn hảo! 8:00, 9:00, 10:30, 11:00!'
      }
    },
    {
      id: 'g2-m5-l1-ex8',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🎯 Challenge! School starts at 8:00.\nLunch is at 12:00.\nHow many hours between them?',
        vi: '🎯 Thử thách! Học bắt đầu lúc 8:00.\nĂn trưa lúc 12:00.\nCách nhau bao nhiêu giờ?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'opt1', content: '3 hours', isCorrect: false },
        { id: 'opt2', content: '4 hours', isCorrect: true },
        { id: 'opt3', content: '5 hours', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '🎉 Excellent! 12 - 8 = 4 hours!',
        vi: '🎉 Xuất sắc! 12 - 8 = 4 giờ!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 You can tell time!',
      vi: '🎉 Bạn có thể xem giờ!'
    },
    keyPoints: [
      {
        en: '✅ Short hand = hours, long hand = minutes',
        vi: '✅ Kim ngắn = giờ, kim dài = phút'
      },
      {
        en: '✅ Long hand at 12 = o\'clock (giờ đúng)',
        vi: '✅ Kim dài chỉ 12 = giờ đúng'
      },
      {
        en: '✅ Long hand at 6 = half past (rưỡi)',
        vi: '✅ Kim dài chỉ 6 = rưỡi'
      }
    ],
    vocabularyReview: [
      {
        word: 'O\'CLOCK',
        translation: 'Giờ đúng',
        example: { 
          en: '🕐 "It\'s 3 o\'clock" = 3:00', 
          vi: '🕐 "It\'s 3 o\'clock" = 3 giờ đúng' 
        }
      },
      {
        word: 'HALF PAST',
        translation: 'Rưỡi',
        example: { 
          en: '🕐 "Half past 7" = 7:30', 
          vi: '🕐 "Half past 7" = 7 giờ rưỡi' 
        }
      },
      {
        word: 'HOUR / MINUTE',
        translation: 'Giờ / Phút',
        example: { 
          en: '⏰ "1 hour = 60 minutes"', 
          vi: '⏰ "1 giờ = 60 phút"' 
        }
      }
    ]
  }
};

// LESSON 2: Counting Money
export const G2_M5_L2: LessonContent = {
  lessonId: 'g2-m5-l2',
  introduction: {
    title: {
      en: '💰 Counting Money - Coins and Bills!',
      vi: '💰 Đếm Tiền - Xu và Giấy!'
    },
    content: {
      en: '🦉 Today we learn to COUNT MONEY! We have coins (1¢, 5¢, 10¢, 25¢) and bills ($1, $5, $10). Let\'s practice counting! Remember: 100 cents = 1 dollar!',
      vi: '🦉 Hôm nay học ĐẾM TIỀN! Có xu (1¢, 5¢, 10¢, 25¢) và giấy ($1, $5, $10). Luyện đếm! Nhớ: 100 xu = 1 đô la!'
    }
  },
  exercises: [
    {
      id: 'g2-m5-l2-ex1',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '💰 You have:\n3 coins of 10¢\nHow much money do you have?',
        vi: '💰 Bạn có:\n3 xu 10¢\nBạn có bao nhiêu tiền?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 30,
      unit: { en: 'cents', vi: 'xu' },
      explanation: {
        en: '✅ Correct! 3 × 10¢ = 30¢. Say: "Thirty cents"!',
        vi: '✅ Đúng! 3 × 10¢ = 30¢. Nói: "Thirty cents"!'
      }
    },
    {
      id: 'g2-m5-l2-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '💰 You have:\n2 coins of 25¢\n1 coin of 10¢\nHow much in total?',
        vi: '💰 Bạn có:\n2 xu 25¢\n1 xu 10¢\nTổng cộng bao nhiêu?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 60,
      unit: { en: 'cents', vi: 'xu' },
      explanation: {
        en: '🎉 Perfect! 25¢ + 25¢ + 10¢ = 60¢. Say: "Sixty cents"!',
        vi: '🎉 Hoàn hảo! 25¢ + 25¢ + 10¢ = 60¢. Nói: "Sixty cents"!'
      }
    },
    {
      id: 'g2-m5-l2-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '💵 A toy costs 50¢.\nYou have 2 coins of 25¢.\nCan you buy it?',
        vi: '💵 Đồ chơi giá 50¢.\nBạn có 2 xu 25¢.\nMua được không?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: 'Yes! (Được!)', isCorrect: true },
        { id: 'opt2', content: 'No, not enough (Không đủ)', isCorrect: false }
      ],
      correctAnswerId: 'opt1',
      explanation: {
        en: '✅ Yes! 2 × 25¢ = 50¢. You have exactly enough!',
        vi: '✅ Được! 2 × 25¢ = 50¢. Bạn có đủ tiền!'
      }
    },
    {
      id: 'g2-m5-l2-ex4',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '💵 How many cents in 1 dollar?',
        vi: '💵 1 đô la bằng bao nhiêu xu?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: '10 cents', isCorrect: false },
        { id: 'opt2', content: '50 cents', isCorrect: false },
        { id: 'opt3', content: '100 cents', isCorrect: true }
      ],
      correctAnswerId: 'opt3',
      explanation: {
        en: '✅ Correct! 1 dollar = 100 cents. Remember: $1 = 100¢!',
        vi: '✅ Đúng! 1 đô la = 100 xu. Nhớ: $1 = 100¢!'
      }
    },
    {
      id: 'g2-m5-l2-ex5',
      type: ExerciseType.MATCHING,
      question: {
        en: '💰 Match each coin group with its total value!',
        vi: '💰 Ghép mỗi nhóm xu với tổng giá trị!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      leftItems: [
        { id: 'coins1', content: '5 coins of 10¢' },
        { id: 'coins2', content: '4 coins of 25¢' },
        { id: 'coins3', content: '10 coins of 5¢' }
      ],
      rightItems: [
        { id: 'val1', content: '50¢' },
        { id: 'val2', content: '100¢ ($1)' },
        { id: 'val3', content: '50¢' }
      ],
      correctPairs: [
        { leftId: 'coins1', rightId: 'val1' },
        { leftId: 'coins2', rightId: 'val2' },
        { leftId: 'coins3', rightId: 'val3' }
      ],
      explanation: {
        en: '🎉 Great! 5×10¢=50¢, 4×25¢=100¢, 10×5¢=50¢!',
        vi: '🎉 Giỏi! 5×10¢=50¢, 4×25¢=100¢, 10×5¢=50¢!'
      }
    },
    {
      id: 'g2-m5-l2-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '💵 You have 75¢.\nA candy costs 50¢.\nHow much money will you have left?',
        vi: '💵 Bạn có 75¢.\nKẹo giá 50¢.\nCòn lại bao nhiêu tiền?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 25,
      unit: { en: 'cents', vi: 'xu' },
      explanation: {
        en: '✅ Perfect! 75¢ - 50¢ = 25¢ left!',
        vi: '✅ Hoàn hảo! 75¢ - 50¢ = 25¢ còn lại!'
      }
    },
    {
      id: 'g2-m5-l2-ex7',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '💰 You have 3 coins of 25¢.\nDo you have enough to buy a toy that costs 80¢?',
        vi: '💰 Bạn có 3 xu 25¢.\nĐủ tiền mua đồ chơi giá 80¢ không?'
      },
      statement: {
        en: '3 coins of 25¢ is enough for 80¢',
        vi: '3 xu 25¢ đủ mua 80¢'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: false,
      explanation: {
        en: '❌ FALSE! 3 × 25¢ = 75¢. You need 80¢, so not enough!',
        vi: '❌ SAI! 3 × 25¢ = 75¢. Cần 80¢, nên không đủ!'
      }
    },
    {
      id: 'g2-m5-l2-ex8',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎯 Challenge! You have $1 (100¢).\nYou buy a pencil for 35¢ and an eraser for 20¢.\nHow much money is left?',
        vi: '🎯 Thử thách! Bạn có $1 (100¢).\nMua bút 35¢ và tẩy 20¢.\nCòn lại bao nhiêu?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 45,
      unit: { en: 'cents', vi: 'xu' },
      explanation: {
        en: '🎉 Amazing! 100¢ - 35¢ - 20¢ = 45¢ left!',
        vi: '🎉 Tuyệt vời! 100¢ - 35¢ - 20¢ = 45¢ còn lại!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 You can count money!',
      vi: '🎉 Bạn có thể đếm tiền!'
    },
    keyPoints: [
      {
        en: '✅ Coins: 1¢, 5¢, 10¢, 25¢',
        vi: '✅ Xu: 1¢, 5¢, 10¢, 25¢'
      },
      {
        en: '✅ 100 cents = 1 dollar',
        vi: '✅ 100 xu = 1 đô la'
      },
      {
        en: '✅ Add coins to find total',
        vi: '✅ Cộng các xu để tìm tổng'
      }
    ],
    vocabularyReview: [
      {
        word: 'CENT (¢)',
        translation: 'Xu',
        example: { 
          en: '💰 "A coin is 25 cents"', 
          vi: '💰 "Một xu là 25 xu"' 
        }
      },
      {
        word: 'DOLLAR ($)',
        translation: 'Đô la',
        example: { 
          en: '💵 "One dollar = 100 cents"', 
          vi: '💵 "Một đô la = 100 xu"' 
        }
      },
      {
        word: 'COST / PRICE',
        translation: 'Giá',
        example: { 
          en: '🏷️ "The toy costs 50 cents"', 
          vi: '🏷️ "Đồ chơi giá 50 xu"' 
        }
      }
    ]
  }
};
