import { Lesson } from '../../types';

// Grade 4 - Module 4: Geometry
// Focus: Angles, lines, and geometric properties
// Language: Primarily English (Grade 4 level)

export const grade4Module4Lessons: Lesson[] = [
  {
    id: 'g4-m4-l1',
    moduleId: 'g4-m4',
    order: 1,
    title: { en: 'Angles', vi: 'Góc' },
    type: 'learn',
    duration: 15,
    content: {
      explanation: {
        en: 'An angle is formed when two lines meet at a point. We measure angles in degrees (°). Right angle = 90°, Acute angle < 90°, Obtuse angle > 90°.',
        vi: 'Góc được tạo thành khi hai đường thẳng gặp nhau tại một điểm. Chúng ta đo góc bằng độ (°).'
      },
      examples: [
        { en: 'Right angle = 90° (like a corner of a square) 📐', vi: 'Góc vuông = 90° (như góc của hình vuông)' },
        { en: 'Acute angle < 90° (sharp angle) ◄', vi: 'Góc nhọn < 90° (góc nhỏ)' },
        { en: 'Obtuse angle > 90° (wide angle) ◄', vi: 'Góc tù > 90° (góc rộng)' }
      ],
      vocabulary: [
        { en: 'angle', vi: 'góc', pronunciation: 'ANG-gul' },
        { en: 'right angle', vi: 'góc vuông', pronunciation: 'RITE ANG-gul' },
        { en: 'acute angle', vi: 'góc nhọn', pronunciation: 'uh-KYOOT ANG-gul' },
        { en: 'obtuse angle', vi: 'góc tù', pronunciation: 'ob-TOOSS ANG-gul' },
        { en: 'degree', vi: 'độ', pronunciation: 'dee-GREE' }
      ]
    },
    exercises: [
      {
        id: 'g4-m4-l1-e1',
        type: 'multiple-choice',
        question: {
          en: 'What type of angle is 90 degrees?',
          vi: 'Góc 90 độ là loại góc gì?'
        },
        image: '📐',
        options: [
          { text: 'Acute angle', isCorrect: false },
          { text: 'Right angle', isCorrect: true },
          { text: 'Obtuse angle', isCorrect: false },
          { text: 'Straight angle', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Correct! A 90° angle is a right angle.', vi: 'Đúng! Góc 90° là góc vuông.' },
          incorrect: { en: '90° is a right angle, like the corner of a book.', vi: '90° là góc vuông, như góc của một quyển sách.' }
        }
      },
      {
        id: 'g4-m4-l1-e2',
        type: 'multiple-choice',
        question: {
          en: 'An angle measuring 45° is:',
          vi: 'Góc đo 45° là:'
        },
        options: [
          { text: 'Acute (less than 90°)', isCorrect: true },
          { text: 'Right (exactly 90°)', isCorrect: false },
          { text: 'Obtuse (more than 90°)', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Excellent! 45° < 90°, so it\'s an acute angle.', vi: 'Tuyệt vời! 45° < 90°, nên đó là góc nhọn.' },
          incorrect: { en: '45° is less than 90°, so it\'s acute (sharp).', vi: '45° nhỏ hơn 90°, nên đó là góc nhọn.' }
        }
      },
      {
        id: 'g4-m4-l1-e3',
        type: 'multiple-choice',
        question: {
          en: 'An angle measuring 135° is:',
          vi: 'Góc đo 135° là:'
        },
        options: [
          { text: 'Acute angle', isCorrect: false },
          { text: 'Right angle', isCorrect: false },
          { text: 'Obtuse angle', isCorrect: true },
          { text: 'Straight angle', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Perfect! 135° > 90°, so it\'s an obtuse angle.', vi: 'Hoàn hảo! 135° > 90°, nên đó là góc tù.' },
          incorrect: { en: '135° is more than 90° but less than 180°, so it\'s obtuse.', vi: '135° lớn hơn 90° nhưng nhỏ hơn 180°, nên đó là góc tù.' }
        }
      },
      {
        id: 'g4-m4-l1-e4',
        type: 'matching',
        question: {
          en: 'Match each angle type with its measure:',
          vi: 'Ghép mỗi loại góc với số đo:'
        },
        pairs: [
          { left: 'Acute angle', right: '45°', leftVi: 'Góc nhọn', rightVi: '45°' },
          { left: 'Right angle', right: '90°', leftVi: 'Góc vuông', rightVi: '90°' },
          { left: 'Obtuse angle', right: '120°', leftVi: 'Góc tù', rightVi: '120°' },
          { left: 'Straight angle', right: '180°', leftVi: 'Góc bẹt', rightVi: '180°' }
        ],
        feedback: {
          correct: { en: 'Perfect! You understand angle types.', vi: 'Hoàn hảo! Bạn hiểu các loại góc.' },
          incorrect: { en: 'Remember: acute < 90°, right = 90°, obtuse > 90°.', vi: 'Nhớ: nhọn < 90°, vuông = 90°, tù > 90°.' }
        }
      },
      {
        id: 'g4-m4-l1-e5',
        type: 'true-false',
        question: {
          en: 'An obtuse angle is greater than 90 degrees. TRUE or FALSE?',
          vi: 'Góc tù lớn hơn 90 độ. ĐÚNG hay SAI?'
        },
        correctAnswer: true,
        feedback: {
          correct: { en: 'Correct! Obtuse angles are between 90° and 180°.', vi: 'Đúng! Góc tù nằm giữa 90° và 180°.' },
          incorrect: { en: 'Obtuse means "wide" - it\'s bigger than 90°.', vi: 'Tù nghĩa là "rộng" - nó lớn hơn 90°.' }
        }
      },
      {
        id: 'g4-m4-l1-e6',
        type: 'true-false',
        question: {
          en: 'A straight angle measures 180 degrees. TRUE or FALSE?',
          vi: 'Góc bẹt đo 180 độ. ĐÚNG hay SAI?'
        },
        correctAnswer: true,
        feedback: {
          correct: { en: 'Correct! A straight angle is a straight line = 180°.', vi: 'Đúng! Góc bẹt là đường thẳng = 180°.' },
          incorrect: { en: 'Yes! A straight angle forms a straight line, which is 180°.', vi: 'Đúng! Góc bẹt tạo thành đường thẳng, là 180°.' }
        }
      },
      {
        id: 'g4-m4-l1-e7',
        type: 'multiple-choice',
        question: {
          en: 'Which angle is the smallest?',
          vi: 'Góc nào nhỏ nhất?'
        },
        options: [
          { text: '30° (acute)', isCorrect: true },
          { text: '90° (right)', isCorrect: false },
          { text: '150° (obtuse)', isCorrect: false },
          { text: '180° (straight)', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Excellent! 30° is the smallest angle.', vi: 'Tuyệt vời! 30° là góc nhỏ nhất.' },
          incorrect: { en: 'Compare the numbers: 30° < 90° < 150° < 180°.', vi: 'So sánh các số: 30° < 90° < 150° < 180°.' }
        }
      },
      {
        id: 'g4-m4-l1-e8',
        type: 'drag-drop',
        question: {
          en: 'Sort these angles from smallest to largest:',
          vi: 'Sắp xếp các góc từ nhỏ đến lớn:'
        },
        items: [
          { id: '1', text: '60° (acute)', textVi: '60° (nhọn)' },
          { id: '2', text: '90° (right)', textVi: '90° (vuông)' },
          { id: '3', text: '120° (obtuse)', textVi: '120° (tù)' },
          { id: '4', text: '180° (straight)', textVi: '180° (bẹt)' }
        ],
        correctOrder: ['1', '2', '3', '4'],
        feedback: {
          correct: { en: 'Perfect! You can order angles by size.', vi: 'Hoàn hảo! Bạn có thể sắp xếp góc theo kích thước.' },
          incorrect: { en: 'Order by degrees: 60° < 90° < 120° < 180°.', vi: 'Sắp xếp theo độ: 60° < 90° < 120° < 180°.' }
        }
      }
    ]
  },
  {
    id: 'g4-m4-l2',
    moduleId: 'g4-m4',
    order: 2,
    title: { en: 'Lines and Shapes', vi: 'Đường thẳng và Hình' },
    type: 'learn',
    duration: 15,
    content: {
      explanation: {
        en: 'Lines can be parallel (never meet), perpendicular (meet at 90°), or intersecting (cross each other). Shapes have properties based on their sides and angles.',
        vi: 'Đường thẳng có thể song song (không bao giờ gặp nhau), vuông góc (gặp nhau ở 90°), hoặc cắt nhau.'
      },
      examples: [
        { en: 'Parallel lines: = (like railroad tracks)', vi: 'Đường song song: = (như đường ray xe lửa)' },
        { en: 'Perpendicular lines: ⊥ (meet at right angle)', vi: 'Đường vuông góc: ⊥ (gặp nhau ở góc vuông)' },
        { en: 'Square has 4 equal sides and 4 right angles', vi: 'Hình vuông có 4 cạnh bằng nhau và 4 góc vuông' }
      ],
      vocabulary: [
        { en: 'parallel', vi: 'song song', pronunciation: 'PAR-uh-lel' },
        { en: 'perpendicular', vi: 'vuông góc', pronunciation: 'per-pen-DIK-yoo-lar' },
        { en: 'intersecting', vi: 'cắt nhau', pronunciation: 'in-ter-SEK-ting' }
      ]
    },
    exercises: [
      {
        id: 'g4-m4-l2-e1',
        type: 'multiple-choice',
        question: {
          en: 'What are parallel lines?',
          vi: 'Đường song song là gì?'
        },
        image: '═',
        options: [
          { text: 'Lines that never meet', isCorrect: true },
          { text: 'Lines that meet at 90°', isCorrect: false },
          { text: 'Lines that cross', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Correct! Parallel lines never meet, no matter how far they extend.', vi: 'Đúng! Đường song song không bao giờ gặp nhau, dù kéo dài bao xa.' },
          incorrect: { en: 'Parallel means they stay the same distance apart forever.', vi: 'Song song nghĩa là chúng luôn cách nhau một khoảng không đổi.' }
        }
      },
      {
        id: 'g4-m4-l2-e2',
        type: 'multiple-choice',
        question: {
          en: 'Perpendicular lines meet at what angle?',
          vi: 'Đường vuông góc gặp nhau ở góc bao nhiêu độ?'
        },
        image: '⊥',
        options: [
          { text: '45°', isCorrect: false },
          { text: '90°', isCorrect: true },
          { text: '180°', isCorrect: false },
          { text: '0°', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Excellent! Perpendicular lines form a 90° right angle.', vi: 'Tuyệt vời! Đường vuông góc tạo góc vuông 90°.' },
          incorrect: { en: 'Perpendicular means they meet at a right angle (90°).', vi: 'Vuông góc nghĩa là gặp nhau ở góc vuông (90°).' }
        }
      },
      {
        id: 'g4-m4-l2-e3',
        type: 'true-false',
        question: {
          en: 'Intersecting lines cross each other. TRUE or FALSE?',
          vi: 'Đường cắt nhau giao nhau. ĐÚNG hay SAI?'
        },
        correctAnswer: true,
        image: '✕',
        feedback: {
          correct: { en: 'Correct! Intersecting lines cross at a point.', vi: 'Đúng! Đường cắt nhau giao tại một điểm.' },
          incorrect: { en: 'Yes! Intersecting means crossing each other.', vi: 'Đúng! Cắt nhau nghĩa là giao nhau.' }
        }
      },
      {
        id: 'g4-m4-l2-e4',
        type: 'matching',
        question: {
          en: 'Match shapes with their properties:',
          vi: 'Ghép hình với tính chất:'
        },
        pairs: [
          { left: '□ Square', right: '4 equal sides, 4 right angles', leftVi: '□ Hình vuông', rightVi: '4 cạnh bằng nhau, 4 góc vuông' },
          { left: '▭ Rectangle', right: '4 right angles, opposite sides equal', leftVi: '▭ Hình chữ nhật', rightVi: '4 góc vuông, cạnh đối bằng nhau' },
          { left: '△ Triangle', right: '3 sides, 3 angles', leftVi: '△ Tam giác', rightVi: '3 cạnh, 3 góc' },
          { left: '○ Circle', right: 'No sides, no angles', leftVi: '○ Hình tròn', rightVi: 'Không có cạnh, không có góc' }
        ],
        feedback: {
          correct: { en: 'Perfect! You know shape properties.', vi: 'Hoàn hảo! Bạn biết tính chất hình.' },
          incorrect: { en: 'Think about how many sides and angles each shape has.', vi: 'Nghĩ xem mỗi hình có bao nhiêu cạnh và góc.' }
        }
      },
      {
        id: 'g4-m4-l2-e5',
        type: 'true-false',
        question: {
          en: 'A rectangle has 4 right angles. TRUE or FALSE?',
          vi: 'Hình chữ nhật có 4 góc vuông. ĐÚNG hay SAI?'
        },
        correctAnswer: true,
        feedback: {
          correct: { en: 'Correct! All rectangles have 4 right angles (90°).', vi: 'Đúng! Tất cả hình chữ nhật đều có 4 góc vuông (90°).' },
          incorrect: { en: 'Yes! Rectangles always have 4 right angles.', vi: 'Đúng! Hình chữ nhật luôn có 4 góc vuông.' }
        }
      },
      {
        id: 'g4-m4-l2-e6',
        type: 'true-false',
        question: {
          en: 'A square is a special type of rectangle. TRUE or FALSE?',
          vi: 'Hình vuông là loại hình chữ nhật đặc biệt. ĐÚNG hay SAI?'
        },
        correctAnswer: true,
        feedback: {
          correct: { en: 'Correct! A square has all properties of a rectangle, plus all sides equal.', vi: 'Đúng! Hình vuông có tất cả tính chất của hình chữ nhật, cộng thêm các cạnh bằng nhau.' },
          incorrect: { en: 'Yes! Squares are rectangles with all sides equal.', vi: 'Đúng! Hình vuông là hình chữ nhật với các cạnh bằng nhau.' }
        }
      },
      {
        id: 'g4-m4-l2-e7',
        type: 'number-input',
        question: {
          en: 'How many sides does a triangle have? ___',
          vi: 'Tam giác có bao nhiêu cạnh? ___'
        },
        image: '△',
        correctAnswer: 3,
        feedback: {
          correct: { en: 'Perfect! A triangle has 3 sides and 3 angles.', vi: 'Hoàn hảo! Tam giác có 3 cạnh và 3 góc.' },
          incorrect: { en: 'Tri- means three. A triangle has 3 sides.', vi: 'Tri- nghĩa là ba. Tam giác có 3 cạnh.' }
        }
      },
      {
        id: 'g4-m4-l2-e8',
        type: 'multiple-choice',
        question: {
          en: 'Which shape has no straight sides?',
          vi: 'Hình nào không có cạnh thẳng?'
        },
        options: [
          { text: 'Square □', isCorrect: false },
          { text: 'Triangle △', isCorrect: false },
          { text: 'Circle ○', isCorrect: true },
          { text: 'Rectangle ▭', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Excellent! A circle is round with no straight sides.', vi: 'Tuyệt vời! Hình tròn là tròn không có cạnh thẳng.' },
          incorrect: { en: 'A circle is curved, not made of straight lines.', vi: 'Hình tròn là cong, không được tạo từ đường thẳng.' }
        }
      }
    ]
  }
];
