/**
 * Test Script for Grade 5 Module 5
 * Tests exercise content and structure
 */

import { grade5Module5CPALessons } from '../data/lessons/grade5-module5-cpa';
import { ExerciseType } from '../types/exercise';

console.log('═══════════════════════════════════════════════════════════════');
console.log('  GRADE 5 MODULE 5 - CONTENT TEST');
console.log('  Coordinate Planes and Advanced Geometry');
console.log('═══════════════════════════════════════════════════════════════\n');

// Test Lesson 1: Coordinate Planes
console.log('📖 Testing Lesson 1: Introduction to Coordinate Planes\n');
const lesson1 = grade5Module5CPALessons[0];

console.log('Title (EN):', lesson1.introduction?.title.en);
console.log('Title (VI):', lesson1.introduction?.title.vi);
console.log('Content (EN):', lesson1.introduction?.content.en);
console.log('Content (VI):', lesson1.introduction?.content.vi);

console.log('\n🔍 Sample Exercise 1 (Concrete - Easy):');
const ex1 = lesson1.exercises[0];
console.log('Type:', ex1.type);
console.log('Difficulty:', ex1.difficulty);
console.log('XP:', ex1.xpReward);
console.log('Question (EN):', ex1.question.en);
console.log('Question (VI):', ex1.question.vi);
if (ex1.type === ExerciseType.MULTIPLE_CHOICE) {
  console.log('Options:');
  ex1.options?.forEach(opt => {
    const marker = opt.id === ex1.correctAnswerId ? '✓' : ' ';
    console.log(`  [${marker}] ${opt.id}: ${typeof opt.content === 'string' ? opt.content : opt.content.en}`);
  });
}
console.log('Explanation (EN):', ex1.explanation?.en);
console.log('Explanation (VI):', ex1.explanation?.vi);

console.log('\n🔍 Sample Exercise 4 (Pictorial - Medium):');
const ex4 = lesson1.exercises[3];
console.log('Type:', ex4.type);
console.log('Difficulty:', ex4.difficulty);
console.log('XP:', ex4.xpReward);
console.log('Question (EN):', ex4.question.en);
console.log('Question (VI):', ex4.question.vi);
if (ex4.type === ExerciseType.DRAG_DROP) {
  console.log('Draggable Items:', ex4.draggableItems?.length);
  console.log('Drop Zones:', ex4.dropZones?.length);
  ex4.dropZones?.forEach(zone => {
    console.log(`  - ${typeof zone.label === 'string' ? zone.label : zone.label.en}`);
  });
}

console.log('\n🔍 Sample Exercise 8 (Review - Hard):');
const ex8 = lesson1.exercises[7];
console.log('Type:', ex8.type);
console.log('Difficulty:', ex8.difficulty);
console.log('XP:', ex8.xpReward);
console.log('Question (EN):', ex8.question.en);
console.log('Question (VI):', ex8.question.vi);
if (ex8.type === ExerciseType.MATCHING) {
  console.log('Left Items:', ex8.leftItems?.length);
  console.log('Right Items:', ex8.rightItems?.length);
  console.log('Correct Pairs:', ex8.correctPairs?.length);
}

// Test Lesson 5: Volume
console.log('\n\n📖 Testing Lesson 5: Volume of Rectangular Prisms\n');
const lesson5 = grade5Module5CPALessons[4];

console.log('Title (EN):', lesson5.introduction?.title.en);
console.log('Title (VI):', lesson5.introduction?.title.vi);

console.log('\n🔍 Sample Word Problem (Exercise 7):');
const ex7 = lesson5.exercises[6];
console.log('Type:', ex7.type);
console.log('Difficulty:', ex7.difficulty);
console.log('XP:', ex7.xpReward);
console.log('Question (EN):', ex7.question.en);
console.log('Question (VI):', ex7.question.vi);
if (ex7.type === ExerciseType.MULTIPLE_CHOICE) {
  console.log('Options:');
  ex7.options?.forEach(opt => {
    const marker = opt.id === ex7.correctAnswerId ? '✓' : ' ';
    console.log(`  [${marker}] ${opt.id}: ${typeof opt.content === 'string' ? opt.content : opt.content.en}`);
  });
}
console.log('Explanation (EN):', ex7.explanation?.en);
console.log('Explanation (VI):', ex7.explanation?.vi);

// Test Lesson 8: Assessment
console.log('\n\n📖 Testing Lesson 8: Module Assessment\n');
const lesson8 = grade5Module5CPALessons[7];

console.log('Title (EN):', lesson8.introduction?.title.en);
console.log('Title (VI):', lesson8.introduction?.title.vi);

