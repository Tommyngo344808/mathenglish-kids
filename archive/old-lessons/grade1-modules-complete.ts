import { LessonContent, ExerciseType, DifficultyLevel } from '../../types/exercise';

/**
 * GRADE 1 - ALL REMAINING MODULES (3, 4, 5, Final)
 * Complete lesson content for all Grade 1 modules
 */

// ============================================================================
// MODULE 3: ADDITION JUNGLE
// ============================================================================

export const G1_M3_L1: LessonContent = {
  lessonId: 'g1-m3-l1',
  introduction: {
    title: {
      en: '🌴 Adding with Pictures - Monkey Math!',
      vi: '🌴 Cộng Bằng Hình Ảnh - Toán Khỉ Con!'
    },
    content: {
      en: '🦉 Welcome to the Addition Jungle! Today we learn ADDITION. Addition means "putting together". If you have 2 bananas 🍌🍌 and get 3 more 🍌🍌🍌, how many do you have? Let\'s add: 2 + 3 = 5! We say "Two PLUS three EQUALS five".',
      vi: '🦉 Chào mừng đến Khu Rừng Phép Cộng! Hôm nay học PHÉP CỘNG. Addition (cộng) nghĩa là "gộp lại". Nếu bạn có 2 quả chuối 🍌🍌 và được thêm 3 quả 🍌🍌🍌, bạn có bao nhiêu? Cộng nào: 2 + 3 = 5! Nói "Two PLUS three EQUALS five".'
    }
  },
  exercises: [
    {
      id: 'g1-m3-l1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🍌 Monkey has 3 bananas: 🍌🍌🍌\nHe finds 2 more: 🍌🍌\nHow many bananas does he have now?\n3 + 2 = ?',
        vi: '🍌 Khỉ có 3 quả chuối: 🍌🍌🍌\nKhỉ tìm thêm 2 quả: 🍌🍌\nBây giờ khỉ có bao nhiêu quả?\n3 + 2 = ?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: '4 bananas', isCorrect: false },
        { id: 'opt2', content: '5 bananas', isCorrect: true },
        { id: 'opt3', content: '6 bananas', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '🎉 Perfect! 3 + 2 = 5. Say: "Three plus two equals five". Count: 🍌🍌🍌 + 🍌🍌 = 🍌🍌🍌🍌🍌',
        vi: '🎉 Hoàn hảo! 3 + 2 = 5. Nói: "Three plus two equals five" (Ba cộng hai bằng năm). Đếm: 🍌🍌🍌 + 🍌🍌 = 🍌🍌🍌🍌🍌'
      }
    },
    {
      id: 'g1-m3-l1-ex2',
      type: ExerciseType.DRAG_DROP,
      question: {
        en: '🦜 Match the picture with the correct addition!',
        vi: '🦜 Ghép hình với phép cộng đúng!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'pic1', content: '🐒🐒 + 🐒🐒🐒' },
        { id: 'pic2', content: '🦜🦜🦜🦜 + 🦜' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '2 + 3 = 5', vi: '2 + 3 = 5' }, correctItemIds: ['pic1'] },
        { id: 'zone2', label: { en: '4 + 1 = 5', vi: '4 + 1 = 5' }, correctItemIds: ['pic2'] }
      ],
      explanation: {
        en: '✅ Great! You matched them correctly! Addition is putting groups together!',
        vi: '✅ Giỏi lắm! Bạn ghép đúng rồi! Phép cộng là gộp các nhóm lại!'
      }
    },
    {
      id: 'g1-m3-l1-ex3',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🍎 You have 1 apple: 🍎\nYour friend gives you 4 more: 🍎🍎🍎🍎\nHow many apples do you have now?\n1 + 4 = ?',
        vi: '🍎 Bạn có 1 quả táo: 🍎\nBạn được cho thêm 4 quả: 🍎🍎🍎🍎\nBây giờ bạn có bao nhiêu quả?\n1 + 4 = ?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 5,
      unit: { en: 'apples', vi: 'quả táo' },
      explanation: {
        en: '🎉 Correct! 1 + 4 = 5 apples. Say: "One plus four equals five".',
        vi: '🎉 Đúng! 1 + 4 = 5 quả táo. Nói: "One plus four equals five".'
      }
    },
    {
      id: 'g1-m3-l1-ex4',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '🌟 Look at this:\n2 stars + 2 stars = 4 stars\n🌟🌟 + 🌟🌟 = 🌟🌟🌟🌟\nIs this correct?',
        vi: '🌟 Nhìn vào đây:\n2 ngôi sao + 2 ngôi sao = 4 ngôi sao\n🌟🌟 + 🌟🌟 = 🌟🌟🌟🌟\nĐiều này đúng không?'
      },
      statement: {
        en: '2 + 2 = 4',
        vi: '2 + 2 = 4'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: true,
      explanation: {
        en: '✅ TRUE! 2 + 2 = 4. Perfect!',
        vi: '✅ ĐÚNG! 2 + 2 = 4. Hoàn hảo!'
      }
    },
    {
      id: 'g1-m3-l1-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🐸 There are 4 frogs: 🐸🐸🐸🐸\n3 more frogs jump in: 🐸🐸🐸\nHow many frogs now?\n4 + 3 = ?',
        vi: '🐸 Có 4 con ếch: 🐸🐸🐸🐸\n3 con ếch nhảy vào: 🐸🐸🐸\nBây giờ có bao nhiêu con ếch?\n4 + 3 = ?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: '6 frogs', isCorrect: false },
        { id: 'opt2', content: '7 frogs', isCorrect: true },
        { id: 'opt3', content: '8 frogs', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '🎉 Excellent! 4 + 3 = 7 frogs. Say: "Four plus three equals seven".',
        vi: '🎉 Xuất sắc! 4 + 3 = 7 con ếch. Nói: "Four plus three equals seven".'
      }
    },
    {
      id: 'g1-m3-l1-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🌺 Count the flowers:\n🌺🌺🌺 (3 flowers) + 🌺🌺🌺🌺 (4 flowers) = ? flowers',
        vi: '🌺 Đếm hoa:\n🌺🌺🌺 (3 bông) + 🌺🌺🌺🌺 (4 bông) = ? bông'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 7,
      unit: { en: 'flowers', vi: 'bông hoa' },
      explanation: {
        en: '✅ Correct! 3 + 4 = 7 flowers!',
        vi: '✅ Đúng! 3 + 4 = 7 bông hoa!'
      }
    },
    {
      id: 'g1-m3-l1-ex7',
      type: ExerciseType.MATCHING,
      question: {
        en: '🦉 Match each addition with its answer!',
        vi: '🦉 Ghép mỗi phép cộng với đáp án!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 20,
      leftItems: [
        { id: 'add1', content: '1 + 1' },
        { id: 'add2', content: '2 + 3' },
        { id: 'add3', content: '3 + 3' },
        { id: 'add4', content: '4 + 2' }
      ],
      rightItems: [
        { id: 'ans1', content: '2' },
        { id: 'ans2', content: '5' },
        { id: 'ans3', content: '6' },
        { id: 'ans4', content: '6' }
      ],
      correctPairs: [
        { leftId: 'add1', rightId: 'ans1' },
        { leftId: 'add2', rightId: 'ans2' },
        { leftId: 'add3', rightId: 'ans3' },
        { leftId: 'add4', rightId: 'ans4' }
      ],
      explanation: {
        en: '🎉 Perfect! 1+1=2, 2+3=5, 3+3=6, 4+2=6. Great job!',
        vi: '🎉 Hoàn hảo! 1+1=2, 2+3=5, 3+3=6, 4+2=6. Giỏi lắm!'
      }
    },
    {
      id: 'g1-m3-l1-ex8',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '🎈 Look at this addition:\n5 + 1 = 6\nIs this correct?',
        vi: '🎈 Nhìn phép cộng này:\n5 + 1 = 6\nĐiều này đúng không?'
      },
      statement: {
        en: '5 + 1 = 6',
        vi: '5 + 1 = 6'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: true,
      explanation: {
        en: '✅ TRUE! 5 + 1 = 6. Perfect addition!',
        vi: '✅ ĐÚNG! 5 + 1 = 6. Cộng hoàn hảo!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 You learned addition with pictures!',
      vi: '🎉 Bạn đã học cộng bằng hình ảnh!'
    },
    keyPoints: [
      {
        en: '✅ Addition means putting together (2 + 3 = 5)',
        vi: '✅ Cộng nghĩa là gộp lại (2 + 3 = 5)'
      },
      {
        en: '✅ We say "plus" for + and "equals" for =',
        vi: '✅ Nói "plus" cho + và "equals" cho ='
      }
    ],
    vocabularyReview: [
      {
        word: 'PLUS (+)',
        translation: 'Cộng',
        example: { en: '➕ "2 plus 3 equals 5"', vi: '➕ "2 plus 3 equals 5" (2 cộng 3 bằng 5)' }
      }
    ]
  }
};

export const G1_M3_L2: LessonContent = {
  lessonId: 'g1-m3-l2',
  introduction: {
    title: {
      en: '🔢 Number Bonds - Making 10!',
      vi: '🔢 Tách Gộp Số - Tạo Số 10!'
    },
    content: {
      en: '🦉 Today we learn NUMBER BONDS! A number bond shows different ways to make a number. Example: 5 can be made from 2+3, 1+4, or 0+5! Let\'s practice making 10 - it\'s very important!',
      vi: '🦉 Hôm nay học TÁCH GỘP SỐ! Number bond (tách gộp) cho thấy nhiều cách tạo một số. Ví dụ: 5 có thể từ 2+3, 1+4, hoặc 0+5! Luyện tạo số 10 - rất quan trọng!'
    }
  },
  exercises: [
    {
      id: 'g1-m3-l2-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🎯 What number makes 10?\n6 + ? = 10',
        vi: '🎯 Số nào cộng với 6 thì được 10?\n6 + ? = 10'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: '3', isCorrect: false },
        { id: 'opt2', content: '4', isCorrect: true },
        { id: 'opt3', content: '5', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '✅ Correct! 6 + 4 = 10. Count: 6, 7, 8, 9, 10!',
        vi: '✅ Đúng! 6 + 4 = 10. Đếm: 6, 7, 8, 9, 10!'
      }
    },
    {
      id: 'g1-m3-l2-ex2',
      type: ExerciseType.MATCHING,
      question: {
        en: '🎯 Match each pair that makes 10!',
        vi: '🎯 Ghép các cặp số tạo thành 10!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 20,
      leftItems: [
        { id: 'num1', content: '1' },
        { id: 'num2', content: '2' },
        { id: 'num3', content: '3' },
        { id: 'num4', content: '7' }
      ],
      rightItems: [
        { id: 'ans1', content: '9' },
        { id: 'ans2', content: '8' },
        { id: 'ans3', content: '7' },
        { id: 'ans4', content: '3' }
      ],
      correctPairs: [
        { leftId: 'num1', rightId: 'ans1' },
        { leftId: 'num2', rightId: 'ans2' },
        { leftId: 'num3', rightId: 'ans3' },
        { leftId: 'num4', rightId: 'ans4' }
      ],
      explanation: {
        en: '🎉 Perfect! 1+9=10, 2+8=10, 3+7=10, 7+3=10. These are number bonds for 10!',
        vi: '🎉 Hoàn hảo! 1+9=10, 2+8=10, 3+7=10, 7+3=10. Đây là các cách tách gộp số 10!'
      }
    },
    {
      id: 'g1-m3-l2-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🎯 What number makes 10?\n5 + ? = 10',
        vi: '🎯 Số nào cộng với 5 thì được 10?\n5 + ? = 10'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: '4', isCorrect: false },
        { id: 'opt2', content: '5', isCorrect: true },
        { id: 'opt3', content: '6', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '✅ Correct! 5 + 5 = 10. This is a special number bond!',
        vi: '✅ Đúng! 5 + 5 = 10. Đây là cách tách gộp đặc biệt!'
      }
    },
    {
      id: 'g1-m3-l2-ex4',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎯 Fill in the missing number:\n8 + ? = 10',
        vi: '🎯 Điền số còn thiếu:\n8 + ? = 10'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 2,
      explanation: {
        en: '✅ Perfect! 8 + 2 = 10. Great job!',
        vi: '✅ Hoàn hảo! 8 + 2 = 10. Giỏi lắm!'
      }
    },
    {
      id: 'g1-m3-l2-ex5',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '🎯 Look at this number bond:\n7 + 3 = 10\nIs this correct?',
        vi: '🎯 Nhìn cách tách gộp này:\n7 + 3 = 10\nĐiều này đúng không?'
      },
      statement: {
        en: '7 + 3 = 10',
        vi: '7 + 3 = 10'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: true,
      explanation: {
        en: '✅ TRUE! 7 + 3 = 10. This is a number bond for 10!',
        vi: '✅ ĐÚNG! 7 + 3 = 10. Đây là cách tách gộp số 10!'
      }
    },
    {
      id: 'g1-m3-l2-ex6',
      type: ExerciseType.DRAG_DROP,
      question: {
        en: '🎯 Sort the additions! Which ones make 10?',
        vi: '🎯 Phân loại phép cộng! Phép nào tạo thành 10?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 20,
      draggableItems: [
        { id: 'item1', content: '4 + 6' },
        { id: 'item2', content: '3 + 5' },
        { id: 'item3', content: '9 + 1' },
        { id: 'item4', content: '2 + 7' }
      ],
      dropZones: [
        {
          id: 'zone1',
          label: { en: 'Makes 10', vi: 'Bằng 10' },
          correctItemIds: ['item1', 'item3']
        },
        {
          id: 'zone2',
          label: { en: 'Does NOT make 10', vi: 'Không bằng 10' },
          correctItemIds: ['item2', 'item4']
        }
      ],
      explanation: {
        en: '🎯 Great! 4+6=10, 9+1=10. But 3+5=8, 2+7=9!',
        vi: '🎯 Giỏi! 4+6=10, 9+1=10. Nhưng 3+5=8, 2+7=9!'
      }
    },
    {
      id: 'g1-m3-l2-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎯 Fill in the missing number:\n9 + ? = 10',
        vi: '🎯 Điền số còn thiếu:\n9 + ? = 10'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 1,
      explanation: {
        en: '✅ Correct! 9 + 1 = 10!',
        vi: '✅ Đúng! 9 + 1 = 10!'
      }
    },
    {
      id: 'g1-m3-l2-ex8',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🎯 Which pair makes 10?\nChoose the correct one!',
        vi: '🎯 Cặp nào tạo thành 10?\nChọn cặp đúng!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: '3 + 6', isCorrect: false },
        { id: 'opt2', content: '5 + 5', isCorrect: true },
        { id: 'opt3', content: '4 + 5', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '🎉 Perfect! 5 + 5 = 10. This is a special number bond!',
        vi: '🎉 Hoàn hảo! 5 + 5 = 10. Đây là cách tách gộp đặc biệt!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 You learned number bonds!',
      vi: '🎉 Bạn đã học tách gộp số!'
    },
    keyPoints: [
      {
        en: '✅ Number bonds show ways to make a number',
        vi: '✅ Tách gộp số cho thấy cách tạo một số'
      },
      {
        en: '✅ Ways to make 10: 1+9, 2+8, 3+7, 4+6, 5+5',
        vi: '✅ Cách tạo số 10: 1+9, 2+8, 3+7, 4+6, 5+5'
      }
    ],
    vocabularyReview: [
      {
        word: 'NUMBER BOND',
        translation: 'Tách gộp số',
        example: { en: '🔢 "6 + 4 = 10 is a number bond"', vi: '🔢 "6 + 4 = 10 là cách tách gộp"' }
      }
    ]
  }
};

export const G1_M3_L3: LessonContent = {
  lessonId: 'g1-m3-l3',
  introduction: {
    title: {
      en: '📖 Addition Stories - Word Problems!',
      vi: '📖 Bài Toán Cộng - Đọc Hiểu!'
    },
    content: {
      en: '🦉 Today we solve WORD PROBLEMS! A word problem tells a story with numbers. Example: "Tom has 3 apples. Mary gives him 2 more. How many does Tom have now?" Answer: 3 + 2 = 5 apples!',
      vi: '🦉 Hôm nay giải BÀI TOÁN! Bài toán kể câu chuyện bằng số. Ví dụ: "Tom có 3 quả táo. Mary cho thêm 2 quả. Tom có bao nhiêu quả?" Đáp án: 3 + 2 = 5 quả táo!'
    }
  },
  exercises: [
    {
      id: 'g1-m3-l3-ex1',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🐦 There are 4 birds in a tree: 🐦🐦🐦🐦\n2 more birds fly to the tree: 🐦🐦\nHow many birds are in the tree now?',
        vi: '🐦 Có 4 con chim trên cây: 🐦🐦🐦🐦\n2 con chim bay đến: 🐦🐦\nBây giờ có bao nhiêu con chim trên cây?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 6,
      unit: { en: 'birds', vi: 'con chim' },
      explanation: {
        en: '✅ Correct! 4 + 2 = 6 birds. Say: "Four plus two equals six".',
        vi: '✅ Đúng! 4 + 2 = 6 con chim. Nói: "Four plus two equals six".'
      }
    },
    {
      id: 'g1-m3-l3-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🍪 Mom bakes 5 cookies: 🍪🍪🍪🍪🍪\nDad bakes 3 cookies: 🍪🍪🍪\nHow many cookies in total?',
        vi: '🍪 Mẹ nướng 5 cái bánh: 🍪🍪🍪🍪🍪\nBố nướng 3 cái bánh: 🍪🍪🍪\nTổng cộng bao nhiêu cái bánh?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: '7 cookies', isCorrect: false },
        { id: 'opt2', content: '8 cookies', isCorrect: true },
        { id: 'opt3', content: '9 cookies', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '🎉 Perfect! 5 + 3 = 8 cookies. Yummy!',
        vi: '🎉 Hoàn hảo! 5 + 3 = 8 cái bánh. Ngon quá!'
      }
    },
    {
      id: 'g1-m3-l3-ex3',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎈 There are 2 red balloons: 🎈🎈\nThere are 5 blue balloons: 🎈🎈🎈🎈🎈\nHow many balloons in total?',
        vi: '🎈 Có 2 bóng đỏ: 🎈🎈\nCó 5 bóng xanh: 🎈🎈🎈🎈🎈\nTổng cộng bao nhiêu bóng?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 7,
      unit: { en: 'balloons', vi: 'bóng' },
      explanation: {
        en: '✅ Correct! 2 + 5 = 7 balloons!',
        vi: '✅ Đúng! 2 + 5 = 7 bóng!'
      }
    },
    {
      id: 'g1-m3-l3-ex4',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '🐶 Story: I have 3 dogs. My neighbor has 3 dogs.\nTogether we have 6 dogs.\nIs this correct?',
        vi: '🐶 Câu chuyện: Tôi có 3 con chó. Hàng xóm có 3 con chó.\nCộng lại chúng tôi có 6 con chó.\nĐiều này đúng không?'
      },
      statement: {
        en: '3 + 3 = 6',
        vi: '3 + 3 = 6'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: true,
      explanation: {
        en: '✅ TRUE! 3 + 3 = 6 dogs. Great!',
        vi: '✅ ĐÚNG! 3 + 3 = 6 con chó. Tuyệt!'
      }
    },
    {
      id: 'g1-m3-l3-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🚗 Story: There are 4 red cars and 2 blue cars in the parking lot.\nHow many cars in total?',
        vi: '🚗 Câu chuyện: Có 4 xe đỏ và 2 xe xanh trong bãi đỗ.\nTổng cộng bao nhiêu xe?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: '5 cars', isCorrect: false },
        { id: 'opt2', content: '6 cars', isCorrect: true },
        { id: 'opt3', content: '7 cars', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '🎉 Correct! 4 + 2 = 6 cars!',
        vi: '🎉 Đúng! 4 + 2 = 6 xe!'
      }
    },
    {
      id: 'g1-m3-l3-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎁 Story: You get 3 gifts on Monday and 4 gifts on Tuesday.\nHow many gifts do you have? ___',
        vi: '🎁 Câu chuyện: Bạn nhận 3 món quà thứ Hai và 4 món quà thứ Ba.\nBạn có bao nhiêu món quà? ___'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 7,
      unit: { en: 'gifts', vi: 'món quà' },
      explanation: {
        en: '✅ Perfect! 3 + 4 = 7 gifts!',
        vi: '✅ Hoàn hảo! 3 + 4 = 7 món quà!'
      }
    },
    {
      id: 'g1-m3-l3-ex7',
      type: ExerciseType.MATCHING,
      question: {
        en: '📖 Match each story with its addition!',
        vi: '📖 Ghép mỗi câu chuyện với phép cộng!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 20,
      leftItems: [
        { id: 'story1', content: '2 cats + 3 cats' },
        { id: 'story2', content: '4 books + 1 book' },
        { id: 'story3', content: '1 toy + 5 toys' }
      ],
      rightItems: [
        { id: 'ans1', content: '5' },
        { id: 'ans2', content: '5' },
        { id: 'ans3', content: '6' }
      ],
      correctPairs: [
        { leftId: 'story1', rightId: 'ans1' },
        { leftId: 'story2', rightId: 'ans2' },
        { leftId: 'story3', rightId: 'ans3' }
      ],
      explanation: {
        en: '🎉 Great! 2+3=5, 4+1=5, 1+5=6!',
        vi: '🎉 Giỏi! 2+3=5, 4+1=5, 1+5=6!'
      }
    },
    {
      id: 'g1-m3-l3-ex8',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '🌸 Story: Garden has 5 red flowers and 3 yellow flowers.\nTotal is 8 flowers.\nIs this correct?',
        vi: '🌸 Câu chuyện: Vườn có 5 hoa đỏ và 3 hoa vàng.\nTổng là 8 bông hoa.\nĐiều này đúng không?'
      },
      statement: {
        en: '5 + 3 = 8',
        vi: '5 + 3 = 8'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: true,
      explanation: {
        en: '✅ TRUE! 5 + 3 = 8 flowers!',
        vi: '✅ ĐÚNG! 5 + 3 = 8 bông hoa!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 You can solve word problems!',
      vi: '🎉 Bạn có thể giải bài toán!'
    },
    keyPoints: [
      {
        en: '✅ Read the story carefully',
        vi: '✅ Đọc câu chuyện cẩn thận'
      },
      {
        en: '✅ Find the numbers and add them',
        vi: '✅ Tìm các số và cộng lại'
      }
    ],
    vocabularyReview: [
      {
        word: 'WORD PROBLEM',
        translation: 'Bài toán',
        example: { en: '📖 "A story with numbers to solve"', vi: '📖 "Câu chuyện có số để giải"' }
      }
    ]
  }
};

// ============================================================================
// MODULE 4: SUBTRACTION OCEAN
// ============================================================================

export const G1_M4_L1: LessonContent = {
  lessonId: 'g1-m4-l1',
  introduction: {
    title: {
      en: '🌊 Taking Away - Ocean Adventure!',
      vi: '🌊 Bớt Đi - Phiêu Lưu Đại Dương!'
    },
    content: {
      en: '🦉 Welcome to Subtraction Ocean! Today we learn SUBTRACTION. Subtraction means "taking away". If you have 5 shells 🐚🐚🐚🐚🐚 and give away 2 🐚🐚, how many are left? 5 - 2 = 3! We say "Five MINUS two EQUALS three".',
      vi: '🦉 Chào mừng đến Đại Dương Phép Trừ! Hôm nay học PHÉP TRỪ. Subtraction (trừ) nghĩa là "bớt đi". Nếu có 5 vỏ sò 🐚🐚🐚🐚🐚 và cho đi 2 🐚🐚, còn lại bao nhiêu? 5 - 2 = 3! Nói "Five MINUS two EQUALS three".'
    }
  },
  exercises: [
    {
      id: 'g1-m4-l1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🐠 There are 7 fish: 🐠🐠🐠🐠🐠🐠🐠\n3 fish swim away: 🐠🐠🐠 ➡️\nHow many fish are left?\n7 - 3 = ?',
        vi: '🐠 Có 7 con cá: 🐠🐠🐠🐠🐠🐠🐠\n3 con bơi đi: 🐠🐠🐠 ➡️\nCòn lại bao nhiêu con?\n7 - 3 = ?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: '3 fish', isCorrect: false },
        { id: 'opt2', content: '4 fish', isCorrect: true },
        { id: 'opt3', content: '5 fish', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '🎉 Perfect! 7 - 3 = 4. Say: "Seven minus three equals four". Count what\'s left: 🐠🐠🐠🐠',
        vi: '🎉 Hoàn hảo! 7 - 3 = 4. Nói: "Seven minus three equals four" (Bảy trừ ba bằng bốn). Đếm còn lại: 🐠🐠🐠🐠'
      }
    },
    {
      id: 'g1-m4-l1-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🐚 You have 9 shells: 🐚🐚🐚🐚🐚🐚🐚🐚🐚\nYou give 4 shells to your friend: 🐚🐚🐚🐚\nHow many shells do you have left?',
        vi: '🐚 Bạn có 9 vỏ sò: 🐚🐚🐚🐚🐚🐚🐚🐚🐚\nBạn cho bạn 4 vỏ sò: 🐚🐚🐚🐚\nBạn còn lại bao nhiêu vỏ sò?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 5,
      unit: { en: 'shells', vi: 'vỏ sò' },
      explanation: {
        en: '✅ Correct! 9 - 4 = 5 shells. Great job!',
        vi: '✅ Đúng! 9 - 4 = 5 vỏ sò. Giỏi lắm!'
      }
    },
    {
      id: 'g1-m4-l1-ex3',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '🐙 There are 6 octopuses: 🐙🐙🐙🐙🐙🐙\n2 swim away: 🐙🐙 ➡️\nNow there are 4 octopuses left.\nIs this correct?',
        vi: '🐙 Có 6 con bạch tuộc: 🐙🐙🐙🐙🐙🐙\n2 con bơi đi: 🐙🐙 ➡️\nBây giờ còn lại 4 con bạch tuộc.\nĐiều này đúng không?'
      },
      statement: {
        en: '6 - 2 = 4',
        vi: '6 - 2 = 4'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: true,
      explanation: {
        en: '✅ TRUE! 6 - 2 = 4. Perfect!',
        vi: '✅ ĐÚNG! 6 - 2 = 4. Hoàn hảo!'
      }
    },
    {
      id: 'g1-m4-l1-ex4',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🦀 There are 10 crabs: 🦀🦀🦀🦀🦀🦀🦀🦀🦀🦀\n6 crabs walk away: 🦀🦀🦀🦀🦀🦀 ➡️\nHow many crabs are left?\n10 - 6 = ?',
        vi: '🦀 Có 10 con cua: 🦀🦀🦀🦀🦀🦀🦀🦀🦀🦀\n6 con bò đi: 🦀🦀🦀🦀🦀🦀 ➡️\nCòn lại bao nhiêu con?\n10 - 6 = ?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: '3 crabs', isCorrect: false },
        { id: 'opt2', content: '4 crabs', isCorrect: true },
        { id: 'opt3', content: '5 crabs', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '🎉 Excellent! 10 - 6 = 4 crabs!',
        vi: '🎉 Tuyệt vời! 10 - 6 = 4 con cua!'
      }
    },
    {
      id: 'g1-m4-l1-ex5',
      type: ExerciseType.MATCHING,
      question: {
        en: '🌊 Match each subtraction with its answer!',
        vi: '🌊 Ghép mỗi phép trừ với đáp án!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 20,
      leftItems: [
        { id: 'sub1', content: '5 - 2' },
        { id: 'sub2', content: '8 - 3' },
        { id: 'sub3', content: '6 - 4' },
        { id: 'sub4', content: '9 - 5' }
      ],
      rightItems: [
        { id: 'ans1', content: '3' },
        { id: 'ans2', content: '5' },
        { id: 'ans3', content: '2' },
        { id: 'ans4', content: '4' }
      ],
      correctPairs: [
        { leftId: 'sub1', rightId: 'ans1' },
        { leftId: 'sub2', rightId: 'ans2' },
        { leftId: 'sub3', rightId: 'ans3' },
        { leftId: 'sub4', rightId: 'ans4' }
      ],
      explanation: {
        en: '🎉 Perfect! 5-2=3, 8-3=5, 6-4=2, 9-5=4!',
        vi: '🎉 Hoàn hảo! 5-2=3, 8-3=5, 6-4=2, 9-5=4!'
      }
    },
    {
      id: 'g1-m4-l1-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🐬 There are 8 dolphins: 🐬🐬🐬🐬🐬🐬🐬🐬\n3 dolphins swim away: 🐬🐬🐬 ➡️\nHow many dolphins are left? ___',
        vi: '🐬 Có 8 con cá heo: 🐬🐬🐬🐬🐬🐬🐬🐬\n3 con bơi đi: 🐬🐬🐬 ➡️\nCòn lại bao nhiêu con? ___'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 5,
      unit: { en: 'dolphins', vi: 'con cá heo' },
      explanation: {
        en: '✅ Correct! 8 - 3 = 5 dolphins!',
        vi: '✅ Đúng! 8 - 3 = 5 con cá heo!'
      }
    },
    {
      id: 'g1-m4-l1-ex7',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '🦈 Look at this subtraction:\n10 - 4 = 6\nIs this correct?',
        vi: '🦈 Nhìn phép trừ này:\n10 - 4 = 6\nĐiều này đúng không?'
      },
      statement: {
        en: '10 - 4 = 6',
        vi: '10 - 4 = 6'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: true,
      explanation: {
        en: '✅ TRUE! 10 - 4 = 6. Perfect subtraction!',
        vi: '✅ ĐÚNG! 10 - 4 = 6. Trừ hoàn hảo!'
      }
    },
    {
      id: 'g1-m4-l1-ex8',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🐠 You have 7 fish: 🐠🐠🐠🐠🐠🐠🐠\nYou give 2 fish to your friend: 🐠🐠\nHow many fish do you have left?',
        vi: '🐠 Bạn có 7 con cá: 🐠🐠🐠🐠🐠🐠🐠\nBạn cho bạn 2 con: 🐠🐠\nBạn còn lại bao nhiêu con?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: '4 fish', isCorrect: false },
        { id: 'opt2', content: '5 fish', isCorrect: true },
        { id: 'opt3', content: '6 fish', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '🎉 Correct! 7 - 2 = 5 fish!',
        vi: '🎉 Đúng! 7 - 2 = 5 con cá!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 You learned subtraction!',
      vi: '🎉 Bạn đã học phép trừ!'
    },
    keyPoints: [
      {
        en: '✅ Subtraction means taking away (7 - 3 = 4)',
        vi: '✅ Trừ nghĩa là bớt đi (7 - 3 = 4)'
      },
      {
        en: '✅ Say "minus" for the - sign',
        vi: '✅ Nói "minus" cho dấu -'
      }
    ],
    vocabularyReview: [
      {
        word: 'MINUS (-)',
        translation: 'Trừ',
        example: { en: '➖ "7 minus 3 equals 4"', vi: '➖ "7 minus 3 equals 4" (7 trừ 3 bằng 4)' }
      }
    ]
  }
};

export const G1_M4_L2: LessonContent = {
  lessonId: 'g1-m4-l2',
  introduction: {
    title: {
      en: '⬅️ Counting Back - Subtraction Trick!',
      vi: '⬅️ Đếm Lùi - Mẹo Phép Trừ!'
    },
    content: {
      en: '🦉 Today we learn COUNTING BACK! It\'s an easy way to subtract. To solve 8 - 3, start at 8 and count back 3 steps: 8... 7, 6, 5! Answer: 5!',
      vi: '🦉 Hôm nay học ĐẾM LÙI! Đây là cách dễ để trừ. Để giải 8 - 3, bắt đầu từ 8 và đếm lùi 3 bước: 8... 7, 6, 5! Đáp án: 5!'
    }
  },
  exercises: [
    {
      id: 'g1-m4-l2-ex1',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🔢 Count back to subtract:\nStart at 9, count back 2 steps\n9 ➡️ 8 ➡️ ?\n9 - 2 = ?',
        vi: '🔢 Đếm lùi để trừ:\nBắt đầu từ 9, đếm lùi 2 bước\n9 ➡️ 8 ➡️ ?\n9 - 2 = ?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 7,
      explanation: {
        en: '✅ Correct! 9 - 2 = 7. Count back: 9, 8, 7!',
        vi: '✅ Đúng! 9 - 2 = 7. Đếm lùi: 9, 8, 7!'
      }
    },
    {
      id: 'g1-m4-l2-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🐢 A turtle is at step 10: 🐢\nIt moves back 4 steps\nWhere is the turtle now?\n10 - 4 = ?',
        vi: '🐢 Rùa ở bậc 10: 🐢\nRùa lùi 4 bậc\nBây giờ rùa ở đâu?\n10 - 4 = ?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: 'Step 5', isCorrect: false },
        { id: 'opt2', content: 'Step 6', isCorrect: true },
        { id: 'opt3', content: 'Step 7', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '🎉 Perfect! 10 - 4 = 6. Count back: 10, 9, 8, 7, 6!',
        vi: '🎉 Hoàn hảo! 10 - 4 = 6. Đếm lùi: 10, 9, 8, 7, 6!'
      }
    },
    {
      id: 'g1-m4-l2-ex3',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🔢 Count back to subtract:\nStart at 7, count back 3 steps\n7 ➡️ 6 ➡️ 5 ➡️ ?\n7 - 3 = ?',
        vi: '🔢 Đếm lùi để trừ:\nBắt đầu từ 7, đếm lùi 3 bước\n7 ➡️ 6 ➡️ 5 ➡️ ?\n7 - 3 = ?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 4,
      explanation: {
        en: '✅ Correct! 7 - 3 = 4. Count back: 7, 6, 5, 4!',
        vi: '✅ Đúng! 7 - 3 = 4. Đếm lùi: 7, 6, 5, 4!'
      }
    },
    {
      id: 'g1-m4-l2-ex4',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '🐌 A snail is at step 8: 🐌\nIt moves back 5 steps\nThe snail is now at step 3.\nIs this correct?',
        vi: '🐌 Ốc sên ở bậc 8: 🐌\nNó lùi 5 bậc\nBây giờ ốc sên ở bậc 3.\nĐiều này đúng không?'
      },
      statement: {
        en: '8 - 5 = 3',
        vi: '8 - 5 = 3'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: true,
      explanation: {
        en: '✅ TRUE! 8 - 5 = 3. Count back: 8, 7, 6, 5, 4, 3!',
        vi: '✅ ĐÚNG! 8 - 5 = 3. Đếm lùi: 8, 7, 6, 5, 4, 3!'
      }
    },
    {
      id: 'g1-m4-l2-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🔢 Start at 6, count back 2 steps.\nWhere do you end up?\n6 - 2 = ?',
        vi: '🔢 Bắt đầu từ 6, đếm lùi 2 bước.\nBạn kết thúc ở đâu?\n6 - 2 = ?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: '3', isCorrect: false },
        { id: 'opt2', content: '4', isCorrect: true },
        { id: 'opt3', content: '5', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '✅ Correct! 6 - 2 = 4. Count back: 6, 5, 4!',
        vi: '✅ Đúng! 6 - 2 = 4. Đếm lùi: 6, 5, 4!'
      }
    },
    {
      id: 'g1-m4-l2-ex6',
      type: ExerciseType.MATCHING,
      question: {
        en: '🔢 Match each subtraction with counting back!',
        vi: '🔢 Ghép mỗi phép trừ với cách đếm lùi!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 20,
      leftItems: [
        { id: 'sub1', content: '5 - 1' },
        { id: 'sub2', content: '7 - 2' },
        { id: 'sub3', content: '9 - 3' }
      ],
      rightItems: [
        { id: 'ans1', content: '4' },
        { id: 'ans2', content: '5' },
        { id: 'ans3', content: '6' }
      ],
      correctPairs: [
        { leftId: 'sub1', rightId: 'ans1' },
        { leftId: 'sub2', rightId: 'ans2' },
        { leftId: 'sub3', rightId: 'ans3' }
      ],
      explanation: {
        en: '🎉 Perfect! 5-1=4, 7-2=5, 9-3=6!',
        vi: '🎉 Hoàn hảo! 5-1=4, 7-2=5, 9-3=6!'
      }
    },
    {
      id: 'g1-m4-l2-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🐸 A frog is at lily pad 10: 🐸\nIt jumps back 6 lily pads.\nWhere is the frog now? ___',
        vi: '🐸 Ếch ở lá sen số 10: 🐸\nNó nhảy lùi 6 lá sen.\nBây giờ ếch ở đâu? ___'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 4,
      explanation: {
        en: '✅ Correct! 10 - 6 = 4. Count back from 10!',
        vi: '✅ Đúng! 10 - 6 = 4. Đếm lùi từ 10!'
      }
    },
    {
      id: 'g1-m4-l2-ex8',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '🔢 Counting back is a good way to subtract.\nIs this TRUE or FALSE?',
        vi: '🔢 Đếm lùi là cách tốt để trừ.\nĐiều này ĐÚNG hay SAI?'
      },
      statement: {
        en: 'Counting back helps us subtract',
        vi: 'Đếm lùi giúp chúng ta trừ'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: true,
      explanation: {
        en: '✅ TRUE! Counting back is a great subtraction strategy!',
        vi: '✅ ĐÚNG! Đếm lùi là chiến lược trừ tuyệt vời!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 You learned counting back!',
      vi: '🎉 Bạn đã học đếm lùi!'
    },
    keyPoints: [
      {
        en: '✅ Counting back helps us subtract',
        vi: '✅ Đếm lùi giúp chúng ta trừ'
      },
      {
        en: '✅ Start at the big number, count back',
        vi: '✅ Bắt đầu từ số lớn, đếm lùi'
      }
    ],
    vocabularyReview: [
      {
        word: 'COUNT BACK',
        translation: 'Đếm lùi',
        example: { en: '⬅️ "9, 8, 7, 6..."', vi: '⬅️ "9, 8, 7, 6..."' }
      }
    ]
  }
};

// ============================================================================
// MODULE 5: SHAPE CITY
// ============================================================================

export const G1_M5_L1: LessonContent = {
  lessonId: 'g1-m5-l1',
  introduction: {
    title: {
      en: '⭕ Circles and Triangles - Shape Hunt!',
      vi: '⭕ Hình Tròn và Tam Giác - Săn Hình!'
    },
    content: {
      en: '🦉 Welcome to Shape City! Today we learn about CIRCLES and TRIANGLES. A CIRCLE is round like a ball ⭕. A TRIANGLE has 3 sides and 3 corners 🔺. Let\'s find shapes around us!',
      vi: '🦉 Chào mừng đến Thành Phố Hình Học! Hôm nay học về HÌNH TRÒN và TAM GIÁC. CIRCLE (hình tròn) tròn như quả bóng ⭕. TRIANGLE (tam giác) có 3 cạnh và 3 góc 🔺. Tìm hình xung quanh nào!'
    }
  },
  exercises: [
    {
      id: 'g1-m5-l1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🔍 Which shape is a CIRCLE?',
        vi: '🔍 Hình nào là HÌNH TRÒN?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: '⭕ (Circle - round)', isCorrect: true },
        { id: 'opt2', content: '🔺 (Triangle - 3 sides)', isCorrect: false },
        { id: 'opt3', content: '⬜ (Square - 4 sides)', isCorrect: false }
      ],
      correctAnswerId: 'opt1',
      explanation: {
        en: '✅ Correct! ⭕ is a CIRCLE. It\'s round with no corners!',
        vi: '✅ Đúng! ⭕ là CIRCLE (hình tròn). Nó tròn không có góc!'
      }
    },
    {
      id: 'g1-m5-l1-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🔺 How many corners does a TRIANGLE have?',
        vi: '🔺 TAM GIÁC có bao nhiêu góc?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: '2 corners', isCorrect: false },
        { id: 'opt2', content: '3 corners', isCorrect: true },
        { id: 'opt3', content: '4 corners', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '✅ Perfect! A triangle has 3 corners and 3 sides!',
        vi: '✅ Hoàn hảo! Tam giác có 3 góc và 3 cạnh!'
      }
    },
    {
      id: 'g1-m5-l1-ex3',
      type: ExerciseType.DRAG_DROP,
      question: {
        en: '🏠 Sort the shapes! Drag each to the correct box.',
        vi: '🏠 Phân loại hình! Kéo mỗi hình vào ô đúng.'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'shape1', content: '⭕' },
        { id: 'shape2', content: '🔺' },
        { id: 'shape3', content: '⭕' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'CIRCLE', vi: 'Hình tròn' }, correctItemIds: ['shape1', 'shape3'] },
        { id: 'zone2', label: { en: 'TRIANGLE', vi: 'Tam giác' }, correctItemIds: ['shape2'] }
      ],
      explanation: {
        en: '🎯 Great! Circles are round, triangles have 3 sides!',
        vi: '🎯 Giỏi! Hình tròn là tròn, tam giác có 3 cạnh!'
      }
    },
    {
      id: 'g1-m5-l1-ex4',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '🔺 A triangle has 4 corners.\nIs this correct?',
        vi: '🔺 Tam giác có 4 góc.\nĐiều này đúng không?'
      },
      statement: {
        en: 'A triangle has 4 corners',
        vi: 'Tam giác có 4 góc'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: false,
      explanation: {
        en: '❌ FALSE! A triangle has 3 corners, not 4!',
        vi: '❌ SAI! Tam giác có 3 góc, không phải 4!'
      }
    },
    {
      id: 'g1-m5-l1-ex5',
      type: ExerciseType.MATCHING,
      question: {
        en: '🔍 Match each shape with how many sides it has!',
        vi: '🔍 Ghép mỗi hình với số cạnh của nó!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 20,
      leftItems: [
        { id: 'shape1', content: '⭕ Circle' },
        { id: 'shape2', content: '🔺 Triangle' }
      ],
      rightItems: [
        { id: 'sides1', content: '0 sides' },
        { id: 'sides2', content: '3 sides' }
      ],
      correctPairs: [
        { leftId: 'shape1', rightId: 'sides1' },
        { leftId: 'shape2', rightId: 'sides2' }
      ],
      explanation: {
        en: '🎉 Perfect! Circle has 0 sides (round), triangle has 3 sides!',
        vi: '🎉 Hoàn hảo! Hình tròn có 0 cạnh (tròn), tam giác có 3 cạnh!'
      }
    },
    {
      id: 'g1-m5-l1-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🔍 Which shape has NO corners?',
        vi: '🔍 Hình nào KHÔNG có góc?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: '⭕ Circle', isCorrect: true },
        { id: 'opt2', content: '🔺 Triangle', isCorrect: false },
        { id: 'opt3', content: '⬜ Square', isCorrect: false }
      ],
      correctAnswerId: 'opt1',
      explanation: {
        en: '✅ Correct! A circle has no corners because it\'s round!',
        vi: '✅ Đúng! Hình tròn không có góc vì nó tròn!'
      }
    },
    {
      id: 'g1-m5-l1-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🔺 How many sides does a triangle have? ___',
        vi: '🔺 Tam giác có bao nhiêu cạnh? ___'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 3,
      unit: { en: 'sides', vi: 'cạnh' },
      explanation: {
        en: '✅ Correct! A triangle has 3 sides!',
        vi: '✅ Đúng! Tam giác có 3 cạnh!'
      }
    },
    {
      id: 'g1-m5-l1-ex8',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '⭕ A circle is round like a ball.\nIs this correct?',
        vi: '⭕ Hình tròn tròn như quả bóng.\nĐiều này đúng không?'
      },
      statement: {
        en: 'A circle is round',
        vi: 'Hình tròn là tròn'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: true,
      explanation: {
        en: '✅ TRUE! A circle is perfectly round!',
        vi: '✅ ĐÚNG! Hình tròn hoàn toàn tròn!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 You learned about circles and triangles!',
      vi: '🎉 Bạn đã học về hình tròn và tam giác!'
    },
    keyPoints: [
      {
        en: '✅ A circle is round with no corners ⭕',
        vi: '✅ Hình tròn là tròn không có góc ⭕'
      },
      {
        en: '✅ A triangle has 3 sides and 3 corners 🔺',
        vi: '✅ Tam giác có 3 cạnh và 3 góc 🔺'
      }
    ],
    vocabularyReview: [
      {
        word: 'CIRCLE',
        translation: 'Hình tròn',
        example: { en: '⭕ "A ball is a circle"', vi: '⭕ "Quả bóng là hình tròn"' }
      },
      {
        word: 'TRIANGLE',
        translation: 'Tam giác',
        example: { en: '🔺 "A triangle has 3 corners"', vi: '🔺 "Tam giác có 3 góc"' }
      }
    ]
  }
};

export const G1_M5_L2: LessonContent = {
  lessonId: 'g1-m5-l2',
  introduction: {
    title: {
      en: '⬜ Squares and Rectangles!',
      vi: '⬜ Hình Vuông và Hình Chữ Nhật!'
    },
    content: {
      en: '🦉 Today we learn about SQUARES and RECTANGLES! A SQUARE has 4 equal sides ⬜. A RECTANGLE has 4 sides, but 2 are long and 2 are short ▭. Let\'s find them!',
      vi: '🦉 Hôm nay học về HÌNH VUÔNG và HÌNH CHỮ NHẬT! SQUARE (hình vuông) có 4 cạnh bằng nhau ⬜. RECTANGLE (hình chữ nhật) có 4 cạnh, nhưng 2 cạnh dài và 2 cạnh ngắn ▭. Tìm chúng nào!'
    }
  },
  exercises: [
    {
      id: 'g1-m5-l2-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🔍 Which shape is a SQUARE?',
        vi: '🔍 Hình nào là HÌNH VUÔNG?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: '⬜ (Square - all sides equal)', isCorrect: true },
        { id: 'opt2', content: '▭ (Rectangle - 2 long, 2 short)', isCorrect: false },
        { id: 'opt3', content: '🔺 (Triangle)', isCorrect: false }
      ],
      correctAnswerId: 'opt1',
      explanation: {
        en: '✅ Correct! ⬜ is a SQUARE. All 4 sides are the same length!',
        vi: '✅ Đúng! ⬜ là SQUARE (hình vuông). Cả 4 cạnh đều bằng nhau!'
      }
    },
    {
      id: 'g1-m5-l2-ex2',
      type: ExerciseType.DRAG_DROP,
      question: {
        en: '🏠 Sort the shapes! Drag each to the correct box.',
        vi: '🏠 Phân loại hình! Kéo mỗi hình vào ô đúng.'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'shape1', content: '⬜' },
        { id: 'shape2', content: '▭' },
        { id: 'shape3', content: '⬜' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'SQUARE', vi: 'Hình vuông' }, correctItemIds: ['shape1', 'shape3'] },
        { id: 'zone2', label: { en: 'RECTANGLE', vi: 'Hình chữ nhật' }, correctItemIds: ['shape2'] }
      ],
      explanation: {
        en: '🎯 Great! Squares have equal sides, rectangles have 2 long and 2 short sides!',
        vi: '🎯 Giỏi! Hình vuông có cạnh bằng nhau, hình chữ nhật có 2 cạnh dài và 2 cạnh ngắn!'
      }
    },
    {
      id: 'g1-m5-l2-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🔍 How many corners does a SQUARE have?',
        vi: '🔍 HÌNH VUÔNG có bao nhiêu góc?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: '3 corners', isCorrect: false },
        { id: 'opt2', content: '4 corners', isCorrect: true },
        { id: 'opt3', content: '5 corners', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '✅ Correct! A square has 4 corners!',
        vi: '✅ Đúng! Hình vuông có 4 góc!'
      }
    },
    {
      id: 'g1-m5-l2-ex4',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '▭ A rectangle has 4 sides.\nIs this correct?',
        vi: '▭ Hình chữ nhật có 4 cạnh.\nĐiều này đúng không?'
      },
      statement: {
        en: 'A rectangle has 4 sides',
        vi: 'Hình chữ nhật có 4 cạnh'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: true,
      explanation: {
        en: '✅ TRUE! A rectangle has 4 sides (2 long, 2 short)!',
        vi: '✅ ĐÚNG! Hình chữ nhật có 4 cạnh (2 dài, 2 ngắn)!'
      }
    },
    {
      id: 'g1-m5-l2-ex5',
      type: ExerciseType.MATCHING,
      question: {
        en: '🔍 Match each shape with its property!',
        vi: '🔍 Ghép mỗi hình với tính chất của nó!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 20,
      leftItems: [
        { id: 'shape1', content: '⬜ Square' },
        { id: 'shape2', content: '▭ Rectangle' }
      ],
      rightItems: [
        { id: 'prop1', content: 'All sides equal' },
        { id: 'prop2', content: '2 long, 2 short sides' }
      ],
      correctPairs: [
        { leftId: 'shape1', rightId: 'prop1' },
        { leftId: 'shape2', rightId: 'prop2' }
      ],
      explanation: {
        en: '🎉 Perfect! Square has all equal sides, rectangle has 2 long and 2 short!',
        vi: '🎉 Hoàn hảo! Hình vuông có cạnh bằng nhau, hình chữ nhật có 2 dài 2 ngắn!'
      }
    },
    {
      id: 'g1-m5-l2-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '⬜ How many sides does a square have? ___',
        vi: '⬜ Hình vuông có bao nhiêu cạnh? ___'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 4,
      unit: { en: 'sides', vi: 'cạnh' },
      explanation: {
        en: '✅ Correct! A square has 4 sides!',
        vi: '✅ Đúng! Hình vuông có 4 cạnh!'
      }
    },
    {
      id: 'g1-m5-l2-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🔍 Which shape has all sides the SAME length?',
        vi: '🔍 Hình nào có tất cả các cạnh BẰNG NHAU?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: '⬜ Square', isCorrect: true },
        { id: 'opt2', content: '▭ Rectangle', isCorrect: false },
        { id: 'opt3', content: '🔺 Triangle', isCorrect: false }
      ],
      correctAnswerId: 'opt1',
      explanation: {
        en: '✅ Correct! A square has all 4 sides equal!',
        vi: '✅ Đúng! Hình vuông có cả 4 cạnh bằng nhau!'
      }
    },
    {
      id: 'g1-m5-l2-ex8',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '⬜ A square is a special type of rectangle.\nIs this correct?',
        vi: '⬜ Hình vuông là loại đặc biệt của hình chữ nhật.\nĐiều này đúng không?'
      },
      statement: {
        en: 'A square is a special rectangle',
        vi: 'Hình vuông là hình chữ nhật đặc biệt'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: true,
      explanation: {
        en: '✅ TRUE! A square is a rectangle with all equal sides!',
        vi: '✅ ĐÚNG! Hình vuông là hình chữ nhật có tất cả cạnh bằng nhau!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 You know squares and rectangles!',
      vi: '🎉 Bạn biết hình vuông và hình chữ nhật!'
    },
    keyPoints: [
      {
        en: '✅ Square: 4 equal sides ⬜',
        vi: '✅ Hình vuông: 4 cạnh bằng nhau ⬜'
      },
      {
        en: '✅ Rectangle: 2 long, 2 short sides ▭',
        vi: '✅ Hình chữ nhật: 2 cạnh dài, 2 cạnh ngắn ▭'
      }
    ],
    vocabularyReview: [
      {
        word: 'SQUARE',
        translation: 'Hình vuông',
        example: { en: '⬜ "A dice is a square"', vi: '⬜ "Xúc xắc là hình vuông"' }
      },
      {
        word: 'RECTANGLE',
        translation: 'Hình chữ nhật',
        example: { en: '▭ "A door is a rectangle"', vi: '▭ "Cánh cửa là hình chữ nhật"' }
      }
    ]
  }
};
