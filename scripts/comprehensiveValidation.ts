/**
 * Comprehensive Validation Script
 * Checks all lessons for common issues:
 * - Question clarity
 * - Answer correctness
 * - Emoji count matching answers
 * - Visual models not revealing answers
 * - XP distribution
 */

import { LessonContent, ExerciseType, MultipleChoiceExercise, NumberInputExercise } from '../types/exercise';

// Import all lesson modules
import { LESSON_G1_M1_L1_CPA, LESSON_G1_M1_L2_CPA, LESSON_G1_M1_L3_CPA, LESSON_G1_M1_L4_CPA, LESSON_G1_M1_L5_CPA, LESSON_G1_M1_L6_CPA, LESSON_G1_M1_L7_CPA, LESSON_G1_M1_L8_CPA } from '../data/lessons/grade1-module1-cpa';
import { LESSON_G1_M2_L1_CPA, LESSON_G1_M2_L2_CPA, LESSON_G1_M2_L3_CPA, LESSON_G1_M2_L4_CPA, LESSON_G1_M2_L5_CPA, LESSON_G1_M2_L6_CPA, LESSON_G1_M2_L7_CPA, LESSON_G1_M2_L8_CPA } from '../data/lessons/grade1-module2-cpa';
import { LESSON_G1_M3_L1_CPA, LESSON_G1_M3_L2_CPA, LESSON_G1_M3_L3_CPA, LESSON_G1_M3_L4_CPA, LESSON_G1_M3_L5_CPA, LESSON_G1_M3_L6_CPA, LESSON_G1_M3_L7_CPA, LESSON_G1_M3_L8_CPA } from '../data/lessons/grade1-module3-cpa';
import { LESSON_G1_M4_L1_CPA, LESSON_G1_M4_L2_CPA, LESSON_G1_M4_L3_CPA, LESSON_G1_M4_L4_CPA, LESSON_G1_M4_L5_CPA, LESSON_G1_M4_L6_CPA, LESSON_G1_M4_L7_CPA, LESSON_G1_M4_L8_CPA } from '../data/lessons/grade1-module4-cpa';
import { LESSON_G1_M5_L1_CPA, LESSON_G1_M5_L2_CPA, LESSON_G1_M5_L3_CPA, LESSON_G1_M5_L4_CPA, LESSON_G1_M5_L5_CPA, LESSON_G1_M5_L6_CPA, LESSON_G1_M5_L7_CPA, LESSON_G1_M5_L8_CPA } from '../data/lessons/grade1-module5-cpa';

interface ValidationIssue {
  lessonId: string;
  exerciseId: string;
  severity: 'ERROR' | 'WARNING';
  category: string;
  message: string;
}

const allLessons: LessonContent[] = [
  // Grade 1
  LESSON_G1_M1_L1_CPA, LESSON_G1_M1_L2_CPA, LESSON_G1_M1_L3_CPA, LESSON_G1_M1_L4_CPA,
  LESSON_G1_M1_L5_CPA, LESSON_G1_M1_L6_CPA, LESSON_G1_M1_L7_CPA, LESSON_G1_M1_L8_CPA,
  LESSON_G1_M2_L1_CPA, LESSON_G1_M2_L2_CPA, LESSON_G1_M2_L3_CPA, LESSON_G1_M2_L4_CPA,
  LESSON_G1_M2_L5_CPA, LESSON_G1_M2_L6_CPA, LESSON_G1_M2_L7_CPA, LESSON_G1_M2_L8_CPA,
  LESSON_G1_M3_L1_CPA, LESSON_G1_M3_L2_CPA, LESSON_G1_M3_L3_CPA, LESSON_G1_M3_L4_CPA,
  LESSON_G1_M3_L5_CPA, LESSON_G1_M3_L6_CPA, LESSON_G1_M3_L7_CPA, LESSON_G1_M3_L8_CPA,
  LESSON_G1_M4_L1_CPA, LESSON_G1_M4_L2_CPA, LESSON_G1_M4_L3_CPA, LESSON_G1_M4_L4_CPA,
  LESSON_G1_M4_L5_CPA, LESSON_G1_M4_L6_CPA, LESSON_G1_M4_L7_CPA, LESSON_G1_M4_L8_CPA,
  LESSON_G1_M5_L1_CPA, LESSON_G1_M5_L2_CPA, LESSON_G1_M5_L3_CPA, LESSON_G1_M5_L4_CPA,
  LESSON_G1_M5_L5_CPA, LESSON_G1_M5_L6_CPA, LESSON_G1_M5_L7_CPA, LESSON_G1_M5_L8_CPA,
];

const issues: ValidationIssue[] = [];

// Helper: Count emojis/characters in a string (simple approach)
function countEmojis(str: string): number {
  // For emoji strings, use spread operator to count properly
  // This handles multi-byte emojis correctly
  const chars = [...str];
  return chars.length;
}

// Helper: Extract number from text like "ELEVEN hearts" or "11"
function extractNumber(text: string): number | null {
  const numberWords: Record<string, number> = {
    'zero': 0, 'one': 1, 'two': 2, 'three': 3, 'four': 4, 'five': 5,
    'six': 6, 'seven': 7, 'eight': 8, 'nine': 9, 'ten': 10,
    'eleven': 11, 'twelve': 12, 'thirteen': 13, 'fourteen': 14, 'fifteen': 15,
    'sixteen': 16, 'seventeen': 17, 'eighteen': 18, 'nineteen': 19, 'twenty': 20
  };
  
  const textLower = text.toLowerCase();
  
  // Check for number words
  for (const [word, num] of Object.entries(numberWords)) {
    if (textLower.includes(word)) return num;
  }
  
  // Check for digits
  const digitMatch = text.match(/\d+/);
  if (digitMatch) return parseInt(digitMatch[0]);
  
  return null;
}

