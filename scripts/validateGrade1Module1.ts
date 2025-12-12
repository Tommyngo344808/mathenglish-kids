/**
 * Validate Grade 1 Module 1 - All 8 Lessons
 * 
 * This script validates all lessons in Grade 1 Module 1
 * to ensure they meet CPA standards and quality requirements
 */

import { CPAProgressionValidator } from '../utils/validators/CPAProgressionValidator';
import { ExerciseTypeBalancer } from '../utils/validators/ExerciseTypeBalancer';
import { grade1Module1CPALessons } from '../data/lessons/grade1-module1-cpa';

console.log('\n╔════════════════════════════════════════════════════════════╗');
console.log('║  GRADE 1 MODULE 1 - VALIDATION REPORT                     ║');
console.log('║  All 8 Lessons: Numbers to 20                             ║');
console.log('╚════════════════════════════════════════════════════════════╝\n');

const lessonNames = [
  'Lesson 1: Numbers 1-5',
  'Lesson 2: Numbers 6-10',
  'Lesson 3: Numbers 11-15',
  'Lesson 4: Numbers 16-20',
  'Lesson 5: Comparing Numbers',
  'Lesson 6: Ordering Numbers',
  'Lesson 7: Mid-Module Review',
  'Lesson 8: Module Assessment'
];

let totalScore = 0;
let passCount = 0;
const results: any[] = [];

grade1Module1CPALessons.forEach((lesson, index) => {
  console.log(`\n${'='.repeat(60)}`);
  console.log(`📚 ${lessonNames[index]}`);
  console.log(`${'='.repeat(60)}\n`);

  // CPA Progression Check
  console.log('1️⃣  CPA PROGRESSION:');
  const cpaResult = CPAProgressionValidator.validateLesson(lesson);
  const cpaValid = cpaResult.isValid;
  console.log(`   ${cpaValid ? '✅ VALID' : '❌ INVALID'}\n`);

  // Exercise Balance Check
  console.log('2️⃣  EXERCISE BALANCE:');
  const balanceReport = ExerciseTypeBalancer.analyzeLesson(lesson);
  const balanced = balanceReport.isBalanced;
  console.log(`   ${balanced ? '✅ BALANCED' : '❌ UNBALANCED'}\n`);

  // Quality Standards Check
  console.log('3️⃣  QUALITY STANDARDS:');
  const quality = ExerciseTypeBalancer.meetsQualityStandards(lesson);
  console.log(`   Score: ${quality.score}/100`);
  console.log(`   Status: ${quality.passes ? '✅ PASS' : '❌ FAIL'}\n`);

  if (quality.issues.length > 0) {
    console.log('   ⚠️  Issues:');
    quality.issues.forEach(issue => console.log(`      - ${issue}`));
    console.log('');
  }

  // Store results
  results.push({
    lesson: lessonNames[index],
    cpaValid,
    balanced,
    score: quality.score,
    passes: quality.passes,
    issues: quality.issues
  });

  totalScore += quality.score;
  if (quality.passes) passCount++;
});

// Summary
console.log('\n╔════════════════════════════════════════════════════════════╗');
console.log('║  SUMMARY                                                   ║');
console.log('╚════════════════════════════════════════════════════════════╝\n');

console.log(`📊 Overall Statistics:`);
console.log(`   Total Lessons: ${grade1Module1CPALessons.length}`);
console.log(`   Passed: ${passCount}/${grade1Module1CPALessons.length}`);
console.log(`   Average Score: ${Math.round(totalScore / grade1Module1CPALessons.length)}/100\n`);

console.log(`🎯 Lesson Status:`);
results.forEach((result, index) => {
  const status = result.passes ? '✅' : '❌';
  console.log(`   ${status} ${result.lesson}: ${result.score}/100`);
});

console.log('\n');

if (passCount === grade1Module1CPALessons.length) {
  console.log('🎉 CONGRATULATIONS! All lessons meet quality standards! 🎉\n');
} else {
  console.log(`⚠️  ${grade1Module1CPALessons.length - passCount} lesson(s) need improvement.\n`);
}

console.log('═'.repeat(60));
console.log('Validation Complete!');
console.log('═'.repeat(60) + '\n');
