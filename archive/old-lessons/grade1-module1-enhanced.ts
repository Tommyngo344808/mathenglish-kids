import { LessonContent, ExerciseType, DifficultyLevel } from '../../types/exercise';

// ENHANCED LESSON 1: Numbers 1-5 with Story Context
export const LESSON_G1_M1_L1_ENHANCED: LessonContent = {
  lessonId: 'g1-m1-l1',
  introduction: {
    title: {
      en: 'Welcome to the Apple Orchard! 🍎',
      vi: 'Chào mừng đến Vườn Táo! 🍎'
    },
    content: {
      en: 'Hi! I\'m Owl 🦉. Today we\'re picking apples! Let\'s learn to count in English: ONE, TWO, THREE, FOUR, FIVE. Can you say them with me?',
      vi: 'Xin chào! Mình là Cú Mèo 🦉. Hôm nay chúng ta hái táo! Hãy học đếm bằng tiếng Anh: ONE, TWO, THREE, FOUR, FIVE. Bạn có thể nói cùng mình không?'
    }
  },
  exercises: [
    {
      id: 'g1-m1-l1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🦉 Owl asks: "I picked some apples. How many apples do I have?"',
        vi: '🦉 Cú Mèo hỏi: "Mình hái được mấy quả táo. Mình có bao nhiêu quả táo?"'
      },
      image: '🍎🍎🍎',
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: 'ONE apple', isCorrect: false },
        { id: 'opt2', content: 'TWO apples', isCorrect: false },
        { id: 'opt3', content: 'THREE apples', isCorrect: true },
        { id: 'opt4', content: 'FOUR apples', isCorrect: false }
      ],
      correctAnswerId: 'opt3',
      hints: [
        {
          text: { 
            en: '🦉 Count with me: ONE apple... TWO apples... THREE apples!', 
            vi: '🦉 Đếm cùng mình: ONE apple... TWO apples... THREE apples!' 
          },
          cost: 2
        }
      ],
      explanation: {
        en: '🎉 Yes! THREE apples! In English we say: "I have THREE apples" or "There are THREE apples"',
        vi: '🎉 Đúng rồi! THREE apples! Trong tiếng Anh chúng ta nói: "I have THREE apples" hoặc "There are THREE apples"'
      }
    },
    {
      id: 'g1-m1-l1-ex2',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '🦉 Listen and answer: Is this sentence correct?',
        vi: '🦉 Nghe và trả lời: Câu này có đúng không?'
      },
      statement: {
        en: '"I see TWO dogs" 🐶🐶',
        vi: '"I see TWO dogs" (Tôi thấy HAI con chó) 🐶🐶'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: true,
      explanation: {
        en: '✅ Perfect! "I see TWO dogs" is correct! We use TWO for 2 things. Practice saying: "I see TWO dogs"',
        vi: '✅ Hoàn hảo! "I see TWO dogs" là đúng! Chúng ta dùng TWO cho 2 vật. Luyện nói: "I see TWO dogs"'
      }
    },
    {
      id: 'g1-m1-l1-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🦉 Complete the sentence: "I have ___ bananas" 🍌🍌🍌🍌',
        vi: '🦉 Hoàn thành câu: "I have ___ bananas" (Tôi có ___ quả chuối) 🍌🍌🍌🍌'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 12,
      options: [
        { id: 'opt1', content: 'THREE', isCorrect: false },
        { id: 'opt2', content: 'FOUR', isCorrect: true },
        { id: 'opt3', content: 'FIVE', isCorrect: false },
        { id: 'opt4', content: 'TWO', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '🎊 Excellent! "I have FOUR bananas" - Now you can say this sentence in English! Try saying it out loud!',
        vi: '🎊 Xuất sắc! "I have FOUR bananas" - Bây giờ bạn có thể nói câu này bằng tiếng Anh! Thử nói to lên!'
      }
    },
    {
      id: 'g1-m1-l1-ex4',
      type: ExerciseType.DRAG_DROP,
      question: {
        en: '🦉 Help me match! Drag the English word to the correct picture',
        vi: '🦉 Giúp mình ghép! Kéo chữ tiếng Anh vào đúng hình'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'word1', content: 'ONE star' },
        { id: 'word2', content: 'TWO stars' },
        { id: 'word5', content: 'FIVE stars' }
      ],
      dropZones: [
        {
          id: 'zone1',
          label: { en: '⭐', vi: '⭐' },
          correctItemIds: ['word1']
        },
        {
          id: 'zone2',
          label: { en: '⭐⭐', vi: '⭐⭐' },
          correctItemIds: ['word2']
        },
        {
          id: 'zone3',
          label: { en: '⭐⭐⭐⭐⭐', vi: '⭐⭐⭐⭐⭐' },
          correctItemIds: ['word5']
        }
      ],
      hints: [
        {
          text: { 
            en: '🦉 Count the stars! ONE star, TWO stars, or FIVE stars?', 
            vi: '🦉 Đếm các ngôi sao! ONE star, TWO stars, hay FIVE stars?' 
          },
          cost: 3
        }
      ],
      explanation: {
        en: '⭐ Amazing! You matched them all! Remember: ONE star, TWO stars, FIVE stars. Notice we add "s" for more than one!',
        vi: '⭐ Tuyệt vời! Bạn ghép đúng hết! Nhớ nhé: ONE star, TWO stars, FIVE stars. Chú ý chúng ta thêm "s" khi nhiều hơn một!'
      }
    },
    {
      id: 'g1-m1-l1-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🦉 Story time! "The farmer has ___ chickens in the farm"',
        vi: '🦉 Giờ kể chuyện! "The farmer has ___ chickens in the farm" (Người nông dân có ___ con gà trong trang trại)'
      },
      image: 'https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Animals/Chicken.png',
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: 'THREE chickens', isCorrect: false },
        { id: 'opt2', content: 'FOUR chickens', isCorrect: false },
        { id: 'opt3', content: 'FIVE chickens', isCorrect: true },
        { id: 'opt4', content: 'TWO chickens', isCorrect: false }
      ],
      correctAnswerId: 'opt3',
      explanation: {
        en: '🐔 Perfect! "The farmer has FIVE chickens in the farm" - You just made a complete English sentence! Can you say it?',
        vi: '🐔 Hoàn hảo! "The farmer has FIVE chickens in the farm" - Bạn vừa tạo một câu tiếng Anh hoàn chỉnh! Bạn có thể nói được không?'
      }
    },
    {
      id: 'g1-m1-l1-ex6',
      type: ExerciseType.MATCHING,
      question: {
        en: '🦉 Let\'s practice! Match the English numbers with the pictures',
        vi: '🦉 Hãy luyện tập! Ghép số tiếng Anh với hình'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 20,
      leftItems: [
        { id: 'left1', content: 'ONE 🍎' },
        { id: 'left2', content: 'TWO 🍎🍎' },
        { id: 'left3', content: 'THREE 🍎🍎🍎' },
        { id: 'left4', content: 'FOUR 🍎🍎🍎🍎' },
        { id: 'left5', content: 'FIVE 🍎🍎🍎🍎🍎' }
      ],
      rightItems: [
        { id: 'right1', content: '1' },
        { id: 'right2', content: '2' },
        { id: 'right3', content: '3' },
        { id: 'right4', content: '4' },
        { id: 'right5', content: '5' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left3', rightId: 'right3' },
        { leftId: 'left4', rightId: 'right4' },
        { leftId: 'left5', rightId: 'right5' }
      ],
      hints: [
        {
          text: { 
            en: '🦉 Remember: ONE=1, TWO=2, THREE=3, FOUR=4, FIVE=5', 
            vi: '🦉 Nhớ nhé: ONE=1, TWO=2, THREE=3, FOUR=4, FIVE=5' 
          },
          cost: 5
        }
      ],
      explanation: {
        en: '🎯 Fantastic! You know all numbers 1-5 in English! Practice saying: ONE, TWO, THREE, FOUR, FIVE!',
        vi: '🎯 Tuyệt vời! Bạn biết tất cả số 1-5 bằng tiếng Anh! Luyện nói: ONE, TWO, THREE, FOUR, FIVE!'
      }
    },
    {
      id: 'g1-m1-l1-ex7',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🦉 Question: "How many fingers do you have on ONE hand?" ✋',
        vi: '🦉 Câu hỏi: "How many fingers do you have on ONE hand?" (Bạn có bao nhiêu ngón tay trên MỘT bàn tay?)'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: 'I have THREE fingers', isCorrect: false },
        { id: 'opt2', content: 'I have FOUR fingers', isCorrect: false },
        { id: 'opt3', content: 'I have FIVE fingers', isCorrect: true },
        { id: 'opt4', content: 'I have TWO fingers', isCorrect: false }
      ],
      correctAnswerId: 'opt3',
      explanation: {
        en: '✋ Yes! "I have FIVE fingers on one hand!" This is a real-life example! Count your fingers and say: ONE, TWO, THREE, FOUR, FIVE!',
        vi: '✋ Đúng rồi! "I have FIVE fingers on one hand!" Đây là ví dụ thực tế! Đếm ngón tay và nói: ONE, TWO, THREE, FOUR, FIVE!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 Congratulations! You learned numbers 1-5!',
      vi: '🎉 Chúc mừng! Bạn đã học số 1-5!'
    },
    keyPoints: [
      {
        en: '✅ You can count in English: ONE, TWO, THREE, FOUR, FIVE',
        vi: '✅ Bạn có thể đếm bằng tiếng Anh: ONE, TWO, THREE, FOUR, FIVE'
      },
      {
        en: '✅ You can say: "I have ___ apples" or "I see ___ dogs"',
        vi: '✅ Bạn có thể nói: "I have ___ apples" hoặc "I see ___ dogs"'
      },
      {
        en: '✅ Remember to add "s" for more than one: ONE apple, TWO apples',
        vi: '✅ Nhớ thêm "s" khi nhiều hơn một: ONE apple, TWO apples'
      }
    ],
    vocabularyReview: [
      {
        word: 'ONE',
        translation: 'Một',
        example: { 
          en: '🍎 "I have ONE apple" - Say it!', 
          vi: '🍎 "I have ONE apple" (Tôi có MỘT quả táo) - Nói đi!' 
        }
      },
      {
        word: 'TWO',
        translation: 'Hai',
        example: { 
          en: '🐶 "I see TWO dogs" - Practice!', 
          vi: '🐶 "I see TWO dogs" (Tôi thấy HAI con chó) - Luyện tập!' 
        }
      },
      {
        word: 'THREE',
        translation: 'Ba',
        example: { 
          en: '⭐ "There are THREE stars" - Try it!', 
          vi: '⭐ "There are THREE stars" (Có BA ngôi sao) - Thử nói!' 
        }
      },
      {
        word: 'FOUR',
        translation: 'Bốn',
        example: { 
          en: '🍌 "I have FOUR bananas" - Say it loud!', 
          vi: '🍌 "I have FOUR bananas" (Tôi có BỐN quả chuối) - Nói to lên!' 
        }
      },
      {
        word: 'FIVE',
        translation: 'Năm',
        example: { 
          en: '✋ "I have FIVE fingers" - Count them!', 
          vi: '✋ "I have FIVE fingers" (Tôi có NĂM ngón tay) - Đếm đi!' 
        }
      },
      {
        word: 'HOW MANY',
        translation: 'Bao nhiêu',
        example: { 
          en: '❓ "How many apples?" - This is a question!', 
          vi: '❓ "How many apples?" (Bao nhiêu quả táo?) - Đây là câu hỏi!' 
        }
      }
    ]
  }
};