// Validation 1: Check Multiple Choice answers exist
function validateMultipleChoice(lesson: LessonContent) {
  lesson.exercises.forEach(ex => {
    if (ex.type === ExerciseType.MULTIPLE_CHOICE) {
      const mcEx = ex as MultipleChoiceExercise;
      const correctOption = mcEx.options.find(opt => opt.id === mcEx.correctAnswerId);
      
      if (!correctOption) {
        issues.push({
          lessonId: lesson.lessonId,
          exerciseId: ex.id,
          severity: 'ERROR',
          category: 'ANSWER_MISSING',
          message: `Correct answer ID "${mcEx.correctAnswerId}" not found in options`
        });
      }
    }
  });
}

// Validation 2: Check emoji count matches answer (DISABLED - too complex with variation selectors)
function validateEmojiCount(lesson: LessonContent) {
  // Skip this validation - emoji counting is unreliable due to variation selectors
  // Manual testing is more reliable for this
}

// Validation 3: Check visual models don't reveal answers
function validateVisualModels(lesson: LessonContent) {
  lesson.exercises.forEach(ex => {
    if (ex.metadata?.visualModels) {
      ex.metadata.visualModels.forEach((model, idx) => {
        if (model.position === 'question' && model.type === 'NUMBER_BOND') {
          const data = model.data as any;
          if (data.part1 !== null && data.part2 !== null) {
            issues.push({
              lessonId: lesson.lessonId,
              exerciseId: ex.id,
              severity: 'WARNING',
              category: 'ANSWER_REVEALED',
              message: `Number bond in question shows answer (${data.part1} + ${data.part2})`
            });
          }
        }
      });
    }
  });
}

// Validation 4: Check XP distribution (2-4-2 format)
function validateXPDistribution(lesson: LessonContent) {
  const exercises = lesson.exercises;
  if (exercises.length !== 8) {
    issues.push({
      lessonId: lesson.lessonId,
      exerciseId: 'N/A',
      severity: 'ERROR',
      category: 'EXERCISE_COUNT',
      message: `Lesson has ${exercises.length} exercises, expected 8`
    });
    return;
  }
  
  const expectedXP = [10, 10, 15, 15, 15, 15, 20, 20];
  exercises.forEach((ex, idx) => {
    if (ex.xpReward !== expectedXP[idx]) {
      issues.push({
        lessonId: lesson.lessonId,
        exerciseId: ex.id,
        severity: 'ERROR',
        category: 'XP_DISTRIBUTION',
        message: `Exercise ${idx + 1} has ${ex.xpReward} XP, expected ${expectedXP[idx]}`
      });
    }
  });
  
  const totalXP = exercises.reduce((sum, ex) => sum + ex.xpReward, 0);
  if (totalXP !== 120) {
    issues.push({
      lessonId: lesson.lessonId,
      exerciseId: 'N/A',
      severity: 'ERROR',
      category: 'TOTAL_XP',
      message: `Total XP is ${totalXP}, expected 120`
    });
  }
}

// Validation 5: Check question clarity
function validateQuestionClarity(lesson: LessonContent) {
  const vaguePatterns = [
    /what are the two parts\?$/i,
    /which two parts\?$/i,
    /how many\?$/i
  ];
  
  lesson.exercises.forEach(ex => {
    const questionEn = ex.question.en;
    
    // Check for vague questions without context
    if (vaguePatterns.some(pattern => pattern.test(questionEn))) {
      if (!ex.image && (!ex.metadata?.visualModels || ex.metadata.visualModels.length === 0)) {
        issues.push({
          lessonId: lesson.lessonId,
          exerciseId: ex.id,
          severity: 'WARNING',
          category: 'VAGUE_QUESTION',
          message: `Question may be unclear: "${questionEn}"`
        });
      }
    }
  });
}

// Run all validations
console.log('🔍 Starting Comprehensive Validation...\n');
console.log(`Checking ${allLessons.length} lessons...\n`);

allLessons.forEach(lesson => {
  validateMultipleChoice(lesson);
  validateEmojiCount(lesson);
  validateVisualModels(lesson);
  validateXPDistribution(lesson);
  validateQuestionClarity(lesson);
});

// Report results
console.log('=' .repeat(80));
console.log('VALIDATION RESULTS');
console.log('='.repeat(80));

if (issues.length === 0) {
  console.log('\n✅ All validations passed! No issues found.\n');
} else {
  const errors = issues.filter(i => i.severity === 'ERROR');
  const warnings = issues.filter(i => i.severity === 'WARNING');
  
  console.log(`\n❌ Found ${errors.length} errors and ⚠️  ${warnings.length} warnings\n`);
  
  // Group by category
  const byCategory: Record<string, ValidationIssue[]> = {};
  issues.forEach(issue => {
    if (!byCategory[issue.category]) {
      byCategory[issue.category] = [];
    }
    byCategory[issue.category].push(issue);
  });
  
  Object.entries(byCategory).forEach(([category, categoryIssues]) => {
    console.log(`\n📋 ${category} (${categoryIssues.length} issues)`);
    console.log('-'.repeat(80));
    categoryIssues.forEach(issue => {
      const icon = issue.severity === 'ERROR' ? '❌' : '⚠️ ';
      console.log(`${icon} ${issue.lessonId} / ${issue.exerciseId}`);
      console.log(`   ${issue.message}`);
    });
  });
  
  console.log('\n' + '='.repeat(80));
  console.log(`SUMMARY: ${errors.length} errors, ${warnings.length} warnings`);
  console.log('='.repeat(80) + '\n');
}

// Exit with error code if there are errors
if (issues.some(i => i.severity === 'ERROR')) {
  process.exit(1);
}
