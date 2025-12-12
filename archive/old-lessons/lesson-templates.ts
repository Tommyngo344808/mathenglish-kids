import { LessonContent, ExerciseType, DifficultyLevel } from '../../types/exercise';

/**
 * TEMPLATE LESSON GENERATOR
 * This creates placeholder lessons for modules that don't have full content yet
 * Each lesson has 2-3 simple exercises to demonstrate the concept
 */

export function createTemplateLessonContent(
  lessonId: string,
  title: { en: string; vi: string },
  moduleTheme: string,
  gradeLevel: number
): LessonContent {
  // Adjust Vietnamese usage based on grade level
  const useMoreVietnamese = gradeLevel <= 2;
  
  // Create specific questions based on lesson type
  const isReview = lessonId.includes('-r');
  const isFinal = lessonId.includes('-final') || lessonId.includes('-exam');
  
  return {
    lessonId,
    introduction: {
      title,
      content: {
        en: `🦉 Welcome to ${title.en}! Today we'll learn about this important math concept. Let's practice together and have fun learning!`,
        vi: useMoreVietnamese 
          ? `🦉 Chào mừng đến với ${title.vi}! Hôm nay chúng ta sẽ học về khái niệm toán học quan trọng này. Hãy cùng luyện tập và vui học nhé!`
          : `🦉 Welcome! Hôm nay học ${title.vi}. Let's practice!`
      }
    },
    exercises: [
      {
        id: `${lessonId}-ex1`,
        type: ExerciseType.MULTIPLE_CHOICE,
        question: {
          en: `🔢 Look at this problem:\n5 + 3 = ?\nWhat is the answer?`,
          vi: useMoreVietnamese
            ? `🔢 Nhìn bài toán này:\n5 + 3 = ?\nĐáp án là gì?`
            : `🔢 Tính:\n5 + 3 = ?`
        },
        difficulty: DifficultyLevel.EASY,
        xpReward: 10,
        options: [
          { id: 'opt1', content: '7', isCorrect: false },
          { id: 'opt2', content: '8', isCorrect: true },
          { id: 'opt3', content: '9', isCorrect: false }
        ],
        correctAnswerId: 'opt2',
        explanation: {
          en: '✅ Correct! 5 + 3 = 8. Well done!',
          vi: '✅ Đúng rồi! 5 + 3 = 8. Giỏi lắm!'
        }
      },
      {
        id: `${lessonId}-ex2`,
        type: ExerciseType.NUMBER_INPUT,
        question: {
          en: '🍎 There are 6 apples: 🍎🍎🍎🍎🍎🍎\nYou eat 2 apples: 🍎🍎\nHow many apples are left?\n6 - 2 = ?',
          vi: useMoreVietnamese 
            ? '🍎 Có 6 quả táo: 🍎🍎🍎🍎🍎🍎\nBạn ăn 2 quả: 🍎🍎\nCòn lại bao nhiêu quả?\n6 - 2 = ?' 
            : '🍎 Có 6 táo, ăn 2 táo\nCòn lại bao nhiêu?\n6 - 2 = ?'
        },
        difficulty: DifficultyLevel.MEDIUM,
        xpReward: 15,
        correctAnswer: 4,
        unit: { en: 'apples', vi: 'quả táo' },
        explanation: {
          en: '✅ Perfect! 6 - 2 = 4 apples left!',
          vi: '✅ Hoàn hảo! 6 - 2 = 4 quả táo còn lại!'
        }
      }
    ],
    summary: {
      title: {
        en: `🎉 You completed ${title.en}!`,
        vi: `🎉 Bạn đã hoàn thành ${title.vi}!`
      },
      keyPoints: [
        {
          en: `✅ You learned the basics of ${title.en}`,
          vi: `✅ Bạn đã học cơ bản về ${title.vi}`
        },
        {
          en: '✅ Keep practicing to master this skill!',
          vi: '✅ Tiếp tục luyện tập để thành thạo!'
        }
      ],
      vocabularyReview: [
        {
          word: 'PRACTICE',
          translation: 'Luyện tập',
          example: {
            en: '📚 "Practice makes perfect!"',
            vi: '📚 "Luyện tập tạo nên hoàn hảo!"'
          }
        }
      ]
    }
  };
}