// ENHANCED LESSON 3 (REVIEW): Review Numbers 1-10 with Games
export const LESSON_G1_M1_R1_ENHANCED: LessonContent = {
  lessonId: 'g1-m1-r1',
  introduction: {
    title: {
      en: '🎮 Number Games - Let\'s Play and Review!',
      vi: '🎮 Trò Chơi Số - Chơi và Ôn Tập!'
    },
    content: {
      en: '🦉 Owl says: "Great job learning 1-10! Now let\'s play some fun games to practice! We\'ll play counting games, number puzzles, and more. Are you ready to have fun while learning?"',
      vi: '🦉 Cú Mèo nói: "Giỏi lắm khi học 1-10! Bây giờ chơi vài trò chơi vui để luyện tập! Chúng ta sẽ chơi trò đếm số, ghép hình số, và nhiều hơn nữa. Bạn sẵn sàng vui chơi và học chưa?"'
    }
  },
  exercises: [
    // Exercise 1: Number sequence game
    {
      id: 'g1-m1-r1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🎯 Number Chain Game! "What comes AFTER FIVE?" Let\'s keep the chain going!',
        vi: '🎯 Trò Chơi Chuỗi Số! "Số nào đứng SAU NĂM?" Hãy tiếp tục chuỗi!'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: 'FOUR', isCorrect: false },
        { id: 'opt2', content: 'SIX', isCorrect: true },
        { id: 'opt3', content: 'SEVEN', isCorrect: false },
        { id: 'opt4', content: 'THREE', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '🎉 Yes! After FIVE comes SIX! The chain is: ...FOUR, FIVE, SIX, SEVEN... Practice saying: "What comes after ___?"',
        vi: '🎉 Đúng! Sau NĂM là SÁU! Chuỗi là: ...FOUR, FIVE, SIX, SEVEN... Luyện nói: "What comes after ___?" (Số nào đứng sau ___?)'
      }
    },

    // Exercise 2: Real-life counting - Classroom
    {
      id: 'g1-m1-r1-ex2',
      type: ExerciseType.DRAG_DROP,
      question: {
        en: '🏫 Classroom Counting! "Help the teacher count! Match the number with each group of school items."',
        vi: '🏫 Đếm Trong Lớp! "Giúp cô giáo đếm! Ghép số với mỗi nhóm đồ dùng học tập."'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      draggableItems: [
        { id: 'num3', content: 'THREE' },
        { id: 'num7', content: 'SEVEN' },
        { id: 'num10', content: 'TEN' }
      ],
      dropZones: [
        {
          id: 'zone1',
          label: { en: '📚📚📚 books', vi: '📚📚📚 sách' },
          correctItemIds: ['num3']
        },
        {
          id: 'zone2',
          label: { en: '✏️✏️✏️✏️✏️✏️✏️ pencils', vi: '✏️✏️✏️✏️✏️✏️✏️ bút chì' },
          correctItemIds: ['num7']
        },
        {
          id: 'zone3',
          label: { en: '🖍️🖍️🖍️🖍️🖍️🖍️🖍️🖍️🖍️🖍️ crayons', vi: '🖍️🖍️🖍️🖍️🖍️🖍️🖍️🖍️🖍️🖍️ bút màu' },
          correctItemIds: ['num10']
        }
      ],
      explanation: {
        en: '📚 Perfect! You counted: THREE books, SEVEN pencils, TEN crayons! Now you can say: "There are ___ books in my bag"',
        vi: '📚 Hoàn hảo! Bạn đã đếm: THREE books, SEVEN pencils, TEN crayons! Bây giờ bạn có thể nói: "There are ___ books in my bag" (Có ___ quyển sách trong cặp tôi)'
      }
    },

    // Exercise 3: True/False with conversation
    {
      id: 'g1-m1-r1-ex3',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '🐰 Rabbit says: "Look at my garden! I have EIGHT carrots!" Is Rabbit correct?',
        vi: '🐰 Thỏ nói: "Nhìn vườn của mình! I have EIGHT carrots!" (Tôi có TÁM củ cà rốt!) Thỏ nói đúng không?'
      },
      statement: {
        en: '🥕🥕🥕🥕🥕🥕🥕🥕 = "I have EIGHT carrots"',
        vi: '🥕🥕🥕🥕🥕🥕🥕🥕 = "I have EIGHT carrots"'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: true,
      explanation: {
        en: '✅ Yes! Rabbit is right! "I have EIGHT carrots" is correct! Practice: "I have ___ carrots/apples/toys"',
        vi: '✅ Đúng! Thỏ nói đúng! "I have EIGHT carrots" là đúng! Luyện: "I have ___ carrots/apples/toys"'
      }
    },

    // Exercise 4: Sorting with story
    {
      id: 'g1-m1-r1-ex4',
      type: ExerciseType.SORTING,
      question: {
        en: '🏃 Race Time! "The animals are racing! Put them in order from FIRST (smallest number) to LAST (biggest number)!"',
        vi: '🏃 Giờ Đua! "Các con vật đang đua! Sắp xếp chúng từ NHẤT (số nhỏ nhất) đến CUỐI (số lớn nhất)!"'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 20,
      items: [
        { id: 'item2', content: '🐰 TWO' },
        { id: 'item8', content: '🐻 EIGHT' },
        { id: 'item5', content: '🦊 FIVE' },
        { id: 'item1', content: '🐭 ONE' },
        { id: 'item10', content: '🦁 TEN' }
      ],
      correctOrder: ['item1', 'item2', 'item5', 'item8', 'item10'],
      sortCriteria: {
        en: 'Smallest to Largest (Race Order)',
        vi: 'Từ nhỏ đến lớn (Thứ tự đua)'
      },
      explanation: {
        en: '🏆 Perfect race order! ONE, TWO, FIVE, EIGHT, TEN! You can say: "Mouse is FIRST, Lion is LAST!"',
        vi: '🏆 Thứ tự đua hoàn hảo! ONE, TWO, FIVE, EIGHT, TEN! Bạn có thể nói: "Mouse is FIRST, Lion is LAST!" (Chuột là NHẤT, Sư tử là CUỐI!)'
      }
    },

    // Exercise 5: Conversation practice
    {
      id: 'g1-m1-r1-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '💬 Conversation! Friend asks: "How many toys do you have?" You count: 🧸🧸🧸🧸🧸🧸. What do you say?',
        vi: '💬 Hội thoại! Bạn hỏi: "How many toys do you have?" (Bạn có bao nhiêu đồ chơi?) Bạn đếm: 🧸🧸🧸🧸🧸🧸. Bạn nói gì?'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: 'I have FIVE toys', isCorrect: false },
        { id: 'opt2', content: 'I have SIX toys', isCorrect: true },
        { id: 'opt3', content: 'I have SEVEN toys', isCorrect: false },
        { id: 'opt4', content: 'I have EIGHT toys', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '🧸 Excellent! "I have SIX toys" is the perfect answer! This is how we answer "How many?" questions. Practice with your friends!',
        vi: '🧸 Xuất sắc! "I have SIX toys" là câu trả lời hoàn hảo! Đây là cách chúng ta trả lời câu hỏi "How many?". Luyện với bạn bè nhé!'
      }
    },

    // Exercise 6: Number patterns
    {
      id: 'g1-m1-r1-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🔢 Pattern Detective! "Find the missing number: TWO, FOUR, ___, EIGHT, TEN"',
        vi: '🔢 Thám Tử Quy Luật! "Tìm số còn thiếu: TWO, FOUR, ___, EIGHT, TEN"'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'opt1', content: 'THREE', isCorrect: false },
        { id: 'opt2', content: 'FIVE', isCorrect: false },
        { id: 'opt3', content: 'SIX', isCorrect: true },
        { id: 'opt4', content: 'SEVEN', isCorrect: false }
      ],
      correctAnswerId: 'opt3',
      hints: [
        {
          text: { 
            en: '🦉 Look at the pattern! We\'re counting by TWOs: 2, 4, ?, 8, 10', 
            vi: '🦉 Nhìn quy luật! Chúng ta đếm nhảy HAI: 2, 4, ?, 8, 10' 
          },
          cost: 3
        }
      ],
      explanation: {
        en: '🎯 Amazing! SIX is correct! The pattern is: TWO, FOUR, SIX, EIGHT, TEN (counting by twos). This is called "skip counting"!',
        vi: '🎯 Tuyệt vời! SIX là đúng! Quy luật là: TWO, FOUR, SIX, EIGHT, TEN (đếm nhảy hai). Đây gọi là "skip counting" (đếm nhảy)!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎮 Game Complete! You\'re a Number Champion!',
      vi: '🎮 Hoàn Thành Trò Chơi! Bạn là Nhà Vô Địch Số!'
    },
    keyPoints: [
      {
        en: '✅ You reviewed all numbers from ONE to TEN',
        vi: '✅ Bạn đã ôn tập tất cả số từ ONE đến TEN'
      },
      {
        en: '✅ You can answer "How many?" questions in English',
        vi: '✅ Bạn có thể trả lời câu hỏi "How many?" bằng tiếng Anh'
      },
      {
        en: '✅ You learned to use numbers in real situations (classroom, toys, garden)',
        vi: '✅ Bạn đã học dùng số trong tình huống thực tế (lớp học, đồ chơi, vườn)'
      },
      {
        en: '✅ You discovered number patterns (skip counting)',
        vi: '✅ Bạn đã khám phá quy luật số (đếm nhảy)'
      }
    ],
    vocabularyReview: [
      {
        word: 'HOW MANY',
        translation: 'Bao nhiêu',
        example: { 
          en: '❓ "How many toys do you have?" - "I have SIX toys"', 
          vi: '❓ "How many toys do you have?" - "I have SIX toys" (Bạn có bao nhiêu đồ chơi? - Tôi có SÁU đồ chơi)' 
        }
      },
      {
        word: 'FIRST / LAST',
        translation: 'Đầu tiên / Cuối cùng',
        example: { 
          en: '🏁 "Mouse is FIRST, Lion is LAST in the race"', 
          vi: '🏁 "Mouse is FIRST, Lion is LAST in the race" (Chuột là NHẤT, Sư tử là CUỐI trong cuộc đua)' 
        }
      },
      {
        word: 'THERE ARE',
        translation: 'Có',
        example: { 
          en: '📚 "There are THREE books on the table"', 
          vi: '📚 "There are THREE books on the table" (Có BA quyển sách trên bàn)' 
        }
      }
    ]
  }
};

