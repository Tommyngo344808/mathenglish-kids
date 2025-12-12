import { LessonContent, ExerciseType, DifficultyLevel } from '../../types/exercise';

/**
 * GRADE 4 - MODULE 1: LARGE NUMBERS
 * Learning Objectives:
 * - Understand place value up to hundred thousands
 * - Read and write large numbers
 * - Compare and order large numbers
 * 
 * NOTE: Grade 4 uses PRIMARILY ENGLISH (85% English, 15% Vietnamese)
 */

// LESSON 1: Ten Thousands
export const G4_M1_L1: LessonContent = {
  lessonId: 'g4-m1-l1',
  introduction: {
    title: {
      en: '🔢 Ten Thousands - Big Numbers!',
      vi: '🔢 Hàng Chục Nghìn - Số Lớn!'
    },
    content: {
      en: '🦉 Welcome to BIG NUMBERS! Today we learn about TEN THOUSANDS. Numbers can be very large! We use place value: Ones, Tens, Hundreds, Thousands, Ten Thousands. Example: 45,678 = 4 ten thousands + 5 thousands + 6 hundreds + 7 tens + 8 ones. Let\'s master large numbers!',
      vi: '🦉 Chào mừng đến SỐ LỚN! Hôm nay học HÀNG CHỤC NGHÌN. Số có thể rất lớn! Dùng giá trị hàng: Đơn vị, Chục, Trăm, Nghìn, Chục nghìn.'
    }
  },
  exercises: [
    {
      id: 'g4-m1-l1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🔢 What is the place value of 7 in 47,325?',
        vi: '🔢 Giá trị hàng của số 7 trong 47,325 là gì?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: 'Hundreds', isCorrect: false },
        { id: 'opt2', content: 'Thousands', isCorrect: true },
        { id: 'opt3', content: 'Ten thousands', isCorrect: false },
        { id: 'opt4', content: 'Tens', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '✅ Correct! The 7 is in the thousands place. 47,325 = 4 ten thousands + 7 thousands!',
        vi: '✅ Đúng! Số 7 ở hàng nghìn. 47,325 = 4 chục nghìn + 7 nghìn!'
      }
    },
    {
      id: 'g4-m1-l1-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🔢 Write this number in digits:\nThirty-two thousand, five hundred = ?',
        vi: '🔢 Viết số này bằng chữ số:\nThirty-two thousand, five hundred = ?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 32500,
      explanation: {
        en: '✅ Perfect! 32,500 is correct. Say: "Thirty-two thousand, five hundred"!',
        vi: '✅ Hoàn hảo! 32,500 đúng rồi!'
      }
    },
    {
      id: 'g4-m1-l1-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🔢 Which number is LARGER?\n45,678 or 54,321?',
        vi: '🔢 Số nào LỚN HƠN?\n45,678 hay 54,321?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: '45,678', isCorrect: false },
        { id: 'opt2', content: '54,321', isCorrect: true },
        { id: 'opt3', content: 'They are equal', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '✅ Excellent! 54,321 > 45,678 because 5 ten thousands > 4 ten thousands!',
        vi: '✅ Xuất sắc! 54,321 > 45,678 vì 5 chục nghìn > 4 chục nghìn!'
      }
    },
    {
      id: 'g4-m1-l1-ex4',
      type: ExerciseType.MATCHING,
      question: {
        en: '🔢 Match each number with its word form!',
        vi: '🔢 Ghép mỗi số với dạng chữ!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      leftItems: [
        { id: 'num1', content: '10,000' },
        { id: 'num2', content: '25,000' },
        { id: 'num3', content: '50,000' },
        { id: 'num4', content: '99,000' }
      ],
      rightItems: [
        { id: 'word1', content: 'Ten thousand' },
        { id: 'word2', content: 'Twenty-five thousand' },
        { id: 'word3', content: 'Fifty thousand' },
        { id: 'word4', content: 'Ninety-nine thousand' }
      ],
      correctPairs: [
        { leftId: 'num1', rightId: 'word1' },
        { leftId: 'num2', rightId: 'word2' },
        { leftId: 'num3', rightId: 'word3' },
        { leftId: 'num4', rightId: 'word4' }
      ],
      explanation: {
        en: '🎉 Great matching! You can read large numbers!',
        vi: '🎉 Ghép tuyệt vời! Bạn đọc được số lớn!'
      }
    },
    {
      id: 'g4-m1-l1-ex5',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '🔢 In the number 38,456, the 3 represents 3 ten thousands.\nTRUE or FALSE?',
        vi: '🔢 Trong số 38,456, số 3 đại diện cho 3 chục nghìn.\nTRUE hay FALSE?'
      },
      statement: {
        en: 'The 3 in 38,456 represents 3 ten thousands',
        vi: 'Số 3 trong 38,456 đại diện cho 3 chục nghìn'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: true,
      explanation: {
        en: '✅ TRUE! The 3 is in the ten thousands place, so it represents 30,000!',
        vi: '✅ ĐÚNG! Số 3 ở hàng chục nghìn, nên đại diện cho 30,000!'
      }
    },
    {
      id: 'g4-m1-l1-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🔢 What is the value of 6 in 67,890?',
        vi: '🔢 Giá trị của số 6 trong 67,890 là gì?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 60000,
      explanation: {
        en: '✅ Perfect! The 6 is in the ten thousands place, so its value is 60,000!',
        vi: '✅ Hoàn hảo! Số 6 ở hàng chục nghìn, nên giá trị là 60,000!'
      }
    },
    {
      id: 'g4-m1-l1-ex7',
      type: ExerciseType.SORTING,
      question: {
        en: '📊 Put these numbers in order from SMALLEST to LARGEST!',
        vi: '📊 Sắp xếp các số từ NHỎ đến LỚN!'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      items: [
        { id: 'n1', content: '23,456' },
        { id: 'n2', content: '56,789' },
        { id: 'n3', content: '12,345' },
        { id: 'n4', content: '45,678' }
      ],
      correctOrder: ['n3', 'n1', 'n4', 'n2'],
      sortCriteria: {
        en: 'Smallest to Largest',
        vi: 'Từ nhỏ đến lớn'
      },
      explanation: {
        en: '🎉 Perfect! Correct order: 12,345, 23,456, 45,678, 56,789!',
        vi: '🎉 Hoàn hảo! Thứ tự đúng: 12,345, 23,456, 45,678, 56,789!'
      }
    },
    {
      id: 'g4-m1-l1-ex8',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎯 Challenge! Write in digits:\nEighty-seven thousand, six hundred fifty-four = ?',
        vi: '🎯 Thử thách! Viết bằng chữ số:\nEighty-seven thousand, six hundred fifty-four = ?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 87654,
      explanation: {
        en: '🎉 Amazing! 87,654 is correct! You\'re a large number expert!',
        vi: '🎉 Tuyệt vời! 87,654 đúng rồi! Bạn là chuyên gia số lớn!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 You mastered ten thousands!',
      vi: '🎉 Bạn đã thành thạo hàng chục nghìn!'
    },
    keyPoints: [
      {
        en: '✅ Place value: Ones, Tens, Hundreds, Thousands, Ten Thousands',
        vi: '✅ Giá trị hàng: Đơn vị, Chục, Trăm, Nghìn, Chục nghìn'
      },
      {
        en: '✅ Compare numbers by looking at the largest place value first',
        vi: '✅ So sánh số bằng cách nhìn giá trị hàng lớn nhất trước'
      },
      {
        en: '✅ Read large numbers with commas: 45,678 = "Forty-five thousand, six hundred seventy-eight"',
        vi: '✅ Đọc số lớn có dấu phẩy: 45,678'
      }
    ],
    vocabularyReview: [
      {
        word: 'TEN THOUSAND',
        translation: 'Chục nghìn',
        example: { 
          en: '🔢 "30,000 = Thirty thousand"', 
          vi: '🔢 "30,000 = Ba mươi nghìn"' 
        }
      },
      {
        word: 'PLACE VALUE',
        translation: 'Giá trị hàng',
        example: { 
          en: '🔢 "The place value of 5 in 52,000 is ten thousands"', 
          vi: '🔢 "Giá trị hàng của 5 trong 52,000 là chục nghìn"' 
        }
      },
      {
        word: 'DIGIT',
        translation: 'Chữ số',
        example: { 
          en: '🔢 "45,678 has 5 digits"', 
          vi: '🔢 "45,678 có 5 chữ số"' 
        }
      }
    ]
  }
};

// LESSON 2: Hundred Thousands
export const G4_M1_L2: LessonContent = {
  lessonId: 'g4-m1-l2',
  introduction: {
    title: {
      en: '🔢 Hundred Thousands - Even Bigger!',
      vi: '🔢 Hàng Trăm Nghìn - Còn Lớn Hơn!'
    },
    content: {
      en: '🦉 Now we go EVEN BIGGER! Hundred thousands is the next place value. Example: 234,567 = 2 hundred thousands + 3 ten thousands + 4 thousands + 5 hundreds + 6 tens + 7 ones. These are 6-digit numbers! Let\'s practice!',
      vi: '🦉 Bây giờ còn LỚN HƠN! Trăm nghìn là giá trị hàng tiếp theo. Đây là số có 6 chữ số!'
    }
  },
  exercises: [
    {
      id: 'g4-m1-l2-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🔢 What is the place value of 3 in 345,678?',
        vi: '🔢 Giá trị hàng của số 3 trong 345,678 là gì?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: 'Ten thousands', isCorrect: false },
        { id: 'opt2', content: 'Hundred thousands', isCorrect: true },
        { id: 'opt3', content: 'Thousands', isCorrect: false },
        { id: 'opt4', content: 'Hundreds', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '✅ Correct! The 3 is in the hundred thousands place. The first digit in a 6-digit number!',
        vi: '✅ Đúng! Số 3 ở hàng trăm nghìn. Chữ số đầu tiên trong số 6 chữ số!'
      }
    },
    {
      id: 'g4-m1-l2-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🔢 Write in digits:\nFour hundred fifty thousand = ?',
        vi: '🔢 Viết bằng chữ số:\nFour hundred fifty thousand = ?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 450000,
      explanation: {
        en: '✅ Perfect! 450,000 is correct. Say: "Four hundred fifty thousand"!',
        vi: '✅ Hoàn hảo! 450,000 đúng rồi!'
      }
    },
    {
      id: 'g4-m1-l2-ex3',
      type: ExerciseType.SORTING,
      question: {
        en: '📊 Sort these numbers from SMALLEST to LARGEST!',
        vi: '📊 Sắp xếp các số từ NHỎ đến LỚN!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      items: [
        { id: 'n1', content: '234,567' },
        { id: 'n2', content: '123,456' },
        { id: 'n3', content: '567,890' },
        { id: 'n4', content: '345,678' }
      ],
      correctOrder: ['n2', 'n1', 'n4', 'n3'],
      sortCriteria: {
        en: 'Smallest to Largest',
        vi: 'Từ nhỏ đến lớn'
      },
      explanation: {
        en: '🎉 Excellent! You understand place value well!',
        vi: '🎉 Xuất sắc! Bạn hiểu rõ giá trị hàng!'
      }
    },
    {
      id: 'g4-m1-l2-ex4',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '🔢 678,901 is greater than 687,901.\nTRUE or FALSE?',
        vi: '🔢 678,901 lớn hơn 687,901.\nTRUE hay FALSE?'
      },
      statement: {
        en: '678,901 > 687,901',
        vi: '678,901 > 687,901'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: false,
      explanation: {
        en: '❌ FALSE! 678,901 < 687,901 because 67 < 68 in the ten thousands place!',
        vi: '❌ SAI! 678,901 < 687,901 vì 67 < 68 ở hàng chục nghìn!'
      }
    },
    {
      id: 'g4-m1-l2-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🔢 What is the value of 5 in 567,890?',
        vi: '🔢 Giá trị của số 5 trong 567,890 là gì?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 500000,
      explanation: {
        en: '✅ Perfect! The 5 is in the hundred thousands place, so its value is 500,000!',
        vi: '✅ Hoàn hảo! Số 5 ở hàng trăm nghìn, nên giá trị là 500,000!'
      }
    },
    {
      id: 'g4-m1-l2-ex6',
      type: ExerciseType.MATCHING,
      question: {
        en: '🔢 Match each number with its word form!',
        vi: '🔢 Ghép mỗi số với dạng chữ!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      leftItems: [
        { id: 'num1', content: '100,000' },
        { id: 'num2', content: '250,000' },
        { id: 'num3', content: '500,000' },
        { id: 'num4', content: '999,000' }
      ],
      rightItems: [
        { id: 'word1', content: 'One hundred thousand' },
        { id: 'word2', content: 'Two hundred fifty thousand' },
        { id: 'word3', content: 'Five hundred thousand' },
        { id: 'word4', content: 'Nine hundred ninety-nine thousand' }
      ],
      correctPairs: [
        { leftId: 'num1', rightId: 'word1' },
        { leftId: 'num2', rightId: 'word2' },
        { leftId: 'num3', rightId: 'word3' },
        { leftId: 'num4', rightId: 'word4' }
      ],
      explanation: {
        en: '🎉 Great! You can read very large numbers!',
        vi: '🎉 Giỏi! Bạn đọc được số rất lớn!'
      }
    },
    {
      id: 'g4-m1-l2-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🔢 Which number is closest to 500,000?\n456,789 or 543,210?',
        vi: '🔢 Số nào gần 500,000 nhất?\n456,789 hay 543,210?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'opt1', content: '456,789', isCorrect: false },
        { id: 'opt2', content: '543,210', isCorrect: true },
        { id: 'opt3', content: 'Both are equal distance', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '✅ Correct! 543,210 is closer. Distance: 500,000 - 456,789 = 43,211 vs 543,210 - 500,000 = 43,210!',
        vi: '✅ Đúng! 543,210 gần hơn!'
      }
    },
    {
      id: 'g4-m1-l2-ex8',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🎯 Challenge! Write in digits:\nSeven hundred eighty-nine thousand, twelve = ?',
        vi: '🎯 Thử thách! Viết bằng chữ số:\nSeven hundred eighty-nine thousand, twelve = ?'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      correctAnswer: 789012,
      explanation: {
        en: '🎉 Amazing! 789,012 is correct! You\'re a master of large numbers!',
        vi: '🎉 Tuyệt vời! 789,012 đúng rồi! Bạn là bậc thầy số lớn!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 You mastered hundred thousands!',
      vi: '🎉 Bạn đã thành thạo hàng trăm nghìn!'
    },
    keyPoints: [
      {
        en: '✅ Hundred thousands is the first digit in a 6-digit number',
        vi: '✅ Trăm nghìn là chữ số đầu tiên trong số 6 chữ số'
      },
      {
        en: '✅ Compare large numbers by place value: hundred thousands, then ten thousands, etc.',
        vi: '✅ So sánh số lớn theo giá trị hàng: trăm nghìn, rồi chục nghìn, v.v.'
      },
      {
        en: '✅ Read 6-digit numbers: 345,678 = "Three hundred forty-five thousand, six hundred seventy-eight"',
        vi: '✅ Đọc số 6 chữ số: 345,678'
      }
    ],
    vocabularyReview: [
      {
        word: 'HUNDRED THOUSAND',
        translation: 'Trăm nghìn',
        example: { 
          en: '🔢 "500,000 = Five hundred thousand"', 
          vi: '🔢 "500,000 = Năm trăm nghìn"' 
        }
      },
      {
        word: 'EXPANDED FORM',
        translation: 'Dạng khai triển',
        example: { 
          en: '🔢 "234,567 = 200,000 + 30,000 + 4,000 + 500 + 60 + 7"', 
          vi: '🔢 "234,567 = 200,000 + 30,000 + 4,000 + 500 + 60 + 7"' 
        }
      }
    ]
  }
};
