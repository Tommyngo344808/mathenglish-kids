import { Lesson } from '../../types';

// Grade 5 - Module 1: Advanced Number Operations
// Focus: Multi-digit multiplication and division
// Language: Full English (Flyers Level - A2)

export const grade5Module1Lessons: Lesson[] = [
  {
    id: 'g5-m1-l1',
    moduleId: 'g5-m1',
    order: 1,
    title: { en: 'Multi-digit Multiplication', vi: 'Nhân nhiều chữ số' },
    type: 'learn',
    duration: 15,
    content: {
      explanation: {
        en: 'When multiplying large numbers, use the standard algorithm: multiply each digit, then add the partial products. Remember to align place values correctly!',
        vi: 'Khi nhân số lớn, dùng thuật toán chuẩn: nhân từng chữ số, rồi cộng các tích riêng phần.'
      },
      examples: [
        { en: '23 × 45 = (23 × 40) + (23 × 5) = 920 + 115 = 1,035', vi: '23 × 45 = 1.035' },
        { en: '156 × 24 = 3,744', vi: '156 × 24 = 3.744' },
        { en: 'Always line up partial products by place value', vi: 'Luôn xếp thẳng hàng các tích riêng phần' }
      ],
      vocabulary: [
        { en: 'multiply', vi: 'nhân', pronunciation: 'MUL-ti-ply' },
        { en: 'partial product', vi: 'tích riêng phần', pronunciation: 'PAR-shul PROD-ukt' },
        { en: 'algorithm', vi: 'thuật toán', pronunciation: 'AL-go-rith-um' },
        { en: 'product', vi: 'tích', pronunciation: 'PROD-ukt' }
      ]
    },
    exercises: [
      {
        id: 'g5-m1-l1-e1',
        type: 'number-input',
        question: {
          en: 'Multiply: 34 × 12 = _____',
          vi: 'Nhân: 34 × 12 = _____'
        },
        correctAnswer: 408,
        feedback: {
          correct: { en: 'Correct! 34 × 12 = 408.', vi: 'Đúng! 34 × 12 = 408.' },
          incorrect: { en: 'Try: (34 × 10) + (34 × 2) = 340 + 68 = 408.', vi: 'Thử: (34 × 10) + (34 × 2) = 340 + 68 = 408.' }
        }
      },
      {
        id: 'g5-m1-l1-e2',
        type: 'number-input',
        question: {
          en: 'Multiply: 52 × 13 = _____',
          vi: 'Nhân: 52 × 13 = _____'
        },
        correctAnswer: 676,
        feedback: {
          correct: { en: 'Excellent! 52 × 13 = 676.', vi: 'Tuyệt vời! 52 × 13 = 676.' },
          incorrect: { en: 'Break it down: (52 × 10) + (52 × 3) = 520 + 156 = 676.', vi: 'Chia nhỏ: (52 × 10) + (52 × 3) = 520 + 156 = 676.' }
        }
      },
      {
        id: 'g5-m1-l1-e3',
        type: 'number-input',
        question: {
          en: 'A box contains 24 pencils. How many pencils are in 15 boxes? _____',
          vi: 'Một hộp có 24 bút chì. 15 hộp có bao nhiêu bút chì? _____'
        },
        image: '📦✏️',
        correctAnswer: 360,
        feedback: {
          correct: { en: 'Excellent! 24 × 15 = 360 pencils.', vi: 'Tuyệt vời! 24 × 15 = 360 bút chì.' },
          incorrect: { en: 'Multiply: 24 × 15. Break it down: (24 × 10) + (24 × 5).', vi: 'Nhân: 24 × 15. Chia nhỏ: (24 × 10) + (24 × 5).' }
        }
      },
      {
        id: 'g5-m1-l1-e4',
        type: 'multiple-choice',
        question: {
          en: 'What is 45 × 23?',
          vi: '45 × 23 bằng bao nhiêu?'
        },
        options: [
          { text: '935', isCorrect: false },
          { text: '1,035', isCorrect: true },
          { text: '1,135', isCorrect: false },
          { text: '945', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Perfect! 45 × 23 = 1,035.', vi: 'Hoàn hảo! 45 × 23 = 1.035.' },
          incorrect: { en: 'Calculate: (45 × 20) + (45 × 3) = 900 + 135 = 1,035.', vi: 'Tính: (45 × 20) + (45 × 3) = 900 + 135 = 1.035.' }
        }
      },
      {
        id: 'g5-m1-l1-e5',
        type: 'multiple-choice',
        question: {
          en: 'What is 36 × 25?',
          vi: '36 × 25 bằng bao nhiêu?'
        },
        options: [
          { text: '800', isCorrect: false },
          { text: '850', isCorrect: false },
          { text: '900', isCorrect: true },
          { text: '950', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Perfect! 36 × 25 = 900.', vi: 'Hoàn hảo! 36 × 25 = 900.' },
          incorrect: { en: 'Calculate: (36 × 20) + (36 × 5) = 720 + 180 = 900.', vi: 'Tính: (36 × 20) + (36 × 5) = 720 + 180 = 900.' }
        }
      },
      {
        id: 'g5-m1-l1-e6',
        type: 'number-input',
        question: {
          en: 'A school has 18 classrooms. Each classroom has 32 students. How many students in total? _____',
          vi: 'Trường có 18 lớp học. Mỗi lớp có 32 học sinh. Tổng cộng bao nhiêu học sinh? _____'
        },
        image: '🏫👥',
        correctAnswer: 576,
        feedback: {
          correct: { en: 'Excellent! 18 × 32 = 576 students.', vi: 'Tuyệt vời! 18 × 32 = 576 học sinh.' },
          incorrect: { en: 'Multiply: 18 × 32 = 576.', vi: 'Nhân: 18 × 32 = 576.' }
        }
      },
      {
        id: 'g5-m1-l1-e7',
        type: 'true-false',
        question: {
          en: 'When multiplying 56 × 34, you need to find two partial products. TRUE or FALSE?',
          vi: 'Khi nhân 56 × 34, bạn cần tìm hai tích riêng phần. ĐÚNG hay SAI?'
        },
        correctAnswer: true,
        feedback: {
          correct: { en: 'Correct! One for 56 × 4, and one for 56 × 30.', vi: 'Đúng! Một cho 56 × 4, và một cho 56 × 30.' },
          incorrect: { en: 'Yes! You multiply by the ones digit (4) and tens digit (30) separately.', vi: 'Đúng! Bạn nhân với chữ số hàng đơn vị (4) và hàng chục (30) riêng biệt.' }
        }
      },
      {
        id: 'g5-m1-l1-e8',
        type: 'true-false',
        question: {
          en: 'The product of two 2-digit numbers is always a 4-digit number. TRUE or FALSE?',
          vi: 'Tích của hai số có 2 chữ số luôn là số có 4 chữ số. ĐÚNG hay SAI?'
        },
        correctAnswer: false,
        feedback: {
          correct: { en: 'Correct! For example, 10 × 10 = 100 (3 digits), but 50 × 50 = 2,500 (4 digits).', vi: 'Đúng! Ví dụ, 10 × 10 = 100 (3 chữ số), nhưng 50 × 50 = 2.500 (4 chữ số).' },
          incorrect: { en: 'No! It can be 3 or 4 digits. Example: 10 × 10 = 100 (3 digits).', vi: 'Không! Có thể là 3 hoặc 4 chữ số. Ví dụ: 10 × 10 = 100 (3 chữ số).' }
        }
      }
    ]
  },
  {
    id: 'g5-m1-l2',
    moduleId: 'g5-m1',
    order: 2,
    title: { en: 'Long Division', vi: 'Phép chia dài' },
    type: 'learn',
    duration: 15,
    content: {
      explanation: {
        en: 'Long division helps us divide large numbers. Steps: Divide, Multiply, Subtract, Bring down. Repeat until done. The answer is the quotient, and what\'s left is the remainder.',
        vi: 'Phép chia dài giúp chúng ta chia số lớn. Các bước: Chia, Nhân, Trừ, Hạ xuống.'
      },
      examples: [
        { en: '144 ÷ 12 = 12 (no remainder)', vi: '144 ÷ 12 = 12 (không dư)' },
        { en: '157 ÷ 5 = 31 R 2 (quotient 31, remainder 2)', vi: '157 ÷ 5 = 31 dư 2' },
        { en: 'Check: (quotient × divisor) + remainder = dividend', vi: 'Kiểm tra: (thương × số chia) + số dư = số bị chia' }
      ],
      vocabulary: [
        { en: 'divide', vi: 'chia', pronunciation: 'di-VIDE' },
        { en: 'quotient', vi: 'thương', pronunciation: 'KWOH-shent' },
        { en: 'remainder', vi: 'số dư', pronunciation: 'ri-MAYN-der' },
        { en: 'divisor', vi: 'số chia', pronunciation: 'di-VY-zor' },
        { en: 'dividend', vi: 'số bị chia', pronunciation: 'DIV-i-dend' }
      ]
    },
    exercises: [
      {
        id: 'g5-m1-l2-e1',
        type: 'number-input',
        question: {
          en: 'Divide: 156 ÷ 12 = _____',
          vi: 'Chia: 156 ÷ 12 = _____'
        },
        correctAnswer: 13,
        feedback: {
          correct: { en: 'Correct! 156 ÷ 12 = 13.', vi: 'Đúng! 156 ÷ 12 = 13.' },
          incorrect: { en: 'Use long division: How many 12s fit in 156?', vi: 'Dùng phép chia dài: Có bao nhiêu số 12 trong 156?' }
        }
      },
      {
        id: 'g5-m1-l2-e2',
        type: 'number-input',
        question: {
          en: 'Divide: 144 ÷ 12 = _____',
          vi: 'Chia: 144 ÷ 12 = _____'
        },
        correctAnswer: 12,
        feedback: {
          correct: { en: 'Perfect! 144 ÷ 12 = 12.', vi: 'Hoàn hảo! 144 ÷ 12 = 12.' },
          incorrect: { en: 'How many 12s fit in 144? Answer: 12.', vi: 'Có bao nhiêu số 12 trong 144? Đáp án: 12.' }
        }
      },
      {
        id: 'g5-m1-l2-e3',
        type: 'multiple-choice',
        question: {
          en: 'What is 245 ÷ 5?',
          vi: '245 ÷ 5 bằng bao nhiêu?'
        },
        options: [
          { text: '47', isCorrect: false },
          { text: '48', isCorrect: false },
          { text: '49', isCorrect: true },
          { text: '50', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Excellent! 245 ÷ 5 = 49.', vi: 'Tuyệt vời! 245 ÷ 5 = 49.' },
          incorrect: { en: 'Divide step by step: 24 ÷ 5 = 4 R4, bring down 5, 45 ÷ 5 = 9.', vi: 'Chia từng bước: 24 ÷ 5 = 4 dư 4, hạ 5, 45 ÷ 5 = 9.' }
        }
      },
      {
        id: 'g5-m1-l2-e4',
        type: 'multiple-choice',
        question: {
          en: 'What is 384 ÷ 8?',
          vi: '384 ÷ 8 bằng bao nhiêu?'
        },
        options: [
          { text: '46', isCorrect: false },
          { text: '47', isCorrect: false },
          { text: '48', isCorrect: true },
          { text: '49', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Excellent! 384 ÷ 8 = 48.', vi: 'Tuyệt vời! 384 ÷ 8 = 48.' },
          incorrect: { en: 'Use long division: 384 ÷ 8 = 48.', vi: 'Dùng phép chia dài: 384 ÷ 8 = 48.' }
        }
      },
      {
        id: 'g5-m1-l2-e5',
        type: 'number-input',
        question: {
          en: 'There are 168 students. They are divided into groups of 8. How many groups? _____',
          vi: 'Có 168 học sinh. Chia thành nhóm 8 người. Có bao nhiêu nhóm? _____'
        },
        image: '👥',
        correctAnswer: 21,
        feedback: {
          correct: { en: 'Perfect! 168 ÷ 8 = 21 groups.', vi: 'Hoàn hảo! 168 ÷ 8 = 21 nhóm.' },
          incorrect: { en: 'Divide: 168 ÷ 8 = ?', vi: 'Chia: 168 ÷ 8 = ?' }
        }
      },
      {
        id: 'g5-m1-l2-e6',
        type: 'number-input',
        question: {
          en: 'A bakery made 225 cookies. They pack 15 cookies per box. How many boxes? _____',
          vi: 'Tiệm bánh làm 225 bánh quy. Họ đóng gói 15 bánh mỗi hộp. Có bao nhiêu hộp? _____'
        },
        image: '🍪📦',
        correctAnswer: 15,
        feedback: {
          correct: { en: 'Excellent! 225 ÷ 15 = 15 boxes.', vi: 'Tuyệt vời! 225 ÷ 15 = 15 hộp.' },
          incorrect: { en: 'Divide: 225 ÷ 15 = 15.', vi: 'Chia: 225 ÷ 15 = 15.' }
        }
      },
      {
        id: 'g5-m1-l2-e7',
        type: 'true-false',
        question: {
          en: 'In division, if there is a remainder, it should always be smaller than the divisor. TRUE or FALSE?',
          vi: 'Trong phép chia, nếu có số dư, nó phải luôn nhỏ hơn số chia. ĐÚNG hay SAI?'
        },
        correctAnswer: true,
        feedback: {
          correct: { en: 'Correct! The remainder must be less than the divisor.', vi: 'Đúng! Số dư phải nhỏ hơn số chia.' },
          incorrect: { en: 'Yes! If the remainder is bigger, you can divide more.', vi: 'Đúng! Nếu số dư lớn hơn, bạn có thể chia thêm.' }
        }
      },
      {
        id: 'g5-m1-l2-e8',
        type: 'true-false',
        question: {
          en: 'To check division, multiply the quotient by the divisor and add the remainder. TRUE or FALSE?',
          vi: 'Để kiểm tra phép chia, nhân thương với số chia và cộng số dư. ĐÚNG hay SAI?'
        },
        correctAnswer: true,
        feedback: {
          correct: { en: 'Correct! (Quotient × Divisor) + Remainder = Dividend.', vi: 'Đúng! (Thương × Số chia) + Số dư = Số bị chia.' },
          incorrect: { en: 'Yes! This formula checks if your division is correct.', vi: 'Đúng! Công thức này kiểm tra phép chia có đúng không.' }
        }
      }
    ]
  }
];
