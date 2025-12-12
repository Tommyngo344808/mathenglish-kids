import { Lesson } from '../../types';

// Grade 4 - Module 5: Data & Graphs
// Focus: Reading and creating graphs, interpreting data
// Language: Primarily English (Grade 4 level)

export const grade4Module5Lessons: Lesson[] = [
  {
    id: 'g4-m5-l1',
    moduleId: 'g4-m5',
    order: 1,
    title: { en: 'Reading Bar Graphs', vi: 'Đọc biểu đồ cột' },
    type: 'learn',
    duration: 15,
    content: {
      explanation: {
        en: 'Bar graphs use bars to show data. The height or length of each bar represents a number. Always read the title, labels, and scale.',
        vi: 'Biểu đồ cột dùng các cột để hiển thị dữ liệu. Chiều cao hoặc chiều dài của mỗi cột biểu thị một số.'
      },
      examples: [
        { en: 'Title: "Favorite Fruits" - tells what the graph is about', vi: 'Tiêu đề: "Trái cây yêu thích" - cho biết biểu đồ về gì' },
        { en: 'Labels: Apples, Bananas, Oranges - show categories', vi: 'Nhãn: Táo, Chuối, Cam - hiển thị các loại' },
        { en: 'Scale: Each line = 2 students', vi: 'Thang đo: Mỗi vạch = 2 học sinh' }
      ],
      vocabulary: [
        { en: 'bar graph', vi: 'biểu đồ cột', pronunciation: 'BAR GRAF' },
        { en: 'data', vi: 'dữ liệu', pronunciation: 'DAY-tuh' },
        { en: 'scale', vi: 'thang đo', pronunciation: 'SKAYL' },
        { en: 'label', vi: 'nhãn', pronunciation: 'LAY-bul' }
      ]
    },
    exercises: [
      {
        id: 'g4-m5-l1-e1',
        type: 'multiple-choice',
        question: {
          en: 'Look at this data: Apples: 10, Bananas: 15, Oranges: 8. Which fruit is most popular?',
          vi: 'Nhìn dữ liệu này: Táo: 10, Chuối: 15, Cam: 8. Trái cây nào phổ biến nhất?'
        },
        image: '🍎🍌🍊',
        options: [
          { text: 'Apples', isCorrect: false },
          { text: 'Bananas', isCorrect: true },
          { text: 'Oranges', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Correct! Bananas have the highest number (15).', vi: 'Đúng! Chuối có số lượng cao nhất (15).' },
          incorrect: { en: 'Look for the largest number. Bananas = 15.', vi: 'Tìm số lớn nhất. Chuối = 15.' }
        }
      },
      {
        id: 'g4-m5-l1-e2',
        type: 'multiple-choice',
        question: {
          en: 'Data: Apples: 10, Bananas: 15, Oranges: 8. Which fruit is least popular?',
          vi: 'Dữ liệu: Táo: 10, Chuối: 15, Cam: 8. Trái cây nào ít phổ biến nhất?'
        },
        image: '🍎🍌🍊',
        options: [
          { text: 'Apples', isCorrect: false },
          { text: 'Bananas', isCorrect: false },
          { text: 'Oranges', isCorrect: true }
        ],
        feedback: {
          correct: { en: 'Correct! Oranges have the smallest number (8).', vi: 'Đúng! Cam có số lượng nhỏ nhất (8).' },
          incorrect: { en: 'Look for the smallest number. Oranges = 8.', vi: 'Tìm số nhỏ nhất. Cam = 8.' }
        }
      },
      {
        id: 'g4-m5-l1-e3',
        type: 'number-input',
        question: {
          en: 'Data: Dogs: 12, Cats: 8, Birds: 5. How many more dogs than birds? ___',
          vi: 'Dữ liệu: Chó: 12, Mèo: 8, Chim: 5. Chó nhiều hơn chim bao nhiêu con? ___'
        },
        image: '🐕🐈🐦',
        correctAnswer: 7,
        feedback: {
          correct: { en: 'Perfect! 12 - 5 = 7 more dogs.', vi: 'Hoàn hảo! 12 - 5 = 7 con chó nhiều hơn.' },
          incorrect: { en: 'Subtract: Dogs (12) - Birds (5) = 7.', vi: 'Trừ: Chó (12) - Chim (5) = 7.' }
        }
      },
      {
        id: 'g4-m5-l1-e4',
        type: 'number-input',
        question: {
          en: 'Data: Dogs: 12, Cats: 8, Birds: 5. What is the total number of pets? ___',
          vi: 'Dữ liệu: Chó: 12, Mèo: 8, Chim: 5. Tổng số thú cưng là bao nhiêu? ___'
        },
        image: '🐕🐈🐦',
        correctAnswer: 25,
        feedback: {
          correct: { en: 'Excellent! 12 + 8 + 5 = 25 pets.', vi: 'Tuyệt vời! 12 + 8 + 5 = 25 thú cưng.' },
          incorrect: { en: 'Add all: 12 + 8 + 5 = 25.', vi: 'Cộng tất cả: 12 + 8 + 5 = 25.' }
        }
      },
      {
        id: 'g4-m5-l1-e5',
        type: 'multiple-choice',
        question: {
          en: 'Sports data: Soccer: 20, Basketball: 15, Tennis: 10. What is the total number of students?',
          vi: 'Dữ liệu thể thao: Bóng đá: 20, Bóng rổ: 15, Quần vợt: 10. Tổng số học sinh là bao nhiêu?'
        },
        image: '⚽🏀🎾',
        options: [
          { text: '35', isCorrect: false },
          { text: '40', isCorrect: false },
          { text: '45', isCorrect: true },
          { text: '50', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Excellent! 20 + 15 + 10 = 45 students.', vi: 'Tuyệt vời! 20 + 15 + 10 = 45 học sinh.' },
          incorrect: { en: 'Add all three: 20 + 15 + 10 = 45.', vi: 'Cộng cả ba: 20 + 15 + 10 = 45.' }
        }
      },
      {
        id: 'g4-m5-l1-e6',
        type: 'number-input',
        question: {
          en: 'Sports data: Soccer: 20, Basketball: 15, Tennis: 10. How many more play soccer than tennis? ___',
          vi: 'Dữ liệu thể thao: Bóng đá: 20, Bóng rổ: 15, Quần vợt: 10. Có bao nhiêu người chơi bóng đá nhiều hơn quần vợt? ___'
        },
        image: '⚽🎾',
        correctAnswer: 10,
        feedback: {
          correct: { en: 'Perfect! 20 - 10 = 10 more students.', vi: 'Hoàn hảo! 20 - 10 = 10 học sinh nhiều hơn.' },
          incorrect: { en: 'Subtract: Soccer (20) - Tennis (10) = 10.', vi: 'Trừ: Bóng đá (20) - Quần vợt (10) = 10.' }
        }
      },
      {
        id: 'g4-m5-l1-e7',
        type: 'true-false',
        question: {
          en: 'In a bar graph, the tallest bar shows the category with the most data. TRUE or FALSE?',
          vi: 'Trong biểu đồ cột, cột cao nhất cho thấy loại có nhiều dữ liệu nhất. ĐÚNG hay SAI?'
        },
        correctAnswer: true,
        feedback: {
          correct: { en: 'Correct! The tallest bar = the largest number.', vi: 'Đúng! Cột cao nhất = số lớn nhất.' },
          incorrect: { en: 'Yes! Taller bars mean more data.', vi: 'Đúng! Cột cao hơn nghĩa là nhiều dữ liệu hơn.' }
        }
      },
      {
        id: 'g4-m5-l1-e8',
        type: 'true-false',
        question: {
          en: 'The shortest bar in a bar graph shows the category with the least data. TRUE or FALSE?',
          vi: 'Cột ngắn nhất trong biểu đồ cột cho thấy loại có ít dữ liệu nhất. ĐÚNG hay SAI?'
        },
        correctAnswer: true,
        feedback: {
          correct: { en: 'Correct! Shorter bars = smaller numbers.', vi: 'Đúng! Cột ngắn hơn = số nhỏ hơn.' },
          incorrect: { en: 'Yes! The shortest bar represents the smallest amount.', vi: 'Đúng! Cột ngắn nhất biểu thị số lượng nhỏ nhất.' }
        }
      }
    ]
  },
  {
    id: 'g4-m5-l2',
    moduleId: 'g4-m5',
    order: 2,
    title: { en: 'Creating Graphs', vi: 'Vẽ biểu đồ' },
    type: 'learn',
    duration: 15,
    content: {
      explanation: {
        en: 'To create a graph: 1) Collect data, 2) Choose a scale, 3) Draw and label axes, 4) Draw bars, 5) Add a title.',
        vi: 'Để vẽ biểu đồ: 1) Thu thập dữ liệu, 2) Chọn thang đo, 3) Vẽ và ghi nhãn trục, 4) Vẽ cột, 5) Thêm tiêu đề.'
      },
      examples: [
        { en: 'Data: Red: 5, Blue: 8, Green: 3', vi: 'Dữ liệu: Đỏ: 5, Xanh dương: 8, Xanh lá: 3' },
        { en: 'Scale: Count by 1s or 2s', vi: 'Thang đo: Đếm theo 1 hoặc 2' },
        { en: 'Title: "Favorite Colors"', vi: 'Tiêu đề: "Màu yêu thích"' }
      ],
      vocabulary: [
        { en: 'axis', vi: 'trục', pronunciation: 'AK-sis' },
        { en: 'horizontal', vi: 'ngang', pronunciation: 'hor-i-ZON-tal' },
        { en: 'vertical', vi: 'dọc', pronunciation: 'VER-ti-kal' }
      ]
    },
    exercises: [
      {
        id: 'g4-m5-l2-e1',
        type: 'drag-drop',
        question: {
          en: 'Put the steps for creating a bar graph in order:',
          vi: 'Sắp xếp các bước vẽ biểu đồ cột theo thứ tự:'
        },
        items: [
          { id: '1', text: 'Collect the data', textVi: 'Thu thập dữ liệu' },
          { id: '2', text: 'Choose a scale', textVi: 'Chọn thang đo' },
          { id: '3', text: 'Draw and label axes', textVi: 'Vẽ và ghi nhãn trục' },
          { id: '4', text: 'Draw the bars', textVi: 'Vẽ các cột' },
          { id: '5', text: 'Add a title', textVi: 'Thêm tiêu đề' }
        ],
        correctOrder: ['1', '2', '3', '4', '5'],
        feedback: {
          correct: { en: 'Perfect! You know how to create a graph step by step.', vi: 'Hoàn hảo! Bạn biết cách vẽ biểu đồ từng bước.' },
          incorrect: { en: 'Start with collecting data, then choose scale, draw axes, bars, and title.', vi: 'Bắt đầu với thu thập dữ liệu, rồi chọn thang đo, vẽ trục, cột và tiêu đề.' }
        }
      },
      {
        id: 'g4-m5-l2-e2',
        type: 'multiple-choice',
        question: {
          en: 'You have data: 5, 10, 15, 20. What is a good scale to use?',
          vi: 'Bạn có dữ liệu: 5, 10, 15, 20. Thang đo nào phù hợp?'
        },
        options: [
          { text: 'Count by 1s', isCorrect: false },
          { text: 'Count by 5s', isCorrect: true },
          { text: 'Count by 100s', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Excellent! Counting by 5s works well for this data.', vi: 'Tuyệt vời! Đếm theo 5 phù hợp với dữ liệu này.' },
          incorrect: { en: 'Look at the numbers: 5, 10, 15, 20. They\'re all multiples of 5.', vi: 'Nhìn các số: 5, 10, 15, 20. Chúng đều là bội của 5.' }
        }
      },
      {
        id: 'g4-m5-l2-e3',
        type: 'multiple-choice',
        question: {
          en: 'You have data: 2, 4, 6, 8, 10. What is a good scale to use?',
          vi: 'Bạn có dữ liệu: 2, 4, 6, 8, 10. Thang đo nào phù hợp?'
        },
        options: [
          { text: 'Count by 1s', isCorrect: false },
          { text: 'Count by 2s', isCorrect: true },
          { text: 'Count by 10s', isCorrect: false },
          { text: 'Count by 50s', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Perfect! Counting by 2s works well for even numbers.', vi: 'Hoàn hảo! Đếm theo 2 phù hợp với số chẵn.' },
          incorrect: { en: 'All numbers are even: 2, 4, 6, 8, 10. Count by 2s.', vi: 'Tất cả số đều chẵn: 2, 4, 6, 8, 10. Đếm theo 2.' }
        }
      },
      {
        id: 'g4-m5-l2-e4',
        type: 'true-false',
        question: {
          en: 'A graph title should tell what the graph is about. TRUE or FALSE?',
          vi: 'Tiêu đề biểu đồ nên cho biết biểu đồ về gì. ĐÚNG hay SAI?'
        },
        correctAnswer: true,
        feedback: {
          correct: { en: 'Correct! The title helps readers understand the graph quickly.', vi: 'Đúng! Tiêu đề giúp người đọc hiểu biểu đồ nhanh chóng.' },
          incorrect: { en: 'Yes! A good title explains what data is shown.', vi: 'Đúng! Tiêu đề tốt giải thích dữ liệu được hiển thị.' }
        }
      },
      {
        id: 'g4-m5-l2-e5',
        type: 'true-false',
        question: {
          en: 'Labels on a graph tell us what each bar represents. TRUE or FALSE?',
          vi: 'Nhãn trên biểu đồ cho chúng ta biết mỗi cột biểu thị gì. ĐÚNG hay SAI?'
        },
        correctAnswer: true,
        feedback: {
          correct: { en: 'Correct! Labels identify what each bar shows.', vi: 'Đúng! Nhãn xác định mỗi cột hiển thị gì.' },
          incorrect: { en: 'Yes! Without labels, we wouldn\'t know what the bars mean.', vi: 'Đúng! Không có nhãn, chúng ta không biết các cột có nghĩa gì.' }
        }
      },
      {
        id: 'g4-m5-l2-e6',
        type: 'matching',
        question: {
          en: 'Match graph parts with their purposes:',
          vi: 'Ghép các phần biểu đồ với mục đích:'
        },
        pairs: [
          { left: 'Title', right: 'Tells what the graph shows', leftVi: 'Tiêu đề', rightVi: 'Cho biết biểu đồ hiển thị gì' },
          { left: 'Labels', right: 'Name the categories', leftVi: 'Nhãn', rightVi: 'Đặt tên các loại' },
          { left: 'Scale', right: 'Shows the numbers', leftVi: 'Thang đo', rightVi: 'Hiển thị các số' },
          { left: 'Bars', right: 'Represent the data', leftVi: 'Cột', rightVi: 'Biểu thị dữ liệu' }
        ],
        feedback: {
          correct: { en: 'Great! You understand all parts of a graph.', vi: 'Tuyệt! Bạn hiểu tất cả các phần của biểu đồ.' },
          incorrect: { en: 'Think about what each part does in a graph.', vi: 'Nghĩ xem mỗi phần làm gì trong biểu đồ.' }
        }
      },
      {
        id: 'g4-m5-l2-e7',
        type: 'multiple-choice',
        question: {
          en: 'What is the first step in creating a bar graph?',
          vi: 'Bước đầu tiên trong việc vẽ biểu đồ cột là gì?'
        },
        options: [
          { text: 'Draw the bars', isCorrect: false },
          { text: 'Collect the data', isCorrect: true },
          { text: 'Add a title', isCorrect: false },
          { text: 'Choose colors', isCorrect: false }
        ],
        feedback: {
          correct: { en: 'Excellent! Always start by collecting your data.', vi: 'Tuyệt vời! Luôn bắt đầu bằng việc thu thập dữ liệu.' },
          incorrect: { en: 'You need data first before you can create a graph.', vi: 'Bạn cần dữ liệu trước khi có thể tạo biểu đồ.' }
        }
      },
      {
        id: 'g4-m5-l2-e8',
        type: 'multiple-choice',
        question: {
          en: 'What is the last step in creating a bar graph?',
          vi: 'Bước cuối cùng trong việc vẽ biểu đồ cột là gì?'
        },
        options: [
          { text: 'Collect data', isCorrect: false },
          { text: 'Choose a scale', isCorrect: false },
          { text: 'Draw the bars', isCorrect: false },
          { text: 'Add a title', isCorrect: true }
        ],
        feedback: {
          correct: { en: 'Perfect! The title is added last to describe the finished graph.', vi: 'Hoàn hảo! Tiêu đề được thêm cuối cùng để mô tả biểu đồ hoàn chỉnh.' },
          incorrect: { en: 'After drawing everything, add a title to explain the graph.', vi: 'Sau khi vẽ mọi thứ, thêm tiêu đề để giải thích biểu đồ.' }
        }
      }
    ]
  }
];