// ENHANCED LESSON 4: Writing Numbers with Art Activity
export const LESSON_G1_M1_L3_ENHANCED: LessonContent = {
  lessonId: 'g1-m1-l3',
  introduction: {
    title: {
      en: '✍️ Number Writing Workshop - Let\'s Write and Create!',
      vi: '✍️ Xưởng Viết Số - Viết và Sáng Tạo!'
    },
    content: {
      en: '🦉 Owl says: "Today we\'re artists! We\'ll learn to write numbers 0-9. Each number has its own special shape. Let\'s practice writing and make beautiful number art! Remember: ZERO means nothing, and it looks like a circle: O"',
      vi: '🦉 Cú Mèo nói: "Hôm nay chúng ta là họa sĩ! Chúng ta sẽ học viết số 0-9. Mỗi số có hình dạng đặc biệt riêng. Hãy luyện viết và tạo tranh số đẹp! Nhớ: ZERO nghĩa là không có gì, và nó trông như vòng tròn: O"'
    }
  },
  exercises: [
    {
      id: 'g1-m1-l3-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🎨 "Let\'s start with ZERO! Which number means \'nothing\' or \'empty\'?"',
        vi: '🎨 "Bắt đầu với ZERO! Số nào nghĩa là \'không có gì\' hoặc \'trống\'?"'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: '0 (ZERO)', isCorrect: true },
        { id: 'opt2', content: '1 (ONE)', isCorrect: false },
        { id: 'opt3', content: '10 (TEN)', isCorrect: false },
        { id: 'opt4', content: '8 (EIGHT)', isCorrect: false }
      ],
      correctAnswerId: 'opt1',
      explanation: {
        en: '⭕ Perfect! ZERO is written as 0! It looks like a circle. When you have no apples, you have ZERO apples. Practice saying: "I have ZERO cookies left"',
        vi: '⭕ Hoàn hảo! ZERO được viết là 0! Nó trông như vòng tròn. Khi bạn không có táo, bạn có ZERO táo. Luyện nói: "I have ZERO cookies left" (Tôi không còn bánh quy nào)'
      }
    },

    {
      id: 'g1-m1-l3-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '✏️ "Write the number for FIVE. Remember: FIVE looks like this: 5"',
        vi: '✏️ "Viết số cho FIVE (năm). Nhớ: FIVE trông như thế này: 5"'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 12,
      correctAnswer: 5,
      explanation: {
        en: '✅ Great writing! FIVE = 5. You can remember: "I have FIVE fingers on one hand!" ✋',
        vi: '✅ Viết tốt lắm! FIVE = 5. Bạn có thể nhớ: "I have FIVE fingers on one hand!" (Tôi có NĂM ngón tay trên một bàn tay!) ✋'
      }
    },

    {
      id: 'g1-m1-l3-ex3',
      type: ExerciseType.MATCHING,
      question: {
        en: '🎯 "Number Matching Game! Connect the English word with the correct number symbol."',
        vi: '🎯 "Trò Chơi Ghép Số! Nối chữ tiếng Anh với ký hiệu số đúng."'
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
        en: '🎨 Wonderful matching! You know: ZERO=0, THREE=3, SIX=6, NINE=9! Now you can read and write these numbers!',
        vi: '🎨 Ghép tuyệt vời! Bạn biết: ZERO=0, THREE=3, SIX=6, NINE=9! Bây giờ bạn có thể đọc và viết các số này!'
      }
    },

    {
      id: 'g1-m1-l3-ex4',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '✍️ "Write the number for EIGHT. Think: EIGHT looks like a snowman: 8 ⛄"',
        vi: '✍️ "Viết số cho EIGHT (tám). Nghĩ: EIGHT trông như người tuyết: 8 ⛄"'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 12,
      correctAnswer: 8,
      explanation: {
        en: '⛄ Excellent! EIGHT = 8. It has two circles, like a snowman! Practice: "I wake up at EIGHT o\'clock"',
        vi: '⛄ Xuất sắc! EIGHT = 8. Nó có hai vòng tròn, như người tuyết! Luyện: "I wake up at EIGHT o\'clock" (Tôi thức dậy lúc TÁM giờ)'
      }
    },

    {
      id: 'g1-m1-l3-ex5',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '🦉 "Check this! Is the number written correctly?"',
        vi: '🦉 "Kiểm tra! Số này viết đúng không?"'
      },
      statement: {
        en: 'SEVEN = 7 ✅',
        vi: 'SEVEN = 7 ✅'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: true,
      explanation: {
        en: '✅ Yes! SEVEN is written as 7! Remember: "There are SEVEN days in a week" (Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday)',
        vi: '✅ Đúng! SEVEN được viết là 7! Nhớ: "There are SEVEN days in a week" (Có BẢY ngày trong tuần) (Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday)'
      }
    },

    {
      id: 'g1-m1-l3-ex6',
      type: ExerciseType.MATCHING,
      question: {
        en: '🌈 "Rainbow Numbers! Match ALL the numbers from 1-10 with their words!"',
        vi: '🌈 "Số Cầu Vồng! Ghép TẤT CẢ số từ 1-10 với chữ của chúng!"'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 25,
      leftItems: [
        { id: 'left1', content: '1' },
        { id: 'left2', content: '2' },
        { id: 'left4', content: '4' },
        { id: 'left7', content: '7' },
        { id: 'left10', content: '10' }
      ],
      rightItems: [
        { id: 'right1', content: 'ONE' },
        { id: 'right2', content: 'TWO' },
        { id: 'right4', content: 'FOUR' },
        { id: 'right7', content: 'SEVEN' },
        { id: 'right10', content: 'TEN' }
      ],
      correctPairs: [
        { leftId: 'left1', rightId: 'right1' },
        { leftId: 'left2', rightId: 'right2' },
        { leftId: 'left4', rightId: 'right4' },
        { leftId: 'left7', rightId: 'right7' },
        { leftId: 'left10', rightId: 'right10' }
      ],
      hints: [
        {
          text: { 
            en: '🦉 Remember: 1=ONE, 2=TWO, 4=FOUR, 7=SEVEN, 10=TEN. Say them out loud!', 
            vi: '🦉 Nhớ: 1=ONE, 2=TWO, 4=FOUR, 7=SEVEN, 10=TEN. Nói to lên!' 
          },
          cost: 5
        }
      ],
      explanation: {
        en: '🌈 Rainbow perfect! You can read and write numbers 1-10! Now you\'re ready to use numbers everywhere: in books, on clocks, in games!',
        vi: '🌈 Cầu vồng hoàn hảo! Bạn có thể đọc và viết số 1-10! Bây giờ bạn sẵn sàng dùng số ở mọi nơi: trong sách, trên đồng hồ, trong trò chơi!'
      }
    }
  ],
  summary: {
    title: {
      en: '✍️ You\'re a Number Writer! Amazing Work!',
      vi: '✍️ Bạn là Người Viết Số! Làm Tuyệt Vời!'
    },
    keyPoints: [
      {
        en: '✅ You learned to write digits 0-9 in English',
        vi: '✅ Bạn đã học viết các chữ số 0-9 bằng tiếng Anh'
      },
      {
        en: '✅ You can match English number words with symbols (ONE=1, TWO=2...)',
        vi: '✅ Bạn có thể ghép chữ số tiếng Anh với ký hiệu (ONE=1, TWO=2...)'
      },
      {
        en: '✅ You know ZERO means nothing or empty',
        vi: '✅ Bạn biết ZERO nghĩa là không có gì hoặc trống'
      },
      {
        en: '✅ You can use numbers in daily life (time, days, counting)',
        vi: '✅ Bạn có thể dùng số trong đời sống hàng ngày (giờ, ngày, đếm)'
      }
    ],
    vocabularyReview: [
      {
        word: 'ZERO',
        translation: 'Không',
        example: { 
          en: '⭕ "I have ZERO cookies left" - All gone!', 
          vi: '⭕ "I have ZERO cookies left" (Tôi không còn bánh quy nào) - Hết rồi!' 
        }
      },
      {
        word: 'NUMBER',
        translation: 'Số',
        example: { 
          en: '🔢 "What number is this?" - "It\'s FIVE!"', 
          vi: '🔢 "What number is this?" (Đây là số nào?) - "It\'s FIVE!" (Là NĂM!)' 
        }
      },
      {
        word: 'WRITE',
        translation: 'Viết',
        example: { 
          en: '✏️ "Can you write the number THREE?" - "Yes! 3"', 
          vi: '✏️ "Can you write the number THREE?" (Bạn có thể viết số BA không?) - "Yes! 3" (Được! 3)' 
        }
      }
    ]
  }
};

