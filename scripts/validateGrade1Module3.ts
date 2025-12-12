/**
 * Validate Grade 1 Module 3 - All 8 Lessons
 */

import { CPAProgressionValidator } from '../utils/validators/CPAProgressionValidator';
import { ExerciseTypeBalancer } from '../utils/validators/ExerciseTypeBalancer';
import { grade1Module3CPALessons } from '../data/lessons/grade1-module3-cpa';

console.log('\n╔════════════════════════════════════════════════════════════╗');
console.log('║  GRADE 1 MODULE 3 - VALIDATION REPORT                     ║');
console.log('║  All 8 Lessons: Place Value and Comparison                ║');
console.log('╚════════════════════════════════════════════════════════════╝\n');

const lessonNames = [
  'Lesson 1: Understanding Tens and Ones',
  'Lesson 2: Base-10 Blocks',
  'Lesson 3: Comparing Two-Digit Numbers',
  'Lesson 4: Ordering Numbers to 100',
  'Lesson 5: Skip Counting',
  'Lesson 6: Number Patterns',
  'Lesson 7: Mid-Module Review',
  'Lesson 8: Module Assessment'
];

let totalScore = 0;
let passCount = 0;
const results: any[] = [];

grade1Module3CPALessons.forEach((lesson, index) => {
  console.log(`\n${'='.repeat(60)}`);
  console.log(`📚 ${lessonNames[index]}`);
  console.log(`${'='.repeat(60)}\n`);

  console.log('1️⃣  CPA PROGRESSION:');
  const cpaResult = CPAProgressionValidator.validateLesson(lesson);
  const cpaValid = cpaResult.isValid;
  console.log(`   ${cpaValid ? '✅ VALID' : '❌ INVALID'}\n`);

  console.log('2️⃣  EXERCISE BALANCE:');
  const balanceReport = ExerciseTypeBalancer.analyzeLesson(lesson);
  const balanced = balanceReport.isBalanced;
  console.log(`   ${balanced ? '✅ BALANCED' : '❌ UNBALANCED'}\n`);

  console.log('3️⃣  QUALITY STANDARDS:');
  const quality = ExerciseTypeBalancer.meetsQualityStandards(lesson);
  console.log(`   Score: ${quality.score}/100`);
  console.log(`   Status: ${quality.passes ? '✅ PASS' : '❌ FAIL'}\n`);

  if (quality.issues.length > 0) {
    console.log('   ⚠️  Issues:');
    quality.issues.forEach(issue => console.log(`      - ${issue}`));
    console.log('');
  }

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

console.log('\n╔════════════════════════════════════════════════════════════╗');
console.log('║  SUMMARY                                                   ║');
console.log('╚════════════════════════════════════════════════════════════╝\n');

console.log(`📊 Overall Statistics:`);
console.log(`   Total Lessons: ${grade1Module3CPALessons.length}`);
console.log(`   Passed: ${passCount}/${grade1Module3CPALessons.length}`);
console.log(`   Average Score: ${Math.round(totalScore / grade1Module3CPALessons.length)}/100\n`);

console.log(`🎯 Lesson Status:`);
results.forEach((result) => {
  const status = result.passes ? '✅' : '❌';
  console.log(`   ${status} ${result.lesson}: ${result.score}/100`);
});

console.log('\n');

if (passCount === grade1Module3CPALessons.length) {
  console.log('🎉 CONGRATULATIONS! All lessons meet quality standards! 🎉\n');
} else {
  console.log(`⚠️  ${grade1Module3CPALessons.length - passCount} lesson(s) need improvement.\n`);
}

console.log('═'.repeat(60));
console.log('Validation Complete!');
console.log('═'.repeat(60) + '\n');