console.log('\n📝 Summary:');
console.log('Title (EN):', lesson8.summary?.title.en);
console.log('Title (VI):', lesson8.summary?.title.vi);
console.log('\nKey Points:');
lesson8.summary?.keyPoints.forEach((point, index) => {
  console.log(`  ${index + 1}. (EN) ${point.en}`);
  console.log(`     (VI) ${point.vi}`);
});

console.log('\nVocabulary Review:');
lesson8.summary?.vocabularyReview.forEach(vocab => {
  console.log(`  • ${vocab.word} → ${vocab.translation}`);
  console.log(`    (EN) ${vocab.example.en}`);
  console.log(`    (VI) ${vocab.example.vi}`);
});

// Test all lessons structure
console.log('\n\n═══════════════════════════════════════════════════════════════');
console.log('  STRUCTURE TEST - ALL LESSONS');
console.log('═══════════════════════════════════════════════════════════════\n');

grade5Module5CPALessons.forEach((lesson, index) => {
  const lessonNum = index + 1;
  console.log(`Lesson ${lessonNum}: ${lesson.introduction?.title.en}`);
  
  // Count exercise types
  const types = {
    MULTIPLE_CHOICE: 0,
    DRAG_DROP: 0,
    MATCHING: 0
  };
  
  lesson.exercises.forEach(ex => {
    if (ex.type === ExerciseType.MULTIPLE_CHOICE) types.MULTIPLE_CHOICE++;
    if (ex.type === ExerciseType.DRAG_DROP) types.DRAG_DROP++;
    if (ex.type === ExerciseType.MATCHING) types.MATCHING++;
  });
  
  console.log(`  Exercises: ${lesson.exercises.length}`);
  console.log(`  Types: MC=${types.MULTIPLE_CHOICE}, DD=${types.DRAG_DROP}, M=${types.MATCHING}`);
  console.log(`  Has Summary: ${lesson.summary ? 'Yes' : 'No'}`);
  console.log(`  Key Points: ${lesson.summary?.keyPoints.length || 0}`);
  console.log(`  Vocabulary: ${lesson.summary?.vocabularyReview.length || 0}`);
  console.log('');
});

// Test bilingual consistency
console.log('═══════════════════════════════════════════════════════════════');
console.log('  BILINGUAL CONSISTENCY TEST');
console.log('═══════════════════════════════════════════════════════════════\n');

let bilingualIssues = 0;

grade5Module5CPALessons.forEach((lesson, lessonIndex) => {
  lesson.exercises.forEach((exercise, exIndex) => {
    // Check question
    if (!exercise.question.en || !exercise.question.vi) {
      console.log(`❌ Lesson ${lessonIndex + 1}, Exercise ${exIndex + 1}: Missing bilingual question`);
      bilingualIssues++;
    }
    
    // Check explanation
    if (!exercise.explanation?.en || !exercise.explanation?.vi) {
      console.log(`⚠️  Lesson ${lessonIndex + 1}, Exercise ${exIndex + 1}: Missing bilingual explanation`);
      bilingualIssues++;
    }
    
    // Check options for multiple choice
    if (exercise.type === ExerciseType.MULTIPLE_CHOICE) {
      exercise.options?.forEach((opt, optIndex) => {
        if (typeof opt.content === 'object') {
          if (!opt.content.en || !opt.content.vi) {
            console.log(`❌ Lesson ${lessonIndex + 1}, Exercise ${exIndex + 1}, Option ${optIndex + 1}: Missing bilingual content`);
            bilingualIssues++;
          }
        }
      });
    }
  });
});

if (bilingualIssues === 0) {
  console.log('✅ All content is properly bilingual!');
} else {
  console.log(`⚠️  Found ${bilingualIssues} bilingual issues`);
}

// Test XP calculation
console.log('\n═══════════════════════════════════════════════════════════════');
console.log('  XP CALCULATION TEST');
console.log('═══════════════════════════════════════════════════════════════\n');

let totalModuleXP = 0;
grade5Module5CPALessons.forEach((lesson, index) => {
  let lessonXP = 0;
  lesson.exercises.forEach(ex => {
    lessonXP += ex.xpReward;
  });
  totalModuleXP += lessonXP;
  console.log(`Lesson ${index + 1}: ${lessonXP} XP ${lessonXP === 120 ? '✅' : '❌'}`);
});

console.log(`\nTotal Module XP: ${totalModuleXP} ${totalModuleXP === 960 ? '✅' : '❌'}`);

console.log('\n═══════════════════════════════════════════════════════════════');
console.log('✅ CONTENT TEST COMPLETE');
console.log('═══════════════════════════════════════════════════════════════\n');