// Generate all template lessons for modules without content
export const TEMPLATE_LESSONS: Record<string, LessonContent> = {};

// Grade 1 - Module 2 remaining lessons
const g1m2Lessons = [
  { id: 'g1-m2-r1', title: { en: 'Barn Review', vi: 'Ôn tập so sánh' } },
  { id: 'g1-m2-l4', title: { en: 'Ordering Numbers', vi: 'Sắp xếp số' } },
  { id: 'g1-m2-final', title: { en: 'Farm Challenge', vi: 'Bài kiểm tra cuối chương' } }
];

// Grade 1 - Module 3: Addition Jungle
const g1m3Lessons = [
  { id: 'g1-m3-l1', title: { en: 'Adding with Pictures', vi: 'Cộng bằng hình ảnh' } },
  { id: 'g1-m3-l2', title: { en: 'Number Bonds', vi: 'Tách gộp số' } },
  { id: 'g1-m3-l3', title: { en: 'Addition Stories', vi: 'Bài toán cộng' } },
  { id: 'g1-m3-r1', title: { en: 'Jungle Review', vi: 'Ôn tập phép cộng' } },
  { id: 'g1-m3-final', title: { en: 'Jungle Challenge', vi: 'Bài kiểm tra cuối chương' } }
];

// Grade 1 - Module 4: Subtraction Ocean
const g1m4Lessons = [
  { id: 'g1-m4-l1', title: { en: 'Taking Away', vi: 'Bớt đi' } },
  { id: 'g1-m4-l2', title: { en: 'Counting Back', vi: 'Đếm lùi để trừ' } },
  { id: 'g1-m4-r1', title: { en: 'Ocean Review', vi: 'Ôn tập phép trừ' } },
  { id: 'g1-m4-final', title: { en: 'Ocean Challenge', vi: 'Bài kiểm tra cuối chương' } }
];

// Grade 1 - Module 5: Shape City
const g1m5Lessons = [
  { id: 'g1-m5-l1', title: { en: 'Circles and Triangles', vi: 'Hình tròn và Tam giác' } },
  { id: 'g1-m5-l2', title: { en: 'Squares and Rectangles', vi: 'Hình vuông và Chữ nhật' } },
  { id: 'g1-m5-final', title: { en: 'City Challenge', vi: 'Bài kiểm tra cuối chương' } }
];

// Grade 1 - Final Exam
const g1FinalLessons = [
  { id: 'g1-f-r1', title: { en: 'Big Review: Numbers & Shapes', vi: 'Tổng ôn: Số & Hình' } },
  { id: 'g1-f-r2', title: { en: 'Big Review: Operations', vi: 'Tổng ôn: Phép tính' } },
  { id: 'g1-f-exam', title: { en: 'FINAL BOSS', vi: 'TRÙM CUỐI' } }
];

// Grade 2 - Module 1 remaining
const g2m1Lessons = [
  { id: 'g2-m1-r1', title: { en: 'Review Place Value', vi: 'Ôn tập giá trị hàng' } },
  { id: 'g2-m1-final', title: { en: 'Module Test', vi: 'Bài kiểm tra' } }
];

// Grade 2 - Module 2
const g2m2Lessons = [
  { id: 'g2-m2-l1', title: { en: 'Regrouping Ones', vi: 'Nhớ ở hàng đơn vị' } },
  { id: 'g2-m2-l2', title: { en: 'Vertical Addition', vi: 'Đặt tính rồi tính' } },
  { id: 'g2-m2-r1', title: { en: 'Review Addition', vi: 'Ôn tập' } },
  { id: 'g2-m2-final', title: { en: 'Module Test', vi: 'Bài kiểm tra' } }
];

// Grade 2 - Module 3
const g2m3Lessons = [
  { id: 'g2-m3-l1', title: { en: 'Regrouping Tens', vi: 'Mượn ở hàng chục' } },
  { id: 'g2-m3-l2', title: { en: 'Vertical Subtraction', vi: 'Đặt tính rồi tính' } },
  { id: 'g2-m3-r1', title: { en: 'Review Subtraction', vi: 'Ôn tập' } },
  { id: 'g2-m3-final', title: { en: 'Module Test', vi: 'Bài kiểm tra' } }
];

