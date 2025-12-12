import { Lesson } from '../../types';

// Grade 5 - Module 5: Data Analysis & Probability
// Focus: Interpreting data, mean/median/mode, basic probability
// Language: Full English (Flyers Level - A2)

export const grade5Module5Lessons: Lesson[] = [
  {
    id: 'g5-m5-l1',
    moduleId: 'g5-m5',
    order: 1,
    title: { en: 'Mean, Median, and Mode', vi: 'Trung bình, Trung vị và Yếu vị' },
    type: 'learn',
    duration: 15,
    content: {
      explanation: {
        en: 'Mean = average (add all numbers, divide by how many). Median = middle number when ordered. Mode = most frequent number. These help us understand data.',
        vi: 'Trung bình = tổng chia số lượng. Trung vị = số ở giữa khi sắp xếp. Yếu vị = số xuất hiện nhiều nhất.'
      },
      examples: [
        { en: 'Data: 3, 5, 7, 5, 10. Mean = (3+5+7+5+10)÷5 = 6', vi: 'Dữ liệu: 3, 5, 7, 5, 10. Trung bình = 6' },
        { en: 'Ordered: 3, 5, 5, 7, 10. Median = 5 (middle)', vi: 'Sắp xếp: 3, 5, 5, 7, 10. Trung vị = 5 (giữa)' },
        { en: 'Mode = 5 (appears twice, most frequent)', vi: 'Yếu vị = 5 (xuất hiện 2 lần, nhiều nhất)' }
      ],
      vocabulary: [
        { en: 'mean', vi: 'trung bình', pronunciation: 'MEEN' },
        { en: 'median', vi: 'trung vị', pronunciation: 'MEE-dee-an' },
        { en: 'mode', vi: 'yếu vị', pronunciation: 'MOHD' },
        { en: 'average', vi: 'trung bình', pronunciation: 'AV-er-ij' },
        { en: 'data', vi: 'dữ liệu', pronunciation: 'DAY-tuh' }
      ]
    },
    exercises: [
      {
        id: 'g5-m5-l1-e1',
        type: 'number-input',
        question: {
          en: 'Find the mean of: 4, 6, 8, 10, 12. Mean = ___',
          vi: 'Tìm trung bình của: 4, 6, 8, 10, 12. Trung bình = ___'
        },
        correctAnswer: 8,
        feedback: {
          correct: { en: 'Correct! (4+6+8+10+12) ÷ 5 = 40 ÷ 5 = 8.', vi: 'Đúng! (4+6+8+10+12) ÷ 5 = 40 ÷ 5 = 8.' },
          incorrect: { en: 'Add all numbers, then divide by how many: 40 ÷ 5 = 8.', vi: 'Cộng tất cả các số, rồi chia cho số lượng: 40 ÷ 5 = 8.' }
        }
      },
      {
        id: 'g5-m5-l1-e2',
        type: 'number-input',
        question: {
          en: 'Find the mean of: 10, 20, 30, 40. Mean = ___',
          vi: 'Tìm trung bình của: 10, 20, 30, 40. Trung bình = ___'
        },
        correctAnswer: 25,
        feedback: {
          correct: { en: 'Perfect! (10+20+30+40) ÷ 4 = 100 ÷ 4 = 25.', vi: 'Hoàn hảo! (10+20+30+40) ÷ 4 = 100 ÷ 4 = 25.' },
          incorrect: { en: 'Add and divide: 100 ÷ 4 = 25.', vi: 'Cộng và chia: 100 ÷ 4 = 25.' }
        }
      },
      {
        id: 'g5-m5-l1-e3',
        type: 'multiple-choice',
        question: {
          en: 'Find the median of: 2, 5, 3, 8, 1. (First order them!)',
          vi: 'Tìm trung vị của: 2, 5, 3, 8, 1. (Sắp xếp trước!)'
        },
        options: [
          { text: '2', isCorrect: false },
          { text: '3', isCorrect: true },
          { text: '5', isCorrect: false },
          { text: '8', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Excellent! Ordered: 1, 2, 3, 5, 8. Middle = 3.', vi: 'Tuyệt vời! Sắp xếp: 1, 2, 3, 5, 8. Giữa = 3.' },
          incorrect: { en: 'Order first: 1, 2, 3, 5, 8. The middle number is 3.', vi: 'Sắp xếp trước: 1, 2, 3, 5, 8. Số ở giữa là 3.' }
        }
      },
      {
        id: 'g5-m5-l1-e4',
        type: 'multiple-choice',
        question: {
          en: 'Find the median of: 4, 9, 2, 7, 5. (Order them first!)',
          vi: 'Tìm trung vị của: 4, 9, 2, 7, 5. (Sắp xếp trước!)'
        },
        options: [
          { text: '4', isCorrect: false },
          { text: '5', isCorrect: true },
          { text: '7', isCorrect: false },
          { text: '9', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Perfect! Ordered: 2, 4, 5, 7, 9. Middle = 5.', vi: 'Hoàn hảo! Sắp xếp: 2, 4, 5, 7, 9. Giữa = 5.' },
          incorrect: { en: 'Order: 2, 4, 5, 7, 9. The middle is 5.', vi: 'Sắp xếp: 2, 4, 5, 7, 9. Giữa là 5.' }
        }
      },
      {
        id: 'g5-m5-l1-e5',
        type: 'multiple-choice',
        question: {
          en: 'Find the mode of: 7, 3, 7, 9, 3, 7, 5. Which number appears most?',
          vi: 'Tìm yếu vị của: 7, 3, 7, 9, 3, 7, 5. Số nào xuất hiện nhiều nhất?'
        },
        options: [
          { text: '3', isCorrect: false },
          { text: '5', isCorrect: false },
          { text: '7', isCorrect: true },
          { text: '9', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Perfect! 7 appears 3 times (most frequent).', vi: 'Hoàn hảo! 7 xuất hiện 3 lần (nhiều nhất).' },
          incorrect: { en: 'Count: 7 appears 3 times, 3 appears 2 times. Mode = 7.', vi: 'Đếm: 7 xuất hiện 3 lần, 3 xuất hiện 2 lần. Yếu vị = 7.' }
        }
      },
      {
        id: 'g5-m5-l1-e6',
        type: 'multiple-choice',
        question: {
          en: 'Find the mode of: 5, 8, 5, 2, 8, 5, 9. Which number appears most?',
          vi: 'Tìm yếu vị của: 5, 8, 5, 2, 8, 5, 9. Số nào xuất hiện nhiều nhất?'
        },
        options: [
          { text: '2', isCorrect: false },
          { text: '5', isCorrect: true },
          { text: '8', isCorrect: false },
          { text: '9', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Excellent! 5 appears 3 times (most frequent).', vi: 'Tuyệt vời! 5 xuất hiện 3 lần (nhiều nhất).' },
          incorrect: { en: 'Count: 5 appears 3 times, 8 appears 2 times. Mode = 5.', vi: 'Đếm: 5 xuất hiện 3 lần, 8 xuất hiện 2 lần. Yếu vị = 5.' }
        }
      },
      {
        id: 'g5-m5-l1-e7',
        type: 'true-false',
        question: {
          en: 'The mean is always one of the numbers in the data set. TRUE or FALSE?',
          vi: 'Trung bình luôn là một trong các số trong tập dữ liệu. ĐÚNG hay SAI?'
        },
        correctAnswer: false,
        feedback: {
          correct: { en: 'Correct! The mean can be any number, not necessarily in the set.', vi: 'Đúng! Trung bình có thể là bất kỳ số nào, không nhất thiết trong tập.' },
          incorrect: { en: 'No! Mean is calculated, so it might not be in the original data.', vi: 'Không! Trung bình được tính toán, nên có thể không có trong dữ liệu gốc.' }
        }
      },
      {
        id: 'g5-m5-l1-e8',
        type: 'true-false',
        question: {
          en: 'The median is always the middle number after ordering the data. TRUE or FALSE?',
          vi: 'Trung vị luôn là số ở giữa sau khi sắp xếp dữ liệu. ĐÚNG hay SAI?'
        },
        correctAnswer: true,
        feedback: {
          correct: { en: 'Correct! Median is the middle value in ordered data.', vi: 'Đúng! Trung vị là giá trị ở giữa trong dữ liệu đã sắp xếp.' },
          incorrect: { en: 'Yes! First order the data, then find the middle number.', vi: 'Đúng! Trước tiên sắp xếp dữ liệu, rồi tìm số ở giữa.' }
        }
      }
    ]
  },
  {
    id: 'g5-m5-l2',
    moduleId: 'g5-m5',
    order: 2,
    title: { en: 'Introduction to Probability', vi: 'Giới thiệu xác suất' },
    type: 'learn',
    duration: 15,
    content: {
      explanation: {
        en: 'Probability is the chance of something happening. It\'s written as a fraction: favorable outcomes / total outcomes. Example: Flipping a coin has 1/2 chance of heads.',
        vi: 'Xác suất là khả năng điều gì đó xảy ra. Viết dưới dạng phân số: kết quả thuận lợi / tổng kết quả.'
      },
      examples: [
        { en: 'Rolling a die: P(getting 3) = 1/6', vi: 'Tung xúc xắc: P(được 3) = 1/6' },
        { en: 'Picking red from 3 red, 2 blue balls: P(red) = 3/5', vi: 'Chọn đỏ từ 3 bi đỏ, 2 bi xanh: P(đỏ) = 3/5' },
        { en: 'Impossible = 0, Certain = 1', vi: 'Không thể = 0, Chắc chắn = 1' }
      ],
      vocabulary: [
        { en: 'probability', vi: 'xác suất', pronunciation: 'prob-uh-BIL-i-tee' },
        { en: 'outcome', vi: 'kết quả', pronunciation: 'OUT-kum' },
        { en: 'favorable', vi: 'thuận lợi', pronunciation: 'FAY-ver-uh-bul' },
        { en: 'chance', vi: 'khả năng', pronunciation: 'CHANSS' },
        { en: 'likely', vi: 'có khả năng', pronunciation: 'LY-klee' }
      ]
    },
    exercises: [
      {
        id: 'g5-m5-l2-e1',
        type: 'multiple-choice',
        question: {
          en: 'What is the probability of flipping heads on a fair coin?',
          vi: 'Xác suất tung được mặt ngửa trên đồng xu cân bằng là bao nhiêu?'
        },
        image: '🪙',
        options: [
          { text: '1/4', isCorrect: false },
          { text: '1/2', isCorrect: true },
          { text: '1/3', isCorrect: false },
          { text: '2/3', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Correct! 1 favorable outcome (heads) out of 2 total = 1/2.', vi: 'Đúng! 1 kết quả thuận lợi (ngửa) trên 2 tổng = 1/2.' },
          incorrect: { en: 'A coin has 2 sides. Probability of heads = 1/2.', vi: 'Đồng xu có 2 mặt. Xác suất ngửa = 1/2.' }
        }
      },
      {
        id: 'g5-m5-l2-e2',
        type: 'multiple-choice',
        question: {
          en: 'What is the probability of flipping tails on a fair coin?',
          vi: 'Xác suất tung được mặt sấp trên đồng xu cân bằng là bao nhiêu?'
        },
        image: '🪙',
        options: [
          { text: '1/4', isCorrect: false },
          { text: '1/2', isCorrect: true },
          { text: '1/3', isCorrect: false },
          { text: '1', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Perfect! 1 favorable outcome (tails) out of 2 total = 1/2.', vi: 'Hoàn hảo! 1 kết quả thuận lợi (sấp) trên 2 tổng = 1/2.' },
          incorrect: { en: 'Same as heads: 1 out of 2 sides = 1/2.', vi: 'Giống như ngửa: 1 trên 2 mặt = 1/2.' }
        }
      },
      {
        id: 'g5-m5-l2-e3',
        type: 'multiple-choice',
        question: {
          en: 'A bag has 4 red balls and 6 blue balls. What is P(picking red)?',
          vi: 'Túi có 4 bi đỏ và 6 bi xanh. P(chọn đỏ) là bao nhiêu?'
        },
        image: '🔴🔵',
        options: [
          { text: '4/6', isCorrect: false },
          { text: '4/10', isCorrect: true },
          { text: '6/10', isCorrect: false },
          { text: '1/2', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Excellent! 4 red out of 10 total = 4/10 = 2/5.', vi: 'Tuyệt vời! 4 đỏ trên 10 tổng = 4/10 = 2/5.' },
          incorrect: { en: 'Total balls = 4 + 6 = 10. P(red) = 4/10.', vi: 'Tổng bi = 4 + 6 = 10. P(đỏ) = 4/10.' }
        }
      },
      {
        id: 'g5-m5-l2-e4',
        type: 'multiple-choice',
        question: {
          en: 'A bag has 3 green balls and 7 yellow balls. What is P(picking green)?',
          vi: 'Túi có 3 bi xanh lá và 7 bi vàng. P(chọn xanh lá) là bao nhiêu?'
        },
        image: '🟢🟡',
        options: [
          { text: '3/7', isCorrect: false },
          { text: '3/10', isCorrect: true },
          { text: '7/10', isCorrect: false },
          { text: '1/3', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Perfect! 3 green out of 10 total = 3/10.', vi: 'Hoàn hảo! 3 xanh lá trên 10 tổng = 3/10.' },
          incorrect: { en: 'Total = 3 + 7 = 10. P(green) = 3/10.', vi: 'Tổng = 3 + 7 = 10. P(xanh lá) = 3/10.' }
        }
      },
      {
        id: 'g5-m5-l2-e5',
        type: 'multiple-choice',
        question: {
          en: 'Rolling a standard die (1-6), what is P(rolling a 5)?',
          vi: 'Tung xúc xắc chuẩn (1-6), P(tung được 5) là bao nhiêu?'
        },
        image: '🎲',
        options: [
          { text: '1/5', isCorrect: false },
          { text: '1/6', isCorrect: true },
          { text: '5/6', isCorrect: false },
          { text: '1/2', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Perfect! 1 favorable outcome (5) out of 6 total = 1/6.', vi: 'Hoàn hảo! 1 kết quả thuận lợi (5) trên 6 tổng = 1/6.' },
          incorrect: { en: 'A die has 6 sides. Probability of any one number = 1/6.', vi: 'Xúc xắc có 6 mặt. Xác suất của bất kỳ số nào = 1/6.' }
        }
      },
      {
        id: 'g5-m5-l2-e6',
        type: 'multiple-choice',
        question: {
          en: 'Rolling a standard die (1-6), what is P(rolling an even number)?',
          vi: 'Tung xúc xắc chuẩn (1-6), P(tung được số chẵn) là bao nhiêu?'
        },
        image: '🎲',
        options: [
          { text: '1/6', isCorrect: false },
          { text: '1/3', isCorrect: false },
          { text: '1/2', isCorrect: true },
          { text: '2/3', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Excellent! Even numbers: 2, 4, 6. That\'s 3 out of 6 = 1/2.', vi: 'Tuyệt vời! Số chẵn: 2, 4, 6. Đó là 3 trên 6 = 1/2.' },
          incorrect: { en: 'Count even numbers: 2, 4, 6 = 3 favorable. P = 3/6 = 1/2.', vi: 'Đếm số chẵn: 2, 4, 6 = 3 thuận lợi. P = 3/6 = 1/2.' }
        }
      },
      {
        id: 'g5-m5-l2-e7',
        type: 'true-false',
        question: {
          en: 'A probability of 0 means the event is impossible. TRUE or FALSE?',
          vi: 'Xác suất 0 nghĩa là sự kiện không thể xảy ra. ĐÚNG hay SAI?'
        },
        correctAnswer: true,
        feedback: {
          correct: { en: 'Correct! Probability 0 = impossible, 1 = certain.', vi: 'Đúng! Xác suất 0 = không thể, 1 = chắc chắn.' },
          incorrect: { en: 'Yes! 0 means it will never happen, 1 means it will always happen.', vi: 'Đúng! 0 nghĩa là không bao giờ xảy ra, 1 nghĩa là luôn xảy ra.' }
        }
      },
      {
        id: 'g5-m5-l2-e8',
        type: 'true-false',
        question: {
          en: 'A probability of 1 means the event is certain to happen. TRUE or FALSE?',
          vi: 'Xác suất 1 nghĩa là sự kiện chắc chắn xảy ra. ĐÚNG hay SAI?'
        },
        correctAnswer: true,
        feedback: {
          correct: { en: 'Correct! Probability 1 = certain, 0 = impossible.', vi: 'Đúng! Xác suất 1 = chắc chắn, 0 = không thể.' },
          incorrect: { en: 'Yes! 1 means it will always happen, 0 means never.', vi: 'Đúng! 1 nghĩa là luôn xảy ra, 0 nghĩa là không bao giờ.' }
        }
      }
    ]
  },
  {
    id: 'g5-m5-l3',
    moduleId: 'g5-m5',
    order: 3,
    title: { en: 'Line Graphs and Trends', vi: 'Biểu đồ đường và Xu hướng' },
    type: 'learn',
    duration: 15,
    content: {
      explanation: {
        en: 'Line graphs show how data changes over time. The line going up shows increase, going down shows decrease, flat shows no change. We can identify trends and make predictions.',
        vi: 'Biểu đồ đường cho thấy dữ liệu thay đổi theo thời gian. Đường đi lên = tăng, đi xuống = giảm, ngang = không đổi.'
      },
      examples: [
        { en: 'Temperature graph: rising line = getting warmer', vi: 'Biểu đồ nhiệt độ: đường tăng = ấm hơn' },
        { en: 'Sales graph: falling line = fewer sales', vi: 'Biểu đồ bán hàng: đường giảm = bán ít hơn' },
        { en: 'Flat line = stable, no change', vi: 'Đường ngang = ổn định, không đổi' }
      ],
      vocabulary: [
        { en: 'line graph', vi: 'biểu đồ đường', pronunciation: 'LINE GRAF' },
        { en: 'trend', vi: 'xu hướng', pronunciation: 'TREND' },
        { en: 'increase', vi: 'tăng', pronunciation: 'in-KREESS' },
        { en: 'decrease', vi: 'giảm', pronunciation: 'dee-KREESS' },
        { en: 'predict', vi: 'dự đoán', pronunciation: 'pre-DIKT' }
      ]
    },
    exercises: [
      {
        id: 'g5-m5-l3-e1',
        type: 'multiple-choice',
        question: {
          en: 'A line graph shows temperature rising from 20°C to 30°C. What does this mean?',
          vi: 'Biểu đồ đường cho thấy nhiệt độ tăng từ 20°C lên 30°C. Điều này có nghĩa gì?'
        },
        image: '🌡️📈',
        options: [
          { text: 'Getting colder', isCorrect: false },
          { text: 'Getting warmer', isCorrect: true },
          { text: 'Staying the same', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Correct! Rising from 20°C to 30°C means getting warmer.', vi: 'Đúng! Tăng từ 20°C lên 30°C nghĩa là ấm hơn.' },
          incorrect: { en: 'When temperature increases, it gets warmer.', vi: 'Khi nhiệt độ tăng, trời ấm hơn.' }
        }
      },
      {
        id: 'g5-m5-l3-e2',
        type: 'multiple-choice',
        question: {
          en: 'A line graph shows temperature falling from 25°C to 15°C. What does this mean?',
          vi: 'Biểu đồ đường cho thấy nhiệt độ giảm từ 25°C xuống 15°C. Điều này có nghĩa gì?'
        },
        image: '🌡️📉',
        options: [
          { text: 'Getting colder', isCorrect: true },
          { text: 'Getting warmer', isCorrect: false },
          { text: 'Staying the same', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Perfect! Falling from 25°C to 15°C means getting colder.', vi: 'Hoàn hảo! Giảm từ 25°C xuống 15°C nghĩa là lạnh hơn.' },
          incorrect: { en: 'When temperature decreases, it gets colder.', vi: 'Khi nhiệt độ giảm, trời lạnh hơn.' }
        }
      },
      {
        id: 'g5-m5-l3-e3',
        type: 'multiple-choice',
        question: {
          en: 'Data: Monday: 10, Tuesday: 15, Wednesday: 20, Thursday: 25. What is the trend?',
          vi: 'Dữ liệu: T2: 10, T3: 15, T4: 20, T5: 25. Xu hướng là gì?'
        },
        options: [
          { text: 'Decreasing', isCorrect: false },
          { text: 'Increasing', isCorrect: true },
          { text: 'No change', isCorrect: false },
          { text: 'Random', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Excellent! The numbers are increasing by 5 each day.', vi: 'Tuyệt vời! Các số tăng 5 mỗi ngày.' },
          incorrect: { en: 'Look at the pattern: 10, 15, 20, 25 - going up!', vi: 'Nhìn quy luật: 10, 15, 20, 25 - đang tăng!' }
        }
      },
      {
        id: 'g5-m5-l3-e4',
        type: 'multiple-choice',
        question: {
          en: 'Data: Day 1: 100, Day 2: 90, Day 3: 80, Day 4: 70. What is the trend?',
          vi: 'Dữ liệu: Ngày 1: 100, Ngày 2: 90, Ngày 3: 80, Ngày 4: 70. Xu hướng là gì?'
        },
        options: [
          { text: 'Decreasing', isCorrect: true },
          { text: 'Increasing', isCorrect: false },
          { text: 'No change', isCorrect: false },
          { text: 'Random', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Perfect! The numbers are decreasing by 10 each day.', vi: 'Hoàn hảo! Các số giảm 10 mỗi ngày.' },
          incorrect: { en: 'Pattern: 100, 90, 80, 70 - going down by 10.', vi: 'Quy luật: 100, 90, 80, 70 - giảm 10.' }
        }
      },
      {
        id: 'g5-m5-l3-e5',
        type: 'number-input',
        question: {
          en: 'Sales: Week 1: 50, Week 2: 45, Week 3: 40. If the trend continues, predict Week 4: ___',
          vi: 'Doanh số: Tuần 1: 50, Tuần 2: 45, Tuần 3: 40. Nếu xu hướng tiếp tục, dự đoán Tuần 4: ___'
        },
        correctAnswer: 35,
        feedback: {
          correct: { en: 'Perfect! Decreasing by 5 each week: 40 - 5 = 35.', vi: 'Hoàn hảo! Giảm 5 mỗi tuần: 40 - 5 = 35.' },
          incorrect: { en: 'Pattern: -5 each week. 50→45→40→35.', vi: 'Quy luật: -5 mỗi tuần. 50→45→40→35.' }
        }
      },
      {
        id: 'g5-m5-l3-e6',
        type: 'number-input',
        question: {
          en: 'Growth: Month 1: 20, Month 2: 30, Month 3: 40. If the trend continues, predict Month 4: ___',
          vi: 'Tăng trưởng: Tháng 1: 20, Tháng 2: 30, Tháng 3: 40. Nếu xu hướng tiếp tục, dự đoán Tháng 4: ___'
        },
        correctAnswer: 50,
        feedback: {
          correct: { en: 'Excellent! Increasing by 10 each month: 40 + 10 = 50.', vi: 'Tuyệt vời! Tăng 10 mỗi tháng: 40 + 10 = 50.' },
          incorrect: { en: 'Pattern: +10 each month. 20→30→40→50.', vi: 'Quy luật: +10 mỗi tháng. 20→30→40→50.' }
        }
      },
      {
        id: 'g5-m5-l3-e7',
        type: 'true-false',
        question: {
          en: 'A flat line on a line graph means the data is not changing. TRUE or FALSE?',
          vi: 'Đường ngang trên biểu đồ đường nghĩa là dữ liệu không thay đổi. ĐÚNG hay SAI?'
        },
        correctAnswer: true,
        feedback: {
          correct: { en: 'Correct! Flat = stable, no increase or decrease.', vi: 'Đúng! Ngang = ổn định, không tăng không giảm.' },
          incorrect: { en: 'Yes! A horizontal line means the value stays constant.', vi: 'Đúng! Đường ngang nghĩa là giá trị không đổi.' }
        }
      },
      {
        id: 'g5-m5-l3-e8',
        type: 'true-false',
        question: {
          en: 'A line going up on a line graph shows an increasing trend. TRUE or FALSE?',
          vi: 'Đường đi lên trên biểu đồ đường cho thấy xu hướng tăng. ĐÚNG hay SAI?'
        },
        correctAnswer: true,
        feedback: {
          correct: { en: 'Correct! Up = increasing, down = decreasing, flat = no change.', vi: 'Đúng! Lên = tăng, xuống = giảm, ngang = không đổi.' },
          incorrect: { en: 'Yes! Rising lines show growth or increase.', vi: 'Đúng! Đường tăng cho thấy tăng trưởng hoặc tăng lên.' }
        }
      }
    ]
  }
];
