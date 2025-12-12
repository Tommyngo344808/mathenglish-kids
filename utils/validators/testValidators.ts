/**
 * Test Validators
 * 
 * Simple test file to validate the sample lesson
 */

import { CPAProgressionValidator } from './CPAProgressionValidator';
import { ExerciseTypeBalancer } from './ExerciseTypeBalancer';
import { sampleVisualModelsLesson } from '../../data/lessons/sample-visual-models-lesson';

console.log('\n=== Testing Validators ===\n');

// Test CPA Progression
console.log('1. CPA Progression Validation:');
const cpaReport = CPAProgressionValidator.generateReport(sampleVisualModelsLesson);
console.log(cpaReport);

// Test Exercise Balance
console.log('2. Exercise Balance Validation:');
const balanceReport = ExerciseTypeBalancer.generateReport(sampleVisualModelsLesson);
console.log(balanceReport);

// Test Quality Standards
console.log('3. Quality Standards:');
const quality = ExerciseTypeBalancer.meetsQualityStandards(sampleVisualModelsLesson);
console.log(`Score: ${quality.score}/100`);
console.log(`Passes: ${quality.passes ? 'YES ✅' : 'NO ❌'}`);
if (quality.issues.length > 0) {
  console.log('Issues:');
  quality.issues.forEach(issue => console.log(`  - ${issue}`));
}

console.log('\n=== Test Complete ===\n');
