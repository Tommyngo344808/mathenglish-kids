import { Lesson } from '../../types';

// Grade 5 - Module 3: Advanced Geometry
// Focus: Area, perimeter, volume, and coordinate planes
// Language: Full English (Flyers Level - A2)

export const grade5Module3Lessons: Lesson[] = [
  {
    id: 'g5-m3-l1',
    moduleId: 'g5-m3',
    order: 1,
    title: { en: 'Area and Perimeter', vi: 'Diện tích và Chu vi' },
    type: 'learn',
    duration: 15,
    content: {
      explanation: {
        en: 'Perimeter is the distance around a shape (add all sides). Area is the space inside a shape. Rectangle: Area = length × width, Perimeter = 2 × (length + width).',
        vi: 'Chu vi là khoảng cách xung quanh hình (cộng tất cả các cạnh). Diện tích là không gian bên trong hình.'
      },
      examples: [
        { en: 'Rectangle 5m × 3m: Area = 5 × 3 = 15 m², Perimeter = 2(5+3) = 16 m', vi: 'Hình chữ nhật 5m × 3m: Diện tích = 15 m², Chu vi = 16 m' },
        { en: 'Square 4cm sides: Area = 4 × 4 = 16 cm², Perimeter = 4 × 4 = 16 cm', vi: 'Hình vuông cạnh 4cm: Diện tích = 16 cm², Chu vi = 16 cm' },
        { en: 'Triangle: Area = (base × height) ÷ 2', vi: 'Tam giác: Diện tích = (đáy × chiều cao) ÷ 2' }
      ],
      vocabulary: [
        { en: 'area', vi: 'diện tích', pronunciation: 'AIR-ee-uh' },
        { en: 'perimeter', vi: 'chu vi', pronunciation: 'per-IM-i-ter' },
        { en: 'square units', vi: 'đơn vị vuông', pronunciation: 'SKWAIR YOO-nits' },
        { en: 'length', vi: 'chiều dài', pronunciation: 'LENGTH' },
        { en: 'width', vi: 'chiều rộng', pronunciation: 'WIDTH' }
      ]
    },
    exercises: [
      {
        id: 'g5-m3-l1-e1',
        type: 'number-input',
        question: {
          en: 'A rectangle is 8 cm long and 5 cm wide. What is its area? ___ cm²',
          vi: 'Hình chữ nhật dài 8 cm và rộng 5 cm. Diện tích là bao nhiêu? ___ cm²'
        },
        image: '▭',
        correctAnswer: 40,
        unit: 'cm²',
        feedback: {
          correct: { en: 'Correct! Area = 8 × 5 = 40 cm².', vi: 'Đúng! Diện tích = 8 × 5 = 40 cm².' },
          incorrect: { en: 'Multiply length × width: 8 × 5 = 40 cm².', vi: 'Nhân chiều dài × chiều rộng: 8 × 5 = 40 cm².' }
        }
      },
      {
        id: 'g5-m3-l1-e2',
        type: 'number-input',
        question: {
          en: 'A rectangle is 8 cm long and 5 cm wide. What is its perimeter? ___ cm',
          vi: 'Hình chữ nhật dài 8 cm và rộng 5 cm. Chu vi là bao nhiêu? ___ cm'
        },
        correctAnswer: 26,
        unit: 'cm',
        feedback: {
          correct: { en: 'Perfect! Perimeter = 2(8+5) = 2(13) = 26 cm.', vi: 'Hoàn hảo! Chu vi = 2(8+5) = 2(13) = 26 cm.' },
          incorrect: { en: 'Add all sides: 8+5+8+5 = 26 cm, or use 2(length+width).', vi: 'Cộng tất cả các cạnh: 8+5+8+5 = 26 cm.' }
        }
      },
      {
        id: 'g5-m3-l1-e3',
        type: 'number-input',
        question: {
          en: 'A rectangle is 12 m long and 7 m wide. What is its area? ___ m²',
          vi: 'Hình chữ nhật dài 12 m và rộng 7 m. Diện tích là bao nhiêu? ___ m²'
        },
        image: '▭',
        correctAnswer: 84,
        unit: 'm²',
        feedback: {
          correct: { en: 'Excellent! Area = 12 × 7 = 84 m².', vi: 'Tuyệt vời! Diện tích = 12 × 7 = 84 m².' },
          incorrect: { en: 'Multiply: 12 × 7 = 84 m².', vi: 'Nhân: 12 × 7 = 84 m².' }
        }
      },
      {
        id: 'g5-m3-l1-e4',
        type: 'number-input',
        question: {
          en: 'A rectangle is 12 m long and 7 m wide. What is its perimeter? ___ m',
          vi: 'Hình chữ nhật dài 12 m và rộng 7 m. Chu vi là bao nhiêu? ___ m'
        },
        correctAnswer: 38,
        unit: 'm',
        feedback: {
          correct: { en: 'Perfect! Perimeter = 2(12+7) = 2(19) = 38 m.', vi: 'Hoàn hảo! Chu vi = 2(12+7) = 2(19) = 38 m.' },
          incorrect: { en: 'Use formula: 2(length + width) = 2(12+7) = 38 m.', vi: 'Dùng công thức: 2(dài + rộng) = 2(12+7) = 38 m.' }
        }
      },
      {
        id: 'g5-m3-l1-e5',
        type: 'multiple-choice',
        question: {
          en: 'A square has sides of 6 meters. What is its area?',
          vi: 'Hình vuông có cạnh 6 mét. Diện tích là bao nhiêu?'
        },
        image: '□',
        options: [
          { text: '24 m²', isCorrect: false },
          { text: '36 m²', isCorrect: true },
          { text: '12 m²', isCorrect: false },
          { text: '30 m²', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Excellent! Square area = side × side = 6 × 6 = 36 m².', vi: 'Tuyệt vời! Diện tích hình vuông = cạnh × cạnh = 6 × 6 = 36 m².' },
          incorrect: { en: 'For a square, multiply side by itself: 6 × 6 = 36 m².', vi: 'Với hình vuông, nhân cạnh với chính nó: 6 × 6 = 36 m².' }
        }
      },
      {
        id: 'g5-m3-l1-e6',
        type: 'number-input',
        question: {
          en: 'A square has sides of 9 cm. What is its perimeter? ___ cm',
          vi: 'Hình vuông có cạnh 9 cm. Chu vi là bao nhiêu? ___ cm'
        },
        image: '□',
        correctAnswer: 36,
        unit: 'cm',
        feedback: {
          correct: { en: 'Perfect! Perimeter = 4 × side = 4 × 9 = 36 cm.', vi: 'Hoàn hảo! Chu vi = 4 × cạnh = 4 × 9 = 36 cm.' },
          incorrect: { en: 'Add all 4 sides: 9+9+9+9 = 36 cm, or 4 × 9.', vi: 'Cộng 4 cạnh: 9+9+9+9 = 36 cm, hoặc 4 × 9.' }
        }
      },
      {
        id: 'g5-m3-l1-e7',
        type: 'true-false',
        question: {
          en: 'Perimeter is measured in square units (like cm²). TRUE or FALSE?',
          vi: 'Chu vi được đo bằng đơn vị vuông (như cm²). ĐÚNG hay SAI?'
        },
        correctAnswer: false,
        feedback: {
          correct: { en: 'Correct! Perimeter uses linear units (cm, m). Area uses square units (cm², m²).', vi: 'Đúng! Chu vi dùng đơn vị dài (cm, m). Diện tích dùng đơn vị vuông (cm², m²).' },
          incorrect: { en: 'No! Perimeter is distance (cm, m). Area is space (cm², m²).', vi: 'Không! Chu vi là khoảng cách (cm, m). Diện tích là không gian (cm², m²).' }
        }
      },
      {
        id: 'g5-m3-l1-e8',
        type: 'multiple-choice',
        question: {
          en: 'A garden is 15 m long and 10 m wide. How much fencing is needed to go around it?',
          vi: 'Vườn dài 15 m và rộng 10 m. Cần bao nhiêu hàng rào để bao quanh?'
        },
        image: '🌳',
        options: [
          { text: '25 m', isCorrect: false },
          { text: '40 m', isCorrect: false },
          { text: '50 m', isCorrect: true },
          { text: '150 m', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Excellent! Perimeter = 2(15+10) = 2(25) = 50 m of fencing.', vi: 'Tuyệt vời! Chu vi = 2(15+10) = 2(25) = 50 m hàng rào.' },
          incorrect: { en: 'Find perimeter: 2(length + width) = 2(15+10) = 50 m.', vi: 'Tìm chu vi: 2(dài + rộng) = 2(15+10) = 50 m.' }
        }
      }
    ]
  },
  {
    id: 'g5-m3-l2',
    moduleId: 'g5-m3',
    order: 2,
    title: { en: 'Volume of Rectangular Prisms', vi: 'Thể tích hình hộp chữ nhật' },
    type: 'learn',
    duration: 15,
    content: {
      explanation: {
        en: 'Volume is the amount of space inside a 3D shape. For rectangular prisms (boxes): Volume = length × width × height. Volume is measured in cubic units (cm³, m³).',
        vi: 'Thể tích là lượng không gian bên trong hình 3D. Với hình hộp chữ nhật: Thể tích = dài × rộng × cao.'
      },
      examples: [
        { en: 'Box: 5cm × 3cm × 2cm = 30 cm³', vi: 'Hộp: 5cm × 3cm × 2cm = 30 cm³' },
        { en: 'Cube with 4cm sides: 4 × 4 × 4 = 64 cm³', vi: 'Hình lập phương cạnh 4cm: 4 × 4 × 4 = 64 cm³' },
        { en: 'Think of it as layers: base area × height', vi: 'Nghĩ về nó như các lớp: diện tích đáy × chiều cao' }
      ],
      vocabulary: [
        { en: 'volume', vi: 'thể tích', pronunciation: 'VOL-yoom' },
        { en: 'cubic units', vi: 'đơn vị khối', pronunciation: 'KYOO-bik YOO-nits' },
        { en: 'rectangular prism', vi: 'hình hộp chữ nhật', pronunciation: 'rek-TANG-gyoo-lar PRIZM' },
        { en: 'height', vi: 'chiều cao', pronunciation: 'HITE' }
      ]
    },
    exercises: [
      {
        id: 'g5-m3-l2-e1',
        type: 'number-input',
        question: {
          en: 'A box is 6 cm long, 4 cm wide, and 3 cm tall. What is its volume? ___ cm³',
          vi: 'Một hộp dài 6 cm, rộng 4 cm và cao 3 cm. Thể tích là bao nhiêu? ___ cm³'
        },
        image: '📦',
        correctAnswer: 72,
        unit: 'cm³',
        feedback: {
          correct: { en: 'Correct! Volume = 6 × 4 × 3 = 72 cm³.', vi: 'Đúng! Thể tích = 6 × 4 × 3 = 72 cm³.' },
          incorrect: { en: 'Multiply all three dimensions: 6 × 4 × 3 = 72 cm³.', vi: 'Nhân cả ba kích thước: 6 × 4 × 3 = 72 cm³.' }
        }
      },
      {
        id: 'g5-m3-l2-e2',
        type: 'number-input',
        question: {
          en: 'A box is 8 cm long, 5 cm wide, and 4 cm tall. What is its volume? ___ cm³',
          vi: 'Một hộp dài 8 cm, rộng 5 cm và cao 4 cm. Thể tích là bao nhiêu? ___ cm³'
        },
        image: '📦',
        correctAnswer: 160,
        unit: 'cm³',
        feedback: {
          correct: { en: 'Perfect! Volume = 8 × 5 × 4 = 160 cm³.', vi: 'Hoàn hảo! Thể tích = 8 × 5 × 4 = 160 cm³.' },
          incorrect: { en: 'Multiply: 8 × 5 × 4 = 160 cm³.', vi: 'Nhân: 8 × 5 × 4 = 160 cm³.' }
        }
      },
      {
        id: 'g5-m3-l2-e3',
        type: 'multiple-choice',
        question: {
          en: 'A cube has sides of 5 cm. What is its volume?',
          vi: 'Hình lập phương có cạnh 5 cm. Thể tích là bao nhiêu?'
        },
        image: '🎲',
        options: [
          { text: '25 cm³', isCorrect: false },
          { text: '75 cm³', isCorrect: false },
          { text: '125 cm³', isCorrect: true },
          { text: '100 cm³', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Excellent! Cube volume = side³ = 5 × 5 × 5 = 125 cm³.', vi: 'Tuyệt vời! Thể tích hình lập phương = cạnh³ = 5 × 5 × 5 = 125 cm³.' },
          incorrect: { en: 'For a cube, multiply the side by itself three times: 5 × 5 × 5.', vi: 'Với hình lập phương, nhân cạnh với chính nó ba lần: 5 × 5 × 5.' }
        }
      },
      {
        id: 'g5-m3-l2-e4',
        type: 'multiple-choice',
        question: {
          en: 'A cube has sides of 3 cm. What is its volume?',
          vi: 'Hình lập phương có cạnh 3 cm. Thể tích là bao nhiêu?'
        },
        image: '🎲',
        options: [
          { text: '9 cm³', isCorrect: false },
          { text: '18 cm³', isCorrect: false },
          { text: '27 cm³', isCorrect: true },
          { text: '12 cm³', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Perfect! 3 × 3 × 3 = 27 cm³.', vi: 'Hoàn hảo! 3 × 3 × 3 = 27 cm³.' },
          incorrect: { en: 'Cube volume = side³ = 3 × 3 × 3 = 27 cm³.', vi: 'Thể tích hình lập phương = cạnh³ = 3 × 3 × 3 = 27 cm³.' }
        }
      },
      {
        id: 'g5-m3-l2-e5',
        type: 'number-input',
        question: {
          en: 'A swimming pool is 10 m long, 5 m wide, and 2 m deep. What is its volume? ___ m³',
          vi: 'Bể bơi dài 10 m, rộng 5 m và sâu 2 m. Thể tích là bao nhiêu? ___ m³'
        },
        image: '🏊',
        correctAnswer: 100,
        unit: 'm³',
        feedback: {
          correct: { en: 'Perfect! Volume = 10 × 5 × 2 = 100 m³.', vi: 'Hoàn hảo! Thể tích = 10 × 5 × 2 = 100 m³.' },
          incorrect: { en: 'Multiply: length × width × depth = 10 × 5 × 2 = 100 m³.', vi: 'Nhân: dài × rộng × sâu = 10 × 5 × 2 = 100 m³.' }
        }
      },
      {
        id: 'g5-m3-l2-e6',
        type: 'number-input',
        question: {
          en: 'A storage container is 12 m long, 8 m wide, and 3 m tall. What is its volume? ___ m³',
          vi: 'Thùng chứa dài 12 m, rộng 8 m và cao 3 m. Thể tích là bao nhiêu? ___ m³'
        },
        image: '📦',
        correctAnswer: 288,
        unit: 'm³',
        feedback: {
          correct: { en: 'Excellent! Volume = 12 × 8 × 3 = 288 m³.', vi: 'Tuyệt vời! Thể tích = 12 × 8 × 3 = 288 m³.' },
          incorrect: { en: 'Multiply all dimensions: 12 × 8 × 3 = 288 m³.', vi: 'Nhân tất cả kích thước: 12 × 8 × 3 = 288 m³.' }
        }
      },
      {
        id: 'g5-m3-l2-e7',
        type: 'true-false',
        question: {
          en: 'Volume is measured in cubic units like cm³ or m³. TRUE or FALSE?',
          vi: 'Thể tích được đo bằng đơn vị khối như cm³ hoặc m³. ĐÚNG hay SAI?'
        },
        correctAnswer: true,
        feedback: {
          correct: { en: 'Correct! Volume is 3D, so we use cubic units (³).', vi: 'Đúng! Thể tích là 3D, nên chúng ta dùng đơn vị khối (³).' },
          incorrect: { en: 'Yes! Volume measures 3D space, so we use cubic units.', vi: 'Đúng! Thể tích đo không gian 3D, nên chúng ta dùng đơn vị khối.' }
        }
      },
      {
        id: 'g5-m3-l2-e8',
        type: 'true-false',
        question: {
          en: 'To find the volume of a rectangular prism, multiply length × width × height. TRUE or FALSE?',
          vi: 'Để tìm thể tích hình hộp chữ nhật, nhân dài × rộng × cao. ĐÚNG hay SAI?'
        },
        correctAnswer: true,
        feedback: {
          correct: { en: 'Correct! That\'s the formula for volume of a rectangular prism.', vi: 'Đúng! Đó là công thức thể tích hình hộp chữ nhật.' },
          incorrect: { en: 'Yes! Volume = length × width × height.', vi: 'Đúng! Thể tích = dài × rộng × cao.' }
        }
      }
    ]
  },
  {
    id: 'g5-m3-l3',
    moduleId: 'g5-m3',
    order: 3,
    title: { en: 'Coordinate Planes', vi: 'Mặt phẳng tọa độ' },
    type: 'learn',
    duration: 15,
    content: {
      explanation: {
        en: 'A coordinate plane has two number lines: x-axis (horizontal) and y-axis (vertical). Points are written as (x, y). Example: (3, 5) means 3 right, 5 up from the origin (0, 0).',
        vi: 'Mặt phẳng tọa độ có hai trục số: trục x (ngang) và trục y (dọc). Điểm được viết là (x, y).'
      },
      examples: [
        { en: 'Point (4, 2): move 4 right, 2 up', vi: 'Điểm (4, 2): di chuyển 4 sang phải, 2 lên trên' },
        { en: 'Point (0, 5): on the y-axis, 5 up', vi: 'Điểm (0, 5): trên trục y, 5 lên trên' },
        { en: 'Origin (0, 0): where axes meet', vi: 'Gốc tọa độ (0, 0): nơi các trục gặp nhau' }
      ],
      vocabulary: [
        { en: 'coordinate plane', vi: 'mặt phẳng tọa độ', pronunciation: 'koh-OR-din-it PLAYN' },
        { en: 'x-axis', vi: 'trục x', pronunciation: 'EKS AK-sis' },
        { en: 'y-axis', vi: 'trục y', pronunciation: 'WY AK-sis' },
        { en: 'origin', vi: 'gốc tọa độ', pronunciation: 'OR-i-jin' },
        { en: 'ordered pair', vi: 'cặp có thứ tự', pronunciation: 'OR-derd PAIR' }
      ]
    },
    exercises: [
      {
        id: 'g5-m3-l3-e1',
        type: 'multiple-choice',
        question: {
          en: 'Point (5, 3) means:',
          vi: 'Điểm (5, 3) có nghĩa là:'
        },
        options: [
          { text: '5 up, 3 right', isCorrect: false },
          { text: '5 right, 3 up', isCorrect: true },
          { text: '3 right, 5 up', isCorrect: false },
          { text: '3 up, 5 right', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Correct! (x, y) means x right, y up. So (5, 3) is 5 right, 3 up.', vi: 'Đúng! (x, y) nghĩa là x sang phải, y lên trên. Vậy (5, 3) là 5 phải, 3 lên.' },
          incorrect: { en: 'Remember: (x, y) means x is horizontal (right), y is vertical (up).', vi: 'Nhớ: (x, y) nghĩa là x là ngang (phải), y là dọc (lên).' }
        }
      },
      {
        id: 'g5-m3-l3-e2',
        type: 'multiple-choice',
        question: {
          en: 'Point (2, 7) means:',
          vi: 'Điểm (2, 7) có nghĩa là:'
        },
        options: [
          { text: '2 right, 7 up', isCorrect: true },
          { text: '7 right, 2 up', isCorrect: false },
          { text: '2 up, 7 right', isCorrect: false },
          { text: '7 up, 2 right', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Perfect! (x, y) = (2, 7) means 2 right, 7 up.', vi: 'Hoàn hảo! (x, y) = (2, 7) nghĩa là 2 phải, 7 lên.' },
          incorrect: { en: 'First number is x (horizontal), second is y (vertical).', vi: 'Số đầu là x (ngang), số thứ hai là y (dọc).' }
        }
      },
      {
        id: 'g5-m3-l3-e3',
        type: 'multiple-choice',
        question: {
          en: 'What is the origin on a coordinate plane?',
          vi: 'Gốc tọa độ trên mặt phẳng tọa độ là gì?'
        },
        options: [
          { text: '(1, 1)', isCorrect: false },
          { text: '(0, 0)', isCorrect: true },
          { text: '(10, 10)', isCorrect: false },
          { text: '(5, 5)', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Excellent! The origin is (0, 0), where the axes meet.', vi: 'Tuyệt vời! Gốc tọa độ là (0, 0), nơi các trục gặp nhau.' },
          incorrect: { en: 'The origin is where both x and y equal zero: (0, 0).', vi: 'Gốc tọa độ là nơi cả x và y đều bằng không: (0, 0).' }
        }
      },
      {
        id: 'g5-m3-l3-e4',
        type: 'matching',
        question: {
          en: 'Match each point with its location:',
          vi: 'Ghép mỗi điểm với vị trí của nó:'
        },
        pairs: [
          { left: '(3, 0)', right: 'On the x-axis', leftVi: '(3, 0)', rightVi: 'Trên trục x' },
          { left: '(0, 4)', right: 'On the y-axis', leftVi: '(0, 4)', rightVi: 'Trên trục y' },
          { left: '(0, 0)', right: 'At the origin', leftVi: '(0, 0)', rightVi: 'Tại gốc tọa độ' },
          { left: '(2, 5)', right: 'In the plane', leftVi: '(2, 5)', rightVi: 'Trong mặt phẳng' }
        ],
        feedback: {
          correct: { en: 'Perfect! You understand coordinate locations.', vi: 'Hoàn hảo! Bạn hiểu vị trí tọa độ.' },
          incorrect: { en: 'When x=0, point is on y-axis. When y=0, point is on x-axis.', vi: 'Khi x=0, điểm ở trên trục y. Khi y=0, điểm ở trên trục x.' }
        }
      },
      {
        id: 'g5-m3-l3-e5',
        type: 'true-false',
        question: {
          en: 'In the ordered pair (x, y), the x-coordinate comes first. TRUE or FALSE?',
          vi: 'Trong cặp có thứ tự (x, y), tọa độ x đứng trước. ĐÚNG hay SAI?'
        },
        correctAnswer: true,
        feedback: {
          correct: { en: 'Correct! Always write x first, then y: (x, y).', vi: 'Đúng! Luôn viết x trước, rồi y: (x, y).' },
          incorrect: { en: 'Yes! The format is always (x, y) - x comes first.', vi: 'Đúng! Định dạng luôn là (x, y) - x đứng trước.' }
        }
      },
      {
        id: 'g5-m3-l3-e6',
        type: 'true-false',
        question: {
          en: 'The x-axis is horizontal (left-right). TRUE or FALSE?',
          vi: 'Trục x là ngang (trái-phải). ĐÚNG hay SAI?'
        },
        correctAnswer: true,
        feedback: {
          correct: { en: 'Correct! X-axis is horizontal, y-axis is vertical.', vi: 'Đúng! Trục x là ngang, trục y là dọc.' },
          incorrect: { en: 'Yes! X goes left-right (horizontal), Y goes up-down (vertical).', vi: 'Đúng! X đi trái-phải (ngang), Y đi lên-xuống (dọc).' }
        }
      },
      {
        id: 'g5-m3-l3-e7',
        type: 'true-false',
        question: {
          en: 'The y-axis is vertical (up-down). TRUE or FALSE?',
          vi: 'Trục y là dọc (lên-xuống). ĐÚNG hay SAI?'
        },
        correctAnswer: true,
        feedback: {
          correct: { en: 'Correct! Y-axis is vertical, x-axis is horizontal.', vi: 'Đúng! Trục y là dọc, trục x là ngang.' },
          incorrect: { en: 'Yes! Y goes up-down (vertical), X goes left-right (horizontal).', vi: 'Đúng! Y đi lên-xuống (dọc), X đi trái-phải (ngang).' }
        }
      },
      {
        id: 'g5-m3-l3-e8',
        type: 'multiple-choice',
        question: {
          en: 'Which point is on the x-axis?',
          vi: 'Điểm nào nằm trên trục x?'
        },
        options: [
          { text: '(0, 5)', isCorrect: false },
          { text: '(4, 0)', isCorrect: true },
          { text: '(3, 2)', isCorrect: false },
          { text: '(0, 0)', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Excellent! (4, 0) is on the x-axis because y = 0.', vi: 'Tuyệt vời! (4, 0) nằm trên trục x vì y = 0.' },
          incorrect: { en: 'Points on x-axis have y = 0, like (4, 0).', vi: 'Điểm trên trục x có y = 0, như (4, 0).' }
        }
      }
    ]
  }
];
