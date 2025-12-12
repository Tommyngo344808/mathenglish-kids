
import { GradeData, LessonType, ModuleType } from '../types';

export const CURRICULUM_DATA: GradeData[] = [
  {
    id: 'grade-1',
    level: 1,
    title: { en: 'Grade 1', vi: 'Lớp 1' },
    description: 'Starters Level (A0)',
    color: 'bg-fun-green',
    modules: [
      {
        id: 'g1-m1',
        order: 1,
        type: ModuleType.STANDARD,
        title: { en: 'The Number Forest', vi: 'Khu Rừng Số Đếm' },
        description: { en: 'Start your journey counting apples and trees!', vi: 'Bắt đầu hành trình đếm táo và cây cối!' },
        themeColor: 'green',
        icon: '🌲',
        mathObjectives: [
          { en: 'Count forwards and backwards 0–20', vi: 'Đếm xuôi và ngược từ 0-20' },
          { en: 'Recognize and write numbers', vi: 'Nhận biết và viết số' }
        ],
        englishObjectives: {
          vocabulary: ['zero', 'one', 'two', 'three', 'four', 'five', '...twenty', 'number', 'count'],
          sentences: ['How many apples are there?', 'There are five apples.']
        },
        lessons: [
          {
            id: 'g1-m1-l1',
            order: 1,
            type: LessonType.LEARN,
            title: { en: 'Numbers 1 to 5', vi: 'Số từ 1 đến 5' },
            duration: 10,
            description: { en: 'Learn to say and count numbers 1-5.', vi: 'Học nói và đếm số từ 1-5.' },
            isCompleted: true
          },
          {
            id: 'g1-m1-l2',
            order: 2,
            type: LessonType.LEARN,
            title: { en: 'Numbers 6 to 10', vi: 'Số từ 6 đến 10' },
            duration: 10,
            description: { en: 'Continue counting up to 10.', vi: 'Tiếp tục đếm đến 10.' },
            isCompleted: true
          },
          {
            id: 'g1-m1-r1',
            order: 3,
            type: LessonType.REVIEW,
            title: { en: 'Review Numbers 1-10', vi: 'Ôn tập số 1-10' },
            duration: 10,
            description: { en: 'Practice what we learned.', vi: 'Luyện tập những gì đã học.' },
            isCompleted: true
          },
          {
            id: 'g1-m1-l3',
            order: 4,
            type: LessonType.LEARN,
            title: { en: 'Writing Numbers', vi: 'Tập viết số' },
            duration: 15,
            description: { en: 'Practice writing digits 0-9.', vi: 'Luyện viết các chữ số 0-9.' },
            isCompleted: false
          },
          {
            id: 'g1-m1-l4',
            order: 5,
            type: LessonType.LEARN,
            title: { en: 'Zero and Counting Backwards', vi: 'Số 0 và Đếm ngược' },
            duration: 12,
            description: { en: 'Understanding zero and countdowns.', vi: 'Hiểu về số 0 và đếm lùi.' },
            isLocked: false
          },
          {
            id: 'g1-m1-t1',
            order: 6,
            type: LessonType.TEST,
            title: { en: 'Forest Quiz', vi: 'Kiểm tra giữa chương' },
            duration: 15,
            description: { en: 'Check your progress!', vi: 'Kiểm tra tiến độ của bạn!' },
            isLocked: false
          },
          {
            id: 'g1-m1-l5',
            order: 7,
            type: LessonType.LEARN,
            title: { en: 'Numbers 11-20', vi: 'Số từ 11-20' },
            duration: 15,
            description: { en: 'Counting teens numbers.', vi: 'Đếm các số từ 11 đến 20.' },
            isLocked: false
          },
          {
            id: 'g1-m1-final',
            order: 8,
            type: LessonType.TEST,
            title: { en: 'Forest Challenge', vi: 'Bài kiểm tra cuối chương' },
            duration: 20,
            description: { en: 'Show what you know!', vi: 'Thể hiện những gì bạn biết!' },
            isLocked: false
          }
        ]
      },
      {
        id: 'g1-m2',
        order: 2,
        type: ModuleType.STANDARD,
        title: { en: 'Comparison Farm', vi: 'Nông Trại So Sánh' },
        description: { en: 'Who has more chickens? Who has fewer cows?', vi: 'Ai có nhiều gà hơn? Ai có ít bò hơn?' },
        themeColor: 'yellow',
        icon: '🚜',
        mathObjectives: [
          { en: 'Compare numbers using >, <, =', vi: 'So sánh sử dụng dấu >, <, =' }
        ],
        englishObjectives: {
          vocabulary: ['bigger', 'smaller', 'greater than', 'less than', 'equal'],
          sentences: ['Which number is bigger?', 'Ten is greater than six.']
        },
        lessons: [
          { id: 'g1-m2-l1', order: 1, type: LessonType.LEARN, title: { en: 'More and Less', vi: 'Nhiều hơn và Ít hơn' }, duration: 10, isLocked: false },
          { id: 'g1-m2-l2', order: 2, type: LessonType.LEARN, title: { en: 'Equal To', vi: 'Bằng nhau' }, duration: 10, isLocked: false },
          { id: 'g1-m2-r1', order: 3, type: LessonType.REVIEW, title: { en: 'Barn Review', vi: 'Ôn tập so sánh' }, duration: 10, isLocked: false },
          { id: 'g1-m2-l3', order: 4, type: LessonType.LEARN, title: { en: 'Symbols >, <, =', vi: 'Dấu >, <, =' }, duration: 15, isLocked: false },
          { id: 'g1-m2-l4', order: 5, type: LessonType.LEARN, title: { en: 'Ordering Numbers', vi: 'Sắp xếp số' }, duration: 15, isLocked: false },
          { id: 'g1-m2-final', order: 6, type: LessonType.TEST, title: { en: 'Farm Challenge', vi: 'Bài kiểm tra cuối chương' }, duration: 15, isLocked: false }
        ]
      },
      {
        id: 'g1-m3',
        order: 3,
        type: ModuleType.STANDARD,
        title: { en: 'Addition Jungle', vi: 'Khu Rừng Phép Cộng' },
        description: { en: 'Adding monkeys and bananas!', vi: 'Cộng những chú khỉ và quả chuối!' },
        themeColor: 'emerald',
        icon: '🌴',
        mathObjectives: [
          { en: 'Add within 10', vi: 'Cộng trong phạm vi 10' }
        ],
        englishObjectives: {
          vocabulary: ['plus', 'add', 'equals', 'sum'],
          sentences: ['What is 2 plus 3?']
        },
        lessons: [
          { id: 'g1-m3-l1', order: 1, type: LessonType.LEARN, title: { en: 'Adding with Pictures', vi: 'Cộng bằng hình ảnh' }, duration: 10, isLocked: false },
          { id: 'g1-m3-l2', order: 2, type: LessonType.LEARN, title: { en: 'Number Bonds', vi: 'Tách gộp số' }, duration: 15, isLocked: false },
          { id: 'g1-m3-l3', order: 3, type: LessonType.LEARN, title: { en: 'Addition Stories', vi: 'Bài toán cộng' }, duration: 15, isLocked: false },
          { id: 'g1-m3-r1', order: 4, type: LessonType.REVIEW, title: { en: 'Jungle Review', vi: 'Ôn tập phép cộng' }, duration: 15, isLocked: false },
          { id: 'g1-m3-final', order: 5, type: LessonType.TEST, title: { en: 'Jungle Challenge', vi: 'Bài kiểm tra cuối chương' }, duration: 20, isLocked: false }
        ]
      },
      {
        id: 'g1-m4',
        order: 4,
        type: ModuleType.STANDARD,
        title: { en: 'Subtraction Ocean', vi: 'Đại Dương Phép Trừ' },
        description: { en: 'Taking away shells and fish.', vi: 'Bớt đi vỏ sò và cá.' },
        themeColor: 'blue',
        icon: '🌊',
        mathObjectives: [{ en: 'Subtract within 10', vi: 'Trừ trong phạm vi 10' }],
        englishObjectives: { vocabulary: ['minus', 'take away', 'left'], sentences: ['5 minus 2 equals 3'] },
        lessons: [
          { id: 'g1-m4-l1', order: 1, type: LessonType.LEARN, title: { en: 'Taking Away', vi: 'Bớt đi' }, duration: 10, isLocked: false },
          { id: 'g1-m4-l2', order: 2, type: LessonType.LEARN, title: { en: 'Counting Back', vi: 'Đếm lùi để trừ' }, duration: 15, isLocked: false },
          { id: 'g1-m4-r1', order: 3, type: LessonType.REVIEW, title: { en: 'Ocean Review', vi: 'Ôn tập phép trừ' }, duration: 15, isLocked: false },
          { id: 'g1-m4-final', order: 4, type: LessonType.TEST, title: { en: 'Ocean Challenge', vi: 'Bài kiểm tra cuối chương' }, duration: 20, isLocked: false }
        ]
      },
      {
        id: 'g1-m5',
        order: 5,
        type: ModuleType.STANDARD,
        title: { en: 'Shape City', vi: 'Thành Phố Hình Học' },
        description: { en: 'Building with shapes.', vi: 'Xây dựng với các hình khối.' },
        themeColor: 'purple',
        icon: '🏙️',
        mathObjectives: [{ en: 'Identify shapes', vi: 'Nhận biết hình' }],
        englishObjectives: { vocabulary: ['circle', 'square', 'triangle'], sentences: ['This is a square.'] },
        lessons: [
          { id: 'g1-m5-l1', order: 1, type: LessonType.LEARN, title: { en: 'Circles and Triangles', vi: 'Hình tròn và Tam giác' }, duration: 10, isLocked: false },
          { id: 'g1-m5-l2', order: 2, type: LessonType.LEARN, title: { en: 'Squares and Rectangles', vi: 'Hình vuông và Chữ nhật' }, duration: 10, isLocked: false },
          { id: 'g1-m5-final', order: 3, type: LessonType.TEST, title: { en: 'City Challenge', vi: 'Bài kiểm tra cuối chương' }, duration: 15, isLocked: false }
        ]
      },
      {
        id: 'g1-final',
        order: 6,
        type: ModuleType.FINAL_EXAM,
        title: { en: 'Sky Castle', vi: 'Lâu Đài Trên Mây' },
        description: { en: 'The final challenge awaiting the hero!', vi: 'Thử thách cuối cùng đang chờ đợi người hùng!' },
        themeColor: 'indigo',
        icon: '🏰',
        mathObjectives: [
          { en: 'Review all Grade 1 Math concepts', vi: 'Ôn tập toàn bộ kiến thức Toán lớp 1' }
        ],
        englishObjectives: {
          vocabulary: ['All Grade 1 Vocabulary'],
          sentences: ['All Grade 1 Sentence Patterns']
        },
        lessons: [
          { id: 'g1-f-r1', order: 1, type: LessonType.REVIEW, title: { en: 'Big Review: Numbers & Shapes', vi: 'Tổng ôn: Số & Hình' }, duration: 20, isLocked: false },
          { id: 'g1-f-r2', order: 2, type: LessonType.REVIEW, title: { en: 'Big Review: Operations', vi: 'Tổng ôn: Phép tính' }, duration: 20, isLocked: false },
          { id: 'g1-f-exam', order: 3, type: LessonType.TEST, title: { en: 'FINAL BOSS', vi: 'TRÙM CUỐI' }, duration: 45, isLocked: false }
        ]
      }
    ]
  },
  {
    id: 'grade-2',
    level: 2,
    title: { en: 'Grade 2', vi: 'Lớp 2' },
    description: 'Starters → Movers',
    color: 'bg-fun-blue',
    modules: [
      {
        id: 'g2-m1',
        order: 1,
        type: ModuleType.STANDARD,
        title: { en: 'Numbers to 1000', vi: 'Số đến 1000' },
        description: { en: 'Place value concepts.', vi: 'Giá trị hàng trăm, chục, đơn vị.' },
        themeColor: 'green',
        icon: '🔢',
        mathObjectives: [{ en: 'Understand place value', vi: 'Hiểu về giá trị hàng' }],
        englishObjectives: { vocabulary: ['hundreds', 'tens'], sentences: ['How many hundreds?'] },
        lessons: [
          { id: 'g2-m1-l1', order: 1, type: LessonType.LEARN, title: { en: 'Hundreds', vi: 'Hàng trăm' }, duration: 15, isCompleted: true },
          { id: 'g2-m1-l2', order: 2, type: LessonType.LEARN, title: { en: 'Writing 3-digit Numbers', vi: 'Viết số có 3 chữ số' }, duration: 15, isCompleted: false },
          { id: 'g2-m1-r1', order: 3, type: LessonType.REVIEW, title: { en: 'Review Place Value', vi: 'Ôn tập giá trị hàng' }, duration: 15, isLocked: false },
          { id: 'g2-m1-final', order: 4, type: LessonType.TEST, title: { en: 'Module Test', vi: 'Bài kiểm tra' }, duration: 20, isLocked: false }
        ]
      },
      {
        id: 'g2-m2',
        order: 2,
        type: ModuleType.STANDARD,
        title: { en: 'Addition with Regrouping', vi: 'Phép cộng có nhớ' },
        description: { en: 'Adding 2-digit numbers.', vi: 'Cộng số có 2 chữ số.' },
        themeColor: 'yellow',
        icon: '➕',
        mathObjectives: [{ en: 'Add with carrying', vi: 'Cộng có nhớ' }],
        englishObjectives: { vocabulary: ['carry', 'regroup'], sentences: ['Carry the one.'] },
        lessons: [
          { id: 'g2-m2-l1', order: 1, type: LessonType.LEARN, title: { en: 'Regrouping Ones', vi: 'Nhớ ở hàng đơn vị' }, duration: 15, isLocked: false },
          { id: 'g2-m2-l2', order: 2, type: LessonType.LEARN, title: { en: 'Vertical Addition', vi: 'Đặt tính rồi tính' }, duration: 15, isLocked: false },
          { id: 'g2-m2-r1', order: 3, type: LessonType.REVIEW, title: { en: 'Review Addition', vi: 'Ôn tập' }, duration: 15, isLocked: false },
          { id: 'g2-m2-final', order: 4, type: LessonType.TEST, title: { en: 'Module Test', vi: 'Bài kiểm tra' }, duration: 20, isLocked: false }
        ]
      },
      {
        id: 'g2-m3',
        order: 3,
        type: ModuleType.STANDARD,
        title: { en: 'Subtraction with Regrouping', vi: 'Phép trừ có mượn' },
        description: { en: 'Subtracting 2-digit numbers.', vi: 'Trừ số có 2 chữ số.' },
        themeColor: 'emerald',
        icon: '➖',
        mathObjectives: [{ en: 'Subtract with borrowing', vi: 'Trừ có mượn' }],
        englishObjectives: { vocabulary: ['borrow', 'regroup'], sentences: ['Borrow from the tens.'] },
        lessons: [
          { id: 'g2-m3-l1', order: 1, type: LessonType.LEARN, title: { en: 'Regrouping Tens', vi: 'Mượn ở hàng chục' }, duration: 15, isLocked: false },
          { id: 'g2-m3-l2', order: 2, type: LessonType.LEARN, title: { en: 'Vertical Subtraction', vi: 'Đặt tính rồi tính' }, duration: 15, isLocked: false },
          { id: 'g2-m3-r1', order: 3, type: LessonType.REVIEW, title: { en: 'Review Subtraction', vi: 'Ôn tập' }, duration: 15, isLocked: false },
          { id: 'g2-m3-final', order: 4, type: LessonType.TEST, title: { en: 'Module Test', vi: 'Bài kiểm tra' }, duration: 20, isLocked: false }
        ]
      },
      {
        id: 'g2-m4',
        order: 4,
        type: ModuleType.STANDARD,
        title: { en: 'Measurement', vi: 'Đo Lường' },
        description: { en: 'Length, weight, and capacity.', vi: 'Chiều dài, cân nặng và dung tích.' },
        themeColor: 'blue',
        icon: '📏',
        mathObjectives: [{ en: 'Measure and compare', vi: 'Đo và so sánh' }],
        englishObjectives: { vocabulary: ['meter', 'kilogram', 'liter'], sentences: ['How long is it?'] },
        lessons: [
          { id: 'g2-m4-l1', order: 1, type: LessonType.LEARN, title: { en: 'Length', vi: 'Chiều dài' }, duration: 15, isLocked: false },
          { id: 'g2-m4-l2', order: 2, type: LessonType.LEARN, title: { en: 'Weight', vi: 'Cân nặng' }, duration: 15, isLocked: false },
          { id: 'g2-m4-l3', order: 3, type: LessonType.LEARN, title: { en: 'Capacity', vi: 'Dung tích' }, duration: 15, isLocked: false },
          { id: 'g2-m4-r1', order: 4, type: LessonType.REVIEW, title: { en: 'Review', vi: 'Ôn tập' }, duration: 15, isLocked: false },
          { id: 'g2-m4-final', order: 5, type: LessonType.TEST, title: { en: 'Module Test', vi: 'Bài kiểm tra' }, duration: 20, isLocked: false }
        ]
      },
      {
        id: 'g2-m5',
        order: 5,
        type: ModuleType.STANDARD,
        title: { en: 'Time & Money', vi: 'Thời Gian & Tiền' },
        description: { en: 'Telling time and counting money.', vi: 'Xem giờ và đếm tiền.' },
        themeColor: 'purple',
        icon: '🕐',
        mathObjectives: [{ en: 'Tell time and use money', vi: 'Xem giờ và sử dụng tiền' }],
        englishObjectives: { vocabulary: ['hour', 'minute', 'dollar', 'cent'], sentences: ['What time is it?'] },
        lessons: [
          { id: 'g2-m5-l1', order: 1, type: LessonType.LEARN, title: { en: 'Telling Time', vi: 'Xem giờ' }, duration: 15, isLocked: false },
          { id: 'g2-m5-l2', order: 2, type: LessonType.LEARN, title: { en: 'Counting Money', vi: 'Đếm tiền' }, duration: 15, isLocked: false },
          { id: 'g2-m5-r1', order: 3, type: LessonType.REVIEW, title: { en: 'Review', vi: 'Ôn tập' }, duration: 15, isLocked: false },
          { id: 'g2-m5-final', order: 4, type: LessonType.TEST, title: { en: 'Module Test', vi: 'Bài kiểm tra' }, duration: 20, isLocked: false }
        ]
      },
      {
        id: 'g2-final',
        order: 6,
        type: ModuleType.FINAL_EXAM,
        title: { en: 'Grade 2 Final Challenge', vi: 'Thử Thách Cuối Lớp 2' },
        description: { en: 'Show everything you learned!', vi: 'Thể hiện tất cả những gì đã học!' },
        themeColor: 'indigo',
        icon: '🏆',
        mathObjectives: [{ en: 'Review all Grade 2 concepts', vi: 'Ôn tập toàn bộ lớp 2' }],
        englishObjectives: { vocabulary: ['All Grade 2 Vocabulary'], sentences: ['All Grade 2 Patterns'] },
        lessons: [
          { id: 'g2-f-r1', order: 1, type: LessonType.REVIEW, title: { en: 'Big Review: Numbers', vi: 'Tổng ôn: Số' }, duration: 20, isLocked: false },
          { id: 'g2-f-r2', order: 2, type: LessonType.REVIEW, title: { en: 'Big Review: Operations', vi: 'Tổng ôn: Phép tính' }, duration: 20, isLocked: false },
          { id: 'g2-f-exam', order: 3, type: LessonType.TEST, title: { en: 'FINAL EXAM', vi: 'KIỂM TRA CUỐI KỲ' }, duration: 45, isLocked: false }
        ]
      }
    ]
  },
  {
    id: 'grade-3',
    level: 3,
    title: { en: 'Grade 3', vi: 'Lớp 3' },
    description: 'Movers Level',
    color: 'bg-fun-pink',
    modules: [
      {
        id: 'g3-m1',
        order: 1,
        type: ModuleType.STANDARD,
        title: { en: 'Multiplication Tables', vi: 'Bảng Cửu Chương' },
        description: { en: 'Tables 2, 3, 4, 5.', vi: 'Bảng nhân 2, 3, 4, 5.' },
        themeColor: 'green',
        icon: '✖️',
        mathObjectives: [{ en: 'Memorize tables', vi: 'Học thuộc bảng nhân' }],
        englishObjectives: { vocabulary: ['times', 'groups of'], sentences: ['3 times 4 is 12.'] },
        lessons: [
          { id: 'g3-m1-l1', order: 1, type: LessonType.LEARN, title: { en: '2 Times Table', vi: 'Bảng nhân 2' }, duration: 15, isCompleted: true },
          { id: 'g3-m1-l2', order: 2, type: LessonType.LEARN, title: { en: '3 Times Table', vi: 'Bảng nhân 3' }, duration: 15, isCompleted: false },
          { id: 'g3-m1-l3', order: 3, type: LessonType.LEARN, title: { en: '4 & 5 Times Tables', vi: 'Bảng nhân 4 & 5' }, duration: 15, isLocked: false },
          { id: 'g3-m1-r1', order: 4, type: LessonType.REVIEW, title: { en: 'Review Tables', vi: 'Ôn tập bảng nhân' }, duration: 15, isLocked: false },
          { id: 'g3-m1-final', order: 5, type: LessonType.TEST, title: { en: 'Module Test', vi: 'Bài kiểm tra' }, duration: 20, isLocked: false }
        ]
      },
      {
        id: 'g3-m2',
        order: 2,
        type: ModuleType.STANDARD,
        title: { en: 'Division', vi: 'Phép Chia' },
        description: { en: 'Sharing equally.', vi: 'Chia đều.' },
        themeColor: 'yellow',
        icon: '➗',
        mathObjectives: [{ en: 'Understand division', vi: 'Hiểu phép chia' }],
        englishObjectives: { vocabulary: ['divided by', 'share', 'equal groups'], sentences: ['12 divided by 3 is 4.'] },
        lessons: [
          { id: 'g3-m2-l1', order: 1, type: LessonType.LEARN, title: { en: 'Sharing Equally', vi: 'Chia đều' }, duration: 15, isLocked: false },
          { id: 'g3-m2-l2', order: 2, type: LessonType.LEARN, title: { en: 'Division Facts', vi: 'Phép chia cơ bản' }, duration: 15, isLocked: false },
          { id: 'g3-m2-r1', order: 3, type: LessonType.REVIEW, title: { en: 'Review Division', vi: 'Ôn tập phép chia' }, duration: 15, isLocked: false },
          { id: 'g3-m2-final', order: 4, type: LessonType.TEST, title: { en: 'Module Test', vi: 'Bài kiểm tra' }, duration: 20, isLocked: false }
        ]
      },
      {
        id: 'g3-m3',
        order: 3,
        type: ModuleType.STANDARD,
        title: { en: 'Fractions', vi: 'Phân Số' },
        description: { en: 'Parts of a whole.', vi: 'Phần của một tổng thể.' },
        themeColor: 'emerald',
        icon: '🍕',
        mathObjectives: [{ en: 'Understand fractions', vi: 'Hiểu phân số' }],
        englishObjectives: { vocabulary: ['half', 'third', 'quarter', 'numerator', 'denominator'], sentences: ['One half of the pizza.'] },
        lessons: [
          { id: 'g3-m3-l1', order: 1, type: LessonType.LEARN, title: { en: 'Halves and Quarters', vi: 'Một nửa và Một phần tư' }, duration: 15, isLocked: false },
          { id: 'g3-m3-l2', order: 2, type: LessonType.LEARN, title: { en: 'Thirds and Fifths', vi: 'Một phần ba và Một phần năm' }, duration: 15, isLocked: false },
          { id: 'g3-m3-l3', order: 3, type: LessonType.LEARN, title: { en: 'Comparing Fractions', vi: 'So sánh phân số' }, duration: 15, isLocked: false },
          { id: 'g3-m3-r1', order: 4, type: LessonType.REVIEW, title: { en: 'Review Fractions', vi: 'Ôn tập phân số' }, duration: 15, isLocked: false },
          { id: 'g3-m3-final', order: 5, type: LessonType.TEST, title: { en: 'Module Test', vi: 'Bài kiểm tra' }, duration: 20, isLocked: false }
        ]
      },
      {
        id: 'g3-m4',
        order: 4,
        type: ModuleType.STANDARD,
        title: { en: 'Measurement', vi: 'Đo Lường' },
        description: { en: 'Meters, kilograms, and liters.', vi: 'Mét, kilogram và lít.' },
        themeColor: 'blue',
        icon: '📐',
        mathObjectives: [{ en: 'Measure accurately', vi: 'Đo chính xác' }],
        englishObjectives: { vocabulary: ['centimeter', 'meter', 'gram', 'kilogram'], sentences: ['It is 5 meters long.'] },
        lessons: [
          { id: 'g3-m4-l1', order: 1, type: LessonType.LEARN, title: { en: 'Length in Meters', vi: 'Chiều dài bằng mét' }, duration: 15, isLocked: false },
          { id: 'g3-m4-l2', order: 2, type: LessonType.LEARN, title: { en: 'Mass in Kilograms', vi: 'Khối lượng bằng kilogram' }, duration: 15, isLocked: false },
          { id: 'g3-m4-r1', order: 3, type: LessonType.REVIEW, title: { en: 'Review', vi: 'Ôn tập' }, duration: 15, isLocked: false },
          { id: 'g3-m4-final', order: 4, type: LessonType.TEST, title: { en: 'Module Test', vi: 'Bài kiểm tra' }, duration: 20, isLocked: false }
        ]
      },
      {
        id: 'g3-m5',
        order: 5,
        type: ModuleType.STANDARD,
        title: { en: 'Time & Money', vi: 'Thời Gian & Tiền' },
        description: { en: 'Advanced time and money problems.', vi: 'Bài toán thời gian và tiền nâng cao.' },
        themeColor: 'purple',
        icon: '💰',
        mathObjectives: [{ en: 'Solve time and money problems', vi: 'Giải toán thời gian và tiền' }],
        englishObjectives: { vocabulary: ['quarter past', 'half past', 'change'], sentences: ['It is quarter past three.'] },
        lessons: [
          { id: 'g3-m5-l1', order: 1, type: LessonType.LEARN, title: { en: 'Time to the Minute', vi: 'Xem giờ đến phút' }, duration: 15, isLocked: false },
          { id: 'g3-m5-l2', order: 2, type: LessonType.LEARN, title: { en: 'Money Problems', vi: 'Bài toán tiền' }, duration: 15, isLocked: false },
          { id: 'g3-m5-r1', order: 3, type: LessonType.REVIEW, title: { en: 'Review', vi: 'Ôn tập' }, duration: 15, isLocked: false },
          { id: 'g3-m5-final', order: 4, type: LessonType.TEST, title: { en: 'Module Test', vi: 'Bài kiểm tra' }, duration: 20, isLocked: false }
        ]
      },
      {
        id: 'g3-final',
        order: 6,
        type: ModuleType.FINAL_EXAM,
        title: { en: 'Grade 3 Final Challenge', vi: 'Thử Thách Cuối Lớp 3' },
        description: { en: 'Master all Grade 3 skills!', vi: 'Làm chủ tất cả kỹ năng lớp 3!' },
        themeColor: 'indigo',
        icon: '🎓',
        mathObjectives: [{ en: 'Review all Grade 3 concepts', vi: 'Ôn tập toàn bộ lớp 3' }],
        englishObjectives: { vocabulary: ['All Grade 3 Vocabulary'], sentences: ['All Grade 3 Patterns'] },
        lessons: [
          { id: 'g3-f-r1', order: 1, type: LessonType.REVIEW, title: { en: 'Big Review: Multiplication & Division', vi: 'Tổng ôn: Nhân & Chia' }, duration: 20, isLocked: false },
          { id: 'g3-f-r2', order: 2, type: LessonType.REVIEW, title: { en: 'Big Review: Fractions & Measurement', vi: 'Tổng ôn: Phân số & Đo lường' }, duration: 20, isLocked: false },
          { id: 'g3-f-exam', order: 3, type: LessonType.TEST, title: { en: 'FINAL EXAM', vi: 'KIỂM TRA CUỐI KỲ' }, duration: 45, isLocked: false }
        ]
      }
    ]
  },
  {
    id: 'grade-4',
    level: 4,
    title: { en: 'Grade 4', vi: 'Lớp 4' },
    description: 'Movers → Flyers',
    color: 'bg-fun-yellow',
    modules: [
      {
        id: 'g4-m1',
        order: 1,
        type: ModuleType.STANDARD,
        title: { en: 'Large Numbers', vi: 'Số Lớn' },
        description: { en: 'Numbers up to 100,000.', vi: 'Số đến 100,000.' },
        themeColor: 'green',
        icon: '🔢',
        mathObjectives: [{ en: 'Read large numbers', vi: 'Đọc số lớn' }],
        englishObjectives: { vocabulary: ['thousand', 'ten thousand'], sentences: ['Write twenty thousand.'] },
        lessons: [
          { id: 'g4-m1-l1', order: 1, type: LessonType.LEARN, title: { en: 'Ten Thousands', vi: 'Hàng chục nghìn' }, duration: 15, isCompleted: false },
          { id: 'g4-m1-l2', order: 2, type: LessonType.LEARN, title: { en: 'Hundred Thousands', vi: 'Hàng trăm nghìn' }, duration: 15, isLocked: false },
          { id: 'g4-m1-r1', order: 3, type: LessonType.REVIEW, title: { en: 'Review', vi: 'Ôn tập' }, duration: 15, isLocked: false },
          { id: 'g4-m1-final', order: 4, type: LessonType.TEST, title: { en: 'Module Test', vi: 'Bài kiểm tra' }, duration: 20, isLocked: false }
        ]
      },
      {
        id: 'g4-m2',
        order: 2,
        type: ModuleType.STANDARD,
        title: { en: 'Multi-digit Operations', vi: 'Phép Tính Nhiều Chữ Số' },
        description: { en: 'Adding and subtracting large numbers.', vi: 'Cộng trừ số lớn.' },
        themeColor: 'yellow',
        icon: '🧮',
        mathObjectives: [{ en: 'Calculate with large numbers', vi: 'Tính toán với số lớn' }],
        englishObjectives: { vocabulary: ['algorithm', 'column'], sentences: ['Add in columns.'] },
        lessons: [
          { id: 'g4-m2-l1', order: 1, type: LessonType.LEARN, title: { en: 'Multi-digit Addition', vi: 'Cộng nhiều chữ số' }, duration: 15, isLocked: false },
          { id: 'g4-m2-l2', order: 2, type: LessonType.LEARN, title: { en: 'Multi-digit Subtraction', vi: 'Trừ nhiều chữ số' }, duration: 15, isLocked: false },
          { id: 'g4-m2-r1', order: 3, type: LessonType.REVIEW, title: { en: 'Review', vi: 'Ôn tập' }, duration: 15, isLocked: false },
          { id: 'g4-m2-final', order: 4, type: LessonType.TEST, title: { en: 'Module Test', vi: 'Bài kiểm tra' }, duration: 20, isLocked: false }
        ]
      },
      {
        id: 'g4-m3',
        order: 3,
        type: ModuleType.STANDARD,
        title: { en: 'Fractions & Decimals', vi: 'Phân Số & Thập Phân' },
        description: { en: 'Working with fractions and decimals.', vi: 'Làm việc với phân số và thập phân.' },
        themeColor: 'emerald',
        icon: '½',
        mathObjectives: [{ en: 'Add and subtract fractions', vi: 'Cộng trừ phân số' }],
        englishObjectives: { vocabulary: ['equivalent', 'simplify'], sentences: ['Simplify the fraction.'] },
        lessons: [
          { id: 'g4-m3-l1', order: 1, type: LessonType.LEARN, title: { en: 'Equivalent Fractions', vi: 'Phân số bằng nhau' }, duration: 15, isLocked: false },
          { id: 'g4-m3-l2', order: 2, type: LessonType.LEARN, title: { en: 'Adding Fractions', vi: 'Cộng phân số' }, duration: 15, isLocked: false },
          { id: 'g4-m3-l3', order: 3, type: LessonType.LEARN, title: { en: 'Introduction to Decimals', vi: 'Giới thiệu số thập phân' }, duration: 15, isLocked: false },
          { id: 'g4-m3-r1', order: 4, type: LessonType.REVIEW, title: { en: 'Review', vi: 'Ôn tập' }, duration: 15, isLocked: false },
          { id: 'g4-m3-final', order: 5, type: LessonType.TEST, title: { en: 'Module Test', vi: 'Bài kiểm tra' }, duration: 20, isLocked: false }
        ]
      },
      {
        id: 'g4-m4',
        order: 4,
        type: ModuleType.STANDARD,
        title: { en: 'Geometry', vi: 'Hình Học' },
        description: { en: 'Angles, lines, and shapes.', vi: 'Góc, đường thẳng và hình.' },
        themeColor: 'blue',
        icon: '📐',
        mathObjectives: [{ en: 'Identify geometric properties', vi: 'Nhận biết tính chất hình học' }],
        englishObjectives: { vocabulary: ['angle', 'parallel', 'perpendicular'], sentences: ['These lines are parallel.'] },
        lessons: [
          { id: 'g4-m4-l1', order: 1, type: LessonType.LEARN, title: { en: 'Angles', vi: 'Góc' }, duration: 15, isLocked: false },
          { id: 'g4-m4-l2', order: 2, type: LessonType.LEARN, title: { en: 'Lines and Shapes', vi: 'Đường thẳng và Hình' }, duration: 15, isLocked: false },
          { id: 'g4-m4-r1', order: 3, type: LessonType.REVIEW, title: { en: 'Review', vi: 'Ôn tập' }, duration: 15, isLocked: false },
          { id: 'g4-m4-final', order: 4, type: LessonType.TEST, title: { en: 'Module Test', vi: 'Bài kiểm tra' }, duration: 20, isLocked: false }
        ]
      },
      {
        id: 'g4-m5',
        order: 5,
        type: ModuleType.STANDARD,
        title: { en: 'Data & Graphs', vi: 'Dữ Liệu & Biểu Đồ' },
        description: { en: 'Reading and creating graphs.', vi: 'Đọc và vẽ biểu đồ.' },
        themeColor: 'purple',
        icon: '📊',
        mathObjectives: [{ en: 'Interpret data', vi: 'Diễn giải dữ liệu' }],
        englishObjectives: { vocabulary: ['bar graph', 'line graph', 'data'], sentences: ['The graph shows...'] },
        lessons: [
          { id: 'g4-m5-l1', order: 1, type: LessonType.LEARN, title: { en: 'Bar Graphs', vi: 'Biểu đồ cột' }, duration: 15, isLocked: false },
          { id: 'g4-m5-l2', order: 2, type: LessonType.LEARN, title: { en: 'Line Graphs', vi: 'Biểu đồ đường' }, duration: 15, isLocked: false },
          { id: 'g4-m5-r1', order: 3, type: LessonType.REVIEW, title: { en: 'Review', vi: 'Ôn tập' }, duration: 15, isLocked: false },
          { id: 'g4-m5-final', order: 4, type: LessonType.TEST, title: { en: 'Module Test', vi: 'Bài kiểm tra' }, duration: 20, isLocked: false }
        ]
      },
      {
        id: 'g4-final',
        order: 6,
        type: ModuleType.FINAL_EXAM,
        title: { en: 'Grade 4 Final Challenge', vi: 'Thử Thách Cuối Lớp 4' },
        description: { en: 'Complete Grade 4 mastery!', vi: 'Hoàn thành lớp 4!' },
        themeColor: 'indigo',
        icon: '🌟',
        mathObjectives: [{ en: 'Review all Grade 4 concepts', vi: 'Ôn tập toàn bộ lớp 4' }],
        englishObjectives: { vocabulary: ['All Grade 4 Vocabulary'], sentences: ['All Grade 4 Patterns'] },
        lessons: [
          { id: 'g4-f-r1', order: 1, type: LessonType.REVIEW, title: { en: 'Big Review: Numbers & Operations', vi: 'Tổng ôn: Số & Phép tính' }, duration: 20, isLocked: false },
          { id: 'g4-f-r2', order: 2, type: LessonType.REVIEW, title: { en: 'Big Review: Geometry & Data', vi: 'Tổng ôn: Hình học & Dữ liệu' }, duration: 20, isLocked: false },
          { id: 'g4-f-exam', order: 3, type: LessonType.TEST, title: { en: 'FINAL EXAM', vi: 'KIỂM TRA CUỐI KỲ' }, duration: 45, isLocked: false }
        ]
      }
    ]
  },
  {
    id: 'grade-5',
    level: 5,
    title: { en: 'Grade 5', vi: 'Lớp 5' },
    description: 'Flyers Level',
    color: 'bg-primary',
    modules: [
      {
        id: 'g5-m1',
        order: 1,
        type: ModuleType.STANDARD,
        title: { en: 'Decimals', vi: 'Số Thập Phân' },
        description: { en: 'Tenths and hundredths.', vi: 'Hàng phần mười và phần trăm.' },
        themeColor: 'green',
        icon: '🔢',
        mathObjectives: [{ en: 'Understand decimals', vi: 'Hiểu về số thập phân' }],
        englishObjectives: { vocabulary: ['decimal point', 'tenth'], sentences: ['Zero point five.'] },
        lessons: [
          { id: 'g5-m1-l1', order: 1, type: LessonType.LEARN, title: { en: 'Tenths', vi: 'Hàng phần mười' }, duration: 20, isCompleted: false },
          { id: 'g5-m1-l2', order: 2, type: LessonType.LEARN, title: { en: 'Hundredths', vi: 'Hàng phần trăm' }, duration: 20, isLocked: false },
          { id: 'g5-m1-l3', order: 3, type: LessonType.LEARN, title: { en: 'Decimal Operations', vi: 'Phép tính thập phân' }, duration: 20, isLocked: false },
          { id: 'g5-m1-r1', order: 4, type: LessonType.REVIEW, title: { en: 'Review', vi: 'Ôn tập' }, duration: 20, isLocked: false },
          { id: 'g5-m1-final', order: 5, type: LessonType.TEST, title: { en: 'Module Test', vi: 'Bài kiểm tra' }, duration: 20, isLocked: false }
        ]
      },
      {
        id: 'g5-m2',
        order: 2,
        type: ModuleType.STANDARD,
        title: { en: 'Percentages', vi: 'Phần Trăm' },
        description: { en: 'Understanding percentages.', vi: 'Hiểu về phần trăm.' },
        themeColor: 'yellow',
        icon: '%',
        mathObjectives: [{ en: 'Calculate percentages', vi: 'Tính phần trăm' }],
        englishObjectives: { vocabulary: ['percent', 'out of 100'], sentences: ['50 percent of 100.'] },
        lessons: [
          { id: 'g5-m2-l1', order: 1, type: LessonType.LEARN, title: { en: 'What is a Percentage?', vi: 'Phần trăm là gì?' }, duration: 20, isLocked: false },
          { id: 'g5-m2-l2', order: 2, type: LessonType.LEARN, title: { en: 'Calculating Percentages', vi: 'Tính phần trăm' }, duration: 20, isLocked: false },
          { id: 'g5-m2-r1', order: 3, type: LessonType.REVIEW, title: { en: 'Review', vi: 'Ôn tập' }, duration: 20, isLocked: false },
          { id: 'g5-m2-final', order: 4, type: LessonType.TEST, title: { en: 'Module Test', vi: 'Bài kiểm tra' }, duration: 20, isLocked: false }
        ]
      },
      {
        id: 'g5-m3',
        order: 3,
        type: ModuleType.STANDARD,
        title: { en: 'Advanced Fractions', vi: 'Phân Số Nâng Cao' },
        description: { en: 'Multiplying and dividing fractions.', vi: 'Nhân và chia phân số.' },
        themeColor: 'emerald',
        icon: '¾',
        mathObjectives: [{ en: 'Multiply and divide fractions', vi: 'Nhân và chia phân số' }],
        englishObjectives: { vocabulary: ['multiply', 'divide', 'reciprocal'], sentences: ['Multiply the fractions.'] },
        lessons: [
          { id: 'g5-m3-l1', order: 1, type: LessonType.LEARN, title: { en: 'Multiplying Fractions', vi: 'Nhân phân số' }, duration: 20, isLocked: false },
          { id: 'g5-m3-l2', order: 2, type: LessonType.LEARN, title: { en: 'Dividing Fractions', vi: 'Chia phân số' }, duration: 20, isLocked: false },
          { id: 'g5-m3-r1', order: 3, type: LessonType.REVIEW, title: { en: 'Review', vi: 'Ôn tập' }, duration: 20, isLocked: false },
          { id: 'g5-m3-final', order: 4, type: LessonType.TEST, title: { en: 'Module Test', vi: 'Bài kiểm tra' }, duration: 20, isLocked: false }
        ]
      },
      {
        id: 'g5-m4',
        order: 4,
        type: ModuleType.STANDARD,
        title: { en: 'Area & Perimeter', vi: 'Diện Tích & Chu Vi' },
        description: { en: 'Calculating area and perimeter.', vi: 'Tính diện tích và chu vi.' },
        themeColor: 'blue',
        icon: '⬜',
        mathObjectives: [{ en: 'Calculate area and perimeter', vi: 'Tính diện tích và chu vi' }],
        englishObjectives: { vocabulary: ['area', 'perimeter', 'square units'], sentences: ['The area is 20 square meters.'] },
        lessons: [
          { id: 'g5-m4-l1', order: 1, type: LessonType.LEARN, title: { en: 'Perimeter', vi: 'Chu vi' }, duration: 20, isLocked: false },
          { id: 'g5-m4-l2', order: 2, type: LessonType.LEARN, title: { en: 'Area of Rectangles', vi: 'Diện tích hình chữ nhật' }, duration: 20, isLocked: false },
          { id: 'g5-m4-l3', order: 3, type: LessonType.LEARN, title: { en: 'Area of Triangles', vi: 'Diện tích tam giác' }, duration: 20, isLocked: false },
          { id: 'g5-m4-r1', order: 4, type: LessonType.REVIEW, title: { en: 'Review', vi: 'Ôn tập' }, duration: 20, isLocked: false },
          { id: 'g5-m4-final', order: 5, type: LessonType.TEST, title: { en: 'Module Test', vi: 'Bài kiểm tra' }, duration: 20, isLocked: false }
        ]
      },
      {
        id: 'g5-m5',
        order: 5,
        type: ModuleType.STANDARD,
        title: { en: 'Volume', vi: 'Thể Tích' },
        description: { en: 'Understanding 3D shapes and volume.', vi: 'Hiểu về hình khối và thể tích.' },
        themeColor: 'purple',
        icon: '📦',
        mathObjectives: [{ en: 'Calculate volume', vi: 'Tính thể tích' }],
        englishObjectives: { vocabulary: ['volume', 'cubic units', 'capacity'], sentences: ['The volume is 30 cubic meters.'] },
        lessons: [
          { id: 'g5-m5-l1', order: 1, type: LessonType.LEARN, title: { en: '3D Shapes', vi: 'Hình khối' }, duration: 20, isLocked: false },
          { id: 'g5-m5-l2', order: 2, type: LessonType.LEARN, title: { en: 'Volume of Cubes', vi: 'Thể tích hình lập phương' }, duration: 20, isLocked: false },
          { id: 'g5-m5-r1', order: 3, type: LessonType.REVIEW, title: { en: 'Review', vi: 'Ôn tập' }, duration: 20, isLocked: false },
          { id: 'g5-m5-final', order: 4, type: LessonType.TEST, title: { en: 'Module Test', vi: 'Bài kiểm tra' }, duration: 20, isLocked: false }
        ]
      },
      {
        id: 'g5-final',
        order: 6,
        type: ModuleType.FINAL_EXAM,
        title: { en: 'Grade 5 Final Challenge', vi: 'Thử Thách Cuối Lớp 5' },
        description: { en: 'Elementary school mastery!', vi: 'Hoàn thành tiểu học!' },
        themeColor: 'indigo',
        icon: '🎖️',
        mathObjectives: [{ en: 'Review all Grade 5 concepts', vi: 'Ôn tập toàn bộ lớp 5' }],
        englishObjectives: { vocabulary: ['All Grade 5 Vocabulary'], sentences: ['All Grade 5 Patterns'] },
        lessons: [
          { id: 'g5-f-r1', order: 1, type: LessonType.REVIEW, title: { en: 'Big Review: Decimals & Percentages', vi: 'Tổng ôn: Thập phân & Phần trăm' }, duration: 20, isLocked: false },
          { id: 'g5-f-r2', order: 2, type: LessonType.REVIEW, title: { en: 'Big Review: Geometry & Measurement', vi: 'Tổng ôn: Hình học & Đo lường' }, duration: 20, isLocked: false },
          { id: 'g5-f-exam', order: 3, type: LessonType.TEST, title: { en: 'FINAL EXAM', vi: 'KIỂM TRA CUỐI KỲ' }, duration: 45, isLocked: false }
        ]
      }
    ]
  }
];
