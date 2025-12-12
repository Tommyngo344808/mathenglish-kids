import { Lesson } from '../../types';

// Grade 5 - Module 2: Advanced Fractions & Decimals
// Focus: Operations with fractions and decimals
// Language: Full English (Flyers Level - A2)

export const grade5Module2Lessons: Lesson[] = [
  {
    id: 'g5-m2-l1',
    moduleId: 'g5-m2',
    order: 1,
    title: { en: 'Multiplying Fractions', vi: 'Nhân phân số' },
    type: 'learn',
    duration: 15,
    content: {
      explanation: {
        en: 'To multiply fractions: multiply the numerators together, then multiply the denominators together. Simplify the result if possible. Example: 1/2 × 2/3 = 2/6 = 1/3.',
        vi: 'Để nhân phân số: nhân các tử số với nhau, rồi nhân các mẫu số với nhau. Rút gọn nếu có thể.'
      },
      examples: [
        { en: '1/2 × 1/3 = 1/6', vi: '1/2 × 1/3 = 1/6' },
        { en: '2/3 × 3/4 = 6/12 = 1/2', vi: '2/3 × 3/4 = 6/12 = 1/2' },
        { en: '3/5 × 2/7 = 6/35', vi: '3/5 × 2/7 = 6/35' }
      ],
      vocabulary: [
        { en: 'multiply fractions', vi: 'nhân phân số', pronunciation: 'MUL-ti-ply FRAK-shuns' },
        { en: 'simplify', vi: 'rút gọn', pronunciation: 'SIM-pli-fy' },
        { en: 'cross multiply', vi: 'nhân chéo', pronunciation: 'KROSS MUL-ti-ply' }
      ]
    },
    exercises: [
      {
        id: 'g5-m2-l1-e1',
        type: 'multiple-choice',
        question: {
          en: 'What is 1/2 × 1/4?',
          vi: '1/2 × 1/4 bằng bao nhiêu?'
        },
        image: '🍕',
        options: [
          { text: '1/6', isCorrect: false },
          { text: '1/8', isCorrect: true },
          { text: '2/6', isCorrect: false },
          { text: '2/8', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Correct! 1×1=1 and 2×4=8, so 1/2 × 1/4 = 1/8.', vi: 'Đúng! 1×1=1 và 2×4=8, nên 1/2 × 1/4 = 1/8.' },
          incorrect: { en: 'Multiply numerators: 1×1=1. Multiply denominators: 2×4=8.', vi: 'Nhân tử số: 1×1=1. Nhân mẫu số: 2×4=8.' }
        }
      },
      {
        id: 'g5-m2-l1-e2',
        type: 'multiple-choice',
        question: {
          en: 'What is 1/3 × 1/5?',
          vi: '1/3 × 1/5 bằng bao nhiêu?'
        },
        options: [
          { text: '1/8', isCorrect: false },
          { text: '1/15', isCorrect: true },
          { text: '2/8', isCorrect: false },
          { text: '2/15', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Perfect! 1×1=1 and 3×5=15, so 1/3 × 1/5 = 1/15.', vi: 'Hoàn hảo! 1×1=1 và 3×5=15, nên 1/3 × 1/5 = 1/15.' },
          incorrect: { en: 'Multiply: (1×1)/(3×5) = 1/15.', vi: 'Nhân: (1×1)/(3×5) = 1/15.' }
        }
      },
      {
        id: 'g5-m2-l1-e3',
        type: 'multiple-choice',
        question: {
          en: 'Calculate: 2/3 × 3/4 = ?',
          vi: 'Tính: 2/3 × 3/4 = ?'
        },
        options: [
          { text: '6/12 = 1/2', isCorrect: true },
          { text: '5/7', isCorrect: false },
          { text: '6/7', isCorrect: false },
          { text: '2/4', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Excellent! 2×3=6, 3×4=12, so 6/12 = 1/2 (simplified).', vi: 'Tuyệt vời! 2×3=6, 3×4=12, nên 6/12 = 1/2 (rút gọn).' },
          incorrect: { en: 'Multiply: (2×3)/(3×4) = 6/12, then simplify to 1/2.', vi: 'Nhân: (2×3)/(3×4) = 6/12, rồi rút gọn thành 1/2.' }
        }
      },
      {
        id: 'g5-m2-l1-e4',
        type: 'multiple-choice',
        question: {
          en: 'Calculate: 3/5 × 2/3 = ?',
          vi: 'Tính: 3/5 × 2/3 = ?'
        },
        options: [
          { text: '6/15 = 2/5', isCorrect: true },
          { text: '5/8', isCorrect: false },
          { text: '6/8', isCorrect: false },
          { text: '1/2', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Excellent! 3×2=6, 5×3=15, so 6/15 = 2/5 (simplified).', vi: 'Tuyệt vời! 3×2=6, 5×3=15, nên 6/15 = 2/5 (rút gọn).' },
          incorrect: { en: 'Multiply: (3×2)/(5×3) = 6/15 = 2/5.', vi: 'Nhân: (3×2)/(5×3) = 6/15 = 2/5.' }
        }
      },
      {
        id: 'g5-m2-l1-e5',
        type: 'true-false',
        question: {
          en: 'When multiplying fractions, you multiply numerators together and denominators together. TRUE or FALSE?',
          vi: 'Khi nhân phân số, bạn nhân các tử số với nhau và các mẫu số với nhau. ĐÚNG hay SAI?'
        },
        correctAnswer: true,
        feedback: {
          correct: { en: 'Correct! That\'s exactly how fraction multiplication works.', vi: 'Đúng! Đó chính xác là cách nhân phân số.' },
          incorrect: { en: 'Yes! Multiply tops together, multiply bottoms together.', vi: 'Đúng! Nhân tử với nhau, nhân mẫu với nhau.' }
        }
      },
      {
        id: 'g5-m2-l1-e6',
        type: 'true-false',
        question: {
          en: 'When you multiply two fractions, the product is always smaller than both fractions. TRUE or FALSE?',
          vi: 'Khi bạn nhân hai phân số, tích luôn nhỏ hơn cả hai phân số. ĐÚNG hay SAI?'
        },
        correctAnswer: true,
        feedback: {
          correct: { en: 'Correct! Multiplying proper fractions makes them smaller.', vi: 'Đúng! Nhân phân số thực làm chúng nhỏ hơn.' },
          incorrect: { en: 'Yes! For example, 1/2 × 1/2 = 1/4, which is smaller than 1/2.', vi: 'Đúng! Ví dụ, 1/2 × 1/2 = 1/4, nhỏ hơn 1/2.' }
        }
      },
      {
        id: 'g5-m2-l1-e7',
        type: 'multiple-choice',
        question: {
          en: 'A recipe needs 1/2 cup of sugar. You want to make 1/3 of the recipe. How much sugar do you need?',
          vi: 'Công thức cần 1/2 cốc đường. Bạn muốn làm 1/3 công thức. Bạn cần bao nhiêu đường?'
        },
        image: '🍰',
        options: [
          { text: '1/5 cup', isCorrect: false },
          { text: '1/6 cup', isCorrect: true },
          { text: '2/5 cup', isCorrect: false },
          { text: '2/6 cup', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Perfect! 1/2 × 1/3 = 1/6 cup of sugar.', vi: 'Hoàn hảo! 1/2 × 1/3 = 1/6 cốc đường.' },
          incorrect: { en: 'Multiply: 1/2 × 1/3 = (1×1)/(2×3) = 1/6.', vi: 'Nhân: 1/2 × 1/3 = (1×1)/(2×3) = 1/6.' }
        }
      },
      {
        id: 'g5-m2-l1-e8',
        type: 'multiple-choice',
        question: {
          en: 'You have 2/3 of a pizza. You eat 1/2 of what you have. How much pizza did you eat?',
          vi: 'Bạn có 2/3 chiếc pizza. Bạn ăn 1/2 số bạn có. Bạn đã ăn bao nhiêu pizza?'
        },
        image: '🍕',
        options: [
          { text: '1/3', isCorrect: true },
          { text: '1/2', isCorrect: false },
          { text: '2/5', isCorrect: false },
          { text: '1/6', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Excellent! 2/3 × 1/2 = 2/6 = 1/3 of the pizza.', vi: 'Tuyệt vời! 2/3 × 1/2 = 2/6 = 1/3 chiếc pizza.' },
          incorrect: { en: 'Multiply: 2/3 × 1/2 = (2×1)/(3×2) = 2/6 = 1/3.', vi: 'Nhân: 2/3 × 1/2 = (2×1)/(3×2) = 2/6 = 1/3.' }
        }
      }
    ]
  },
  {
    id: 'g5-m2-l2',
    moduleId: 'g5-m2',
    order: 2,
    title: { en: 'Dividing Fractions', vi: 'Chia phân số' },
    type: 'learn',
    duration: 15,
    content: {
      explanation: {
        en: 'To divide fractions: flip the second fraction (find its reciprocal), then multiply. Example: 1/2 ÷ 1/4 = 1/2 × 4/1 = 4/2 = 2.',
        vi: 'Để chia phân số: lật phân số thứ hai (tìm nghịch đảo), rồi nhân.'
      },
      examples: [
        { en: '1/2 ÷ 1/4 = 1/2 × 4/1 = 4/2 = 2', vi: '1/2 ÷ 1/4 = 1/2 × 4/1 = 4/2 = 2' },
        { en: '3/4 ÷ 1/2 = 3/4 × 2/1 = 6/4 = 3/2', vi: '3/4 ÷ 1/2 = 3/4 × 2/1 = 6/4 = 3/2' },
        { en: 'Remember: "Keep, Change, Flip" (KCF)', vi: 'Nhớ: "Giữ, Đổi, Lật"' }
      ],
      vocabulary: [
        { en: 'divide fractions', vi: 'chia phân số', pronunciation: 'di-VIDE FRAK-shuns' },
        { en: 'reciprocal', vi: 'nghịch đảo', pronunciation: 'ri-SIP-ro-kal' },
        { en: 'flip', vi: 'lật', pronunciation: 'FLIP' }
      ]
    },
    exercises: [
      {
        id: 'g5-m2-l2-e1',
        type: 'multiple-choice',
        question: {
          en: 'What is 1/2 ÷ 1/4?',
          vi: '1/2 ÷ 1/4 bằng bao nhiêu?'
        },
        options: [
          { text: '1/8', isCorrect: false },
          { text: '2', isCorrect: true },
          { text: '1/2', isCorrect: false },
          { text: '4', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Correct! 1/2 ÷ 1/4 = 1/2 × 4/1 = 4/2 = 2.', vi: 'Đúng! 1/2 ÷ 1/4 = 1/2 × 4/1 = 4/2 = 2.' },
          incorrect: { en: 'Flip the second fraction and multiply: 1/2 × 4/1 = 4/2 = 2.', vi: 'Lật phân số thứ hai và nhân: 1/2 × 4/1 = 4/2 = 2.' }
        }
      },
      {
        id: 'g5-m2-l2-e2',
        type: 'multiple-choice',
        question: {
          en: 'What is 1/3 ÷ 1/6?',
          vi: '1/3 ÷ 1/6 bằng bao nhiêu?'
        },
        options: [
          { text: '1/2', isCorrect: false },
          { text: '2', isCorrect: true },
          { text: '1/18', isCorrect: false },
          { text: '6', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Perfect! 1/3 ÷ 1/6 = 1/3 × 6/1 = 6/3 = 2.', vi: 'Hoàn hảo! 1/3 ÷ 1/6 = 1/3 × 6/1 = 6/3 = 2.' },
          incorrect: { en: 'Flip and multiply: 1/3 × 6/1 = 6/3 = 2.', vi: 'Lật và nhân: 1/3 × 6/1 = 6/3 = 2.' }
        }
      },
      {
        id: 'g5-m2-l2-e3',
        type: 'multiple-choice',
        question: {
          en: 'Calculate: 3/4 ÷ 1/2 = ?',
          vi: 'Tính: 3/4 ÷ 1/2 = ?'
        },
        options: [
          { text: '3/8', isCorrect: false },
          { text: '3/2', isCorrect: true },
          { text: '6/4', isCorrect: false },
          { text: '1/2', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Excellent! 3/4 ÷ 1/2 = 3/4 × 2/1 = 6/4 = 3/2.', vi: 'Tuyệt vời! 3/4 ÷ 1/2 = 3/4 × 2/1 = 6/4 = 3/2.' },
          incorrect: { en: 'Use KCF: Keep 3/4, Change ÷ to ×, Flip 1/2 to 2/1.', vi: 'Dùng KCF: Giữ 3/4, Đổi ÷ thành ×, Lật 1/2 thành 2/1.' }
        }
      },
      {
        id: 'g5-m2-l2-e4',
        type: 'multiple-choice',
        question: {
          en: 'Calculate: 2/5 ÷ 1/3 = ?',
          vi: 'Tính: 2/5 ÷ 1/3 = ?'
        },
        options: [
          { text: '2/15', isCorrect: false },
          { text: '6/5', isCorrect: true },
          { text: '3/5', isCorrect: false },
          { text: '5/6', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Excellent! 2/5 ÷ 1/3 = 2/5 × 3/1 = 6/5.', vi: 'Tuyệt vời! 2/5 ÷ 1/3 = 2/5 × 3/1 = 6/5.' },
          incorrect: { en: 'Keep 2/5, flip 1/3 to 3/1, multiply: 2/5 × 3/1 = 6/5.', vi: 'Giữ 2/5, lật 1/3 thành 3/1, nhân: 2/5 × 3/1 = 6/5.' }
        }
      },
      {
        id: 'g5-m2-l2-e5',
        type: 'matching',
        question: {
          en: 'Match each fraction with its reciprocal:',
          vi: 'Ghép mỗi phân số với nghịch đảo của nó:'
        },
        pairs: [
          { left: '1/2', right: '2/1', leftVi: '1/2', rightVi: '2/1' },
          { left: '3/4', right: '4/3', leftVi: '3/4', rightVi: '4/3' },
          { left: '2/5', right: '5/2', leftVi: '2/5', rightVi: '5/2' },
          { left: '7/8', right: '8/7', leftVi: '7/8', rightVi: '8/7' }
        ],
        feedback: {
          correct: { en: 'Perfect! You understand reciprocals - just flip the fraction!', vi: 'Hoàn hảo! Bạn hiểu nghịch đảo - chỉ cần lật phân số!' },
          incorrect: { en: 'The reciprocal flips the numerator and denominator.', vi: 'Nghịch đảo lật tử số và mẫu số.' }
        }
      },
      {
        id: 'g5-m2-l2-e6',
        type: 'true-false',
        question: {
          en: 'To divide fractions, you flip the first fraction and multiply. TRUE or FALSE?',
          vi: 'Để chia phân số, bạn lật phân số đầu tiên và nhân. ĐÚNG hay SAI?'
        },
        correctAnswer: false,
        feedback: {
          correct: { en: 'Correct! You flip the SECOND fraction, not the first.', vi: 'Đúng! Bạn lật phân số THỨ HAI, không phải phân số đầu tiên.' },
          incorrect: { en: 'No! You keep the first fraction and flip the second one.', vi: 'Không! Bạn giữ phân số đầu tiên và lật phân số thứ hai.' }
        }
      },
      {
        id: 'g5-m2-l2-e7',
        type: 'true-false',
        question: {
          en: 'Dividing by a fraction is the same as multiplying by its reciprocal. TRUE or FALSE?',
          vi: 'Chia cho một phân số giống như nhân với nghịch đảo của nó. ĐÚNG hay SAI?'
        },
        correctAnswer: true,
        feedback: {
          correct: { en: 'Correct! That\'s the key rule for dividing fractions.', vi: 'Đúng! Đó là quy tắc chính để chia phân số.' },
          incorrect: { en: 'Yes! a ÷ b = a × (1/b). That\'s why we flip and multiply.', vi: 'Đúng! a ÷ b = a × (1/b). Đó là lý do chúng ta lật và nhân.' }
        }
      },
      {
        id: 'g5-m2-l2-e8',
        type: 'multiple-choice',
        question: {
          en: 'You have 3/4 of a cake. You want to divide it equally among 3 people. How much does each person get?',
          vi: 'Bạn có 3/4 chiếc bánh. Bạn muốn chia đều cho 3 người. Mỗi người nhận được bao nhiêu?'
        },
        image: '🎂',
        options: [
          { text: '1/4', isCorrect: true },
          { text: '3/12', isCorrect: false },
          { text: '1/3', isCorrect: false },
          { text: '9/4', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Perfect! 3/4 ÷ 3 = 3/4 × 1/3 = 3/12 = 1/4 each.', vi: 'Hoàn hảo! 3/4 ÷ 3 = 3/4 × 1/3 = 3/12 = 1/4 mỗi người.' },
          incorrect: { en: 'Divide: 3/4 ÷ 3 = 3/4 × 1/3 = 3/12 = 1/4.', vi: 'Chia: 3/4 ÷ 3 = 3/4 × 1/3 = 3/12 = 1/4.' }
        }
      }
    ]
  },
  {
    id: 'g5-m2-l3',
    moduleId: 'g5-m2',
    order: 3,
    title: { en: 'Decimal Operations', vi: 'Phép tính thập phân' },
    type: 'learn',
    duration: 15,
    content: {
      explanation: {
        en: 'When adding or subtracting decimals, line up the decimal points. When multiplying, count total decimal places in both numbers. When dividing, move decimal points to make the divisor a whole number.',
        vi: 'Khi cộng hoặc trừ thập phân, xếp thẳng dấu thập phân. Khi nhân, đếm tổng số chữ số thập phân.'
      },
      examples: [
        { en: '3.5 + 2.75 = 6.25 (line up decimals)', vi: '3,5 + 2,75 = 6,25' },
        { en: '2.5 × 3 = 7.5 (1 decimal place)', vi: '2,5 × 3 = 7,5' },
        { en: '4.8 ÷ 2 = 2.4', vi: '4,8 ÷ 2 = 2,4' }
      ],
      vocabulary: [
        { en: 'decimal point', vi: 'dấu thập phân', pronunciation: 'DES-i-mal POYNT' },
        { en: 'decimal place', vi: 'chữ số thập phân', pronunciation: 'DES-i-mal PLAYSS' },
        { en: 'line up', vi: 'xếp thẳng hàng', pronunciation: 'LINE UP' }
      ]
    },
    exercises: [
      {
        id: 'g5-m2-l3-e1',
        type: 'multiple-choice',
        question: {
          en: 'Add: 3.5 + 2.8 = ?',
          vi: 'Cộng: 3,5 + 2,8 = ?'
        },
        options: [
          { text: '5.13', isCorrect: false },
          { text: '6.3', isCorrect: true },
          { text: '5.3', isCorrect: false },
          { text: '6.13', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Correct! 3.5 + 2.8 = 6.3.', vi: 'Đúng! 3,5 + 2,8 = 6,3.' },
          incorrect: { en: 'Line up the decimal points: 3.5 + 2.8 = 6.3.', vi: 'Xếp thẳng dấu thập phân: 3,5 + 2,8 = 6,3.' }
        }
      },
      {
        id: 'g5-m2-l3-e2',
        type: 'number-input',
        question: {
          en: 'Add: 4.6 + 3.7 = ___',
          vi: 'Cộng: 4,6 + 3,7 = ___'
        },
        correctAnswer: 8.3,
        feedback: {
          correct: { en: 'Perfect! 4.6 + 3.7 = 8.3.', vi: 'Hoàn hảo! 4,6 + 3,7 = 8,3.' },
          incorrect: { en: 'Line up decimals: 4.6 + 3.7 = 8.3.', vi: 'Xếp thẳng thập phân: 4,6 + 3,7 = 8,3.' }
        }
      },
      {
        id: 'g5-m2-l3-e3',
        type: 'number-input',
        question: {
          en: 'Subtract: 7.5 - 3.2 = ___',
          vi: 'Trừ: 7,5 - 3,2 = ___'
        },
        correctAnswer: 4.3,
        feedback: {
          correct: { en: 'Perfect! 7.5 - 3.2 = 4.3.', vi: 'Hoàn hảo! 7,5 - 3,2 = 4,3.' },
          incorrect: { en: 'Line up decimals and subtract: 7.5 - 3.2 = 4.3.', vi: 'Xếp thẳng thập phân và trừ: 7,5 - 3,2 = 4,3.' }
        }
      },
      {
        id: 'g5-m2-l3-e4',
        type: 'number-input',
        question: {
          en: 'Subtract: 9.4 - 5.8 = ___',
          vi: 'Trừ: 9,4 - 5,8 = ___'
        },
        correctAnswer: 3.6,
        feedback: {
          correct: { en: 'Excellent! 9.4 - 5.8 = 3.6.', vi: 'Tuyệt vời! 9,4 - 5,8 = 3,6.' },
          incorrect: { en: 'Line up and subtract: 9.4 - 5.8 = 3.6.', vi: 'Xếp thẳng và trừ: 9,4 - 5,8 = 3,6.' }
        }
      },
      {
        id: 'g5-m2-l3-e5',
        type: 'multiple-choice',
        question: {
          en: 'Multiply: 2.5 × 4 = ?',
          vi: 'Nhân: 2,5 × 4 = ?'
        },
        options: [
          { text: '8.5', isCorrect: false },
          { text: '10', isCorrect: true },
          { text: '10.5', isCorrect: false },
          { text: '9', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Excellent! 2.5 × 4 = 10.0 = 10.', vi: 'Tuyệt vời! 2,5 × 4 = 10,0 = 10.' },
          incorrect: { en: 'Multiply: 25 × 4 = 100, then place decimal: 10.0.', vi: 'Nhân: 25 × 4 = 100, rồi đặt dấu thập phân: 10,0.' }
        }
      },
      {
        id: 'g5-m2-l3-e6',
        type: 'multiple-choice',
        question: {
          en: 'Multiply: 1.5 × 6 = ?',
          vi: 'Nhân: 1,5 × 6 = ?'
        },
        options: [
          { text: '7.5', isCorrect: false },
          { text: '8', isCorrect: false },
          { text: '9', isCorrect: true },
          { text: '9.5', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Perfect! 1.5 × 6 = 9.0 = 9.', vi: 'Hoàn hảo! 1,5 × 6 = 9,0 = 9.' },
          incorrect: { en: 'Multiply: 15 × 6 = 90, place decimal: 9.0.', vi: 'Nhân: 15 × 6 = 90, đặt thập phân: 9,0.' }
        }
      },
      {
        id: 'g5-m2-l3-e7',
        type: 'multiple-choice',
        question: {
          en: 'A book costs $12.50. You buy 3 books. What is the total cost?',
          vi: 'Một quyển sách giá $12,50. Bạn mua 3 quyển. Tổng giá là bao nhiêu?'
        },
        image: '📚💵',
        options: [
          { text: '$36.50', isCorrect: false },
          { text: '$37.50', isCorrect: true },
          { text: '$35.50', isCorrect: false },
          { text: '$38.50', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Excellent! $12.50 × 3 = $37.50.', vi: 'Tuyệt vời! $12,50 × 3 = $37,50.' },
          incorrect: { en: 'Multiply: $12.50 × 3 = $37.50.', vi: 'Nhân: $12,50 × 3 = $37,50.' }
        }
      },
      {
        id: 'g5-m2-l3-e8',
        type: 'true-false',
        question: {
          en: 'When adding decimals, you must line up the decimal points. TRUE or FALSE?',
          vi: 'Khi cộng thập phân, bạn phải xếp thẳng dấu thập phân. ĐÚNG hay SAI?'
        },
        correctAnswer: true,
        feedback: {
          correct: { en: 'Correct! Always line up decimal points when adding or subtracting.', vi: 'Đúng! Luôn xếp thẳng dấu thập phân khi cộng hoặc trừ.' },
          incorrect: { en: 'Yes! Lining up decimals ensures correct place values.', vi: 'Đúng! Xếp thẳng thập phân đảm bảo giá trị hàng đúng.' }
        }
      }
    ]
  }
];
