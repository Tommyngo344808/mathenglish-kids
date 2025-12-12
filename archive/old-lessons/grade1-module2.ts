import { LessonContent, ExerciseType, DifficultyLevel } from '../../types/exercise';

/**
 * GRADE 1 - MODULE 2: COMPARISON FARM
 * Learning Objectives:
 * - Compare numbers using >, <, =
 * - Understand concepts of more, less, equal
 * - Use comparison vocabulary in English
 */

// LESSON 1: More and Less (Nhiều hơn và Ít hơn)
export const G1_M2_L1: LessonContent = {
  lessonId: 'g1-m2-l1',
  introduction: {
    title: {
      en: '🚜 Welcome to Comparison Farm - More and Less',
      vi: '🚜 Chào mừng đến Nông Trại So Sánh - Nhiều hơn và Ít hơn'
    },
    content: {
      en: '🦉 Hello farmers! Today we visit the farm to learn about MORE and LESS. Farmer John has chickens and cows. Let\'s count and compare! Which animal does he have MORE of? Which does he have LESS of?',
      vi: '🦉 Xin chào các bạn nông dân nhỏ! Hôm nay chúng ta đến nông trại để học về NHIỀU HƠN và ÍT HƠN. Bác John có gà và bò. Hãy đếm và so sánh! Bác có con vật nào NHIỀU HƠN? Con vật nào ÍT HƠN?'
    }
  },
  exercises: [
    {
      id: 'g1-m2-l1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🐔 Look at the chickens: 🐔🐔🐔🐔🐔 (5 chickens)\n🐄 Look at the cows: 🐄🐄🐄 (3 cows)\n\nWhich group has MORE animals?',
        vi: '🐔 Nhìn những con gà: 🐔🐔🐔🐔🐔 (5 con gà)\n🐄 Nhìn những con bò: 🐄🐄🐄 (3 con bò)\n\nNhóm nào có NHIỀU con vật HƠN?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: 'Chickens (Gà) - 5 con', isCorrect: true },
        { id: 'opt2', content: 'Cows (Bò) - 3 con', isCorrect: false },
        { id: 'opt3', content: 'Same (Bằng nhau)', isCorrect: false }
      ],
      correctAnswerId: 'opt1',
      hints: [
        {
          text: { 
            en: '🦉 Count carefully! 5 chickens and 3 cows. Which number is bigger? 5 is MORE than 3!', 
            vi: '🦉 Đếm cẩn thận! 5 con gà và 3 con bò. Số nào lớn hơn? 5 NHIỀU HƠN 3!' 
          },
          cost: 2
        }
      ],
      explanation: {
        en: '🎉 Correct! "5 is MORE than 3" or "5 is GREATER than 3". We say: "There are MORE chickens than cows." Practice: "5 is more than 3"',
        vi: '🎉 Đúng rồi! "5 NHIỀU HƠN 3" hoặc "5 LỚN HƠN 3". Chúng ta nói: "There are MORE chickens than cows" (Có NHIỀU gà hơn bò). Luyện tập: "5 is more than 3"'
      }
    },
    {
      id: 'g1-m2-l1-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🐷 Look at the pigs: 🐷🐷\n🐑 Look at the sheep: 🐑🐑🐑🐑🐑🐑\nWhich does the farm have LESS of?',
        vi: '🐷 Nhìn những con lợn: 🐷🐷\n🐑 Nhìn những con cừu: 🐑🐑🐑🐑🐑🐑\nNông trại có con vật nào ÍT HƠN?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: 'Pigs (Lợn)', isCorrect: true },
        { id: 'opt2', content: 'Sheep (Cừu)', isCorrect: false },
        { id: 'opt3', content: 'Same (Bằng nhau)', isCorrect: false }
      ],
      correctAnswerId: 'opt1',
      explanation: {
        en: '✅ Perfect! "2 is LESS than 6". We say: "There are FEWER pigs than sheep" or "There are LESS pigs." Remember: LESS means smaller number!',
        vi: '✅ Hoàn hảo! "2 ÍT HƠN 6". Chúng ta nói: "There are FEWER pigs than sheep" (Có ÍT lợn hơn cừu). Nhớ: LESS nghĩa là số nhỏ hơn!'
      }
    },
    {
      id: 'g1-m2-l1-ex3',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '🌾 Look at the picture:\n7 hay bales (bó cỏ khô): 🌾🌾🌾🌾🌾🌾🌾\n4 tractors (máy kéo): 🚜🚜🚜🚜\n\nIs 7 MORE than 4?',
        vi: '🌾 Nhìn vào hình:\n7 bó cỏ khô: 🌾🌾🌾🌾🌾🌾🌾\n4 máy kéo: 🚜🚜🚜🚜\n\n7 có NHIỀU HƠN 4 không?'
      },
      statement: {
        en: '7 is MORE than 4',
        vi: '7 NHIỀU HƠN 4'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: true,
      explanation: {
        en: '✅ TRUE! 7 is MORE than 4. We can say: "Seven is greater than four" or "Seven is more than four".',
        vi: '✅ ĐÚNG! 7 NHIỀU HƠN 4. Chúng ta có thể nói: "Seven is greater than four" hoặc "Seven is more than four".'
      }
    },
    {
      id: 'g1-m2-l1-ex4',
      type: ExerciseType.DRAG_DROP,
      question: {
        en: '🦉 Help sort the animals! Drag each group to the correct box: MORE or LESS.',
        vi: '🦉 Giúp sắp xếp động vật! Kéo mỗi nhóm vào ô đúng: NHIỀU HƠN hoặc ÍT HƠN.'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 20,
      draggableItems: [
        { id: 'item1', content: '8 ducks 🦆' },
        { id: 'item2', content: '3 horses 🐴' },
        { id: 'item3', content: '9 rabbits 🐰' }
      ],
      dropZones: [
        {
          id: 'zone1',
          label: { en: 'MORE than 5', vi: 'NHIỀU HƠN 5' },
          correctItemIds: ['item1', 'item3']
        },
        {
          id: 'zone2',
          label: { en: 'LESS than 5', vi: 'ÍT HƠN 5' },
          correctItemIds: ['item2']
        }
      ],
      explanation: {
        en: '🎯 Great job! 8 and 9 are MORE than 5. Only 3 is LESS than 5. Remember: MORE = bigger number, LESS = smaller number!',
        vi: '🎯 Giỏi lắm! 8 và 9 NHIỀU HƠN 5. Chỉ có 3 ÍT HƠN 5. Nhớ: MORE = số lớn hơn, LESS = số nhỏ hơn!'
      }
    },
    {
      id: 'g1-m2-l1-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🐰 Count the rabbits: 🐰🐰🐰🐰 (4 rabbits)\n🐭 Count the mice: 🐭🐭🐭🐭🐭🐭🐭 (7 mice)\n\nWhich group has LESS animals?',
        vi: '🐰 Đếm thỏ: 🐰🐰🐰🐰 (4 con thỏ)\n🐭 Đếm chuột: 🐭🐭🐭🐭🐭🐭🐭 (7 con chuột)\n\nNhóm nào có ÍT con vật HƠN?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: 'Rabbits (Thỏ) - 4 con', isCorrect: true },
        { id: 'opt2', content: 'Mice (Chuột) - 7 con', isCorrect: false },
        { id: 'opt3', content: 'Same (Bằng nhau)', isCorrect: false }
      ],
      correctAnswerId: 'opt1',
      explanation: {
        en: '✅ Correct! 4 is LESS than 7. Say: "Four is less than seven".',
        vi: '✅ Đúng! 4 ÍT HƠN 7. Nói: "Four is less than seven".'
      }
    },
    {
      id: 'g1-m2-l1-ex6',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🌻 There are 9 flowers: 🌻🌻🌻🌻🌻🌻🌻🌻🌻\n🌷 There are 6 tulips: 🌷🌷🌷🌷🌷🌷\n\nWhich number is MORE? Type the bigger number: ___',
        vi: '🌻 Có 9 bông hoa: 🌻🌻🌻🌻🌻🌻🌻🌻🌻\n🌷 Có 6 bông tulip: 🌷🌷🌷🌷🌷🌷\n\nSố nào NHIỀU HƠN? Gõ số lớn hơn: ___'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 9,
      explanation: {
        en: '🎉 Perfect! 9 is MORE than 6. Great job!',
        vi: '🎉 Hoàn hảo! 9 NHIỀU HƠN 6. Giỏi lắm!'
      }
    },
    {
      id: 'g1-m2-l1-ex7',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '🎈 Red balloons: 🎈🎈🎈🎈🎈🎈🎈🎈 (8 balloons)\n🎈 Blue balloons: 🎈🎈🎈🎈🎈 (5 balloons)\n\nAre there MORE red balloons than blue balloons?',
        vi: '🎈 Bóng đỏ: 🎈🎈🎈🎈🎈🎈🎈🎈 (8 bóng)\n🎈 Bóng xanh: 🎈🎈🎈🎈🎈 (5 bóng)\n\nCó NHIỀU bóng đỏ hơn bóng xanh không?'
      },
      statement: {
        en: '8 is MORE than 5',
        vi: '8 NHIỀU HƠN 5'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: true,
      explanation: {
        en: '✅ TRUE! 8 is MORE than 5. Red balloons are MORE!',
        vi: '✅ ĐÚNG! 8 NHIỀU HƠN 5. Bóng đỏ NHIỀU HƠN!'
      }
    },
    {
      id: 'g1-m2-l1-ex8',
      type: ExerciseType.MATCHING,
      question: {
        en: '🦉 Match each number with MORE or LESS than 5!',
        vi: '🦉 Ghép mỗi số với NHIỀU HƠN hoặc ÍT HƠN 5!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 20,
      leftItems: [
        { id: 'num1', content: '2' },
        { id: 'num2', content: '8' },
        { id: 'num3', content: '3' },
        { id: 'num4', content: '7' }
      ],
      rightItems: [
        { id: 'comp1', content: 'MORE than 5' },
        { id: 'comp2', content: 'LESS than 5' }
      ],
      correctPairs: [
        { leftId: 'num1', rightId: 'comp2' },
        { leftId: 'num2', rightId: 'comp1' },
        { leftId: 'num3', rightId: 'comp2' },
        { leftId: 'num4', rightId: 'comp1' }
      ],
      explanation: {
        en: '🎉 Excellent! 2 and 3 are LESS than 5. 8 and 7 are MORE than 5!',
        vi: '🎉 Xuất sắc! 2 và 3 ÍT HƠN 5. 8 và 7 NHIỀU HƠN 5!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 Excellent! You learned about MORE and LESS!',
      vi: '🎉 Xuất sắc! Bạn đã học về NHIỀU HƠN và ÍT HƠN!'
    },
    keyPoints: [
      {
        en: '✅ MORE means a bigger number (5 is MORE than 3)',
        vi: '✅ MORE nghĩa là số lớn hơn (5 NHIỀU HƠN 3)'
      },
      {
        en: '✅ LESS means a smaller number (2 is LESS than 6)',
        vi: '✅ LESS nghĩa là số nhỏ hơn (2 ÍT HƠN 6)'
      },
      {
        en: '✅ You can say: "There are MORE chickens" or "There are FEWER cows"',
        vi: '✅ Bạn có thể nói: "There are MORE chickens" hoặc "There are FEWER cows"'
      }
    ],
    vocabularyReview: [
      {
        word: 'MORE',
        translation: 'Nhiều hơn',
        example: { 
          en: '🐔 "5 is MORE than 3" - Bigger number!', 
          vi: '🐔 "5 is MORE than 3" (5 nhiều hơn 3) - Số lớn hơn!' 
        }
      },
      {
        word: 'LESS',
        translation: 'Ít hơn',
        example: { 
          en: '🐷 "2 is LESS than 6" - Smaller number!', 
          vi: '🐷 "2 is LESS than 6" (2 ít hơn 6) - Số nhỏ hơn!' 
        }
      },
      {
        word: 'GREATER THAN',
        translation: 'Lớn hơn',
        example: { 
          en: '📊 "7 is GREATER than 4" - Same as MORE!', 
          vi: '📊 "7 is GREATER than 4" (7 lớn hơn 4) - Giống như MORE!' 
        }
      }
    ]
  }
};


