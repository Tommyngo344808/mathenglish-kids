import { LessonContent, ExerciseType, DifficultyLevel } from '../../types/exercise';

// ENHANCED LESSON 7: Numbers 11-20 with Birthday Party Theme
export const LESSON_G1_M1_L5_ENHANCED: LessonContent = {
  lessonId: 'g1-m1-l5',
  introduction: {
    title: {
      en: '🎂 Birthday Party - Teen Numbers 11-20!',
      vi: '🎂 Tiệc Sinh Nhật - Số Teen 11-20!'
    },
    content: {
      en: '🦉 Owl says: "It\'s party time! Today we\'re learning the TEEN numbers: ELEVEN, TWELVE, THIRTEEN, FOURTEEN, FIFTEEN, SIXTEEN, SEVENTEEN, EIGHTEEN, NINETEEN, and TWENTY! These are special numbers. Notice most end with \'-TEEN\'. Let\'s celebrate and learn!"',
      vi: '🦉 Cú Mèo nói: "Giờ tiệc tùng! Hôm nay chúng ta học các số TEEN: ELEVEN, TWELVE, THIRTEEN, FOURTEEN, FIFTEEN, SIXTEEN, SEVENTEEN, EIGHTEEN, NINETEEN, và TWENTY! Đây là những số đặc biệt. Chú ý hầu hết kết thúc bằng \'-TEEN\'. Hãy ăn mừng và học!"'
    }
  },
  exercises: [
    {
      id: 'g1-m1-l5-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: {
        en: '🎈 "Party balloons! What number comes right AFTER TEN?"',
        vi: '🎈 "Bóng bay tiệc! Số nào đứng ngay SAU MƯỜI?"'
      },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [
        { id: 'opt1', content: 'NINE', isCorrect: false },
        { id: 'opt2', content: 'ELEVEN', isCorrect: true },
        { id: 'opt3', content: 'TWENTY', isCorrect: false },
        { id: 'opt4', content: 'TWELVE', isCorrect: false }
      ],
      correctAnswerId: 'opt2',
      explanation: {
        en: '🎈 Perfect! After TEN comes ELEVEN! The counting continues: TEN, ELEVEN, TWELVE, THIRTEEN... Practice saying: "What comes after TEN? ELEVEN!"',
        vi: '🎈 Hoàn hảo! Sau MƯỜI là MƯỜI MỘT (ELEVEN)! Đếm tiếp: TEN, ELEVEN, TWELVE, THIRTEEN... Luyện nói: "What comes after TEN? ELEVEN!" (Số nào sau MƯỜI? MƯỜI MỘT!)'
      }
    },

    {
      id: 'g1-m1-l5-ex2',
      type: ExerciseType.NUMBER_INPUT,
      question: {
        en: '⭐ "Birthday stars! Count all the stars on the birthday cake. How many stars?"',
        vi: '⭐ "Ngôi sao sinh nhật! Đếm tất cả ngôi sao trên bánh sinh nhật. Bao nhiêu ngôi sao?"'
      },
      image: '⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐',
      difficulty: DifficultyLevel.MEDIUM,
      xpReward: 15,
      correctAnswer: 15,
      unit: { en: 'stars', vi: 'ngôi sao' },
      explanation: {
        en: '⭐ Excellent! There are FIFTEEN stars! Practice: "I see FIFTEEN stars" or "There are FIFTEEN candles on the cake"',
        vi: '⭐ Xuất sắc! Có MƯỜI LĂM ngôi sao! Luyện: "I see FIFTEEN stars" (Tôi thấy MƯỜI LĂM ngôi sao) hoặc "There are FIFTEEN candles on the cake" (Có MƯỜI LĂM cây nến trên bánh)'
      }
    },

