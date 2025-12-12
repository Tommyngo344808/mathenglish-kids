import { LessonContent, ExerciseType, DifficultyLevel } from '../../types/exercise';

/**
 * GRADE 2 - MODULE 1: NUMBERS TO 1000
 * Learning Objectives:
 * - Understand place value (hundreds, tens, ones)
 * - Read and write 3-digit numbers
 * - Compare large numbers
 */

export const G2_M1_L1: LessonContent = {
  lessonId: 'g2-m1-l1',
  introduction: {
    title: {
      en: '💯 Hundreds - Building Big Numbers!',
      vi: '💯 Hàng Trăm - Xây Dựng Số Lớn!'
    },
    content: {
      en: '🦉 Welcome to the world of BIG numbers! Today we learn about HUNDREDS. 100 is one hundred. 200 is two hundred. 300 is three hundred! Let\'s count by hundreds: 100, 200, 300, 400, 500! Ready to become a hundreds expert?',
      vi: '🦉 Chào mừng đến thế giới số LỚN! Hôm nay học về HÀNG TRĂM. 100 là một trăm. 200 là hai trăm. 300 là ba trăm! Đếm nhảy trăm: 100, 200, 300, 400, 500! Sẵn sàng trở thành chuyên gia hàng trăm chưa?'
    }
  },
  exercises: [
    {
      id: 'g2-m1-l1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '💯 How do we say this number: 200?',
        vi: '💯 Số này đọc là gì: 200?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: 'Twenty', isCorrect: false },
        { id: 'opt2', content: 'Two hundred', isCorrect: true },
        { id: 'opt3', content: 'Two thousand', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '✅ Perfect! 200 = "Two hundred". Remember: 100 = one hundred, 200 = two hundred, 300 = three hundred!',
        vi: '✅ Hoàn hảo! 200 = "Two hundred" (Hai trăm). Nhớ: 100 = one hundred, 200 = two hundred, 300 = three hundred!'
      }
    },
    {
      id: 'g2-m1-l1-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '💯 What is 300?',
        vi: '💯 300 đọc là gì?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: 'Thirty', isCorrect: false },
        { id: 'opt2', content: 'Three hundred', isCorrect: true },
        { id: 'opt3', content: 'Three thousand', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '✅ Correct! 300 = "Three hundred"!',
        vi: '✅ Đúng! 300 = "Three hundred" (Ba trăm)!'
      }
    },
    {
      id: 'g2-m1-l1-ex3',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🏫 A school has 5 classes. Each class has 100 students.\nHow many students in total?\n5 × 100 = ?',
        vi: '🏫 Trường có 5 lớp. Mỗi lớp có 100 học sinh.\nTổng cộng bao nhiêu học sinh?\n5 × 100 = ?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 500,
      unit: 'students',
      explanation: {
        en: '🎉 Excellent! 5 × 100 = 500. Say: "Five hundred students". Count: 100, 200, 300, 400, 500!',
        vi: '🎉 Xuất sắc! 5 × 100 = 500. Nói: "Five hundred students" (Năm trăm học sinh). Đếm: 100, 200, 300, 400, 500!'
      }
    },
    {
      id: 'g2-m1-l1-ex4',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '💯 Count by hundreds:\n100, 200, 300, ?\nWhat comes next?',
        vi: '💯 Đếm nhảy trăm:\n100, 200, 300, ?\nSố tiếp theo là gì?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 400,
      explanation: {
        en: '✅ Perfect! 400 comes next. Count: 100, 200, 300, 400!',
        vi: '✅ Hoàn hảo! 400 là số tiếp theo. Đếm: 100, 200, 300, 400!'
      }
    },
    {
      id: 'g2-m1-l1-ex5',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '💯 Look at this:\n400 = Four hundred\nIs this correct?',
        vi: '💯 Nhìn câu này:\n400 = Four hundred\nĐúng không?'
      },
      statement: {
        en: '400 = Four hundred',
        vi: '400 = Four hundred (Bốn trăm)'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: true,
      explanation: {
        en: '✅ TRUE! 400 = "Four hundred"!',
        vi: '✅ ĐÚNG! 400 = "Four hundred" (Bốn trăm)!'
      }
    },
    {
      id: 'g2-m1-l1-ex6',
      type: ExerciseType.MATCHING,
      question: {
        en: '💯 Match each number with its name!',
        vi: '💯 Ghép mỗi số với tên của nó!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      leftItems: [
        { id: 'num1', content: '100' },
        { id: 'num2', content: '200' },
        { id: 'num3', content: '300' },
        { id: 'num4', content: '500' }
      ],
      rightItems: [
        { id: 'name1', content: 'One hundred' },
        { id: 'name2', content: 'Two hundred' },
        { id: 'name3', content: 'Three hundred' },
        { id: 'name4', content: 'Five hundred' }
      ],
      correctPairs: [
        { leftId: 'num1', rightId: 'name1' },
        { leftId: 'num2', rightId: 'name2' },
        { leftId: 'num3', rightId: 'name3' },
        { leftId: 'num4', rightId: 'name4' }
      ],
      explanation: {
        en: '🎉 Excellent! You know hundreds!',
        vi: '🎉 Xuất sắc! Bạn biết hàng trăm!'
      }
    },
    {
      id: 'g2-m1-l1-ex7',
      type: ExerciseType.SORTING,
      question: {
        en: '💯 Put these numbers in order from SMALLEST to BIGGEST!',
        vi: '💯 Sắp xếp các số từ NHỎ đến LỚN!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      items: [
        { id: 'n1', content: '300' },
        { id: 'n2', content: '100' },
        { id: 'n3', content: '500' },
        { id: 'n4', content: '200' }
      ],
      correctOrder: ['n2', 'n4', 'n1', 'n3'],
      sortCriteria: {
        en: 'Smallest to Biggest',
        vi: 'Từ nhỏ đến lớn'
      },
      explanation: {
        en: '🎉 Perfect! Correct order: 100, 200, 300, 500!',
        vi: '🎉 Hoàn hảo! Thứ tự đúng: 100, 200, 300, 500!'
      }
    },
    {
      id: 'g2-m1-l1-ex8',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎯 Challenge! How many hundreds in 700?\n700 = ? hundreds',
        vi: '🎯 Thử thách! 700 có bao nhiêu trăm?\n700 = ? trăm'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 7,
      unit: 'hundreds',
      explanation: {
        en: '🎉 Amazing! 700 = 7 hundreds. Say: "Seven hundred"!',
        vi: '🎉 Tuyệt vời! 700 = 7 trăm. Nói: "Seven hundred"!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 You learned about hundreds!',
      vi: '🎉 Bạn đã học về hàng trăm!'
    },
    keyPoints: [
      {
        en: '✅ 100 = one hundred, 200 = two hundred, etc.',
        vi: '✅ 100 = one hundred (một trăm), 200 = two hundred (hai trăm), v.v.'
      },
      {
        en: '✅ Count by hundreds: 100, 200, 300, 400, 500...',
        vi: '✅ Đếm nhảy trăm: 100, 200, 300, 400, 500...'
      }
    ],
    vocabularyReview: [
      {
        word: 'HUNDRED',
        translation: 'Trăm',
        example: { 
          en: '💯 "Three hundred" = 300', 
          vi: '💯 "Three hundred" = 300 (Ba trăm)' 
        }
      }
    ]
  }
};

export const G2_M1_L2: LessonContent = {
  lessonId: 'g2-m1-l2',
  introduction: {
    title: {
      en: '🔢 Writing 3-Digit Numbers',
      vi: '🔢 Viết Số Có 3 Chữ Số'
    },
    content: {
      en: '🦉 Now let\'s write BIG numbers! A 3-digit number has: Hundreds, Tens, and Ones. Example: 235 = 2 hundreds + 3 tens + 5 ones. Say: "Two hundred thirty-five". Let\'s practice!',
      vi: '🦉 Bây giờ viết số LỚN! Số có 3 chữ số gồm: Hàng trăm, Hàng chục, Hàng đơn vị. Ví dụ: 235 = 2 trăm + 3 chục + 5 đơn vị. Nói: "Two hundred thirty-five". Luyện tập!'
    }
  },
  exercises: [
    {
      id: 'g2-m1-l2-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🔢 What number is this?\n4 hundreds + 5 tens + 6 ones = ?',
        vi: '🔢 Số này là gì?\n4 trăm + 5 chục + 6 đơn vị = ?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: '456 (Four hundred fifty-six)', isCorrect: true },
        { id: 'opt2', content: '465', isCorrect: false },
        { id: 'opt3', content: '546', isCorrect: false }
      ],
      correctAnswerId: 'opt1',
      explanation: {
        en: '✅ Correct! 456 = "Four hundred fifty-six". Remember: Hundreds first, then tens, then ones!',
        vi: '✅ Đúng! 456 = "Four hundred fifty-six" (Bốn trăm năm mươi sáu). Nhớ: Trăm trước, chục sau, đơn vị cuối!'
      }
    },
    {
      id: 'g2-m1-l2-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🔢 Write this number:\n2 hundreds + 3 tens + 7 ones = ?',
        vi: '🔢 Viết số này:\n2 trăm + 3 chục + 7 đơn vị = ?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 237,
      explanation: {
        en: '✅ Perfect! 237 = "Two hundred thirty-seven"!',
        vi: '✅ Hoàn hảo! 237 = "Two hundred thirty-seven" (Hai trăm ba mươi bảy)!'
      }
    },
    {
      id: 'g2-m1-l2-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🔢 In the number 589, what does the 5 represent?',
        vi: '🔢 Trong số 589, số 5 đại diện cho gì?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: '5 ones (5 đơn vị)', isCorrect: false },
        { id: 'opt2', content: '5 tens (5 chục)', isCorrect: false },
        { id: 'opt3', content: '5 hundreds (5 trăm)', isCorrect: true }
      ],
      correctAnswerId: 'opt3',
      explanation: {
        en: '✅ Correct! The 5 is in the hundreds place, so it means 5 hundreds = 500!',
        vi: '✅ Đúng! Số 5 ở hàng trăm, nên nghĩa là 5 trăm = 500!'
      }
    },
    {
      id: 'g2-m1-l2-ex4',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '🔢 Look at this:\n321 = 3 hundreds + 2 tens + 1 one\nIs this correct?',
        vi: '🔢 Nhìn câu này:\n321 = 3 trăm + 2 chục + 1 đơn vị\nĐúng không?'
      },
      statement: {
        en: '321 = 3 hundreds + 2 tens + 1 one',
        vi: '321 = 3 trăm + 2 chục + 1 đơn vị'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: true,
      explanation: {
        en: '✅ TRUE! 321 = 300 + 20 + 1!',
        vi: '✅ ĐÚNG! 321 = 300 + 20 + 1!'
      }
    },
    {
      id: 'g2-m1-l2-ex5',
      type: ExerciseType.MATCHING,
      question: {
        en: '🔢 Match each number with its expanded form!',
        vi: '🔢 Ghép mỗi số với dạng khai triển!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      leftItems: [
        { id: 'num1', content: '234' },
        { id: 'num2', content: '567' },
        { id: 'num3', content: '789' }
      ],
      rightItems: [
        { id: 'exp1', content: '200 + 30 + 4' },
        { id: 'exp2', content: '500 + 60 + 7' },
        { id: 'exp3', content: '700 + 80 + 9' }
      ],
      correctPairs: [
        { leftId: 'num1', rightId: 'exp1' },
        { leftId: 'num2', rightId: 'exp2' },
        { leftId: 'num3', rightId: 'exp3' }
      ],
      explanation: {
        en: '🎉 Excellent! You understand place value!',
        vi: '🎉 Xuất sắc! Bạn hiểu giá trị hàng!'
      }
    },
    {
      id: 'g2-m1-l2-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🔢 What is the value of 6 in 678?',
        vi: '🔢 Giá trị của số 6 trong 678 là gì?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 600,
      explanation: {
        en: '✅ Perfect! 6 is in the hundreds place, so its value is 600!',
        vi: '✅ Hoàn hảo! 6 ở hàng trăm, nên giá trị là 600!'
      }
    },
    {
      id: 'g2-m1-l2-ex7',
      type: ExerciseType.DRAG_DROP,
      question: {
        en: '🔢 Build the number 345!\nDrag the correct parts:',
        vi: '🔢 Xây dựng số 345!\nKéo các phần đúng:'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'h3', content: '300' },
        { id: 't4', content: '40' },
        { id: 'o5', content: '5' },
        { id: 'wrong1', content: '30' },
        { id: 'wrong2', content: '50' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: 'Hundreds', vi: 'Trăm' } },
        { id: 'zone2', label: { en: 'Tens', vi: 'Chục' } },
        { id: 'zone3', label: { en: 'Ones', vi: 'Đơn vị' } }
      ],
      correctPlacements: [
        { itemId: 'h3', zoneId: 'zone1' },
        { itemId: 't4', zoneId: 'zone2' },
        { itemId: 'o5', zoneId: 'zone3' }
      ],
      explanation: {
        en: '🎉 Great! 345 = 300 + 40 + 5!',
        vi: '🎉 Giỏi! 345 = 300 + 40 + 5!'
      }
    },
    {
      id: 'g2-m1-l2-ex8',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎯 Challenge! Write the number:\nEight hundred ninety-two = ?',
        vi: '🎯 Thử thách! Viết số:\nEight hundred ninety-two = ?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 892,
      explanation: {
        en: '🎉 Amazing! "Eight hundred ninety-two" = 892!',
        vi: '🎉 Tuyệt vời! "Eight hundred ninety-two" = 892!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 You can write 3-digit numbers!',
      vi: '🎉 Bạn có thể viết số 3 chữ số!'
    },
    keyPoints: [
      {
        en: '✅ 3-digit numbers: Hundreds + Tens + Ones',
        vi: '✅ Số 3 chữ số: Trăm + Chục + Đơn vị'
      }
    ],
    vocabularyReview: [
      {
        word: 'PLACE VALUE',
        translation: 'Giá trị hàng',
        example: { 
          en: '🔢 "In 456: 4 is hundreds, 5 is tens, 6 is ones"', 
          vi: '🔢 "Trong 456: 4 là hàng trăm, 5 là hàng chục, 6 là hàng đơn vị"' 
        }
      }
    ]
  }
};