// ENHANCED LESSON 2: Numbers 6-10 with Shopping Story
export const LESSON_G1_M1_L2_ENHANCED: LessonContent = {
  lessonId: 'g1-m1-l2',
  introduction: {
    title: {
      en: 'Let\'s Go Shopping! 🛒',
      vi: 'Đi mua sắm thôi! 🛒'
    },
    content: {
      en: '🦉 Owl says: "Today we\'re going to the store! We need to buy things. Let\'s learn bigger numbers: SIX, SEVEN, EIGHT, NINE, TEN. Listen and repeat!"',
      vi: '🦉 Cú Mèo nói: "Hôm nay chúng ta đi cửa hàng! Chúng ta cần mua đồ. Hãy học các số lớn hơn: SIX, SEVEN, EIGHT, NINE, TEN. Nghe và nhắc lại!"'
    }
  },
  exercises: [
    {
      id: 'g1-m1-l2-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🛒 At the store: "I want to buy some oranges. How many oranges are there?" 🍊🍊🍊🍊🍊🍊',
        vi: '🛒 Ở cửa hàng: "I want to buy some oranges. How many oranges are there?" (Tôi muốn mua cam. Có bao nhiêu quả cam?)'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: 'There are FIVE oranges', isCorrect: false },
        { id: 'opt2', content: 'There are SIX oranges', isCorrect: true },
        { id: 'opt3', content: 'There are SEVEN oranges', isCorrect: false },
        { id: 'opt4', content: 'There are EIGHT oranges', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '🍊 Great! "There are SIX oranges" - In a store, we ask "How many?" and answer "There are..."',
        vi: '🍊 Tuyệt! "There are SIX oranges" - Ở cửa hàng, chúng ta hỏi "How many?" và trả lời "There are..."'
      }
    },
    {
      id: 'g1-m1-l2-ex2',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '🦉 Listen carefully: Is this sentence correct?',
        vi: '🦉 Nghe kỹ: Câu này có đúng không?'
      },
      statement: {
        en: '"The teacher has SEVEN books on the desk" 📚📚📚📚📚📚📚',
        vi: '"The teacher has SEVEN books on the desk" (Cô giáo có BẢY quyển sách trên bàn)'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: true,
      explanation: {
        en: '📚 Perfect! "The teacher has SEVEN books" - We use "has" to say someone owns something. Practice: "I have...", "She has...", "He has..."',
        vi: '📚 Hoàn hảo! "The teacher has SEVEN books" - Chúng ta dùng "has" để nói ai đó có cái gì. Luyện: "I have...", "She has...", "He has..."'
      }
    },
    {
      id: 'g1-m1-l2-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🎨 Art class: "Please give me ___ crayons for coloring" 🖍️🖍️🖍️🖍️🖍️🖍️🖍️🖍️',
        vi: '🎨 Lớp vẽ: "Please give me ___ crayons for coloring" (Làm ơn đưa tôi ___ cây bút màu để tô)'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: 'SIX crayons', isCorrect: false },
        { id: 'opt2', content: 'SEVEN crayons', isCorrect: false },
        { id: 'opt3', content: 'EIGHT crayons', isCorrect: true },
        { id: 'opt4', content: 'NINE crayons', isCorrect: false }
      ],
      correctAnswerId: 'opt3',
      explanation: {
        en: '🖍️ Excellent! "Please give me EIGHT crayons" - This is how we ask politely in English! "Please give me..." is very useful!',
        vi: '🖍️ Xuất sắc! "Please give me EIGHT crayons" - Đây là cách chúng ta xin lịch sự bằng tiếng Anh! "Please give me..." rất hữu ích!'
      }
    },
    {
      id: 'g1-m1-l2-ex4',
      type: ExerciseType.DRAG_DROP,
      question: {
        en: '🦉 Help me count! Match the English sentence with the correct picture',
        vi: '🦉 Giúp mình đếm! Ghép câu tiếng Anh với hình đúng'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 20,
      draggableItems: [
        { id: 'sent6', content: 'I see SIX birds' },
        { id: 'sent9', content: 'I see NINE birds' },
        { id: 'sent10', content: 'I see TEN birds' }
      ],
      dropZones: [
        {
          id: 'zone1',
          label: { en: '🐦🐦🐦🐦🐦🐦', vi: '🐦🐦🐦🐦🐦🐦' },
          correctItemIds: ['sent6']
        },
        {
          id: 'zone2',
          label: { en: '🐦🐦🐦🐦🐦🐦🐦🐦🐦', vi: '🐦🐦🐦🐦🐦🐦🐦🐦🐦' },
          correctItemIds: ['sent9']
        },
        {
          id: 'zone3',
          label: { en: '🐦🐦🐦🐦🐦🐦🐦🐦🐦🐦', vi: '🐦🐦🐦🐦🐦🐦🐦🐦🐦🐦' },
          correctItemIds: ['sent10']
        }
      ],
      explanation: {
        en: '🐦 Amazing! You matched all the sentences! Now you can say: "I see SIX birds", "I see NINE birds", "I see TEN birds"!',
        vi: '🐦 Tuyệt vời! Bạn ghép đúng tất cả câu! Bây giờ bạn có thể nói: "I see SIX birds", "I see NINE birds", "I see TEN birds"!'
      }
    },
    {
      id: 'g1-m1-l2-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🎂 Birthday party: "Mom baked a cake with ___ candles. How old am I?" 🕯️🕯️🕯️🕯️🕯️🕯️🕯️',
        vi: '🎂 Tiệc sinh nhật: "Mom baked a cake with ___ candles. How old am I?" (Mẹ nướng bánh với ___ cây nến. Tôi bao nhiêu tuổi?)'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: 'You are SIX years old', isCorrect: false },
        { id: 'opt2', content: 'You are SEVEN years old', isCorrect: true },
        { id: 'opt3', content: 'You are EIGHT years old', isCorrect: false },
        { id: 'opt4', content: 'You are NINE years old', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '🎂 Perfect! "You are SEVEN years old" - We use "years old" to talk about age. Practice: "I am ___ years old"',
        vi: '🎂 Hoàn hảo! "You are SEVEN years old" - Chúng ta dùng "years old" để nói về tuổi. Luyện: "I am ___ years old"'
      }
    },
    {
      id: 'g1-m1-l2-ex6',
      type: ExerciseType.MATCHING,
      question: {
        en: '🦉 Practice time! Match the English questions with answers',
        vi: '🦉 Giờ luyện tập! Ghép câu hỏi tiếng Anh với câu trả lời'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 25,
      leftItems: [
        { id: 'q1', content: 'How many apples?' },
        { id: 'q2', content: 'How many stars?' },
        { id: 'q3', content: 'How many fingers?' }
      ],
      rightItems: [
        { id: 'a1', content: 'SIX apples 🍎' },
        { id: 'a2', content: 'EIGHT stars ⭐' },
        { id: 'a3', content: 'TEN fingers ✋✋' }
      ],
      correctPairs: [
        { leftId: 'q1', rightId: 'a1' },
        { leftId: 'q2', rightId: 'a2' },
        { leftId: 'q3', rightId: 'a3' }
      ],
      explanation: {
        en: '🎯 Fantastic! You can ask and answer "How many?" questions in English! This is very important for daily conversation!',
        vi: '🎯 Tuyệt vời! Bạn có thể hỏi và trả lời câu hỏi "How many?" bằng tiếng Anh! Điều này rất quan trọng cho hội thoại hàng ngày!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎊 Well Done! You learned numbers 6-10!',
      vi: '🎊 Làm tốt lắm! Bạn đã học số 6-10!'
    },
    keyPoints: [
      {
        en: '✅ You can count: SIX, SEVEN, EIGHT, NINE, TEN',
        vi: '✅ Bạn có thể đếm: SIX, SEVEN, EIGHT, NINE, TEN'
      },
      {
        en: '✅ You can ask: "How many...?" and answer: "There are..."',
        vi: '✅ Bạn có thể hỏi: "How many...?" và trả lời: "There are..."'
      },
      {
        en: '✅ You learned useful phrases: "Please give me...", "I am ___ years old"',
        vi: '✅ Bạn đã học các cụm từ hữu ích: "Please give me...", "I am ___ years old"'
      }
    ],
    vocabularyReview: [
      {
        word: 'SIX',
        translation: 'Sáu',
        example: { 
          en: '🍊 "I want SIX oranges, please" - Shopping phrase!', 
          vi: '🍊 "I want SIX oranges, please" (Tôi muốn SÁU quả cam) - Cụm từ mua sắm!' 
        }
      },
      {
        word: 'SEVEN',
        translation: 'Bảy',
        example: { 
          en: '🎂 "I am SEVEN years old" - Talk about your age!', 
          vi: '🎂 "I am SEVEN years old" (Tôi BẢY tuổi) - Nói về tuổi!' 
        }
      },
      {
        word: 'EIGHT',
        translation: 'Tám',
        example: { 
          en: '🖍️ "Give me EIGHT crayons" - Ask for things!', 
          vi: '🖍️ "Give me EIGHT crayons" (Đưa tôi TÁM bút màu) - Xin đồ!' 
        }
      },
      {
        word: 'NINE',
        translation: 'Chín',
        example: { 
          en: '🐦 "I see NINE birds in the sky" - Describe what you see!', 
          vi: '🐦 "I see NINE birds in the sky" (Tôi thấy CHÍN con chim trên trời) - Miêu tả!' 
        }
      },
      {
        word: 'TEN',
        translation: 'Mười',
        example: { 
          en: '✋ "I have TEN fingers" - Count your body parts!', 
          vi: '✋ "I have TEN fingers" (Tôi có MƯỜI ngón tay) - Đếm bộ phận cơ thể!' 
        }
      },
      {
        word: 'HOW OLD',
        translation: 'Bao nhiêu tuổi',
        example: { 
          en: '❓ "How old are you?" - "I am 7 years old"', 
          vi: '❓ "How old are you?" (Bạn bao nhiêu tuổi?) - "I am 7 years old"' 
        }
      }
    ]
  }
};

