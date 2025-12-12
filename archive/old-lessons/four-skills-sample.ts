import { LessonContent, ExerciseType, DifficultyLevel } from '../../types/exercise';

/**
 * SAMPLE LESSON WITH FULL 4 SKILLS INTEGRATION
 * Demonstrates how to include Listening, Speaking, Reading, Writing
 * 
 * NOTE: This is a template showing how to structure lessons with 4 skills
 * Each exercise includes instructions for all 4 skills
 */

export const FOUR_SKILLS_SAMPLE_LESSON: LessonContent = {
  lessonId: 'sample-4skills',
  introduction: {
    title: {
      en: '🎯 Complete Skills Practice - Numbers 1-5',
      vi: '🎯 Luyện Tập Đầy Đủ Kỹ Năng - Số 1-5'
    },
    content: {
      en: `🦉 Today we practice ALL FOUR SKILLS:
      
🎧 LISTENING: Listen to numbers and questions
🗣️ SPEAKING: Say numbers out loud  
📖 READING: Read number words
✍️ WRITING: Write numbers

Let's become a complete English learner!`,
      vi: `🦉 Hôm nay luyện CẢ BỐN KỸ NĂNG:

🎧 NGHE: Nghe số và câu hỏi
🗣️ NÓI: Nói số to lên
📖 ĐỌC: Đọc chữ số
✍️ VIẾT: Viết số

Trở thành học viên tiếng Anh toàn diện!`
    }
  },
  exercises: [
    // EXERCISE 1: LISTENING SKILL 🎧
    {
      id: 'sample-4skills-ex1-listening',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: `🎧 LISTENING PRACTICE
        
Listen carefully! (Click the speaker icon 🔊)
"I have THREE apples"

How many apples?

💡 TIP: Listen to the audio first, then choose your answer.`,
        vi: `🎧 LUYỆN NGHE

Nghe kỹ nhé! (Click biểu tượng loa 🔊)
"I have THREE apples" (Tôi có BA quả táo)

Bao nhiêu quả táo?

💡 MẸO: Nghe audio trước, sau đó chọn đáp án.`
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 15,
      options: [
        { id: 'opt1', content: '🍎🍎 TWO apples', isCorrect: false },
        { id: 'opt2', content: '🍎🍎🍎 THREE apples', isCorrect: true },
        { id: 'opt3', content: '🍎🍎🍎🍎 FOUR apples', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      hints: [
        {
          text: {
            en: '🎧 Listen again! Count: ONE, TWO, THREE. The answer is THREE!',
            vi: '🎧 Nghe lại! Đếm: ONE, TWO, THREE. Đáp án là THREE!'
          },
          cost: 2
        }
      ],
      explanation: {
        en: `✅ Perfect! You heard "THREE apples" correctly!

🎧 LISTENING SKILL: You practiced listening to English numbers!

🗣️ NOW PRACTICE SPEAKING: Say out loud "I have THREE apples"`,
        vi: `✅ Hoàn hảo! Bạn nghe đúng "THREE apples"!

🎧 KỸ NĂNG NGHE: Bạn đã luyện nghe số tiếng Anh!

🗣️ BÂY GIỜ LUYỆN NÓI: Nói to "I have THREE apples"`
      }
    },

    // EXERCISE 2: SPEAKING SKILL 🗣️
    {
      id: 'sample-4skills-ex2-speaking',
      type: ExerciseType.TRUE_FALSE,
      question: {
        en: `🗣️ SPEAKING PRACTICE

Read this sentence OUT LOUD 3 times:
"FIVE is greater than TWO"

Pronunciation guide:
• FIVE = /faɪv/ (like "five" in "high-five")
• GREATER = /ˈɡreɪtər/ (GRAY-ter)
• THAN = /ðæn/ (like "then")
• TWO = /tuː/ (like "too")

After saying it 3 times, answer:
Is this sentence TRUE or FALSE?`,
        vi: `🗣️ LUYỆN NÓI

Đọc TO câu này 3 lần:
"FIVE is greater than TWO" (NĂM lớn hơn HAI)

Hướng dẫn phát âm:
• FIVE = /faɪv/ (đọc như "fai-v")
• GREATER = /ˈɡreɪtər/ (đọc "GRAY-ter")
• THAN = /ðæn/ (đọc như "đen")
• TWO = /tuː/ (đọc "tu")

Sau khi nói 3 lần, trả lời:
Câu này ĐÚNG hay SAI?`
      },
      statement: {
        en: '5 > 2',
        vi: '5 > 2'
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 20,
      correctAnswer: true,
      explanation: {
        en: `✅ TRUE! And great job practicing speaking!

🗣️ SPEAKING SKILL: You practiced saying a complete English sentence!

📖 READING TIP: Notice how we read numbers:
• 5 = "FIVE" (not "five number")
• > = "is greater than"
• 2 = "TWO"

Keep practicing speaking every day!`,
        vi: `✅ ĐÚNG! Và giỏi lắm khi luyện nói!

🗣️ KỸ NĂNG NÓI: Bạn đã luyện nói một câu tiếng Anh hoàn chỉnh!

📖 MẸO ĐỌC: Chú ý cách đọc số:
• 5 = "FIVE" (không phải "số năm")
• > = "is greater than" (lớn hơn)
• 2 = "TWO"

Tiếp tục luyện nói mỗi ngày!`
      }
    },

    // EXERCISE 3: READING SKILL 📖
    {
      id: 'sample-4skills-ex3-reading',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: `📖 READING PRACTICE

Read this story carefully:

"Emma has FOUR pencils. 
Tom has TWO pencils.
Who has MORE pencils?"

Read it again slowly. 
Now answer the question:`,
        vi: `📖 LUYỆN ĐỌC

Đọc câu chuyện này cẩn thận:

"Emma has FOUR pencils. (Emma có BỐN cây bút chì)
Tom has TWO pencils. (Tom có HAI cây bút chì)
Who has MORE pencils?" (Ai có NHIỀU bút chì hơn?)

Đọc lại chậm rãi.
Bây giờ trả lời câu hỏi:`
      },
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      options: [
        { id: 'opt1', content: 'Emma (FOUR pencils)', isCorrect: true },
        { id: 'opt2', content: 'Tom (TWO pencils)', isCorrect: false },
        { id: 'opt3', content: 'They have the same', isCorrect: false }
      ],
      correctAnswerId: 'opt1',
      hints: [
        {
          text: {
            en: '📖 Read again! FOUR is more than TWO. Emma has FOUR!',
            vi: '📖 Đọc lại! FOUR (4) nhiều hơn TWO (2). Emma có FOUR!'
          },
          cost: 3
        }
      ],
      explanation: {
        en: `✅ Correct! Emma has MORE pencils!

📖 READING SKILL: You practiced reading and understanding an English story!

KEY VOCABULARY:
• HAS = có (owns)
• MORE = nhiều hơn (greater amount)
• WHO = ai (which person)

🗣️ NOW SAY: "Emma has FOUR pencils. Tom has TWO pencils."`,
        vi: `✅ Đúng! Emma có NHIỀU bút chì hơn!

📖 KỸ NĂNG ĐỌC: Bạn đã luyện đọc và hiểu câu chuyện tiếng Anh!

TỪ VỰNG QUAN TRỌNG:
• HAS = có
• MORE = nhiều hơn
• WHO = ai

🗣️ BÂY GIỜ NÓI: "Emma has FOUR pencils. Tom has TWO pencils."`
      }
    },

    // EXERCISE 4: WRITING SKILL ✍️
    {
      id: 'sample-4skills-ex4-writing',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: `✍️ WRITING PRACTICE

Look at the picture:
🍎🍎🍎

Now WRITE the number:
How many apples? Write your answer below.

💡 WRITING TIP: 
• Look at the picture
• Count the apples
• Write the NUMBER (not the word)
• Example: If you see 🍎🍎, write "2"`,
        vi: `✍️ LUYỆN VIẾT

Nhìn hình:
🍎🍎🍎

Bây giờ VIẾT số:
Bao nhiêu quả táo? Viết đáp án bên dưới.

💡 MẸO VIẾT:
• Nhìn hình
• Đếm táo
• Viết SỐ (không phải chữ)
• Ví dụ: Nếu thấy 🍎🍎, viết "2"`
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 15,
      correctAnswer: 3,
      unit: 'apples',
      hints: [
        {
          text: {
            en: '✍️ Count: ONE, TWO, THREE. Write the number 3!',
            vi: '✍️ Đếm: ONE, TWO, THREE. Viết số 3!'
          },
          cost: 2
        }
      ],
      explanation: {
        en: `✅ Perfect! You wrote "3" correctly!

✍️ WRITING SKILL: You practiced writing numbers!

COMPLETE THE SENTENCE:
Write: "I see THREE apples" or "There are 3 apples"

📖 READ what you wrote out loud!
🗣️ SAY: "THREE" or "3 apples"

You used ALL FOUR SKILLS! 🎉`,
        vi: `✅ Hoàn hảo! Bạn viết "3" đúng rồi!

✍️ KỸ NĂNG VIẾT: Bạn đã luyện viết số!

HOÀN THÀNH CÂU:
Viết: "I see THREE apples" hoặc "There are 3 apples"

📖 ĐỌC to những gì bạn viết!
🗣️ NÓI: "THREE" hoặc "3 apples"

Bạn đã dùng CẢ BỐN KỸ NĂNG! 🎉`
      }
    },

    // EXERCISE 5: INTEGRATED PRACTICE (All 4 Skills)
    {
      id: 'sample-4skills-ex5-integrated',
      type: ExerciseType.MATCHING,
      question: {
        en: `🎯 ALL SKILLS TOGETHER!

1. 🎧 LISTEN to each number (click 🔊)
2. 📖 READ the number word
3. 🗣️ SAY the number out loud
4. ✍️ MATCH it to the correct numeral

This exercise uses ALL FOUR SKILLS!`,
        vi: `🎯 TẤT CẢ KỸ NĂNG CÙNG LÚC!

1. 🎧 NGHE mỗi số (click 🔊)
2. 📖 ĐỌC chữ số
3. 🗣️ NÓI số đó to lên
4. ✍️ GHÉP với số đúng

Bài tập này dùng CẢ BỐN KỸ NĂNG!`
      },
      difficulty: DifficultyLevel.HARD,
      xpReward: 25,
      leftItems: [
        { id: 'word1', content: '🔊 ONE (Listen & Say!)' },
        { id: 'word2', content: '🔊 THREE (Listen & Say!)' },
        { id: 'word3', content: '🔊 FIVE (Listen & Say!)' }
      ],
      rightItems: [
        { id: 'num1', content: '1️⃣' },
        { id: 'num2', content: '3️⃣' },
        { id: 'num3', content: '5️⃣' }
      ],
      correctPairs: [
        { leftId: 'word1', rightId: 'num1' },
        { leftId: 'word2', rightId: 'num2' },
        { leftId: 'word3', rightId: 'num3' }
      ],
      explanation: {
        en: `🎉 AMAZING! You used ALL FOUR SKILLS!

✅ 🎧 LISTENING: You listened to numbers
✅ 🗣️ SPEAKING: You said them out loud
✅ 📖 READING: You read the words
✅ ✍️ WRITING: You matched them (writing skill)

PRACTICE DAILY:
• Listen to English numbers
• Say them out loud
• Read number words
• Write numbers

You're becoming a complete English learner! 🌟`,
        vi: `🎉 TUYỆT VỜI! Bạn đã dùng CẢ BỐN KỸ NĂNG!

✅ 🎧 NGHE: Bạn đã nghe số
✅ 🗣️ NÓI: Bạn đã nói to
✅ 📖 ĐỌC: Bạn đã đọc chữ
✅ ✍️ VIẾT: Bạn đã ghép (kỹ năng viết)

LUYỆN TẬP HÀNG NGÀY:
• Nghe số tiếng Anh
• Nói to lên
• Đọc chữ số
• Viết số

Bạn đang trở thành học viên tiếng Anh toàn diện! 🌟`
      }
    }
  ],
  summary: {
    title: {
      en: '🎉 Congratulations! You practiced ALL FOUR SKILLS!',
      vi: '🎉 Chúc mừng! Bạn đã luyện CẢ BỐN KỸ NĂNG!'
    },
    keyPoints: [
      {
        en: '✅ 🎧 LISTENING: You listened to English numbers and questions',
        vi: '✅ 🎧 NGHE: Bạn đã nghe số và câu hỏi tiếng Anh'
      },
      {
        en: '✅ 🗣️ SPEAKING: You practiced saying numbers and sentences out loud',
        vi: '✅ 🗣️ NÓI: Bạn đã luyện nói số và câu to lên'
      },
      {
        en: '✅ 📖 READING: You read stories and number words in English',
        vi: '✅ 📖 ĐỌC: Bạn đã đọc câu chuyện và chữ số bằng tiếng Anh'
      },
      {
        en: '✅ ✍️ WRITING: You wrote numbers and matched answers',
        vi: '✅ ✍️ VIẾT: Bạn đã viết số và ghép đáp án'
      },
      {
        en: '🌟 Keep practicing all four skills every day to become fluent!',
        vi: '🌟 Tiếp tục luyện cả bốn kỹ năng mỗi ngày để thành thạo!'
      }
    ],
    vocabularyReview: [
      {
        word: 'LISTEN (🎧)',
        translation: 'Nghe',
        example: {
          en: '🎧 "Listen to the number: THREE"',
          vi: '🎧 "Nghe số: THREE (ba)"'
        }
      },
      {
        word: 'SPEAK / SAY (🗣️)',
        translation: 'Nói',
        example: {
          en: '🗣️ "Say out loud: I have FIVE apples"',
          vi: '🗣️ "Nói to: I have FIVE apples (Tôi có năm quả táo)"'
        }
      },
      {
        word: 'READ (📖)',
        translation: 'Đọc',
        example: {
          en: '📖 "Read the word: FOUR"',
          vi: '📖 "Đọc chữ: FOUR (bốn)"'
        }
      },
      {
        word: 'WRITE (✍️)',
        translation: 'Viết',
        example: {
          en: '✍️ "Write the number: 3"',
          vi: '✍️ "Viết số: 3"'
        }
      }
    ]
  }
};