// LESSON 3: Comparing 3-Digit Numbers
export const G2_M1_L3: LessonContent = {
  lessonId: 'g2-m1-l3',
  introduction: {
    title: {
      en: '🔍 Comparing Big Numbers',
      vi: '🔍 So Sánh Số Lớn'
    },
    content: {
      en: '🦉 Now let\'s compare BIG numbers! To compare 235 and 189, look at hundreds first: 2 hundreds > 1 hundred, so 235 > 189! If hundreds are the same, check tens. If tens are the same, check ones. Let\'s practice!',
      vi: '🦉 Bây giờ so sánh số LỚN! Để so sánh 235 và 189, nhìn hàng trăm trước: 2 trăm > 1 trăm, nên 235 > 189! Nếu trăm bằng nhau, kiểm tra chục. Nếu chục bằng nhau, kiểm tra đơn vị. Luyện tập!'
    }
  },
  exercises: [
    {
      id: 'g2-m1-l3-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🔢 Which number is BIGGER?\n345 or 289',
        vi: '🔢 Số nào LỚN HƠN?\n345 hay 289'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: '345', isCorrect: true },
        { id: 'opt2', content: '289', isCorrect: false },
        { id: 'opt3', content: 'Same (Bằng nhau)', isCorrect: false }
      ],
      correctAnswerId: 'opt1',
      explanation: {
        en: '✅ Correct! 345 > 289. Look at hundreds: 3 > 2, so 345 is bigger!',
        vi: '✅ Đúng! 345 > 289. Nhìn hàng trăm: 3 > 2, nên 345 lớn hơn!'
      }
    },
    {
      id: 'g2-m1-l3-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🔢 Which symbol is correct?\n567 ___ 543',
        vi: '🔢 Dấu nào đúng?\n567 ___ 543'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: '567 > 543', isCorrect: true },
        { id: 'opt2', content: '567 < 543', isCorrect: false },
        { id: 'opt3', content: '567 = 543', isCorrect: false }
      ],
      correctAnswerId: 'opt1',
      explanation: {
        en: '✅ Perfect! 567 > 543. Hundreds are same (5=5), but tens: 6 > 4!',
        vi: '✅ Hoàn hảo! 567 > 543. Trăm bằng nhau (5=5), nhưng chục: 6 > 4!'
      }
    },
    {
      id: 'g2-m1-l3-ex3',
      type: ExerciseType.SORTING,
      question: {
        en: '📊 Put these numbers in order from SMALLEST to BIGGEST!',
        vi: '📊 Sắp xếp các số từ NHỎ đến LỚN!'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      items: [
        { id: 'num1', content: '234' },
        { id: 'num2', content: '567' },
        { id: 'num3', content: '123' },
        { id: 'num4', content: '456' }
      ],
      correctOrder: ['num3', 'num1', 'num4', 'num2'],
      sortCriteria: {
        en: 'Smallest to Biggest',
        vi: 'Từ nhỏ đến lớn'
      },
      explanation: {
        en: '🎉 Excellent! Correct order: 123, 234, 456, 567!',
        vi: '🎉 Xuất sắc! Thứ tự đúng: 123, 234, 456, 567!'
      }
    },
    {
      id: 'g2-m1-l3-ex4',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '🔢 Look at this:\n678 > 687\nIs this correct?',
        vi: '🔢 Nhìn câu này:\n678 > 687\nĐúng không?'
      },
      statement: {
        en: '678 is greater than 687',
        vi: '678 lớn hơn 687'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: false,
      explanation: {
        en: '❌ FALSE! 678 < 687. Hundreds are same (6=6), but tens: 7 < 8!',
        vi: '❌ SAI! 678 < 687. Trăm bằng nhau (6=6), nhưng chục: 7 < 8!'
      }
    },
    {
      id: 'g2-m1-l3-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🔢 Which number is the SMALLEST?\n456, 465, 445',
        vi: '🔢 Số nào NHỎ NHẤT?\n456, 465, 445'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: '456', isCorrect: false },
        { id: 'opt2', content: '465', isCorrect: false },
        { id: 'opt3', content: '445', isCorrect: true }
      ],
      correctAnswerId: 'opt3',
      explanation: {
        en: '✅ Correct! 445 is smallest. All have 4 hundreds, but 445 has only 4 tens!',
        vi: '✅ Đúng! 445 nhỏ nhất. Đều có 4 trăm, nhưng 445 chỉ có 4 chục!'
      }
    },
    {
      id: 'g2-m1-l3-ex6',
      type: ExerciseType.MATCHING,
      question: {
        en: '🔢 Match each comparison with the correct symbol!',
        vi: '🔢 Ghép mỗi phép so sánh với dấu đúng!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      leftItems: [
        { id: 'comp1', content: '234 ___ 243' },
        { id: 'comp2', content: '567 ___ 567' },
        { id: 'comp3', content: '789 ___ 678' }
      ],
      rightItems: [
        { id: 'sym1', content: '<' },
        { id: 'sym2', content: '=' },
        { id: 'sym3', content: '>' }
      ],
      correctPairs: [
        { leftId: 'comp1', rightId: 'sym1' },
        { leftId: 'comp2', rightId: 'sym2' },
        { leftId: 'comp3', rightId: 'sym3' }
      ],
      explanation: {
        en: '🎉 Perfect! 234 < 243, 567 = 567, 789 > 678!',
        vi: '🎉 Hoàn hảo! 234 < 243, 567 = 567, 789 > 678!'
      }
    },
    {
      id: 'g2-m1-l3-ex7',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🔢 What is the biggest 3-digit number you can make with: 3, 7, 5?',
        vi: '🔢 Số lớn nhất có 3 chữ số bạn có thể tạo từ: 3, 7, 5?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 753,
      explanation: {
        en: '🎉 Excellent! 753 is the biggest. Put largest digit first: 7, then 5, then 3!',
        vi: '🎉 Xuất sắc! 753 là lớn nhất. Đặt chữ số lớn nhất trước: 7, rồi 5, rồi 3!'
      }
    },
    {
      id: 'g2-m1-l3-ex8',
      type: ExerciseType.DRAG_DROP,
      question: {
        en: '🔢 Drag the correct symbol to compare these numbers!',
        vi: '🔢 Kéo dấu đúng để so sánh các số!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'gt', content: '>' },
        { id: 'lt', content: '<' },
        { id: 'eq', content: '=' }
      ],
      dropZones: [
        { id: 'zone1', label: { en: '456 ___ 654', vi: '456 ___ 654' } },
        { id: 'zone2', label: { en: '789 ___ 789', vi: '789 ___ 789' } }
      ],
      correctPlacements: [
        { itemId: 'lt', zoneId: 'zone1' },
        { itemId: 'eq', zoneId: 'zone2' }
      ],
      explanation: {
        en: '🎉 Great! 456 < 654 and 789 = 789!',
        vi: '🎉 Giỏi! 456 < 654 và 789 = 789!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 You can compare big numbers!',
      vi: '🎉 Bạn có thể so sánh số lớn!'
    },
    keyPoints: [
      {
        en: '✅ Compare hundreds first, then tens, then ones',
        vi: '✅ So sánh trăm trước, rồi chục, rồi đơn vị'
      },
      {
        en: '✅ Use >, <, = to compare numbers',
        vi: '✅ Dùng >, <, = để so sánh số'
      }
    ],
    vocabularyReview: [
      {
        word: 'COMPARE',
        translation: 'So sánh',
        example: { 
          en: '🔍 "Compare 345 and 289"', 
          vi: '🔍 "So sánh 345 và 289"' 
        }
      },
      {
        word: 'BIGGER / GREATER',
        translation: 'Lớn hơn',
        example: { 
          en: '📈 "345 is bigger than 289"', 
          vi: '📈 "345 lớn hơn 289"' 
        }
      }
    ]
  }
};

