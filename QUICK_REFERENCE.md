# Quick Reference - MathEnglish Kids App

## 📂 Project Structure

```
MathEnglish-Kids/
├── data/
│   ├── lessons/
│   │   ├── grade1-module1-enhanced.ts ✅ (6 enhanced lessons)
│   │   ├── grade1-module1.ts (original 8 lessons)
│   │   └── grade1-module1-enhanced-part2.ts (L7 started)
│   ├── curriculum/
│   │   └── grade1-complete.ts (master curriculum structure)
│   ├── sampleExercises.ts ✅ (main export - updated)
│   ├── achievementsData.ts
│   ├── avatarData.ts
│   └── curriculum.ts
├── components/
│   ├── exercises/ (6 exercise type components)
│   ├── LessonPlayerEngine.tsx
│   └── [other UI components]
├── pages/
│   ├── Student/ (dashboard, learning path, lesson player, etc.)
│   └── Parent/ (parent dashboard)
├── stores/ (Zustand state management)
├── types/ (TypeScript definitions)
└── [config files]
```

---

## 🎯 Current Status

### Module 1: The Number Forest
- **Progress**: 75% Complete (6/8 lessons enhanced)
- **File**: `data/lessons/grade1-module1-enhanced.ts`
- **Exercises**: 43 high-quality exercises
- **XP Available**: 564 XP
- **Status**: ✅ Ready for testing

### Enhanced Lessons:
1. ✅ L1: Apple Picking Adventure (1-5) - 7 ex, 110 XP
2. ✅ L2: Shopping Adventure (6-10) - 6 ex, 90 XP
3. ✅ R1: Number Games (Review) - 6 ex, 90 XP
4. ✅ L3: Number Writing Workshop - 6 ex, 89 XP
5. ✅ L4: Rocket Launch (Zero) - 6 ex, 90 XP
6. ✅ T1: Forest Adventure Quiz - 6 ex, 95 XP
7. 🔄 L5: Birthday Party (11-20) - To complete
8. 🔄 Final: Forest Challenge - To complete

---

## 🚀 How to Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

**Access**: http://localhost:5173

---

## 📝 How to Add New Lessons

### 1. Create Lesson Content

```typescript
// In data/lessons/grade1-moduleX.ts
export const LESSON_G1_MX_LY: LessonContent = {
  lessonId: 'g1-m1-l1',
  introduction: {
    title: { en: 'English Title', vi: 'Tiêu đề Tiếng Việt' },
    content: { en: 'English content...', vi: 'Nội dung tiếng Việt...' }
  },
  exercises: [
    {
      id: 'g1-m1-l1-ex1',
      type: ExerciseType.MULTIPLE_CHOICE,
      question: { en: 'Question?', vi: 'Câu hỏi?' },
      difficulty: DifficultyLevel.EASY,
      xpReward: 10,
      options: [...],
      correctAnswerId: 'opt1',
      explanation: { en: 'Explanation', vi: 'Giải thích' }
    },
    // More exercises...
  ],
  summary: {
    title: { en: 'Summary', vi: 'Tóm tắt' },
    keyPoints: [...],
    vocabularyReview: [...]
  }
};
```

### 2. Export in sampleExercises.ts

```typescript
import { LESSON_G1_MX_LY } from './lessons/grade1-moduleX';

export const LESSON_CONTENTS: Record<string, LessonContent> = {
  'g1-m1-l1': LESSON_G1_MX_LY,
  // Other lessons...
};
```

### 3. Update curriculum.ts

Add lesson to appropriate module in the curriculum structure.

---

## 🎮 Exercise Types Available

1. **MULTIPLE_CHOICE**: Select one correct answer
2. **TRUE_FALSE**: True or false statement
3. **NUMBER_INPUT**: Type a number answer
4. **DRAG_DROP**: Drag items to drop zones
5. **MATCHING**: Match left items with right items
6. **SORTING**: Put items in correct order

---

## 📚 Key Files to Know

### Content Files:
- `data/lessons/grade1-module1-enhanced.ts` - Enhanced lessons
- `data/sampleExercises.ts` - Main lesson export
- `data/curriculum.ts` - Curriculum structure
- `types/exercise.ts` - Type definitions

### Component Files:
- `components/LessonPlayerEngine.tsx` - Lesson flow engine
- `components/exercises/*.tsx` - Exercise components
- `pages/Student/LessonPlayer.tsx` - Lesson page

### State Management:
- `stores/useProgressStore.ts` - Progress, XP, achievements
- `stores/useAuthStore.ts` - Authentication
- `stores/useUIStore.ts` - UI state