// Grade 2 - Module 4
const g2m4Lessons = [
  { id: 'g2-m4-l1', title: { en: 'Length', vi: 'Chiều dài' } },
  { id: 'g2-m4-l2', title: { en: 'Weight', vi: 'Cân nặng' } },
  { id: 'g2-m4-l3', title: { en: 'Capacity', vi: 'Dung tích' } },
  { id: 'g2-m4-r1', title: { en: 'Review', vi: 'Ôn tập' } },
  { id: 'g2-m4-final', title: { en: 'Module Test', vi: 'Bài kiểm tra' } }
];

// Grade 2 - Module 5
const g2m5Lessons = [
  { id: 'g2-m5-l1', title: { en: 'Telling Time', vi: 'Xem giờ' } },
  { id: 'g2-m5-l2', title: { en: 'Counting Money', vi: 'Đếm tiền' } },
  { id: 'g2-m5-r1', title: { en: 'Review', vi: 'Ôn tập' } },
  { id: 'g2-m5-final', title: { en: 'Module Test', vi: 'Bài kiểm tra' } }
];

// Grade 2 - Final
const g2FinalLessons = [
  { id: 'g2-f-r1', title: { en: 'Big Review: Numbers', vi: 'Tổng ôn: Số' } },
  { id: 'g2-f-r2', title: { en: 'Big Review: Operations', vi: 'Tổng ôn: Phép tính' } },
  { id: 'g2-f-exam', title: { en: 'FINAL EXAM', vi: 'KIỂM TRA CUỐI KỲ' } }
];

// Grade 3 - Module 1 remaining
const g3m1Lessons = [
  { id: 'g3-m1-l2', title: { en: '3 Times Table', vi: 'Bảng nhân 3' } },
  { id: 'g3-m1-l3', title: { en: '4 & 5 Times Tables', vi: 'Bảng nhân 4 & 5' } },
  { id: 'g3-m1-r1', title: { en: 'Review Tables', vi: 'Ôn tập bảng nhân' } },
  { id: 'g3-m1-final', title: { en: 'Module Test', vi: 'Bài kiểm tra' } }
];

// Grade 3 - Module 2
const g3m2Lessons = [
  { id: 'g3-m2-l1', title: { en: 'Sharing Equally', vi: 'Chia đều' } },
  { id: 'g3-m2-l2', title: { en: 'Division Facts', vi: 'Phép chia cơ bản' } },
  { id: 'g3-m2-r1', title: { en: 'Review Division', vi: 'Ôn tập phép chia' } },
  { id: 'g3-m2-final', title: { en: 'Module Test', vi: 'Bài kiểm tra' } }
];

// Grade 3 - Module 3
const g3m3Lessons = [
  { id: 'g3-m3-l1', title: { en: 'Halves and Quarters', vi: 'Một nửa và Một phần tư' } },
  { id: 'g3-m3-l2', title: { en: 'Thirds and Fifths', vi: 'Một phần ba và Một phần năm' } },
  { id: 'g3-m3-l3', title: { en: 'Comparing Fractions', vi: 'So sánh phân số' } },
  { id: 'g3-m3-r1', title: { en: 'Review Fractions', vi: 'Ôn tập phân số' } },
  { id: 'g3-m3-final', title: { en: 'Module Test', vi: 'Bài kiểm tra' } }
];

// Generate all template lessons
[...g1m2Lessons, ...g1m3Lessons, ...g1m4Lessons, ...g1m5Lessons, ...g1FinalLessons].forEach(lesson => {
  TEMPLATE_LESSONS[lesson.id] = createTemplateLessonContent(lesson.id, lesson.title, 'Grade 1', 1);
});

[...g2m1Lessons, ...g2m2Lessons, ...g2m3Lessons, ...g2m4Lessons, ...g2m5Lessons, ...g2FinalLessons].forEach(lesson => {
  TEMPLATE_LESSONS[lesson.id] = createTemplateLessonContent(lesson.id, lesson.title, 'Grade 2', 2);
});

[...g3m1Lessons, ...g3m2Lessons, ...g3m3Lessons].forEach(lesson => {
  TEMPLATE_LESSONS[lesson.id] = createTemplateLessonContent(lesson.id, lesson.title, 'Grade 3', 3);
});

// Continue for Grade 4 and 5...
// (Add more as needed)