// LESSON 4: Counting by 10s and 100s
export const G2_M1_L4: LessonContent = {
  lessonId: 'g2-m1-l4',
  introduction: {
    title: {
      en: '🚀 Skip Counting - Fast Counting!',
      vi: '🚀 Đếm Nhảy - Đếm Nhanh!'
    },
    content: {
      en: '🦉 Let\'s learn SKIP COUNTING! Instead of counting 1, 2, 3, 4... we can jump! Count by 10s: 10, 20, 30, 40, 50! Count by 100s: 100, 200, 300, 400, 500! It\'s much faster!',
      vi: '🦉 Học ĐẾM NHẢY! Thay vì đếm 1, 2, 3, 4... chúng ta có thể nhảy! Đếm nhảy 10: 10, 20, 30, 40, 50! Đếm nhảy 100: 100, 200, 300, 400, 500! Nhanh hơn nhiều!'
    }
  },
  exercises: [
    {
      id: 'g2-m1-l4-ex1',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🔢 Count by 10s:\n10, 20, 30, 40, ?\nWhat comes next?',
        vi: '🔢 Đếm nhảy 10:\n10, 20, 30, 40, ?\nSố tiếp theo là gì?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 50,
      explanation: {
        en: '✅ Correct! 50. Count by 10s: 10, 20, 30, 40, 50!',
        vi: '✅ Đúng! 50. Đếm nhảy 10: 10, 20, 30, 40, 50!'
      }
    },
    {
      id: 'g2-m1-l4-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🔢 Count by 100s:\n100, 200, 300, ?\nWhat comes next?',
        vi: '🔢 Đếm nhảy 100:\n100, 200, 300, ?\nSố tiếp theo là gì?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 400,
      explanation: {
        en: '✅ Perfect! 400. Count by 100s: 100, 200, 300, 400!',
        vi: '✅ Hoàn hảo! 400. Đếm nhảy 100: 100, 200, 300, 400!'
      }
    },
    {
      id: 'g2-m1-l4-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🎯 Fill in the blank:\n250, 260, 270, ___, 290',
        vi: '🎯 Điền vào chỗ trống:\n250, 260, 270, ___, 290'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: '275', isCorrect: false },
        { id: 'opt2', content: '280', isCorrect: true },
        { id: 'opt3', content: '285', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '🎉 Excellent! 280. We\'re counting by 10s: 250, 260, 270, 280, 290!',
        vi: '🎉 Xuất sắc! 280. Đang đếm nhảy 10: 250, 260, 270, 280, 290!'
      }
    },
    {
      id: 'g2-m1-l4-ex4',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '🔢 Look at this pattern:\n500, 600, 700, 800\nAre we counting by 100s?',
        vi: '🔢 Nhìn quy luật này:\n500, 600, 700, 800\nĐang đếm nhảy 100 phải không?'
      },
      statement: {
        en: 'This pattern counts by 100s',
        vi: 'Quy luật này đếm nhảy 100'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: true,
      explanation: {
        en: '✅ TRUE! Each number increases by 100!',
        vi: '✅ ĐÚNG! Mỗi số tăng thêm 100!'
      }
    },
    {
      id: 'g2-m1-l4-ex5',
      type: ExerciseType.SORTING,
      question: {
        en: '🔢 Complete this pattern! Put in order:\n120, ___, ___, 150',
        vi: '🔢 Hoàn thành quy luật! Sắp xếp theo thứ tự:\n120, ___, ___, 150'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      items: [
        { id: 'n1', content: '120' },
        { id: 'n2', content: '130' },
        { id: 'n3', content: '140' },
        { id: 'n4', content: '150' }
      ],
      correctOrder: ['n1', 'n2', 'n3', 'n4'],
      sortCriteria: {
        en: 'Count by 10s',
        vi: 'Đếm nhảy 10'
      },
      explanation: {
        en: '🎉 Perfect! 120, 130, 140, 150 - counting by 10s!',
        vi: '🎉 Hoàn hảo! 120, 130, 140, 150 - đếm nhảy 10!'
      }
    },
    {
      id: 'g2-m1-l4-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🔢 What comes before?\n___, 400, 500, 600',
        vi: '🔢 Số nào đứng trước?\n___, 400, 500, 600'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 300,
      explanation: {
        en: '✅ Correct! 300 comes before 400 when counting by 100s!',
        vi: '✅ Đúng! 300 đứng trước 400 khi đếm nhảy 100!'
      }
    },
    {
      id: 'g2-m1-l4-ex7',
      type: ExerciseType.MATCHING,
      question: {
        en: '🔢 Match each pattern with what it counts by!',
        vi: '🔢 Ghép mỗi quy luật với cách đếm!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      leftItems: [
        { id: 'p1', content: '10, 20, 30, 40' },
        { id: 'p2', content: '100, 200, 300, 400' },
        { id: 'p3', content: '150, 160, 170, 180' }
      ],
      rightItems: [
        { id: 'c1', content: 'Count by 10s' },
        { id: 'c2', content: 'Count by 100s' },
        { id: 'c3', content: 'Count by 10s' }
      ],
      correctPairs: [
        { leftId: 'p1', rightId: 'c1' },
        { leftId: 'p2', rightId: 'c2' },
        { leftId: 'p3', rightId: 'c3' }
      ],
      explanation: {
        en: '🎉 Excellent! You can identify patterns!',
        vi: '🎉 Xuất sắc! Bạn có thể nhận biết quy luật!'
      }
    },
    {
      id: 'g2-m1-l4-ex8',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎯 Challenge! Continue the pattern:\n350, 450, 550, ?\nWhat comes next?',
        vi: '🎯 Thử thách! Tiếp tục quy luật:\n350, 450, 550, ?\nSố tiếp theo là gì?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 650,
      explanation: {
        en: '🎉 Amazing! 650. This pattern counts by 100s!',
        vi: '🎉 Tuyệt vời! 650. Quy luật này đếm nhảy 100!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 You learned skip counting!',
      vi: '🎉 Bạn đã học đếm nhảy!'
    },
    keyPoints: [
      {
        en: '✅ Count by 10s: 10, 20, 30, 40, 50...',
        vi: '✅ Đếm nhảy 10: 10, 20, 30, 40, 50...'
      },
      {
        en: '✅ Count by 100s: 100, 200, 300, 400, 500...',
        vi: '✅ Đếm nhảy 100: 100, 200, 300, 400, 500...'
      },
      {
        en: '✅ Skip counting is faster than counting by 1s!',
        vi: '✅ Đếm nhảy nhanh hơn đếm từng số một!'
      }
    ],
    vocabularyReview: [
      {
        word: 'SKIP COUNTING',
        translation: 'Đếm nhảy',
        example: { 
          en: '🚀 "Count by 10s: 10, 20, 30..."', 
          vi: '🚀 "Đếm nhảy 10: 10, 20, 30..."' 
        }
      },
      {
        word: 'PATTERN',
        translation: 'Quy luật',
        example: { 
          en: '🔢 "Find the pattern: 100, 200, 300..."', 
          vi: '🔢 "Tìm quy luật: 100, 200, 300..."' 
        }
      }
    ]
  }
};
