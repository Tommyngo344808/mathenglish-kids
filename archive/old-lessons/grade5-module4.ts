import { Lesson } from '../../types';

// Grade 5 - Module 4: Measurement & Conversion
// Focus: Converting units, metric system
// Language: Full English (Flyers Level - A2)

export const grade5Module4Lessons: Lesson[] = [
  {
    id: 'g5-m4-l1',
    moduleId: 'g5-m4',
    order: 1,
    title: { en: 'Converting Length Units', vi: 'Đổi đơn vị chiều dài' },
    type: 'learn',
    duration: 15,
    content: {
      explanation: {
        en: 'Metric length units: 1 km = 1000 m, 1 m = 100 cm, 1 cm = 10 mm. To convert larger to smaller units, multiply. To convert smaller to larger units, divide.',
        vi: 'Đơn vị chiều dài hệ mét: 1 km = 1000 m, 1 m = 100 cm, 1 cm = 10 mm.'
      },
      examples: [
        { en: '3 km = 3 × 1000 = 3000 m', vi: '3 km = 3 × 1000 = 3000 m' },
        { en: '250 cm = 250 ÷ 100 = 2.5 m', vi: '250 cm = 250 ÷ 100 = 2,5 m' },
        { en: '5 m = 5 × 100 = 500 cm', vi: '5 m = 5 × 100 = 500 cm' }
      ],
      vocabulary: [
        { en: 'kilometer', vi: 'kilômét', pronunciation: 'ki-LOM-i-ter' },
        { en: 'meter', vi: 'mét', pronunciation: 'MEE-ter' },
        { en: 'centimeter', vi: 'xentimét', pronunciation: 'SEN-ti-mee-ter' },
        { en: 'millimeter', vi: 'milimét', pronunciation: 'MIL-i-mee-ter' },
        { en: 'convert', vi: 'đổi', pronunciation: 'kon-VERT' }
      ]
    },
    exercises: [
      {
        id: 'g5-m4-l1-e1',
        type: 'number-input',
        question: {
          en: 'Convert 4 kilometers to meters: 4 km = ___ m',
          vi: 'Đổi 4 kilômét sang mét: 4 km = ___ m'
        },
        correctAnswer: 4000,
        unit: 'm',
        feedback: {
          correct: { en: 'Correct! 4 km = 4 × 1000 = 4000 m.', vi: 'Đúng! 4 km = 4 × 1000 = 4000 m.' },
          incorrect: { en: 'Multiply by 1000: 4 × 1000 = 4000 m.', vi: 'Nhân với 1000: 4 × 1000 = 4000 m.' }
        }
      },
      {
        id: 'g5-m4-l1-e2',
        type: 'number-input',
        question: {
          en: 'Convert 7 kilometers to meters: 7 km = ___ m',
          vi: 'Đổi 7 kilômét sang mét: 7 km = ___ m'
        },
        correctAnswer: 7000,
        unit: 'm',
        feedback: {
          correct: { en: 'Perfect! 7 km = 7 × 1000 = 7000 m.', vi: 'Hoàn hảo! 7 km = 7 × 1000 = 7000 m.' },
          incorrect: { en: 'Multiply by 1000: 7 × 1000 = 7000 m.', vi: 'Nhân với 1000: 7 × 1000 = 7000 m.' }
        }
      },
      {
        id: 'g5-m4-l1-e3',
        type: 'number-input',
        question: {
          en: 'Convert 350 centimeters to meters: 350 cm = ___ m',
          vi: 'Đổi 350 xentimét sang mét: 350 cm = ___ m'
        },
        correctAnswer: 3.5,
        unit: 'm',
        feedback: {
          correct: { en: 'Perfect! 350 cm = 350 ÷ 100 = 3.5 m.', vi: 'Hoàn hảo! 350 cm = 350 ÷ 100 = 3,5 m.' },
          incorrect: { en: 'Divide by 100: 350 ÷ 100 = 3.5 m.', vi: 'Chia cho 100: 350 ÷ 100 = 3,5 m.' }
        }
      },
      {
        id: 'g5-m4-l1-e4',
        type: 'number-input',
        question: {
          en: 'Convert 6 meters to centimeters: 6 m = ___ cm',
          vi: 'Đổi 6 mét sang xentimét: 6 m = ___ cm'
        },
        correctAnswer: 600,
        unit: 'cm',
        feedback: {
          correct: { en: 'Excellent! 6 m = 6 × 100 = 600 cm.', vi: 'Tuyệt vời! 6 m = 6 × 100 = 600 cm.' },
          incorrect: { en: 'Multiply by 100: 6 × 100 = 600 cm.', vi: 'Nhân với 100: 6 × 100 = 600 cm.' }
        }
      },
      {
        id: 'g5-m4-l1-e5',
        type: 'multiple-choice',
        question: {
          en: 'Which is longer: 2500 m or 3 km?',
          vi: 'Cái nào dài hơn: 2500 m hay 3 km?'
        },
        options: [
          { text: '2500 m', isCorrect: false },
          { text: '3 km', isCorrect: true },
          { text: 'They are equal', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Excellent! 3 km = 3000 m, which is longer than 2500 m.', vi: 'Tuyệt vời! 3 km = 3000 m, dài hơn 2500 m.' },
          incorrect: { en: 'Convert to same units: 3 km = 3000 m > 2500 m.', vi: 'Đổi về cùng đơn vị: 3 km = 3000 m > 2500 m.' }
        }
      },
      {
        id: 'g5-m4-l1-e6',
        type: 'multiple-choice',
        question: {
          en: 'Which is longer: 450 cm or 4 m?',
          vi: 'Cái nào dài hơn: 450 cm hay 4 m?'
        },
        options: [
          { text: '450 cm', isCorrect: true },
          { text: '4 m', isCorrect: false },
          { text: 'They are equal', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Perfect! 450 cm = 4.5 m, which is longer than 4 m.', vi: 'Hoàn hảo! 450 cm = 4,5 m, dài hơn 4 m.' },
          incorrect: { en: 'Convert: 450 cm = 4.5 m > 4 m.', vi: 'Đổi: 450 cm = 4,5 m > 4 m.' }
        }
      },
      {
        id: 'g5-m4-l1-e7',
        type: 'true-false',
        question: {
          en: 'To convert from meters to centimeters, you multiply by 100. TRUE or FALSE?',
          vi: 'Để đổi từ mét sang xentimét, bạn nhân với 100. ĐÚNG hay SAI?'
        },
        correctAnswer: true,
        feedback: {
          correct: { en: 'Correct! 1 m = 100 cm, so multiply by 100.', vi: 'Đúng! 1 m = 100 cm, nên nhân với 100.' },
          incorrect: { en: 'Yes! Larger to smaller unit = multiply. 1 m = 100 cm.', vi: 'Đúng! Đơn vị lớn sang nhỏ = nhân. 1 m = 100 cm.' }
        }
      },
      {
        id: 'g5-m4-l1-e8',
        type: 'true-false',
        question: {
          en: 'To convert from centimeters to meters, you divide by 100. TRUE or FALSE?',
          vi: 'Để đổi từ xentimét sang mét, bạn chia cho 100. ĐÚNG hay SAI?'
        },
        correctAnswer: true,
        feedback: {
          correct: { en: 'Correct! Smaller to larger unit = divide. 100 cm = 1 m.', vi: 'Đúng! Đơn vị nhỏ sang lớn = chia. 100 cm = 1 m.' },
          incorrect: { en: 'Yes! 100 cm = 1 m, so divide by 100.', vi: 'Đúng! 100 cm = 1 m, nên chia cho 100.' }
        }
      }
    ]
  },
  {
    id: 'g5-m4-l2',
    moduleId: 'g5-m4',
    order: 2,
    title: { en: 'Converting Mass and Volume', vi: 'Đổi đơn vị khối lượng và thể tích' },
    type: 'learn',
    duration: 15,
    content: {
      explanation: {
        en: 'Mass: 1 kg = 1000 g, 1 g = 1000 mg. Volume: 1 L = 1000 mL. Remember: multiply when going from larger to smaller units, divide when going from smaller to larger.',
        vi: 'Khối lượng: 1 kg = 1000 g, 1 g = 1000 mg. Thể tích: 1 L = 1000 mL.'
      },
      examples: [
        { en: '2 kg = 2 × 1000 = 2000 g', vi: '2 kg = 2 × 1000 = 2000 g' },
        { en: '500 mL = 500 ÷ 1000 = 0.5 L', vi: '500 mL = 500 ÷ 1000 = 0,5 L' },
        { en: '3.5 L = 3.5 × 1000 = 3500 mL', vi: '3,5 L = 3,5 × 1000 = 3500 mL' }
      ],
      vocabulary: [
        { en: 'kilogram', vi: 'kilôgam', pronunciation: 'KI-lo-gram' },
        { en: 'gram', vi: 'gam', pronunciation: 'GRAM' },
        { en: 'liter', vi: 'lít', pronunciation: 'LEE-ter' },
        { en: 'milliliter', vi: 'mililít', pronunciation: 'MIL-i-lee-ter' },
        { en: 'mass', vi: 'khối lượng', pronunciation: 'MASS' }
      ]
    },
    exercises: [
      {
        id: 'g5-m4-l2-e1',
        type: 'number-input',
        question: {
          en: 'Convert 3 kilograms to grams: 3 kg = ___ g',
          vi: 'Đổi 3 kilôgam sang gam: 3 kg = ___ g'
        },
        correctAnswer: 3000,
        unit: 'g',
        feedback: {
          correct: { en: 'Correct! 3 kg = 3 × 1000 = 3000 g.', vi: 'Đúng! 3 kg = 3 × 1000 = 3000 g.' },
          incorrect: { en: 'Multiply by 1000: 3 × 1000 = 3000 g.', vi: 'Nhân với 1000: 3 × 1000 = 3000 g.' }
        }
      },
      {
        id: 'g5-m4-l2-e2',
        type: 'number-input',
        question: {
          en: 'Convert 5 kilograms to grams: 5 kg = ___ g',
          vi: 'Đổi 5 kilôgam sang gam: 5 kg = ___ g'
        },
        correctAnswer: 5000,
        unit: 'g',
        feedback: {
          correct: { en: 'Perfect! 5 kg = 5 × 1000 = 5000 g.', vi: 'Hoàn hảo! 5 kg = 5 × 1000 = 5000 g.' },
          incorrect: { en: 'Multiply by 1000: 5 × 1000 = 5000 g.', vi: 'Nhân với 1000: 5 × 1000 = 5000 g.' }
        }
      },
      {
        id: 'g5-m4-l2-e3',
        type: 'number-input',
        question: {
          en: 'Convert 2500 milliliters to liters: 2500 mL = ___ L',
          vi: 'Đổi 2500 mililít sang lít: 2500 mL = ___ L'
        },
        correctAnswer: 2.5,
        unit: 'L',
        feedback: {
          correct: { en: 'Perfect! 2500 mL = 2500 ÷ 1000 = 2.5 L.', vi: 'Hoàn hảo! 2500 mL = 2500 ÷ 1000 = 2,5 L.' },
          incorrect: { en: 'Divide by 1000: 2500 ÷ 1000 = 2.5 L.', vi: 'Chia cho 1000: 2500 ÷ 1000 = 2,5 L.' }
        }
      },
      {
        id: 'g5-m4-l2-e4',
        type: 'number-input',
        question: {
          en: 'Convert 4 liters to milliliters: 4 L = ___ mL',
          vi: 'Đổi 4 lít sang mililít: 4 L = ___ mL'
        },
        correctAnswer: 4000,
        unit: 'mL',
        feedback: {
          correct: { en: 'Excellent! 4 L = 4 × 1000 = 4000 mL.', vi: 'Tuyệt vời! 4 L = 4 × 1000 = 4000 mL.' },
          incorrect: { en: 'Multiply by 1000: 4 × 1000 = 4000 mL.', vi: 'Nhân với 1000: 4 × 1000 = 4000 mL.' }
        }
      },
      {
        id: 'g5-m4-l2-e5',
        type: 'multiple-choice',
        question: {
          en: 'A bottle contains 1.5 liters of water. How many milliliters is that?',
          vi: 'Một chai chứa 1,5 lít nước. Đó là bao nhiêu mililít?'
        },
        image: '🍶',
        options: [
          { text: '150 mL', isCorrect: false },
          { text: '1500 mL', isCorrect: true },
          { text: '15 mL', isCorrect: false },
          { text: '15000 mL', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Excellent! 1.5 L = 1.5 × 1000 = 1500 mL.', vi: 'Tuyệt vời! 1,5 L = 1,5 × 1000 = 1500 mL.' },
          incorrect: { en: 'Multiply by 1000: 1.5 × 1000 = 1500 mL.', vi: 'Nhân với 1000: 1,5 × 1000 = 1500 mL.' }
        }
      },
      {
        id: 'g5-m4-l2-e6',
        type: 'multiple-choice',
        question: {
          en: 'Which is heavier: 3500 g or 4 kg?',
          vi: 'Cái nào nặng hơn: 3500 g hay 4 kg?'
        },
        options: [
          { text: '3500 g', isCorrect: false },
          { text: '4 kg', isCorrect: true },
          { text: 'They are equal', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Perfect! 4 kg = 4000 g, which is heavier than 3500 g.', vi: 'Hoàn hảo! 4 kg = 4000 g, nặng hơn 3500 g.' },
          incorrect: { en: 'Convert: 4 kg = 4000 g > 3500 g.', vi: 'Đổi: 4 kg = 4000 g > 3500 g.' }
        }
      },
      {
        id: 'g5-m4-l2-e7',
        type: 'matching',
        question: {
          en: 'Match the conversions:',
          vi: 'Ghép các phép đổi:'
        },
        pairs: [
          { left: '1 kg', right: '1000 g', leftVi: '1 kg', rightVi: '1000 g' },
          { left: '1 L', right: '1000 mL', leftVi: '1 L', rightVi: '1000 mL' },
          { left: '2 kg', right: '2000 g', leftVi: '2 kg', rightVi: '2000 g' },
          { left: '0.5 L', right: '500 mL', leftVi: '0,5 L', rightVi: '500 mL' }
        ],
        feedback: {
          correct: { en: 'Great! You understand metric conversions.', vi: 'Tuyệt! Bạn hiểu cách đổi đơn vị hệ mét.' },
          incorrect: { en: 'Remember: 1 kg = 1000 g, 1 L = 1000 mL.', vi: 'Nhớ: 1 kg = 1000 g, 1 L = 1000 mL.' }
        }
      },
      {
        id: 'g5-m4-l2-e8',
        type: 'true-false',
        question: {
          en: 'To convert from kilograms to grams, you multiply by 1000. TRUE or FALSE?',
          vi: 'Để đổi từ kilôgam sang gam, bạn nhân với 1000. ĐÚNG hay SAI?'
        },
        correctAnswer: true,
        feedback: {
          correct: { en: 'Correct! 1 kg = 1000 g, so multiply by 1000.', vi: 'Đúng! 1 kg = 1000 g, nên nhân với 1000.' },
          incorrect: { en: 'Yes! Larger to smaller unit = multiply.', vi: 'Đúng! Đơn vị lớn sang nhỏ = nhân.' }
        }
      }
    ]
  }
];
