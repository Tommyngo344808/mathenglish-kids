# Bug Fix: Exercise State Not Resetting Between Questions

## Problem Description
When students completed one exercise and moved to the next exercise, the previous answer remained selected/filled in the new exercise. This caused confusion as students saw pre-selected answers they didn't choose.

**Example**: In Grade 1 Level 2, after answering question 1 and clicking Continue, question 2 would show with the answer from question 1 already selected.

## Root Cause
All exercise components were missing a `useEffect` hook to reset their internal state when the `exercise.id` changed. The components maintained their state (selected options, input values, matches, etc.) even when a new exercise was loaded.

## Solution
Added `useEffect` hooks to all 6 exercise components to reset state whenever the exercise changes:

### Files Modified:

1. **components/exercises/MultipleChoiceExercise.tsx**
   - Added `useEffect` to reset: `selectedOption`, `showResult`, `isCorrect`
   - Dependency: `[exercise.id]`

2. **components/exercises/TrueFalseExercise.tsx**
   - Added `useEffect` to reset: `selectedAnswer`, `showResult`, `isCorrect`
   - Dependency: `[exercise.id]`

3. **components/exercises/NumberInputExercise.tsx**
   - Added `useEffect` to reset: `inputValue`, `showResult`, `isCorrect`
   - Dependency: `[exercise.id]`

4. **components/exercises/DragDropExercise.tsx**
   - Added `useEffect` to reset: `droppedItems`, `showResult`, `isCorrect`, `draggedItem`
   - Dependency: `[exercise.id]`

5. **components/exercises/MatchingExercise.tsx**
   - Added `useEffect` to reset: `selectedLeft`, `matches`, `showResult`, `isCorrect`
   - Dependency: `[exercise.id]`

6. **components/exercises/SortingExercise.tsx**
   - Added `useEffect` to reset: `items`, `showResult`, `isCorrect`
   - Dependency: `[exercise.id]`

## Code Pattern Applied

```typescript
// Import useEffect
import React, { useState, useEffect } from 'react';

// Add reset effect
useEffect(() => {
  // Reset all state variables to initial values
  setSelectedOption(null);
  setShowResult(false);
  setIsCorrect(false);
  // ... reset other state variables
}, [exercise.id]); // Trigger when exercise changes
```

## Testing Verification

After this fix:
- ✅ Each new exercise starts with a clean slate
- ✅ No pre-selected answers from previous questions
- ✅ No pre-filled input values
- ✅ No leftover matches or drag-drop items
- ✅ Students see a fresh, empty exercise for each question

## Impact
- **All Grades**: 1-5
- **All Exercise Types**: Multiple Choice, True/False, Number Input, Drag-Drop, Matching, Sorting
- **Total Exercises Affected**: 440 exercises across all grades

## Status
✅ **FIXED** - All exercise components now properly reset state when moving between questions.

---

**Date**: December 11, 2025
**Reported By**: User testing Grade 1 Level 2
**Fixed By**: Kiro AI Assistant
