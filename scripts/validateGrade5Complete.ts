/**
 * Complete Validation Script for Grade 5
 * Validates all 5 modules
 */

import { grade5Module1CPALessons } from '../data/lessons/grade5-module1-cpa';
import { grade5Module2CPALessons } from '../data/lessons/grade5-module2-cpa';
import { grade5Module3CPALessons } from '../data/lessons/grade5-module3-cpa';
import { grade5Module4CPALessons } from '../data/lessons/grade5-module4-cpa';
import { grade5Module5CPALessons } from '../data/lessons/grade5-module5-cpa';
import { LessonContent, ExerciseType, DifficultyLevel } from '../types/exercise';

interface ModuleValidation {
  moduleName: string;
  lessons: LessonContent[];
  isValid: boolean;
  errors: string[];
  warnings: string[];
  stats: {
    lessonCount: number;
    exerciseCount: number;
    totalXP: number;
  };
}

interface GradeValidation {
  grade: number;
  modules: ModuleValidation[];
  isValid: boolean;
  totalStats: {
    moduleCount: number;
    lessonCount: number;
    exerciseCount: number;
    totalXP: number;
  };
}

function validateModule(moduleName: string, lessons: LessonContent[]): ModuleValidation {
  const validation: ModuleValidation = {
    moduleName,
    lessons,
    isValid: true,
    errors: [],
    warnings: [],
    stats: {
      lessonCount: 0,
      exerciseCount: 0,
      totalXP: 0
    }
  };

  // Check lesson count
  if (lessons.length !== 8) {
    validation.errors.push(`Expected 8 lessons, found ${lessons.length}`);
    validation.isValid = false;
  }

  validation.stats.lessonCount = lessons.length;

  // Validate each lesson
  lessons.forEach((lesson, index) => {
    const lessonNum = index + 1;

    // Check exercise count
    if (lesson.exercises.length !== 8) {
      validation.errors.push(`Lesson ${lessonNum}: Expected 8 exercises, found ${lesson.exercises.length}`);
      validation.isValid = false;
    }

    // Check CPA distribution
    const difficulties = lesson.exercises.map(ex => ex.difficulty);
    const easyCount = difficulties.filter(d => d === DifficultyLevel.EASY).length;
    const mediumCount = difficulties.filter(d => d === DifficultyLevel.MEDIUM).length;
    const hardCount = difficulties.filter(d => d === DifficultyLevel.HARD).length;

    if (easyCount !== 2 || mediumCount !== 4 || hardCount !== 2) {
      validation.errors.push(`Lesson ${lessonNum}: Invalid CPA distribution (${easyCount}-${mediumCount}-${hardCount})`);
      validation.isValid = false;
    }

    // Calculate XP
    let lessonXP = 0;
    lesson.exercises.forEach(ex => {
      lessonXP += ex.xpReward;
      validation.stats.totalXP += ex.xpReward;

      // Check bilingual content
      if (!ex.question.en || !ex.question.vi) {
        validation.errors.push(`Lesson ${lessonNum}: Missing bilingual question`);
        validation.isValid = false;
      }
    });

    if (lessonXP !== 120) {
      validation.errors.push(`Lesson ${lessonNum}: Expected 120 XP, found ${lessonXP}`);
      validation.isValid = false;
    }

    validation.stats.exerciseCount += lesson.exercises.length;
  });

  return validation;
}

function validateGrade5(): GradeValidation {
  console.log('═══════════════════════════════════════════════════════════════');
  console.log('  GRADE 5 COMPLETE VALIDATION');
  console.log('  All 5 Modules');
  console.log('═══════════════════════════════════════════════════════════════\n');

  const gradeValidation: GradeValidation = {
    grade: 5,
    modules: [],
    isValid: true,
    totalStats: {
      moduleCount: 5,
      lessonCount: 0,
      exerciseCount: 0,
      totalXP: 0
    }
  };

  // Validate each module
  const modules = [
    { name: 'Module 1: Advanced Multiplication and Division', lessons: grade5Module1CPALessons },
    { name: 'Module 2: Fractions and Decimals', lessons: grade5Module2CPALessons },
    { name: 'Module 3: Ratios and Percentages', lessons: grade5Module3CPALessons },
    { name: 'Module 4: Measurement and Data', lessons: grade5Module4CPALessons },
    { name: 'Module 5: Coordinate Planes and Advanced Geometry', lessons: grade5Module5CPALessons }
  ];

  modules.forEach((module, index) => {
    console.log(`\n📦 Validating ${module.name}...`);
    const validation = validateModule(module.name, module.lessons);
    gradeValidation.modules.push(validation);

    if (validation.isValid) {
      console.log(`✅ ${module.name}: PASSED`);
      console.log(`   Lessons: ${validation.stats.lessonCount}/8`);
      console.log(`   Exercises: ${validation.stats.exerciseCount}/64`);
      console.log(`   XP: ${validation.stats.totalXP}/960`);
    } else {
      console.log(`❌ ${module.name}: FAILED`);
      validation.errors.forEach(error => console.log(`   - ${error}`));
      gradeValidation.isValid = false;
    }

    // Accumulate stats
    gradeValidation.totalStats.lessonCount += validation.stats.lessonCount;
    gradeValidation.totalStats.exerciseCount += validation.stats.exerciseCount;
    gradeValidation.totalStats.totalXP += validation.stats.totalXP;
  });

  return gradeValidation;
}

// Run validation
const result = validateGrade5();

console.log('\n═══════════════════════════════════════════════════════════════');
console.log('  GRADE 5 SUMMARY');
console.log('═══════════════════════════════════════════════════════════════\n');

console.log('📊 Total Statistics:');
console.log(`  Modules: ${result.totalStats.moduleCount}/5`);
console.log(`  Lessons: ${result.totalStats.lessonCount}/40`);
console.log(`  Exercises: ${result.totalStats.exerciseCount}/320`);
console.log(`  Total XP: ${result.totalStats.totalXP}/4800`);

console.log('\n📈 Module Status:');
result.modules.forEach((module, index) => {
  const status = module.isValid ? '✅' : '❌';
  console.log(`  ${status} Module ${index + 1}: ${module.stats.lessonCount} lessons, ${module.stats.exerciseCount} exercises, ${module.stats.totalXP} XP`);
});

// Check expected totals
const allChecks = [
  { name: 'Module count', actual: result.totalStats.moduleCount, expected: 5 },
  { name: 'Lesson count', actual: result.totalStats.lessonCount, expected: 40 },
  { name: 'Exercise count', actual: result.totalStats.exerciseCount, expected: 320 },
  { name: 'Total XP', actual: result.totalStats.totalXP, expected: 4800 }
];

console.log('\n✓ Validation Checks:');
let allPassed = true;
allChecks.forEach(check => {
  const passed = check.actual === check.expected;
  const status = passed ? '✅' : '❌';
  console.log(`  ${status} ${check.name}: ${check.actual}/${check.expected}`);
  if (!passed) allPassed = false;
});

console.log('\n═══════════════════════════════════════════════════════════════');
if (result.isValid && allPassed) {
  console.log('✅ GRADE 5 VALIDATION PASSED - All modules ready!');
  console.log('🎉 Grade 5 is 100% complete and validated!');
} else {
  console.log('❌ GRADE 5 VALIDATION FAILED - Please fix errors');
}
console.log('═══════════════════════════════════════════════════════════════\n');

export { validateGrade5, GradeValidation };