// ENHANCED LESSON 5: Zero and Counting Backwards with Rocket Launch
export const LESSON_G1_M1_L4_ENHANCED: LessonContent = {
  lessonId: 'g1-m1-l4',
  introduction: {
    title: {
      en: '🚀 Rocket Launch - Zero and Countdown!',
      vi: '🚀 Phóng Tên Lửa - Số Không và Đếm Ngược!'
    },
    content: {
      en: '🦉 Owl says: "Today we\'re space explorers! We\'ll learn about ZERO and how to count backwards like a rocket countdown! ZERO is very special - it means we have nothing. Ready? Let\'s count: FIVE, FOUR, THREE, TWO, ONE, ZERO... BLAST OFF! 🚀"',
      vi: '🦉 Cú Mèo nói: "Hôm nay chúng ta là nhà thám hiểm vũ trụ! Chúng ta sẽ học về ZERO và cách đếm ngược như đếm ngược tên lửa! ZERO rất đặc biệt - nó nghĩa là chúng ta không có gì. Sẵn sàng? Hãy đếm: FIVE, FOUR, THREE, TWO, ONE, ZERO... BLAST OFF! (PHÓNG!) 🚀"'
    }
  },
  exercises: [
    {
      id: 'g1-m1-l4-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🍪 "Story time! You had FIVE cookies. You ate them all! How many cookies are left?"',
        vi: '🍪 "Giờ kể chuyện! Bạn có NĂM cái bánh. Bạn ăn hết! Còn lại bao nhiêu cái bánh?"'
      },
      image: '🍽️ (empty plate)',
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: 'ZERO cookies', isCorrect: true },
        { id: 'opt2', content: 'ONE cookie', isCorrect: false },
        { id: 'opt3', content: 'TWO cookies', isCorrect: false },
        { id: 'opt4', content: 'THREE cookies', isCorrect: false }
      ],
      correctAnswerId: 'opt1',
      explanation: {
        en: '🍽️ Correct! When there is nothing left, we say ZERO! Practice: "I have ZERO cookies left" or "There are ZERO cookies on the plate"',
        vi: '🍽️ Đúng! Khi không còn gì, chúng ta nói ZERO! Luyện: "I have ZERO cookies left" (Tôi không còn bánh nào) hoặc "There are ZERO cookies on the plate" (Không có bánh nào trên đĩa)'
      }
    },

    {
      id: 'g1-m1-l4-ex2',
      type: ExerciseType.SORTING,
      question: {
        en: '🚀 "Rocket Countdown! Help us launch! Put the numbers in countdown order from FIVE to ZERO!"',
        vi: '🚀 "Đếm Ngược Tên Lửa! Giúp chúng ta phóng! Sắp xếp số theo thứ tự đếm ngược từ FIVE về ZERO!"'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 20,
      items: [
        { id: 'item0', content: '0 BLAST OFF! 🚀' },
        { id: 'item2', content: '2 TWO' },
        { id: 'item5', content: '5 FIVE' },
        { id: 'item3', content: '3 THREE' },
        { id: 'item1', content: '1 ONE' },
        { id: 'item4', content: '4 FOUR' }
      ],
      correctOrder: ['item5', 'item4', 'item3', 'item2', 'item1', 'item0'],
      sortCriteria: {
        en: 'Countdown: Largest to Smallest',
        vi: 'Đếm ngược: Từ lớn đến nhỏ'
      },
      explanation: {
        en: '🚀 Perfect countdown! FIVE, FOUR, THREE, TWO, ONE, ZERO... BLAST OFF! You can use countdown for: rockets, games, races! Practice saying it fast!',
        vi: '🚀 Đếm ngược hoàn hảo! FIVE, FOUR, THREE, TWO, ONE, ZERO... BLAST OFF! Bạn có thể dùng đếm ngược cho: tên lửa, trò chơi, đua xe! Luyện nói nhanh!'
      }
    },

    {
      id: 'g1-m1-l4-ex3',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '🦉 "Understanding ZERO! Is this sentence correct?"',
        vi: '🦉 "Hiểu về ZERO! Câu này có đúng không?"'
      },
      statement: {
        en: '"ZERO means nothing or empty" ⭕',
        vi: '"ZERO means nothing or empty" (ZERO nghĩa là không có gì hoặc trống) ⭕'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: true,
      explanation: {
        en: '✅ Yes! ZERO means we have nothing! Examples: "ZERO apples" (no apples), "ZERO toys" (no toys), "ZERO birds" (no birds). ZERO = 0 = nothing!',
        vi: '✅ Đúng! ZERO nghĩa là chúng ta không có gì! Ví dụ: "ZERO apples" (không có táo), "ZERO toys" (không có đồ chơi), "ZERO birds" (không có chim). ZERO = 0 = không có gì!'
      }
    },

    {
      id: 'g1-m1-l4-ex4',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🔢 "Number Line! What comes BEFORE ONE? Think about counting backwards..."',
        vi: '🔢 "Trục Số! Số nào đứng TRƯỚC MỘT? Nghĩ về đếm ngược..."'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: 'ZERO', isCorrect: true },
        { id: 'opt2', content: 'TWO', isCorrect: false },
        { id: 'opt3', content: 'TEN', isCorrect: false },
        { id: 'opt4', content: 'FIVE', isCorrect: false }
      ],
      correctAnswerId: 'opt1',
      explanation: {
        en: '⭕ Perfect! Before ONE comes ZERO! The number line is: ...ZERO, ONE, TWO, THREE... ZERO is the starting point!',
        vi: '⭕ Hoàn hảo! Trước MỘT là ZERO! Trục số là: ...ZERO, ONE, TWO, THREE... ZERO là điểm bắt đầu!'
      }
    },

    {
      id: 'g1-m1-l4-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🎮 "Game Over! You had THREE lives in the game. You lost all of them. How many lives do you have now?"',
        vi: '🎮 "Hết Game! Bạn có BA mạng trong game. Bạn mất hết. Bây giờ bạn còn bao nhiêu mạng?"'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: 'I have ZERO lives', isCorrect: true },
        { id: 'opt2', content: 'I have ONE life', isCorrect: false },
        { id: 'opt3', content: 'I have TWO lives', isCorrect: false },
        { id: 'opt4', content: 'I have THREE lives', isCorrect: false }
      ],
      correctAnswerId: 'opt1',
      explanation: {
        en: '🎮 Correct! "I have ZERO lives" - Game Over! ZERO is used in games, sports, and counting. When something is finished or gone, we use ZERO!',
        vi: '🎮 Đúng! "I have ZERO lives" (Tôi không còn mạng nào) - Game Over! ZERO được dùng trong game, thể thao, và đếm. Khi cái gì đó hết hoặc mất, chúng ta dùng ZERO!'
      }
    },

    {
      id: 'g1-m1-l4-ex6',
      type: ExerciseType.SORTING,
      question: {
        en: '⬇️ "Elevator Going Down! Count backwards from TEN to ZERO as the elevator goes down!"',
        vi: '⬇️ "Thang Máy Đi Xuống! Đếm ngược từ TEN về ZERO khi thang máy đi xuống!"'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 25,
      items: [
        { id: 'item0', content: '0 Ground Floor' },
        { id: 'item3', content: '3 Floor 3' },
        { id: 'item7', content: '7 Floor 7' },
        { id: 'item10', content: '10 Floor 10' }
      ],
      correctOrder: ['item10', 'item7', 'item3', 'item0'],
      sortCriteria: {
        en: 'Going Down: Largest to Smallest',
        vi: 'Đi xuống: Từ lớn đến nhỏ'
      },
      hints: [
        {
          text: { 
            en: '🦉 Start from the top floor (TEN) and go down to ground floor (ZERO)!', 
            vi: '🦉 Bắt đầu từ tầng cao nhất (TEN) và đi xuống tầng trệt (ZERO)!' 
          },
          cost: 3
        }
      ],
      explanation: {
        en: '🏢 Excellent! Going down: TEN, SEVEN, THREE, ZERO! You can count backwards in elevators, stairs, or when things decrease. This is very useful!',
        vi: '🏢 Xuất sắc! Đi xuống: TEN, SEVEN, THREE, ZERO! Bạn có thể đếm ngược trong thang máy, cầu thang, hoặc khi mọi thứ giảm. Rất hữu ích!'
      }
    }
  ],
  summary: {
    title: {
      en: '🚀 Mission Complete! You\'re a Countdown Expert!',
      vi: '🚀 Hoàn Thành Nhiệm Vụ! Bạn là Chuyên Gia Đếm Ngược!'
    },
    keyPoints: [
      {
        en: '✅ ZERO means nothing or empty (0 = nothing)',
        vi: '✅ ZERO nghĩa là không có gì hoặc trống (0 = không có gì)'
      },
      {
        en: '✅ You can count backwards: TEN, NINE, EIGHT... TWO, ONE, ZERO',
        vi: '✅ Bạn có thể đếm ngược: TEN, NINE, EIGHT... TWO, ONE, ZERO'
      },
      {
        en: '✅ ZERO comes before ONE on the number line',
        vi: '✅ ZERO đứng trước ONE trên trục số'
      },
      {
        en: '✅ We use countdown for: rockets, games, elevators, timers',
        vi: '✅ Chúng ta dùng đếm ngược cho: tên lửa, game, thang máy, đồng hồ đếm'
      }
    ],
    vocabularyReview: [
      {
        word: 'ZERO',
        translation: 'Không',
        example: { 
          en: '⭕ "I have ZERO apples" - No apples at all!', 
          vi: '⭕ "I have ZERO apples" (Tôi không có táo nào) - Không có táo nào cả!' 
        }
      },
      {
        word: 'COUNTDOWN',
        translation: 'Đếm ngược',
        example: { 
          en: '🚀 "Rocket countdown: FIVE, FOUR, THREE, TWO, ONE, ZERO, BLAST OFF!"', 
          vi: '🚀 "Rocket countdown: FIVE, FOUR, THREE, TWO, ONE, ZERO, BLAST OFF!" (Đếm ngược tên lửa: NĂM, BỐN, BA, HAI, MỘT, KHÔNG, PHÓNG!)' 
        }
      },
      {
        word: 'BEFORE / AFTER',
        translation: 'Trước / Sau',
        example: { 
          en: '↔️ "ZERO comes BEFORE ONE. TWO comes AFTER ONE"', 
          vi: '↔️ "ZERO comes BEFORE ONE. TWO comes AFTER ONE" (KHÔNG đứng TRƯỚC MỘT. HAI đứng SAU MỘT)' 
        }
      },
      {
        word: 'NOTHING / EMPTY',
        translation: 'Không có gì / Trống',
        example: { 
          en: '🍽️ "The plate is EMPTY. There are ZERO cookies"', 
          vi: '🍽️ "The plate is EMPTY. There are ZERO cookies" (Đĩa TRỐNG. Không có bánh nào)' 
        }
      }
    ]
  }
};

