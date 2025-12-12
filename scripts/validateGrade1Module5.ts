/**
 * Validation Script for Grade 1 Module 5
 * Tests CPA progression and exercise balance
 */

import { grade1Module5CPALessons } from '../data/lessons/grade1-module5-cpa';
import { CPAProgressionValidator } from '../utils/validators/CPAProgressionValidator';
import { ExerciseTypeBalancer } from '../utils/validators/ExerciseTypeBalancer';

console.log('='.repeat(80));
console.log('GRADE 1 MODULE 5 VALIDATION');
console.log('Module: Measurement and Data');
console.log('='.repeat(80));
console.log('');

let totalScore = 0;
let passedLessons = 0;

grade1Module5CPALessons.forEach((lesson, index) => {
  console.log(`\nLesson ${index + 1}: ${lesson.introduction?.title.en || 'Untitled'}`);
  console.log('-'.repeat(80));
  
  // Validate CPA Progression
  const cpaResult = CPAProgressionValidator.validateLesson(lesson);
  console.log(`\n✓ CPA Progression: ${cpaResult.isValid ? 'PASS' : 'FAIL'}`);
  if (cpaResult.errors.length > 0) {
    console.log('  Errors:', cpaResult.errors.join(', '));
  }
  if (cpaResult.warnings.length > 0) {
    console.log('  Warnings:', cpaResult.warnings.join(', '));
  }
  console.log(`  Score: ${cpaResult.score}/100`);
  
  // Validate Exercise Balance
  const balanceResult = ExerciseTypeBalancer.analyzeLesson(lesson);
  console.log(`\n✓ Exercise Balance: ${balanceResult.isBalanced ? 'PASS' : 'FAIL'}`);
  console.log(`  Concrete: ${balanceResult.concreteCount}/2`);
  console.log(`  Pictorial: ${balanceResult.pictorialCount}/2`);
  console.log(`  Abstract: ${balanceResult.abstractCount}/2`);
  console.log(`  Word Problem: ${balanceResult.wordProblemCount}/1`);
  console.log(`  Review: ${balanceResult.reviewCount}/1`);
  
  if (balanceResult.suggestions.length > 0) {
    console.log('  Suggestions:', balanceResult.suggestions.join(', '));
  }
  
  // Calculate lesson score
  const lessonScore = (cpaResult.score + (balanceResult.isBalanced ? 100 : 50)) / 2;
  totalScore += lessonScore;
  
  if (cpaResult.isValid && balanceResult.isBalanced) {
    passedLessons++;
    console.log(`\n✅ LESSON ${index + 1} PASSED (Score: ${lessonScore.toFixed(0)}/100)`);
  } else {
    console.log(`\n❌ LESSON ${index + 1} NEEDS IMPROVEMENT (Score: ${lessonScore.toFixed(0)}/100)`);
  }
});

const averageScore = totalScore / grade1Module5CPALessons.length;

console.log('\n' + '='.repeat(80));
console.log('FINAL RESULTS');
console.log('='.repeat(80));
console.log(`Total Lessons: ${grade1Module5CPALessons.length}`);
console.log(`Passed: ${passedLessons}/${grade1Module5CPALessons.length}`);
console.log(`Average Score: ${averageScore.toFixed(0)}/100`);
console.log('');

if (passedLessons === grade1Module5CPALessons.length && averageScore >= 90) {
  console.log('🎉 EXCELLENT! Module 5 meets all quality standards!');
  console.log('🎊 GRADE 1 COMPLETE! All 40 lessons finished!');
} else if (passedLessons === grade1Module5CPALessons.length) {
  console.log('✅ GOOD! All lessons pass, but some improvements possible.');
} else {
  console.log('⚠️  NEEDS WORK! Some lessons need improvement.');
}

console.log('='.repeat(80));
