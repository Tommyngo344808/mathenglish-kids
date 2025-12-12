import { LessonContent, ExerciseType, DifficultyLevel } from '../../types/exercise';

/**
 * GRADE 1 - COMPLETE CURRICULUM
 * Based on Vietnamese Grade 1 Math Standards + Cambridge English Starters
 * Teaching Method: CPA (Concrete-Pictorial-Abstract)
 * Age Group: 6-7 years old
 */

// ============================================================================
// MODULE 1: NUMBERS 0-20 (The Number Forest)
// Learning Objectives:
// - Count forwards and backwards 0-20
// - Recognize and write numbers
// - Understand zero concept
// - Use numbers in real-life contexts
// - English vocabulary: Numbers, counting phrases
// ============================================================================

// LESSON 1: Meet the Numbers 1-5 (Apple Picking Adventure)
export const G1_M1_L1: LessonContent = {
  lessonId: 'g1-m1-l1',
  introduction: {
    title: {
      en: '🍎 Apple Picking Adventure - Numbers 1 to 5',
      vi: '🍎 Phiêu Lưu Hái Táo - Số từ 1 đến 5'
    },
    content: {
      en: '🦉 Hello! I\'m Wise Owl. Welcome to the Number Forest! Today, we\'re going to the apple orchard. Let\'s learn to count apples in English! Listen carefully: ONE... TWO... THREE... FOUR... FIVE! Can you repeat after me?',
      vi: '🦉 Xin chào! Mình là Cú Mèo Khôn. Chào mừng đến Khu Rừng Số! Hôm nay chúng ta đi vườn táo. Hãy học đếm táo bằng tiếng Anh! Nghe kỹ nhé: ONE... TWO... THREE... FOUR... FIVE! Bạn có thể nhắc lại không?'
    }
  },
  exercises: [
    // Exercise 1: Concrete - Real objects counting
    {
      id: 'g1-m1-l1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🦉 "Look at my basket! I picked some red apples. Can you count them for me? How many apples are in my basket?"',
        vi: '🦉 "Nhìn giỏ của mình! Mình hái được táo đỏ. Bạn đếm giúp mình nhé? Có bao nhiêu quả táo trong giỏ?"'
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
            en: '🦉 Let\'s count together slowly: Point at each apple and say: ONE... TWO... THREE!', 
            vi: '🦉 Hãy đếm cùng nhau từ từ: Chỉ vào mỗi quả táo và nói: ONE... TWO... THREE!' 
          },
          cost: 2
        }
      ],
      explanation: {
        en: '🎉 Perfect! There are THREE apples! In English, we say: "There are THREE apples" or "I have THREE apples". Notice we add "s" to make it plural: apple → apples. Now practice saying: "I see THREE apples!"',
        vi: '🎉 Hoàn hảo! Có BA quả táo! Trong tiếng Anh, chúng ta nói: "There are THREE apples" hoặc "I have THREE apples". Chú ý chúng ta thêm "s" để tạo số nhiều: apple → apples. Bây giờ luyện nói: "I see THREE apples!"'
      }
    },

    // Exercise 2: Pictorial - Understanding through pictures
    {
      id: 'g1-m1-l1-ex2',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: '🦉 "My friend Rabbit says: \'I see TWO carrots.\' Is Rabbit correct? Look at the picture!"',
        vi: '🦉 "Bạn Thỏ của mình nói: \'I see TWO carrots.\' (Tôi thấy HAI củ cà rốt). Thỏ nói đúng không? Nhìn hình nhé!"'
      },
      statement: {
        en: '🐰 Rabbit: "I see TWO carrots" 🥕🥕',
        vi: '🐰 Thỏ: "I see TWO carrots" (Tôi thấy HAI củ cà rốt) 🥕🥕'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      correctAnswer: true,
      explanation: {
        en: '✅ Yes! Rabbit is correct! "I see TWO carrots" is right! This is how we talk about things we see in English. Practice: "I see TWO ___" (dogs, cats, birds, etc.)',
        vi: '✅ Đúng rồi! Thỏ nói đúng! "I see TWO carrots" là đúng! Đây là cách chúng ta nói về những gì mình thấy bằng tiếng Anh. Luyện tập: "I see TWO ___" (dogs, cats, birds, v.v.)'
      }
    },

    // Exercise 3: Real-life context - Shopping
    {
      id: 'g1-m1-l1-ex3',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🛒 "We\'re at the fruit shop! The shopkeeper asks: \'How many bananas do you want?\' You see 🍌🍌🍌🍌. What do you say?"',
        vi: '🛒 "Chúng ta ở cửa hàng trái cây! Người bán hỏi: \'How many bananas do you want?\' (Bạn muốn mấy quả chuối?) Bạn thấy 🍌🍌🍌🍌. Bạn nói gì?"'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: 'I want TWO bananas, please', isCorrect: false },
        { id: 'opt2', content: 'I want THREE bananas, please', isCorrect: false },
        { id: 'opt3', content: 'I want FOUR bananas, please', isCorrect: true },
        { id: 'opt4', content: 'I want FIVE bananas, please', isCorrect: false }
      ],
      correctAnswerId: 'opt3',
      explanation: {
        en: '🍌 Excellent! "I want FOUR bananas, please" is perfect! This is a very useful phrase for shopping. Remember to say "please" to be polite! Practice: "I want ___ apples, please"',
        vi: '🍌 Xuất sắc! "I want FOUR bananas, please" là hoàn hảo! Đây là cụm từ rất hữu ích khi mua sắm. Nhớ nói "please" để lịch sự nhé! Luyện tập: "I want ___ apples, please"'
      }
    },

    // Exercise 4: Interactive - Drag and match
    {
      id: 'g1-m1-l1-ex4',
      type: ExerciseType.DRAG_DROP,
      question: {
        en: '🦉 "Help me organize! Drag the English phrase to match each picture. This is how we describe what we see!"',
        vi: '🦉 "Giúp mình sắp xếp! Kéo cụm từ tiếng Anh để ghép với mỗi hình. Đây là cách chúng ta miêu tả những gì mình thấy!"'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 20,
      draggableItems: [
        { id: 'phrase1', content: 'ONE star ⭐' },
        { id: 'phrase2', content: 'TWO stars ⭐⭐' },
        { id: 'phrase5', content: 'FIVE stars ⭐⭐⭐⭐⭐' }
      ],
      dropZones: [
        {
          id: 'zone1',
          label: { en: '⭐', vi: '⭐' },
          correctItemIds: ['phrase1']
        },
        {
          id: 'zone2',
          label: { en: '⭐⭐', vi: '⭐⭐' },
          correctItemIds: ['phrase2']
        },
        {
          id: 'zone3',
          label: { en: '⭐⭐⭐⭐⭐', vi: '⭐⭐⭐⭐⭐' },
          correctItemIds: ['phrase5']
        }
      ],
      hints: [
        {
          text: { 
            en: '🦉 Count the stars carefully! Remember: ONE star (no s), TWO stars (with s), FIVE stars (with s)', 
            vi: '🦉 Đếm ngôi sao cẩn thận! Nhớ: ONE star (không có s), TWO stars (có s), FIVE stars (có s)' 
          },
          cost: 3
        }
      ],
      explanation: {
        en: '⭐ Wonderful! You matched them perfectly! Notice the pattern: ONE star (singular), but TWO/THREE/FOUR/FIVE stars (plural with "s"). This is an important English grammar rule!',
        vi: '⭐ Tuyệt vời! Bạn ghép hoàn hảo! Chú ý quy luật: ONE star (số ít), nhưng TWO/THREE/FOUR/FIVE stars (số nhiều có "s"). Đây là quy tắc ngữ pháp tiếng Anh quan trọng!'
      }
    },

    // Exercise 5: Real-world application - Body parts
    {
      id: 'g1-m1-l1-ex5',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '✋ "Let\'s learn about our body! Look at your hand. How many fingers do you have on ONE hand? Count them!"',
        vi: '✋ "Hãy học về cơ thể! Nhìn bàn tay của bạn. Bạn có bao nhiêu ngón tay trên MỘT bàn tay? Đếm đi!"'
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
        en: '✋ Perfect! "I have FIVE fingers on one hand!" This is a real-life example you can always remember! Count your fingers and practice: ONE, TWO, THREE, FOUR, FIVE! You can also say: "I have FIVE toes on one foot!"',
        vi: '✋ Hoàn hảo! "I have FIVE fingers on one hand!" Đây là ví dụ thực tế bạn luôn nhớ được! Đếm ngón tay và luyện: ONE, TWO, THREE, FOUR, FIVE! Bạn cũng có thể nói: "I have FIVE toes on one foot!" (Tôi có NĂM ngón chân trên một bàn chân!)'
      }
    },

    // Exercise 6: Story context - Family
    {
      id: 'g1-m1-l1-ex6',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '👨‍👩‍👧‍👦 "Story time! Emma says: \'In my family, there are ___ people: Mom, Dad, my sister, my brother, and me.\' How many people?"',
        vi: '👨‍👩‍👧‍👦 "Giờ kể chuyện! Emma nói: \'In my family, there are ___ people: Mom, Dad, my sister, my brother, and me.\' (Trong gia đình tôi có ___ người: Mẹ, Bố, chị gái, em trai và tôi). Bao nhiêu người?"'
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 20,
      options: [
        { id: 'opt1', content: 'THREE people', isCorrect: false },
        { id: 'opt2', content: 'FOUR people', isCorrect: false },
        { id: 'opt3', content: 'FIVE people', isCorrect: true },
        { id: 'opt4', content: 'TWO people', isCorrect: false }
      ],
      correctAnswerId: 'opt3',
      explanation: {
        en: '👨‍👩‍👧‍👦 Excellent! "There are FIVE people in my family!" Let\'s count: Mom (1), Dad (2), sister (3), brother (4), and me (5) = FIVE! Now you try: "In my family, there are ___ people." How many people are in YOUR family?',
        vi: '👨‍👩‍👧‍👦 Xuất sắc! "There are FIVE people in my family!" Hãy đếm: Mom (1), Dad (2), sister (3), brother (4), and me (5) = FIVE! Bây giờ bạn thử: "In my family, there are ___ people." Gia đình BẠN có bao nhiêu người?'
      }
    },

    // Exercise 7: Abstract - Number matching
    {
      id: 'g1-m1-l1-ex7',
      type: ExerciseType.MATCHING,
      question: {
        en: '🦉 "Now let\'s practice matching! Connect the English word with the correct number. This helps you read and write numbers!"',
        vi: '🦉 "Bây giờ luyện ghép! Nối chữ tiếng Anh với số đúng. Điều này giúp bạn đọc và viết số!"'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 25,
      leftItems: [
        { id: 'word1', content: 'ONE' },
        { id: 'word2', content: 'TWO' },
        { id: 'word3', content: 'THREE' },
        { id: 'word4', content: 'FOUR' },
        { id: 'word5', content: 'FIVE' }
      ],
      rightItems: [
        { id: 'num1', content: '1️⃣' },
        { id: 'num2', content: '2️⃣' },
        { id: 'num3', content: '3️⃣' },
        { id: 'num4', content: '4️⃣' },
        { id: 'num5', content: '5️⃣' }
      ],
      correctPairs: [
        { leftId: 'word1', rightId: 'num1' },
        { leftId: 'word2', rightId: 'num2' },
        { leftId: 'word3', rightId: 'num3' },
        { leftId: 'word4', rightId: 'num4' },
        { leftId: 'word5', rightId: 'num5' }
      ],
      hints: [
        {
          text: { 
            en: '🦉 Remember the order: ONE=1, TWO=2, THREE=3, FOUR=4, FIVE=5. Say them out loud!', 
            vi: '🦉 Nhớ thứ tự: ONE=1, TWO=2, THREE=3, FOUR=4, FIVE=5. Nói to lên!' 
          },
          cost: 5
        }
      ],
      explanation: {
        en: '🎯 Fantastic! You know all numbers 1-5 in English! You can now: 1) Count objects, 2) Say how many things you have, 3) Ask "How many?", 4) Answer with numbers. Great job!',
        vi: '🎯 Tuyệt vời! Bạn biết tất cả số 1-5 bằng tiếng Anh! Bây giờ bạn có thể: 1) Đếm đồ vật, 2) Nói bạn có bao nhiêu thứ, 3) Hỏi "How many?", 4) Trả lời bằng số. Giỏi lắm!'
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 Amazing! You completed the Apple Picking Adventure!',
      vi: '🎉 Tuyệt vời! Bạn đã hoàn thành Phiêu Lưu Hái Táo!'
    },
    keyPoints: [
      {
        en: '✅ You can count from 1 to 5 in English: ONE, TWO, THREE, FOUR, FIVE',
        vi: '✅ Bạn có thể đếm từ 1 đến 5 bằng tiếng Anh: ONE, TWO, THREE, FOUR, FIVE'
      },
      {
        en: '✅ You learned to say: "I have ___ apples" and "I see ___ dogs"',
        vi: '✅ Bạn đã học nói: "I have ___ apples" và "I see ___ dogs"'
      },
      {
        en: '✅ You know the plural rule: ONE apple (no s), TWO apples (with s)',
        vi: '✅ Bạn biết quy tắc số nhiều: ONE apple (không s), TWO apples (có s)'
      },
      {
        en: '✅ You can use numbers in real life: shopping, family, body parts',
        vi: '✅ Bạn có thể dùng số trong đời sống: mua sắm, gia đình, bộ phận cơ thể'
      }
    ],
    vocabularyReview: [
      {
        word: 'ONE',
        translation: 'Một',
        example: { 
          en: '🍎 "I have ONE apple" - Practice saying this!', 
          vi: '🍎 "I have ONE apple" (Tôi có MỘT quả táo) - Luyện nói!' 
        }
      },
      {
        word: 'TWO',
        translation: 'Hai',
        example: { 
          en: '🐶 "I see TWO dogs playing" - Use it in a sentence!', 
          vi: '🐶 "I see TWO dogs playing" (Tôi thấy HAI con chó đang chơi) - Dùng trong câu!' 
        }
      },
      {
        word: 'THREE',
        translation: 'Ba',
        example: { 
          en: '⭐ "There are THREE stars in the sky" - Point and count!', 
          vi: '⭐ "There are THREE stars in the sky" (Có BA ngôi sao trên trời) - Chỉ và đếm!' 
        }
      },
      {
        word: 'FOUR',
        translation: 'Bốn',
        example: { 
          en: '🍌 "I want FOUR bananas, please" - Shopping phrase!', 
          vi: '🍌 "I want FOUR bananas, please" (Tôi muốn BỐN quả chuối) - Cụm từ mua sắm!' 
        }
      },
      {
        word: 'FIVE',
        translation: 'Năm',
        example: { 
          en: '✋ "I have FIVE fingers on one hand" - Count your fingers!', 
          vi: '✋ "I have FIVE fingers on one hand" (Tôi có NĂM ngón tay) - Đếm ngón tay!' 
        }
      },
      {
        word: 'HOW MANY',
        translation: 'Bao nhiêu',
        example: { 
          en: '❓ "How many apples do you want?" - This is a question!', 
          vi: '❓ "How many apples do you want?" (Bạn muốn bao nhiêu táo?) - Đây là câu hỏi!' 
        }
      },
      {
        word: 'I HAVE',
        translation: 'Tôi có',
        example: { 
          en: '💬 "I have THREE books" - Talk about your things!', 
          vi: '💬 "I have THREE books" (Tôi có BA quyển sách) - Nói về đồ của bạn!' 
        }
      },
      {
        word: 'I SEE',
        translation: 'Tôi thấy',
        example: { 
          en: '👀 "I see TWO birds" - Describe what you see!', 
          vi: '👀 "I see TWO birds" (Tôi thấy HAI con chim) - Miêu tả những gì bạn thấy!' 
        }
      }
    ]
  }
};