// ENHANCED LESSON 6 (MID-TEST): Forest Quiz with Story
export const LESSON_G1_M1_T1_ENHANCED: LessonContent = {
  lessonId: 'g1-m1-t1',
  introduction: {
    title: {
      en: '🌲 Forest Adventure Quiz - Show What You Know!',
      vi: '🌲 Bài Kiểm Tra Phiêu Lưu Rừng - Thể Hiện Kiến Thức!'
    },
    content: {
      en: '🦉 Owl says: "Congratulations on learning so much! Now it\'s time for a fun forest adventure quiz! You\'ll help forest animals solve number problems. Do your best and have fun! Remember: Take your time and think carefully!"',
      vi: '🦉 Cú Mèo nói: "Chúc mừng bạn đã học được nhiều! Bây giờ là lúc làm bài kiểm tra phiêu lưu rừng vui! Bạn sẽ giúp các con vật trong rừng giải quyết bài toán số. Cố gắng hết sức và vui vẻ! Nhớ: Làm từ từ và suy nghĩ cẩn thận!"'
    }
  },
  exercises: [
    {
      id: 'g1-m1-t1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🌲 "The forest has many trees! Count them carefully. How many trees do you see?"',
        vi: '🌲 "Khu rừng có nhiều cây! Đếm cẩn thận. Bạn thấy bao nhiêu cây?"'
      },
      image: '🌲🌲🌲🌲🌲🌲🌲',
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: 'SIX trees', isCorrect: false },
        { id: 'opt2', content: 'SEVEN trees', isCorrect: true },
        { id: 'opt3', content: 'EIGHT trees', isCorrect: false },
        { id: 'opt4', content: 'NINE trees', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '🌲 Excellent counting! There are SEVEN trees! You can say: "I see SEVEN trees in the forest"',
        vi: '🌲 Đếm xuất sắc! Có BẢY cây! Bạn có thể nói: "I see SEVEN trees in the forest" (Tôi thấy BẢY cây trong rừng)'
      }
    },

    {
      id: 'g1-m1-t1-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '🦊 "Fox family needs help! Count all the foxes. How many foxes are there?"',
        vi: '🦊 "Gia đình Cáo cần giúp! Đếm tất cả các con cáo. Có bao nhiêu con cáo?"'
      },
      image: '🦊🦊🦊🦊',
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 4,
      unit: { en: 'foxes', vi: 'con cáo' },
      explanation: {
        en: '🦊 Perfect! There are FOUR foxes! Practice: "The fox family has FOUR members"',
        vi: '🦊 Hoàn hảo! Có BỐN con cáo! Luyện: "The fox family has FOUR members" (Gia đình cáo có BỐN thành viên)'
      }
    },

    {
      id: 'g1-m1-t1-ex3',
      type: ExerciseType.MATCHING,
      question: {
        en: '🎯 "Help organize the forest! Match each number with its English word."',
        vi: '🎯 "Giúp sắp xếp khu rừng! Ghép mỗi số với chữ tiếng Anh của nó."'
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
        en: '🎯 Perfect matching! You know: 0=ZERO, 5=FIVE, 10=TEN! These are important numbers!',
        vi: '🎯 Ghép hoàn hảo! Bạn biết: 0=ZERO, 5=FIVE, 10=TEN! Đây là những số quan trọng!'
      }
    },

    {
      id: 'g1-m1-t1-ex4',
      type: ExerciseType.SORTING,
      question: {
        en: '🏃 "Animal race! Put the animals in order from FIRST place (smallest number) to LAST place (biggest number)!"',
        vi: '🏃 "Cuộc đua động vật! Sắp xếp các con vật theo thứ tự từ vị trí NHẤT (số nhỏ nhất) đến vị trí CUỐI (số lớn nhất)!"'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 25,
      items: [
        { id: 'item7', content: '7 🐻 Bear' },
        { id: 'item2', content: '2 🐰 Rabbit' },
        { id: 'item9', content: '9 🦌 Deer' },
        { id: 'item4', content: '4 🦊 Fox' },
        { id: 'item0', content: '0 🐭 Mouse' }
      ],
      correctOrder: ['item0', 'item2', 'item4', 'item7', 'item9'],
      sortCriteria: {
        en: 'Race Order: Smallest to Largest',
        vi: 'Thứ tự đua: Từ nhỏ đến lớn'
      },
      explanation: {
        en: '🏆 Excellent race order! 0, 2, 4, 7, 9! Mouse is FIRST, Deer is LAST! You can say: "Who is first? Who is last?"',
        vi: '🏆 Thứ tự đua xuất sắc! 0, 2, 4, 7, 9! Chuột là NHẤT, Hươu là CUỐI! Bạn có thể nói: "Who is first? Who is last?" (Ai là nhất? Ai là cuối?)'
      }
    },

    {
      id: 'g1-m1-t1-ex5',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '🌸 "Flower garden check! Is this statement correct?"',
        vi: '🌸 "Kiểm tra vườn hoa! Câu này có đúng không?"'
      },
      statement: {
        en: '🌸🌸🌸🌸🌸🌸🌸🌸🌸🌸 = "There are TEN flowers in the garden"',
        vi: '🌸🌸🌸🌸🌸🌸🌸🌸🌸🌸 = "There are TEN flowers in the garden" (Có MƯỜI bông hoa trong vườn)'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: true,
      explanation: {
        en: '🌸 Yes! Correct! "There are TEN flowers in the garden" = 10 flowers! Beautiful counting!',
        vi: '🌸 Đúng! Chính xác! "There are TEN flowers in the garden" = 10 bông hoa! Đếm đẹp lắm!'
      }
    },

    {
      id: 'g1-m1-t1-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🦉 "Owl\'s wisdom question: What is the smallest number we learned?"',
        vi: '🦉 "Câu hỏi khôn ngoan của Cú: Số nhỏ nhất chúng ta đã học là gì?"'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 15,
      options: [
        { id: 'opt1', content: 'ZERO', isCorrect: true },
        { id: 'opt2', content: 'ONE', isCorrect: false },
        { id: 'opt3', content: 'TWO', isCorrect: false },
        { id: 'opt4', content: 'TEN', isCorrect: false }
      ],
      correctAnswerId: 'opt1',
      explanation: {
        en: '🦉 Wise answer! ZERO is the smallest number! It means nothing or empty. ZERO is where counting begins!',
        vi: '🦉 Câu trả lời khôn ngoan! ZERO là số nhỏ nhất! Nó nghĩa là không có gì hoặc trống. ZERO là nơi bắt đầu đếm!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎯 Forest Quiz Complete! You\'re Amazing!',
      vi: '🎯 Hoàn Thành Bài Kiểm Tra Rừng! Bạn Tuyệt Vời!'
    },
    keyPoints: [
      {
        en: '✅ You showed your knowledge of numbers 0-10',
        vi: '✅ Bạn đã thể hiện kiến thức về số 0-10'
      },
      {
        en: '✅ You can count, match, and order numbers',
        vi: '✅ Bạn có thể đếm, ghép, và sắp xếp số'
      },
      {
        en: '✅ You helped forest animals with number problems',
        vi: '✅ Bạn đã giúp các con vật trong rừng với bài toán số'
      },
      {
        en: '✅ Keep practicing to get even better!',
        vi: '✅ Tiếp tục luyện tập để giỏi hơn nữa!'
      }
    ],
    vocabularyReview: [
      {
        word: 'FIRST / LAST',
        translation: 'Đầu tiên / Cuối cùng',
        example: { 
          en: '🏁 "Mouse is FIRST in the race. Deer is LAST"', 
          vi: '🏁 "Mouse is FIRST in the race. Deer is LAST" (Chuột là NHẤT trong cuộc đua. Hươu là CUỐI)' 
        }
      },
      {
        word: 'HOW MANY',
        translation: 'Bao nhiêu',
        example: { 
          en: '❓ "How many trees?" - "There are SEVEN trees"', 
          vi: '❓ "How many trees?" (Bao nhiêu cây?) - "There are SEVEN trees" (Có BẢY cây)' 
        }
      }
    ]
  }
};

