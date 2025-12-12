/**
 * Validate All Lessons Script
 * 
 * This script validates all lessons in the curriculum for:
 * 1. CPA Progression (Concrete → Pictorial → Abstract)
 * 2. Exercise Type Balance (2-2-2-1-1 distribution)
 * 3. Quality Standards
 * 
 * Usage:
 *   npx ts-node scripts/validateAllLessons.ts
 */

import { CPAProgressionValidator } from '../utils/validators/CPAProgressionValidator.js';
import { ExerciseTypeBalancer } from '../utils/validators/ExerciseTypeBalancer.js';
import { LessonContent } from '../types/exercise.js';

// Import sample lesson for testing
import { sampleVisualModelsLesson } from '../data/lessons/sample-visual-models-lesson.js';

/**
 * Main validation function
 */
function validateAllLessons() {
  console.log('\n╔════════════════════════════════════════════════════════════╗');
  console.log('║         CURRICULUM VALIDATION REPORT                      ║');
  console.log('╚════════════════════════════════════════════════════════════╝\n');

  // For now, we'll validate the sample lesson
  // TODO: Import and validate all Grade 1-5 lessons
  const lessonsToValidate: LessonContent[] = [
    sampleVisualModelsLesson
  ];

  console.log(`📚 Total Lessons to Validate: ${lessonsToValidate.length}\n`);

  // Validate CPA Progression
  console.log('═══════════════════════════════════════════════════════════');
  console.log('1️⃣  CPA PROGRESSION VALIDATION');
  console.log('═══════════════════════════════════════════════════════════\n');

  const cpaResults = CPAProgressionValidator.validateLessons(lessonsToValidate);
  
  console.log(`✅ Valid Lessons:   ${cpaResults.validLessons}/${cpaResults.totalLessons}`);
  console.log(`❌ Invalid Lessons: ${cpaResults.invalidLessons}/${cpaResults.totalLessons}`);
  console.log(`📊 Average Score:   ${cpaResults.averageScore}/100\n`);

  // Show detailed reports for each lesson
  lessonsToValidate.forEach(lesson => {
    const report = CPAProgressionValidator.generateReport(lesson);
    console.log(report);

    // Show suggestions if needed
    const suggestions = CPAProgressionValidator.getSuggestions(lesson);
    if (suggestions.length > 0 && !suggestions[0].includes('perfect')) {
      console.log('💡 Suggestions:');
      suggestions.forEach((suggestion, i) => {
        console.log(`  ${i + 1}. ${suggestion}`);
      });
      console.log('\n');
    }
  });

  // Validate Exercise Balance
  console.log('═══════════════════════════════════════════════════════════');
  console.log('2️⃣  EXERCISE BALANCE VALIDATION');
  console.log('═══════════════════════════════════════════════════════════\n');

  const balanceResults = ExerciseTypeBalancer.validateLessons(lessonsToValidate);
  
  console.log(`✅ Balanced Lessons:   ${balanceResults.balancedLessons}/${balanceResults.totalLessons}`);
  console.log(`❌ Unbalanced Lessons: ${balanceResults.unbalancedLessons}/${balanceResults.totalLessons}`);
  console.log(`📊 Average Score:      ${balanceResults.averageScore}/100\n`);

  // Show detailed balance reports
  lessonsToValidate.forEach(lesson => {
    const report = ExerciseTypeBalancer.generateReport(lesson);
    console.log(report);
  });

  // Quality Standards Check
  console.log('═══════════════════════════════════════════════════════════');
  console.log('3️⃣  QUALITY STANDARDS CHECK');
  console.log('═══════════════════════════════════════════════════════════\n');

  lessonsToValidate.forEach(lesson => {
    const quality = ExerciseTypeBalancer.meetsQualityStandards(lesson);
    const status = quality.passes ? '✅ PASS' : '❌ FAIL';
    
    console.log(`Lesson: ${lesson.lessonId}`);
    console.log(`Status: ${status}`);
    console.log(`Score:  ${quality.score}/100\n`);

    if (quality.issues.length > 0) {
      console.log('Issues:');
      quality.issues.forEach((issue, i) => {
        console.log(`  ${i + 1}. ${issue}`);
      });
      console.log('\n');
    }
  });

  // Summary
  console.log('═══════════════════════════════════════════════════════════');
  console.log('📋 SUMMARY');
  console.log('═══════════════════════════════════════════════════════════\n');

  const overallCPAScore = cpaResults.averageScore;
  const overallBalanceScore = balanceResults.averageScore;
  const overallScore = (overallCPAScore + overallBalanceScore) / 2;

  console.log(`CPA Progression Score:  ${overallCPAScore}/100`);
  console.log(`Exercise Balance Score: ${overallBalanceScore}/100`);
  console.log(`Overall Score:          ${Math.round(overallScore * 10) / 10}/100\n`);

  let grade = '';
  if (overallScore >= 90) grade = 'A+ (Excellent)';
  else if (overallScore >= 80) grade = 'A (Very Good)';
  else if (overallScore >= 70) grade = 'B (Good)';
  else if (overallScore >= 60) grade = 'C (Needs Improvement)';
  else grade = 'D (Requires Major Revision)';

  console.log(`Grade: ${grade}\n`);

  // Next Steps
  console.log('═══════════════════════════════════════════════════════════');
  console.log('🎯 NEXT STEPS');
  console.log('═══════════════════════════════════════════════════════════\n');

  if (cpaResults.invalidLessons > 0) {
    console.log(`1. Fix ${cpaResults.invalidLessons} lesson(s) with CPA progression issues`);
  }

  if (balanceResults.unbalancedLessons > 0) {
    console.log(`2. Rebalance ${balanceResults.unbalancedLessons} lesson(s) to follow 2-2-2-1-1 distribution`);
  }

  if (overallScore < 80) {
    console.log('3. Review and improve lessons to reach 80+ score');
  }

  if (overallScore >= 90) {
    console.log('✨ Excellent work! Curriculum meets high quality standards.');
  }

  console.log('\n');
}

// Run validation
try {
  validateAllLessons();
} catch (error) {
  console.error('❌ Validation failed:', error);
  process.exit(1);
}
