# 🎯 Hướng Dẫn Tích Hợp 4 Kỹ Năng Tiếng Anh

## Tổng Quan

Để phát triển toàn diện tiếng Anh cho trẻ, mỗi bài học cần tích hợp **CẢ 4 KỸ NĂNG**:

### 🎧 1. NGHE (Listening)
### 🗣️ 2. NÓI (Speaking)  
### 📖 3. ĐỌC (Reading)
### ✍️ 4. VIẾT (Writing)

---

## 🎧 KỸ NĂNG NGHE (Listening Skills)

### Mục tiêu:
- Nghe và hiểu số tiếng Anh
- Nghe và hiểu câu hỏi đơn giản
- Nghe và làm theo hướng dẫn

### Cách tích hợp vào bài học:

#### Lớp 1-2 (Cơ bản):
```typescript
// Thêm audio vào câu hỏi
question: {
  en: '🎧 LISTEN: "I have THREE apples" (Click 🔊)\nHow many apples?',
  vi: '🎧 NGHE: "I have THREE apples" (Click 🔊)\nBao nhiêu quả táo?'
}

// Gợi ý nghe
hints: [{
  text: {
    en: '🎧 Listen again! Count: ONE, TWO, THREE',
    vi: '🎧 Nghe lại! Đếm: ONE, TWO, THREE'
  }
}]
```

#### Lớp 3-5 (Nâng cao):
- Nghe câu chuyện toán dài hơn
- Nghe và ghi chú thông tin
- Nghe nhiều lần với tốc độ khác nhau

### Các loại bài tập nghe:
1. **Listen and Choose** - Nghe và chọn đáp án
2. **Listen and Number** - Nghe và viết số
3. **Listen and Match** - Nghe và ghép
4. **Listen and Draw** - Nghe và vẽ
5. **Listen and Order** - Nghe và sắp xếp

---

## 🗣️ KỸ NĂNG NÓI (Speaking Skills)

### Mục tiêu:
- Phát âm đúng số tiếng Anh
- Nói câu toán hoàn chỉnh
- Trả lời câu hỏi bằng tiếng Anh

### Cách tích hợp vào bài học:

#### Lớp 1-2:
```typescript
explanation: {
  en: `✅ Correct! 
  
🗣️ NOW PRACTICE SPEAKING:
Say out loud 3 times: "THREE apples"

Pronunciation: THREE = /θriː/ (like "tree" with "th")`,
  
  vi: `✅ Đúng rồi!

🗣️ BÂY GIỜ LUYỆN NÓI:
Nói to 3 lần: "THREE apples"

Phát âm: THREE = /θriː/ (như "tree" có "th")`
}
```

#### Lớp 3-5:
```typescript
// Thêm hướng dẫn phát âm chi tiết
question: {
  en: `🗣️ SPEAKING PRACTICE

Read OUT LOUD:
"Five times two equals ten"

Pronunciation Guide:
• FIVE /faɪv/
• TIMES /taɪmz/  
• EQUALS /ˈiːkwəlz/
• TEN /ten/

Say it 3 times, then answer the question.`
}
```

### Các hoạt động nói:
1. **Repeat After Me** - Nhắc lại theo
2. **Read Aloud** - Đọc to
3. **Answer Questions** - Trả lời câu hỏi
4. **Describe Pictures** - Miêu tả hình
5. **Tell a Story** - Kể chuyện

---

## 📖 KỸ NĂNG ĐỌC (Reading Skills)

### Mục tiêu:
- Đọc và hiểu số bằng tiếng Anh
- Đọc câu chuyện toán
- Đọc từ vựng và câu hỏi

### Cách tích hợp vào bài học:

#### Lớp 1-2:
```typescript
question: {
  en: `📖 READ this story:

"Emma has FOUR pencils.
Tom has TWO pencils.
Who has MORE?"

Read it again slowly, then answer.`,
  
  vi: `📖 ĐỌC câu chuyện:

"Emma has FOUR pencils. (Emma có BỐN bút)
Tom has TWO pencils. (Tom có HAI bút)
Who has MORE?" (Ai có NHIỀU hơn?)

Đọc lại chậm rãi, rồi trả lời.`
}
```

#### Lớp 3-5:
- Câu chuyện dài hơn
- Nhiều từ vựng mới
- Câu hỏi đọc hiểu phức tạp

### Các loại bài đọc:
1. **Read and Answer** - Đọc và trả lời
2. **Read and Match** - Đọc và ghép
3. **Read and Order** - Đọc và sắp xếp
4. **Read and Complete** - Đọc và hoàn thành
5. **Read and True/False** - Đọc và đúng/sai

---

## ✍️ KỸ NĂNG VIẾT (Writing Skills)

### Mục tiêu:
- Viết số chính xác
- Viết từ vựng tiếng Anh
- Viết câu trả lời hoàn chỉnh

### Cách tích hợp vào bài học:

#### Lớp 1-2:
```typescript
{
  type: ExerciseType.NUMBER_INPUT,
  question: {
    en: `✍️ WRITING PRACTICE

Look: 🍎🍎🍎

WRITE the number: ___

💡 TIP: Count the apples, then write the number`,
    
    vi: `✍️ LUYỆN VIẾT

Nhìn: 🍎🍎🍎

VIẾT số: ___

💡 MẸO: Đếm táo, rồi viết số`
  },
  correctAnswer: 3
}
```

#### Lớp 3-5:
```typescript
// Viết từ và câu
{
  question: {
    en: `✍️ WRITE the complete sentence:

5 × 2 = ___