---

## 🎨 Design Principles

### Content Creation:
1. **Bilingual**: Every text has English + Vietnamese
2. **Story-Based**: Each lesson has a narrative theme
3. **Real-Life**: Use shopping, family, games contexts
4. **Character-Driven**: Owl guide, animal friends
5. **Progressive**: EASY → MEDIUM → HARD
6. **CPA Method**: Concrete → Pictorial → Abstract

### English Focus:
- Practical phrases ("I have...", "I see...")
- Grammar rules (plural, sentence structure)
- Conversation patterns (Q&A)
- Real vocabulary (immediately usable)
- Cultural relevance (Vietnamese children)

---

## 🐛 Common Issues & Solutions

### Issue: Lesson not showing
**Solution**: Check `sampleExercises.ts` export and lesson ID matches

### Issue: TypeScript errors
**Solution**: Run `npm run build` to see errors, check types in `types/exercise.ts`

### Issue: Exercise not working
**Solution**: Verify exercise type matches component, check required fields

### Issue: XP not updating
**Solution**: Check `useProgressStore.ts`, verify `completeExercise()` is called

---

## 📊 Testing Checklist

Before marking a lesson complete:
- [ ] All exercises have bilingual text
- [ ] Story context is engaging
- [ ] Real-life applications included
- [ ] Grammar/conversation practice present
- [ ] Difficulty progression (EASY → HARD)
- [ ] XP rewards are appropriate
- [ ] Hints are helpful (if included)
- [ ] Explanations are clear
- [ ] Vocabulary review is comprehensive
- [ ] No TypeScript errors
- [ ] Tested in browser
- [ ] All interactions work
- [ ] Mobile responsive

---

## 🎯 Content Guidelines

### For 6-7 Year Olds:
- ✅ Simple, clear language
- ✅ Colorful emojis and visuals
- ✅ Short sentences
- ✅ Familiar contexts (home, school, play)
- ✅ Encouraging tone
- ✅ Immediate feedback
- ✅ Celebration of success

### English Learning:
- ✅ Practical phrases first
- ✅ Grammar in context (not isolated)
- ✅ Repetition for retention
- ✅ Real conversations
- ✅ Cultural relevance
- ✅ Progressive complexity

### Math Learning:
- ✅ Concrete examples first
- ✅ Visual representations
- ✅ Abstract concepts last
- ✅ Real-world applications
- ✅ Multiple strategies
- ✅ Problem-solving focus

---

## 📖 Documentation Files

1. **README.md** - Project overview
2. **ENHANCED_LESSONS_SUMMARY.md** - Detailed lesson breakdown
3. **CURRICULUM_ROADMAP.md** - Complete curriculum plan
4. **TODO_NEXT_STEPS.md** - Action items
5. **WORK_COMPLETED_TODAY.md** - Today's achievements
6. **QUICK_REFERENCE.md** - This file

---

## 🔗 Useful Commands

```bash
# Check TypeScript errors
npm run build

# Format code
npm run format  # (if configured)

# Run tests
npm test  # (if configured)

# Check diagnostics
# Use Kiro's getDiagnostics tool

# Search for text
# Use Kiro's grepSearch tool
```

---

## 💡 Tips for Development

1. **Start with Story**: Think of engaging theme first
2. **Real-Life First**: Use familiar contexts
3. **Test Early**: Check in browser frequently
4. **Bilingual Always**: Never forget Vietnamese translation
5. **Progressive Difficulty**: Start easy, build up
6. **Celebrate Success**: Positive feedback always
7. **Character Voice**: Use Owl's friendly tone
8. **Practical Vocabulary**: Focus on usable phrases

---

## 🎓 Learning Objectives Reference

### Module 1: Numbers 0-20
- Count forwards/backwards
- Recognize and write numbers
- Understand zero
- Use numbers in context
- English: counting phrases, plurals

### Module 2: Comparison (Planned)
- Greater than, less than, equal
- Compare numbers 0-20
- English: comparison vocabulary

### Module 3: Addition (Planned)
- Addition concept
- Add within 10
- English: "plus", "equals", "sum"

### Module 4: Subtraction (Planned)
- Subtraction concept
- Subtract within 10
- English: "minus", "take away"

### Module 5: Shapes (Planned)
- 2D shapes
- Shape properties
- English: shape vocabulary

### Module 6: Measurement (Planned)
- Length, weight, capacity
- Comparison
- English: measurement terms

---

**Last Updated**: December 10, 2025
**Version**: 1.0 (Module 1 Enhanced)
**Status**: Ready for Testing & Completion
