import { LessonContent, ExerciseType, DifficultyLevel } from '../../types/exercise';

/**
 * GRADE 3 - MODULE 5: TIME & MONEY
 * Learning Objectives:
 * - Tell time to the minute
 * - Solve money problems with addition and subtraction
 * - Calculate change
 * 
 * NOTE: Grade 3 uses MORE ENGLISH, less Vietnamese
 */

// LESSON 1: Time to the Minute
export const G3_M5_L1: LessonContent = {
  lessonId: 'g3-m5-l1',
  introduction: {
    title: {
      en: '🕐 Time to the Minute - Reading Clocks!',
      vi: '🕐 Xem Giờ Đến Phút - Đọc Đồng Hồ!'
    },
    content: {
      en: '🦉 Today we learn to tell time to the MINUTE! Remember: 1 hour = 60 minutes. Quarter past = 15 minutes. Half past = 30 minutes. Quarter to = 45 minutes (15 minutes before the next hour). Let\'s practice reading clocks!',
      vi: '🦉 Hôm nay học xem giờ đến PHÚT! Nhớ: 1 giờ = 60 phút. Quarter past = 15 phút. Half past = 30 phút. Quarter to = 45 phút (kém 15 phút). Luyện đọc đồng hồ!'
    }
  },
  exercises: [
    {
      id: 'g3-m5-l1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🕐 What time is "quarter past 2"?',
        vi: '🕐 "Quarter past 2" là mấy giờ?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: '2:00', isCorrect: false },
        { id: 'opt2', content: '2:15', isCorrect: true },
        { id: 'opt3', content: '2:30', isCorrect: false },
        { id: 'opt4', content: '2:45', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '✅ Correct! Quarter past = 15 minutes past the hour. So 2:15!',
        vi: '✅ Đúng! Quarter past = 15 phút. Nên là 2:15!'
      }
    },
    {
      id: 'g3-m5-l1-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🕐 The clock shows 4:45.\nHow can we say this?',
        vi: '🕐 Đồng hồ chỉ 4:45.\nChúng ta có thể nói thế nào?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: 'Quarter past four', isCorrect: false },
        { id: 'opt2', content: 'Half past four', isCorrect: false },
        { id: 'opt3', content: 'Quarter to five', isCorrect: true },
        { id: 'opt4', content: 'Quarter to four', isCorrect: false }
      ],
      correctAnswerId: 'opt3',
      explanation: {
        en: '🎉 Excellent! 4:45 = Quarter to five (15 minutes before 5:00)!',
        vi: '🎉 Xuất sắc! 4:45 = Quarter to five (kém 15 phút đến 5 giờ)!'
      }
    },
    {
      id: 'g3-m5-l1-ex3',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '🕐 Half past 6 is the same as 6:30.\nTRUE or FALSE?',
        vi: '🕐 Half past 6 giống với 6:30.\nTRUE hay FALSE?'
      },
      statement: {
        en: 'Half past 6 = 6:30',
        vi: 'Half past 6 = 6:30'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: true,
      explanation: {
        en: '✅ TRUE! Half past means 30 minutes past the hour!',
        vi: '✅ ĐÚNG! Half past nghĩa là 30 phút!'
      }
    },
    {
      id: 'g3-m5-l1-ex4',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🕐 School starts at 8:00 and ends at 3:00.\nHow many hours is that?',
        vi: '🕐 Trường học bắt đầu lúc 8:00 và kết thúc lúc 3:00.\nĐó là bao nhiêu giờ?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 7,
      unit: { en: 'hours', vi: 'giờ' },
      explanation: {
        en: '✅ Perfect! From 8:00 to 3:00 is 7 hours. Count: 8 to 12 = 4 hours, 12 to 3 = 3 hours. Total = 7!',
        vi: '✅ Hoàn hảo! Từ 8:00 đến 3:00 là 7 giờ. Đếm: 8 đến 12 = 4 giờ, 12 đến 3 = 3 giờ. Tổng = 7!'
      }
    },
    {
      id: 'g3-m5-l1-ex5',
      type: ExerciseType.MATCHING,
      question: {
        en: '🕐 Match each time expression with the correct time!',
        vi: '🕐 Ghép mỗi cách nói với giờ đúng!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      leftItems: [
        { id: 'expr1', content: 'Quarter past 3' },
        { id: 'expr2', content: 'Half past 5' },
        { id: 'expr3', content: 'Quarter to 7' },
        { id: 'expr4', content: '8 o\'clock' }
      ],
      rightItems: [
        { id: 'time1', content: '3:15' },
        { id: 'time2', content: '5:30' },
        { id: 'time3', content: '6:45' },
        { id: 'time4', content: '8:00' }
      ],
      correctPairs: [
        { leftId: 'expr1', rightId: 'time1' },
        { leftId: 'expr2', rightId: 'time2' },
        { leftId: 'expr3', rightId: 'time3' },
        { leftId: 'expr4', rightId: 'time4' }
      ],
      explanation: {
        en: '🎉 Excellent! You can read time expressions!',
        vi: '🎉 Xuất sắc! Bạn có thể đọc các cách nói giờ!'
      }
    },
    {
      id: 'g3-m5-l1-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🕐 It\'s 2:20 now. What time will it be in 10 minutes?',
        vi: '🕐 Bây giờ là 2:20. 10 phút nữa sẽ là mấy giờ?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: '2:25', isCorrect: false },
        { id: 'opt2', content: '2:30', isCorrect: true },
        { id: 'opt3', content: '2:35', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '✅ Correct! 2:20 + 10 minutes = 2:30!',
        vi: '✅ Đúng! 2:20 + 10 phút = 2:30!'
      }
    },
    {
      id: 'g3-m5-l1-ex7',
      type: ExerciseType.SORTING,
      question: {
        en: '🕐 Put these times in order from EARLIEST to LATEST!',
        vi: '🕐 Sắp xếp các giờ từ SỚM đến MUỘN!'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      items: [
        { id: 't1', content: '8:00' },
        { id: 't2', content: '10:30' },
        { id: 't3', content: '9:15' },
        { id: 't4', content: '11:45' }
      ],
      correctOrder: ['t1', 't3', 't2', 't4'],
      sortCriteria: {
        en: 'Earliest to Latest',
        vi: 'Từ sớm đến muộn'
      },
      explanation: {
        en: '🎉 Perfect! 8:00, 9:15, 10:30, 11:45!',
        vi: '🎉 Hoàn hảo! 8:00, 9:15, 10:30, 11:45!'
      }
    },
    {
      id: 'g3-m5-l1-ex8',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎯 Challenge! How many minutes are in 2 hours?\n2 hours = ? minutes',
        vi: '🎯 Thử thách! 2 giờ bằng bao nhiêu phút?\n2 giờ = ? phút'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 120,
      unit: { en: 'minutes', vi: 'phút' },
      explanation: {
        en: '🎉 Amazing! 2 hours = 2 × 60 = 120 minutes!',
        vi: '🎉 Tuyệt vời! 2 giờ = 2 × 60 = 120 phút!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 You can tell time to the minute!',
      vi: '🎉 Bạn có thể xem giờ đến phút!'
    },
    keyPoints: [
      {
        en: '✅ 1 hour = 60 minutes',
        vi: '✅ 1 giờ = 60 phút'
      },
      {
        en: '✅ Quarter past = :15, Half past = :30, Quarter to = :45',
        vi: '✅ Quarter past = :15, Half past = :30, Quarter to = :45'
      },
      {
        en: '✅ Add or subtract minutes to find new times',
        vi: '✅ Cộng hoặc trừ phút để tìm giờ mới'
      }
    ],
    vocabularyReview: [
      {
        word: 'QUARTER PAST',
        translation: '15 phút',
        example: { 
          en: '🕐 "Quarter past 3 = 3:15"', 
          vi: '🕐 "Quarter past 3 = 3:15"' 
        }
      },
      {
        word: 'HALF PAST',
        translation: '30 phút / Rưỡi',
        example: { 
          en: '🕐 "Half past 5 = 5:30"', 
          vi: '🕐 "Half past 5 = 5:30"' 
        }
      },
      {
        word: 'QUARTER TO',
        translation: 'Kém 15 phút',
        example: { 
          en: '🕐 "Quarter to 7 = 6:45"', 
          vi: '🕐 "Quarter to 7 = 6:45"' 
        }
      }
    ]
  }
};

// LESSON 2: Money Problems
export const G3_M5_L2: LessonContent = {
  lessonId: 'g3-m5-l2',
  introduction: {
    title: {
      en: '💰 Money Problems - Calculating Change!',
      vi: '💰 Bài Toán Tiền - Tính Tiền Thừa!'
    },
    content: {
      en: '🦉 Today we solve MONEY PROBLEMS! We add to find total cost. We subtract to find change. Remember: Change = Money given - Cost. Example: You pay $20 for a $12 book. Change = $20 - $12 = $8!',
      vi: '🦉 Hôm nay giải BÀI TOÁN TIỀN! Cộng để tìm tổng tiền. Trừ để tìm tiền thừa. Nhớ: Tiền thừa = Tiền đưa - Giá tiền. Ví dụ: Trả $20 mua sách $12. Tiền thừa = $20 - $12 = $8!'
    }
  },
  exercises: [
    {
      id: 'g3-m5-l2-ex1',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '💵 A book costs $12.\nYou pay with a $20 bill.\nHow much change do you get?\n$20 - $12 = $?',
        vi: '💵 Sách giá $12.\nBạn trả bằng tờ $20.\nBạn nhận lại bao nhiêu tiền?\n$20 - $12 = $?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 8,
      unit: { en: 'dollars', vi: 'đô la' },
      explanation: {
        en: '✅ Correct! Change = $20 - $12 = $8!',
        vi: '✅ Đúng! Tiền thừa = $20 - $12 = $8!'
      }
    },
    {
      id: 'g3-m5-l2-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '✏️ You buy 4 pencils.\nEach pencil costs $3.\nWhat is the total cost?\n4 × $3 = $?',
        vi: '✏️ Bạn mua 4 bút chì.\nMỗi cây giá $3.\nTổng cộng là bao nhiêu?\n4 × $3 = $?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 12,
      unit: { en: 'dollars', vi: 'đô la' },
      explanation: {
        en: '🎉 Excellent! Total = 4 × $3 = $12!',
        vi: '🎉 Xuất sắc! Tổng = 4 × $3 = $12!'
      }
    },
    {
      id: 'g3-m5-l2-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '👕 You have $50.\nYou buy a shirt for $18 and shoes for $25.\nHow much money do you have left?',
        vi: '👕 Bạn có $50.\nBạn mua áo $18 và giày $25.\nBạn còn lại bao nhiêu tiền?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: '$5', isCorrect: false },
        { id: 'opt2', content: '$7', isCorrect: true },
        { id: 'opt3', content: '$32', isCorrect: false },
        { id: 'opt4', content: '$43', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '✅ Perfect! Total spent = $18 + $25 = $43. Money left = $50 - $43 = $7!',
        vi: '✅ Hoàn hảo! Tổng tiêu = $18 + $25 = $43. Còn lại = $50 - $43 = $7!'
      }
    },
    {
      id: 'g3-m5-l2-ex4',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🍎 You buy 3 apples at $2 each.\nWhat is the total cost?\n3 × $2 = $?',
        vi: '🍎 Bạn mua 3 táo, mỗi quả $2.\nTổng cộng là bao nhiêu?\n3 × $2 = $?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 6,
      unit: { en: 'dollars', vi: 'đô la' },
      explanation: {
        en: '✅ Correct! Total = 3 × $2 = $6!',
        vi: '✅ Đúng! Tổng = 3 × $2 = $6!'
      }
    },
    {
      id: 'g3-m5-l2-ex5',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '💵 You have $100. You spend $45.\nDo you have $55 left? TRUE or FALSE?',
        vi: '💵 Bạn có $100. Bạn tiêu $45.\nBạn còn $55 phải không? TRUE hay FALSE?'
      },
      statement: {
        en: '$100 - $45 = $55',
        vi: '$100 - $45 = $55'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: true,
      explanation: {
        en: '✅ TRUE! $100 - $45 = $55 left!',
        vi: '✅ ĐÚNG! $100 - $45 = $55 còn lại!'
      }
    },
    {
      id: 'g3-m5-l2-ex6',
      type: ExerciseType.MATCHING,
      question: {
        en: '💰 Match each problem with its answer!',
        vi: '💰 Ghép mỗi bài toán với đáp án!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      leftItems: [
        { id: 'prob1', content: '$30 - $15' },
        { id: 'prob2', content: '5 × $4' },
        { id: 'prob3', content: '$50 - $28' },
        { id: 'prob4', content: '3 × $10' }
      ],
      rightItems: [
        { id: 'ans1', content: '$15' },
        { id: 'ans2', content: '$20' },
        { id: 'ans3', content: '$22' },
        { id: 'ans4', content: '$30' }
      ],
      correctPairs: [
        { leftId: 'prob1', rightId: 'ans1' },
        { leftId: 'prob2', rightId: 'ans2' },
        { leftId: 'prob3', rightId: 'ans3' },
        { leftId: 'prob4', rightId: 'ans4' }
      ],
      explanation: {
        en: '🎉 Excellent! $30-$15=$15, 5×$4=$20, $50-$28=$22, 3×$10=$30!',
        vi: '🎉 Xuất sắc! $30-$15=$15, 5×$4=$20, $50-$28=$22, 3×$10=$30!'
      }
    },
    {
      id: 'g3-m5-l2-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎯 You have $75. You buy a toy for $28 and a book for $15.\nHow much money is left?\n$75 - $28 - $15 = $?',
        vi: '🎯 Bạn có $75. Bạn mua đồ chơi $28 và sách $15.\nCòn lại bao nhiêu tiền?\n$75 - $28 - $15 = $?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 32,
      unit: { en: 'dollars', vi: 'đô la' },
      explanation: {
        en: '✅ Great! Total spent = $28 + $15 = $43. Money left = $75 - $43 = $32!',
        vi: '✅ Giỏi! Tổng tiêu = $28 + $15 = $43. Còn lại = $75 - $43 = $32!'
      }
    },
    {
      id: 'g3-m5-l2-ex8',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎯 Challenge! You buy 6 notebooks at $5 each.\nYou pay with $50.\nHow much change do you get?\nChange = $?',
        vi: '🎯 Thử thách! Bạn mua 6 vở, mỗi quyển $5.\nBạn trả $50.\nBạn nhận lại bao nhiêu tiền?\nTiền thừa = $?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 20,
      unit: { en: 'dollars', vi: 'đô la' },
      explanation: {
        en: '🎉 Amazing! Total cost = 6 × $5 = $30. Change = $50 - $30 = $20!',
        vi: '🎉 Tuyệt vời! Tổng tiền = 6 × $5 = $30. Tiền thừa = $50 - $30 = $20!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 You can solve money problems!',
      vi: '🎉 Bạn có thể giải bài toán tiền!'
    },
    keyPoints: [
      {
        en: '✅ Total cost = Add all prices (or multiply)',
        vi: '✅ Tổng tiền = Cộng tất cả giá (hoặc nhân)'
      },
      {
        en: '✅ Change = Money given - Total cost',
        vi: '✅ Tiền thừa = Tiền đưa - Tổng tiền'
      },
      {
        en: '✅ Money left = Starting money - Money spent',
        vi: '✅ Tiền còn lại = Tiền ban đầu - Tiền tiêu'
      }
    ],
    vocabularyReview: [
      {
        word: 'CHANGE',
        translation: 'Tiền thừa',
        example: { 
          en: '💵 "Your change is $8"', 
          vi: '💵 "Tiền thừa của bạn là $8"' 
        }
      },
      {
        word: 'COST / PRICE',
        translation: 'Giá tiền',
        example: { 
          en: '🏷️ "The book costs $12"', 
          vi: '🏷️ "Sách giá $12"' 
        }
      },
      {
        word: 'TOTAL',
        translation: 'Tổng cộng',
        example: { 
          en: '💰 "The total is $30"', 
          vi: '💰 "Tổng cộng là $30"' 
        }
      }
    ]
  }
};