// LESSON 2: Equal To (Bằng nhau)
export const G1_M2_L2: LessonContent = {
  lessonId: 'g1-m2-l2',
  introduction: {
    title: {
      en: '⚖️ Equal To - The Balance Game',
      vi: '⚖️ Bằng Nhau - Trò Chơi Cân Bằng'
    },
    content: {
      en: '🦉 Today we learn about EQUAL! Equal means "the same amount". If I have 3 apples and you have 3 apples, we have EQUAL amounts. We use the = sign. Let\'s practice: 3 = 3 (three equals three)!',
      vi: '🦉 Hôm nay học về BẰNG NHAU! Equal nghĩa là "số lượng giống nhau". Nếu tôi có 3 táo và bạn có 3 táo, chúng ta có số lượng BẰNG NHAU. Dùng dấu =. Luyện tập: 3 = 3 (ba bằng ba)!'
    }
  },
  exercises: [
    {
      id: 'g1-m2-l2-ex1',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '🍎 Count the apples: 🍎🍎🍎\n🍊 Count the oranges: 🍊🍊🍊\n\nDo they have the SAME amount?',
        vi: '🍎 Đếm táo: 🍎🍎🍎\n🍊 Đếm cam: 🍊🍊🍊\n\nChúng có SỐ LƯỢNG GIỐNG NHAU không?'
      },
      statement: {
        en: '3 = 3 (EQUAL)',
        vi: '3 = 3 (BẰNG NHAU)'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: true,
      explanation: {
        en: '✅ TRUE! 3 = 3. They are EQUAL! Say: "Three equals three".',
        vi: '✅ ĐÚNG! 3 = 3. Chúng BẰNG NHAU! Nói: "Three equals three".'
      }
    },
    {
      id: 'g1-m2-l2-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🐶 There are 5 dogs: 🐶🐶🐶🐶🐶\nWhich group has the SAME amount as 5 dogs?',
        vi: '🐶 Có 5 con chó: 🐶🐶🐶🐶🐶\nNhóm nào có SỐ LƯỢNG GIỐNG với 5 con chó?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: '🐱🐱🐱 (3 cats)', isCorrect: false },
        { id: 'opt2', content: '🐰🐰🐰🐰🐰 (5 rabbits)', isCorrect: true },
        { id: 'opt3', content: '🐭🐭🐭🐭🐭🐭🐭 (7 mice)', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '🎉 Correct! 5 = 5. Five dogs EQUALS five rabbits!',
        vi: '🎉 Đúng! 5 = 5. Năm con chó BẰNG năm con thỏ!'
      }
    },
    {
      id: 'g1-m2-l2-ex3',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '🎈 Look at the balloons:\nRed balloons: 🎈🎈🎈🎈\nBlue balloons: 🎈🎈🎈🎈\n\nAre they EQUAL?',
        vi: '🎈 Nhìn bóng bay:\nBóng đỏ: 🎈🎈🎈🎈\nBóng xanh: 🎈🎈🎈🎈\n\nChúng có BẰNG NHAU không?'
      },
      statement: {
        en: '4 = 4',
        vi: '4 = 4'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: true,
      explanation: {
        en: '✅ TRUE! 4 = 4. Same amount! Say: "Four equals four".',
        vi: '✅ ĐÚNG! 4 = 4. Số lượng giống nhau! Nói: "Four equals four".'
      }
    },
    {
      id: 'g1-m2-l2-ex4',
      type: ExerciseType.MATCHING,
      question: {
        en: '⚖️ Match the groups that are EQUAL!',
        vi: '⚖️ Ghép các nhóm BẰNG NHAU!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: '🌟🌟🌟 (3 stars)' },
        { id: 'left2', content: '🎁🎁🎁🎁🎁 (5 gifts)' },
        { id: 'left3', content: '🍪🍪 (2 cookies)' }
      ],
      rightItems: [
        { id: 'right1', content: '🎨🎨 (2 paints)' },
        { id: 'right2', content: '⚽⚽⚽ (3 balls)' },
        { id: 'right3', content: '📚📚📚📚📚 (5 books)' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right2' },
        { leftId: 'left2', rightId: 'right3' },
        { leftId: 'left3', rightId: 'right1' }
      ],
      explanation: {
        en: '🎉 Perfect! 3=3, 5=5, 2=2. These groups are EQUAL!',
        vi: '🎉 Hoàn hảo! 3=3, 5=5, 2=2. Các nhóm này BẰNG NHAU!'
      }
    },
    {
      id: 'g1-m2-l2-ex5',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🍬 You have 6 candies: 🍬🍬🍬🍬🍬🍬\nYour friend needs the SAME amount.\nHow many candies does your friend need? ___',
        vi: '🍬 Bạn có 6 viên kẹo: 🍬🍬🍬🍬🍬🍬\nBạn của bạn cần SỐ LƯỢNG GIỐNG NHAU.\nBạn ấy cần bao nhiêu viên kẹo? ___'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: 6,
      unit: { en: 'candies', vi: 'viên kẹo' },
      explanation: {
        en: '✅ Correct! 6 = 6. Your friend needs 6 candies to be EQUAL!',
        vi: '✅ Đúng! 6 = 6. Bạn ấy cần 6 viên kẹo để BẰNG NHAU!'
      }
    },
    {
      id: 'g1-m2-l2-ex6',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '🚗 Cars: 🚗🚗🚗🚗🚗🚗🚗 (7 cars)\n🚙 Trucks: 🚙🚙🚙🚙🚙 (5 trucks)\n\nAre they EQUAL?',
        vi: '🚗 Ô tô: 🚗🚗🚗🚗🚗🚗🚗 (7 ô tô)\n🚙 Xe tải: 🚙🚙🚙🚙🚙 (5 xe tải)\n\nChúng có BẰNG NHAU không?'
      },
      statement: {
        en: '7 = 5',
        vi: '7 = 5'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: false,
      explanation: {
        en: '❌ FALSE! 7 is NOT equal to 5. They are different!',
        vi: '❌ SAI! 7 KHÔNG BẰNG 5. Chúng khác nhau!'
      }
    },
    {
      id: 'g1-m2-l2-ex7',
      type: ExerciseType.DRAG_DROP,
      question: {
        en: '⚖️ Sort the pairs! Drag EQUAL pairs to one box, NOT EQUAL to another.',
        vi: '⚖️ Phân loại các cặp! Kéo các cặp BẰNG NHAU vào một ô, KHÔNG BẰNG NHAU vào ô khác.'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 20,
      draggableItems: [
        { id: 'pair1', content: '4 = 4' },
        { id: 'pair2', content: '3 = 7' },
        { id: 'pair3', content: '6 = 6' },
        { id: 'pair4', content: '5 = 2' }
      ],
      dropZones: [
        {
          id: 'zone1',
          label: { en: 'EQUAL (=)', vi: 'BẰNG NHAU (=)' },
          correctItemIds: ['pair1', 'pair3']
        },
        {
          id: 'zone2',
          label: { en: 'NOT EQUAL (≠)', vi: 'KHÔNG BẰNG (≠)' },
          correctItemIds: ['pair2', 'pair4']
        }
      ],
      explanation: {
        en: '🎯 Great! 4=4 and 6=6 are EQUAL. 3≠7 and 5≠2 are NOT equal!',
        vi: '🎯 Giỏi! 4=4 và 6=6 BẰNG NHAU. 3≠7 và 5≠2 KHÔNG bằng nhau!'
      }
    },
    {
      id: 'g1-m2-l2-ex8',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🎨 Which pair shows EQUAL amounts?\nLook carefully!',
        vi: '🎨 Cặp nào cho thấy số lượng BẰNG NHAU?\nNhìn kỹ!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: '🌸🌸🌸 and 🌺🌺🌺🌺 (3 and 4)', isCorrect: false },
        { id: 'opt2', content: '⭐⭐⭐⭐⭐ and 🌟🌟🌟🌟🌟 (5 and 5)', isCorrect: true },
        { id: 'opt3', content: '🎵🎵 and 🎶🎶🎶 (2 and 3)', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '🎉 Perfect! 5 = 5. Both groups have 5, so they are EQUAL!',
        vi: '🎉 Hoàn hảo! 5 = 5. Cả hai nhóm đều có 5, nên chúng BẰNG NHAU!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 You learned about EQUAL!',
      vi: '🎉 Bạn đã học về BẰNG NHAU!'
    },
    keyPoints: [
      {
        en: '✅ EQUAL means the same amount (3 = 3)',
        vi: '✅ EQUAL nghĩa là số lượng giống nhau (3 = 3)'
      },
      {
        en: '✅ We use the = sign for equal',
        vi: '✅ Dùng dấu = cho bằng nhau'
      },
      {
        en: '✅ Say: "Three equals three" or "Five equals five"',
        vi: '✅ Nói: "Three equals three" hoặc "Five equals five"'
      }
    ],
    vocabularyReview: [
      {
        word: 'EQUAL (=)',
        translation: 'Bằng nhau',
        example: { 
          en: '= "5 equals 5" - Same amount!', 
          vi: '= "5 equals 5" (5 bằng 5) - Số lượng giống nhau!' 
        }
      },
      {
        word: 'SAME',
        translation: 'Giống nhau',
        example: { 
          en: '⚖️ "They have the SAME amount"', 
          vi: '⚖️ "Chúng có số lượng GIỐNG NHAU"' 
        }
      }
    ]
  }
};

// LESSON 3: Symbols >, <, = (Dấu lớn hơn, nhỏ hơn, bằng)
export const G1_M2_L3: LessonContent = {
  lessonId: 'g1-m2-l3',
  introduction: {
    title: {
      en: '🐊 The Hungry Alligator - Comparison Symbols',
      vi: '🐊 Cá Sấu Đói - Các Dấu So Sánh'
    },
    content: {
      en: '🦉 Meet our hungry alligator! 🐊 The alligator always eats the BIGGER number! The mouth opens to the bigger side: 5 > 3 (5 is greater than 3). The small end points to the smaller number: 2 < 7 (2 is less than 7). Let\'s practice!',
      vi: '🦉 Gặp cá sấu đói của chúng ta! 🐊 Cá sấu luôn ăn số LỚN HƠN! Miệng mở về phía số lớn: 5 > 3 (5 lớn hơn 3). Đầu nhỏ chỉ về số nhỏ: 2 < 7 (2 nhỏ hơn 7). Luyện tập nào!'
    }
  },
  exercises: [
    {
      id: 'g1-m2-l3-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🐊 The alligator is hungry!\nWhich number will it eat?\n7 or 4?',
        vi: '🐊 Cá sấu đói!\nNó sẽ ăn số nào?\n7 hay 4?'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: '7 (bigger number)', isCorrect: true },
        { id: 'opt2', content: '4 (smaller number)', isCorrect: false }
      ],
      correctAnswerId: 'opt1',
      explanation: {
        en: '🐊 Correct! The alligator eats 7 because it\'s BIGGER! So: 7 > 4',
        vi: '🐊 Đúng! Cá sấu ăn 7 vì nó LỚN HƠN! Vậy: 7 > 4'
      }
    },
    {
      id: 'g1-m2-l3-ex2',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🐊 Which symbol is correct?\n7 ___ 4\nRemember: The mouth opens to the bigger number!',
        vi: '🐊 Dấu nào đúng?\n7 ___ 4\nNhớ: Miệng mở về số lớn hơn!'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: '7 > 4 (greater than)', isCorrect: true },
        { id: 'opt2', content: '7 < 4 (less than)', isCorrect: false },
        { id: 'opt3', content: '7 = 4 (equal)', isCorrect: false }
      ],
      correctAnswerId: 'opt1',
      explanation: {
        en: '🐊 Perfect! 7 > 4. Say: "Seven is greater than four".',
        vi: '🐊 Hoàn hảo! 7 > 4. Nói: "Seven is greater than four".'
      }
    },
    {
      id: 'g1-m2-l3-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🐊 Which symbol is correct?\n3 ___ 8',
        vi: '🐊 Dấu nào đúng?\n3 ___ 8'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: '3 > 8', isCorrect: false },
        { id: 'opt2', content: '3 < 8 (less than)', isCorrect: true },
        { id: 'opt3', content: '3 = 8', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '✅ Correct! 3 < 8. Say: "Three is less than eight".',
        vi: '✅ Đúng! 3 < 8. Nói: "Three is less than eight".'
      }
    },
    {
      id: 'g1-m2-l3-ex4',
      type: ExerciseType.MATCHING,
      question: {
        en: '🐊 Match each comparison with the correct symbol!',
        vi: '🐊 Ghép mỗi phép so sánh với dấu đúng!'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      leftItems: [
        { id: 'comp1', content: '9 ___ 5' },
        { id: 'comp2', content: '2 ___ 6' },
        { id: 'comp3', content: '4 ___ 4' }
      ],
      rightItems: [
        { id: 'sym1', content: '>' },
        { id: 'sym2', content: '<' },
        { id: 'sym3', content: '=' }
      ],
      correctPairs: [
        { leftId: 'comp1', rightId: 'sym1' },
        { leftId: 'comp2', rightId: 'sym2' },
        { leftId: 'comp3', rightId: 'sym3' }
      ],
      explanation: {
        en: '🎉 Perfect! 9>5, 2<6, 4=4. You know all the symbols!',
        vi: '🎉 Hoàn hảo! 9>5, 2<6, 4=4. Bạn biết tất cả các dấu rồi!'
      }
    },
    {
      id: 'g1-m2-l3-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🐊 Which symbol is correct?\n10 ___ 6',
        vi: '🐊 Dấu nào đúng?\n10 ___ 6'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: '10 > 6 (greater than)', isCorrect: true },
        { id: 'opt2', content: '10 < 6 (less than)', isCorrect: false },
        { id: 'opt3', content: '10 = 6 (equal)', isCorrect: false }
      ],
      correctAnswerId: 'opt1',
      explanation: {
        en: '🐊 Excellent! 10 > 6. Ten is greater than six!',
        vi: '🐊 Xuất sắc! 10 > 6. Mười lớn hơn sáu!'
      }
    },
    {
      id: 'g1-m2-l3-ex6',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '🐊 Look at this comparison:\n5 < 9\nIs this correct?',
        vi: '🐊 Nhìn phép so sánh này:\n5 < 9\nĐiều này đúng không?'
      },
      statement: {
        en: '5 < 9 (5 is less than 9)',
        vi: '5 < 9 (5 nhỏ hơn 9)'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: true,
      explanation: {
        en: '✅ TRUE! 5 < 9. Five is less than nine. The small end points to 5!',
        vi: '✅ ĐÚNG! 5 < 9. Năm nhỏ hơn chín. Đầu nhỏ chỉ về 5!'
      }
    },
    {
      id: 'g1-m2-l3-ex7',
      type: ExerciseType.DRAG_DROP,
      question: {
        en: '🐊 Sort the comparisons! Drag to the correct symbol box.',
        vi: '🐊 Phân loại các phép so sánh! Kéo vào ô dấu đúng.'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      draggableItems: [
        { id: 'item1', content: '8 ___ 3' },
        { id: 'item2', content: '2 ___ 7' },
        { id: 'item3', content: '5 ___ 5' },
        { id: 'item4', content: '9 ___ 4' }
      ],
      dropZones: [
        {
          id: 'zone1',
          label: { en: '> (greater than)', vi: '> (lớn hơn)' },
          correctItemIds: ['item1', 'item4']
        },
        {
          id: 'zone2',
          label: { en: '< (less than)', vi: '< (nhỏ hơn)' },
          correctItemIds: ['item2']
        },
        {
          id: 'zone3',
          label: { en: '= (equal)', vi: '= (bằng)' },
          correctItemIds: ['item3']
        }
      ],
      explanation: {
        en: '🎯 Perfect! 8>3, 9>4 (greater). 2<7 (less). 5=5 (equal)!',
        vi: '🎯 Hoàn hảo! 8>3, 9>4 (lớn hơn). 2<7 (nhỏ hơn). 5=5 (bằng)!'
      }
    },
    {
      id: 'g1-m2-l3-ex8',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🐊 The alligator wants to eat!\n🍎🍎🍎🍎🍎🍎 (6 apples) ___ 🍊🍊🍊🍊 (4 oranges)\nWhich symbol should we use?',
        vi: '🐊 Cá sấu muốn ăn!\n🍎🍎🍎🍎🍎🍎 (6 táo) ___ 🍊🍊🍊🍊 (4 cam)\nDùng dấu nào?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: '6 > 4', isCorrect: true },
        { id: 'opt2', content: '6 < 4', isCorrect: false },
        { id: 'opt3', content: '6 = 4', isCorrect: false }
      ],
      correctAnswerId: 'opt1',
      explanation: {
        en: '🐊 Great! 6 > 4. The alligator eats the 6 apples!',
        vi: '🐊 Giỏi! 6 > 4. Cá sấu ăn 6 quả táo!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 You mastered comparison symbols!',
      vi: '🎉 Bạn đã thành thạo các dấu so sánh!'
    },
    keyPoints: [
      {
        en: '✅ > means "greater than" (bigger) - mouth opens to bigger number',
        vi: '✅ > nghĩa là "lớn hơn" - miệng mở về số lớn'
      },
      {
        en: '✅ < means "less than" (smaller) - small end points to smaller number',
        vi: '✅ < nghĩa là "nhỏ hơn" - đầu nhỏ chỉ về số nhỏ'
      },
      {
        en: '✅ = means "equal to" (same)',
        vi: '✅ = nghĩa là "bằng nhau"'
      }
    ],
    vocabularyReview: [
      {
        word: 'GREATER THAN (>)',
        translation: 'Lớn hơn',
        example: { 
          en: '🐊 "7 > 4" - Seven is greater than four', 
          vi: '🐊 "7 > 4" - Bảy lớn hơn bốn' 
        }
      },
      {
        word: 'LESS THAN (<)',
        translation: 'Nhỏ hơn',
        example: { 
          en: '🐊 "3 < 8" - Three is less than eight', 
          vi: '🐊 "3 < 8" - Ba nhỏ hơn tám' 
        }
      },
      {
        word: 'EQUAL TO (=)',
        translation: 'Bằng',
        example: { 
          en: '⚖️ "4 = 4" - Four equals four', 
          vi: '⚖️ "4 = 4" - Bốn bằng bốn' 
        }
      }
    ]
  }
};