Write: "Five times two equals ___"`,
    
    vi: `✍️ VIẾT câu hoàn chỉnh:

5 × 2 = ___

Viết: "Five times two equals ___"`
  }
}
```

### Các hoạt động viết:
1. **Write Numbers** - Viết số
2. **Write Words** - Viết từ
3. **Write Sentences** - Viết câu
4. **Trace and Write** - Tô và viết
5. **Fill in the Blanks** - Điền vào chỗ trống

---

## 🎯 Tích Hợp 4 Kỹ Năng Trong Một Bài Tập

### Ví dụ hoàn chỉnh:

```typescript
{
  id: 'integrated-4skills-ex1',
  type: ExerciseType.MULTIPLE_CHOICE,
  question: {
    en: `🎯 USE ALL 4 SKILLS!

1. 🎧 LISTEN: Click 🔊 to hear the question
2. 📖 READ: "How many apples? 🍎🍎🍎"
3. 🗣️ SAY: Count out loud "ONE, TWO, THREE"
4. ✍️ WRITE: Choose your answer

This uses ALL FOUR SKILLS!`,
    
    vi: `🎯 DÙNG CẢ 4 KỸ NĂNG!

1. 🎧 NGHE: Click 🔊 để nghe câu hỏi
2. 📖 ĐỌC: "Bao nhiêu táo? 🍎🍎🍎"
3. 🗣️ NÓI: Đếm to "ONE, TWO, THREE"
4. ✍️ VIẾT: Chọn đáp án

Dùng CẢ BỐN KỸ NĂNG!`
  },
  options: [
    { id: 'opt1', content: 'TWO apples', isCorrect: false },
    { id: 'opt2', content: 'THREE apples', isCorrect: true },
    { id: 'opt3', content: 'FOUR apples', isCorrect: false }
  ],
  explanation: {
    en: `🎉 Perfect! You used ALL FOUR SKILLS!

✅ 🎧 LISTENED to the question
✅ 📖 READ the text
✅ 🗣️ SAID the numbers
✅ ✍️ WROTE your answer

Keep practicing all four skills!`,
    
    vi: `🎉 Hoàn hảo! Bạn đã dùng CẢ BỐN KỸ NĂNG!

✅ 🎧 NGHE câu hỏi
✅ 📖 ĐỌC văn bản
✅ 🗣️ NÓI số
✅ ✍️ VIẾT đáp án

Tiếp tục luyện cả bốn kỹ năng!`
  }
}
```

---

## 📊 Phân Bổ 4 Kỹ Năng Theo Lớp

### Lớp 1:
- 🎧 Nghe: 30%
- 🗣️ Nói: 30%
- 📖 Đọc: 25%
- ✍️ Viết: 15%

### Lớp 2:
- 🎧 Nghe: 25%
- 🗣️ Nói: 25%
- 📖 Đọc: 30%
- ✍️ Viết: 20%

### Lớp 3-5:
- 🎧 Nghe: 25%
- 🗣️ Nói: 25%
- 📖 Đọc: 25%
- ✍️ Viết: 25%

---

## ✅ Checklist Cho Mỗi Bài Học

Mỗi bài học cần có:

- [ ] Ít nhất 1 bài tập NGHE (🎧)
- [ ] Ít nhất 1 hướng dẫn NÓI (🗣️)
- [ ] Ít nhất 1 đoạn ĐỌC (📖)
- [ ] Ít nhất 1 bài tập VIẾT (✍️)
- [ ] Hướng dẫn phát âm cho từ khóa
- [ ] Gợi ý luyện tập cả 4 kỹ năng
- [ ] Từ vựng có cả phiên âm

---

## 🎓 Lời Khuyên Cho Giáo Viên/Phụ Huynh

1. **Khuyến khích trẻ:**
   - Nghe audio nhiều lần
   - Nói to và tự tin
   - Đọc chậm rãi
   - Viết cẩn thận

2. **Tạo môi trường học:**
   - Không gian yên tĩnh để nghe
   - Khuyến khích nói không sợ sai
   - Đọc cùng con
   - Khen ngợi khi viết đúng

3. **Luyện tập hàng ngày:**
   - 10 phút nghe
   - 10 phút nói
   - 10 phút đọc
   - 10 phút viết

---

## 🚀 Kế Hoạch Triển Khai

### Giai đoạn 1: Cơ bản (Đã hoàn thành)
- ✅ Tích hợp hướng dẫn 4 kỹ năng vào bài tập
- ✅ Thêm biểu tượng 🎧🗣️📖✍️
- ✅ Hướng dẫn phát âm cơ bản

### Giai đoạn 2: Nâng cao (Đang phát triển)
- ⏳ Thêm audio thực tế (text-to-speech)
- ⏳ Ghi âm và so sánh phát âm
- ⏳ Bài tập viết tự do

### Giai đoạn 3: Tương lai
- 📅 AI đánh giá phát âm
- 📅 Trò chuyện với AI
- 📅 Viết câu chuyện sáng tạo

---

## 📝 Kết Luận

Việc tích hợp đầy đủ 4 kỹ năng **NGHE - NÓI - ĐỌC - VIẾT** vào mỗi bài học sẽ giúp trẻ:

✅ Phát triển toàn diện tiếng Anh
✅ Tự tin giao tiếp
✅ Hiểu sâu kiến thức toán
✅ Sử dụng tiếng Anh trong thực tế

**Hãy nhớ:** Mỗi bài học là một cơ hội để trẻ luyện tập CẢ 4 KỸ NĂNG! 🌟
