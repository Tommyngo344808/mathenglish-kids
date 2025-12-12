/**
 * Complete Validation Script for All Grades (1-5)
 * Validates entire curriculum: 25 modules, 200 lessons, 1,600 exercises
 */

import { grade1Module1CPALessons } from '../data/lessons/grade1-module1-cpa';
import { grade1Module2CPALessons } from '../data/lessons/grade1-module2-cpa';
import { grade1Module3CPALessons } from '../data/lessons/grade1-module3-cpa';
import { grade1Module4CPALessons } from '../data/lessons/grade1-module4-cpa';
import { grade1Module5CPALessons } from '../data/lessons/grade1-module5-cpa';

import { grade2Module1CPALessons } from '../data/lessons/grade2-module1-cpa';
import { grade2Module2CPALessons } from '../data/lessons/grade2-module2-cpa';
import { grade2Module3CPALessons } from '../data/lessons/grade2-module3-cpa';
import { grade2Module4CPALessons } from '../data/lessons/grade2-module4-cpa';
import { grade2Module5CPALessons } from '../data/lessons/grade2-module5-cpa';

import { grade3Module1CPALessons } from '../data/lessons/grade3-module1-cpa';
import { grade3Module2CPALessons } from '../data/lessons/grade3-module2-cpa';
import { grade3Module3CPALessons } from '../data/lessons/grade3-module3-cpa';
import { grade3Module4CPALessons } from '../data/lessons/grade3-module4-cpa';
import { grade3Module5CPALessons } from '../data/lessons/grade3-module5-cpa';

import { grade4Module1CPALessons } from '../data/lessons/grade4-module1-cpa';
import { grade4Module2CPALessons } from '../data/lessons/grade4-module2-cpa';
import { grade4Module3CPALessons } from '../data/lessons/grade4-module3-cpa';
import { grade4Module4CPALessons } from '../data/lessons/grade4-module4-cpa';
import { grade4Module5CPALessons } from '../data/lessons/grade4-module5-cpa';

import { grade5Module1CPALessons } from '../data/lessons/grade5-module1-cpa';
import { grade5Module2CPALessons } from '../data/lessons/grade5-module2-cpa';
import { grade5Module3CPALessons } from '../data/lessons/grade5-module3-cpa';
import { grade5Module4CPALessons } from '../data/lessons/grade5-module4-cpa';
import { grade5Module5CPALessons } from '../data/lessons/grade5-module5-cpa';

import { LessonContent, DifficultyLevel } from '../types/exercise';

interface ModuleValidation {
  moduleName: string;
  lessons: LessonContent[];
  isValid: boolean;
  errors: string[];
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

interface CurriculumValidation {
  grades: GradeValidation[];
  isValid: boolean;
  totalStats: {
    gradeCount: number;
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

function validateGrade(grade: number, modules: { name: string; lessons: LessonContent[] }[]): GradeValidation {
  const gradeValidation: GradeValidation = {
    grade,
    modules: [],
    isValid: true,
    totalStats: {
      moduleCount: modules.length,
      lessonCount: 0,
      exerciseCount: 0,
      totalXP: 0
    }
  };

  modules.forEach(module => {
    const validation = validateModule(module.name, module.lessons);
    gradeValidation.modules.push(validation);

    if (!validation.isValid) {
      gradeValidation.isValid = false;
    }

    gradeValidation.totalStats.lessonCount += validation.stats.lessonCount;
    gradeValidation.totalStats.exerciseCount += validation.stats.exerciseCount;
    gradeValidation.totalStats.totalXP += validation.stats.totalXP;
  });

  return gradeValidation;
}

function validateAllGrades(): CurriculumValidation {
  console.log('═══════════════════════════════════════════════════════════════');
  console.log('  COMPLETE CURRICULUM VALIDATION');
  console.log('  Grades 1-5 | 25 Modules | 200 Lessons | 1,600 Exercises');
  console.log('═══════════════════════════════════════════════════════════════\n');

  const curriculumValidation: CurriculumValidation = {
    grades: [],
    isValid: true,
    totalStats: {
      gradeCount: 5,
      moduleCount: 0,
      lessonCount: 0,
      exerciseCount: 0,
      totalXP: 0
    }
  };

  // Define all grades and modules
  const allGrades = [
    {
      grade: 1,
      modules: [
        { name: 'Module 1: Numbers to 10', lessons: grade1Module1CPALessons },
        { name: 'Module 2: Addition and Subtraction to 10', lessons: grade1Module2CPALessons },
        { name: 'Module 3: Numbers to 20', lessons: grade1Module3CPALessons },
        { name: 'Module 4: Addition and Subtraction to 20', lessons: grade1Module4CPALessons },
        { name: 'Module 5: Numbers to 100', lessons: grade1Module5CPALessons }
      ]
    },
    {
      grade: 2,
      modules: [
        { name: 'Module 1: Numbers to 1000', lessons: grade2Module1CPALessons },
        { name: 'Module 2: Addition and Subtraction', lessons: grade2Module2CPALessons },
        { name: 'Module 3: Multiplication and Division', lessons: grade2Module3CPALessons },
        { name: 'Module 4: Measurement', lessons: grade2Module4CPALessons },
        { name: 'Module 5: Geometry', lessons: grade2Module5CPALessons }
      ]
    },
    {
      grade: 3,
      modules: [
        { name: 'Module 1: Numbers to 10,000', lessons: grade3Module1CPALessons },
        { name: 'Module 2: Multiplication and Division', lessons: grade3Module2CPALessons },
        { name: 'Module 3: Fractions', lessons: grade3Module3CPALessons },
        { name: 'Module 4: Measurement and Time', lessons: grade3Module4CPALessons },
        { name: 'Module 5: Geometry and Perimeter', lessons: grade3Module5CPALessons }
      ]
    },
    {
      grade: 4,
      modules: [
        { name: 'Module 1: Large Numbers', lessons: grade4Module1CPALessons },
        { name: 'Module 2: Multiplication and Division', lessons: grade4Module2CPALessons },
        { name: 'Module 3: Fractions and Decimals', lessons: grade4Module3CPALessons },
        { name: 'Module 4: Measurement', lessons: grade4Module4CPALessons },
        { name: 'Module 5: Geometry and Measurement', lessons: grade4Module5CPALessons }
      ]
    },
    {
      grade: 5,
      modules: [
        { name: 'Module 1: Advanced Multiplication and Division', lessons: grade5Module1CPALessons },
        { name: 'Module 2: Fractions and Decimals', lessons: grade5Module2CPALessons },
        { name: 'Module 3: Ratios and Percentages', lessons: grade5Module3CPALessons },
        { name: 'Module 4: Measurement and Data', lessons: grade5Module4CPALessons },
        { name: 'Module 5: Coordinate Planes and Geometry', lessons: grade5Module5CPALessons }
      ]
    }
  ];

  // Validate each grade
  allGrades.forEach(gradeData => {
    console.log(`\n${'='.repeat(67)}`);
    console.log(`📚 VALIDATING GRADE ${gradeData.grade}`);
    console.log(`${'='.repeat(67)}\n`);

    const gradeValidation = validateGrade(gradeData.grade, gradeData.modules);
    curriculumValidation.grades.push(gradeValidation);

    if (gradeValidation.isValid) {
      console.log(`✅ Grade ${gradeData.grade}: PASSED`);
    } else {
      console.log(`❌ Grade ${gradeData.grade}: FAILED`);
      curriculumValidation.isValid = false;
    }

    console.log(`   Modules: ${gradeValidation.totalStats.moduleCount}/5`);
    console.log(`   Lessons: ${gradeValidation.totalStats.lessonCount}/40`);
    console.log(`   Exercises: ${gradeValidation.totalStats.exerciseCount}/320`);
    console.log(`   XP: ${gradeValidation.totalStats.totalXP}/4800`);

    // Show module status
    gradeValidation.modules.forEach((module, index) => {
      const status = module.isValid ? '✅' : '❌';
      console.log(`   ${status} Module ${index + 1}: ${module.stats.lessonCount}L, ${module.stats.exerciseCount}E, ${module.stats.totalXP}XP`);
      if (!module.isValid && module.errors.length > 0) {
        module.errors.forEach(error => console.log(`      - ${error}`));
      }
    });

    // Accumulate totals
    curriculumValidation.totalStats.moduleCount += gradeValidation.totalStats.moduleCount;
    curriculumValidation.totalStats.lessonCount += gradeValidation.totalStats.lessonCount;
    curriculumValidation.totalStats.exerciseCount += gradeValidation.totalStats.exerciseCount;
    curriculumValidation.totalStats.totalXP += gradeValidation.totalStats.totalXP;
  });

  return curriculumValidation;
}

// Run validation
const result = validateAllGrades();

console.log('\n═══════════════════════════════════════════════════════════════');
console.log('  CURRICULUM SUMMARY');
console.log('═══════════════════════════════════════════════════════════════\n');

console.log('📊 Total Statistics:');
console.log(`  Grades: ${result.totalStats.gradeCount}/5`);
console.log(`  Modules: ${result.totalStats.moduleCount}/25`);
console.log(`  Lessons: ${result.totalStats.lessonCount}/200`);
console.log(`  Exercises: ${result.totalStats.exerciseCount}/1600`);
console.log(`  Total XP: ${result.totalStats.totalXP}/24000`);

console.log('\n📈 Grade-by-Grade Status:');
result.grades.forEach(grade => {
  const status = grade.isValid ? '✅' : '❌';
  const percentage = Math.round((grade.totalStats.lessonCount / 40) * 100);
  console.log(`  ${status} Grade ${grade.grade}: ${grade.totalStats.lessonCount}/40 lessons (${percentage}%), ${grade.totalStats.exerciseCount} exercises, ${grade.totalStats.totalXP} XP`);
});

// Validation checks
console.log('\n✓ Validation Checks:');
const checks = [
  { name: 'Grade count', actual: result.totalStats.gradeCount, expected: 5 },
  { name: 'Module count', actual: result.totalStats.moduleCount, expected: 25 },
  { name: 'Lesson count', actual: result.totalStats.lessonCount, expected: 200 },
  { name: 'Exercise count', actual: result.totalStats.exerciseCount, expected: 1600 },
  { name: 'Total XP', actual: result.totalStats.totalXP, expected: 24000 }
];

let allChecksPassed = true;
checks.forEach(check => {
  const passed = check.actual === check.expected;
  const status = passed ? '✅' : '❌';
  console.log(`  ${status} ${check.name}: ${check.actual}/${check.expected}`);
  if (!passed) allChecksPassed = false;
});

console.log('\n═══════════════════════════════════════════════════════════════');
if (result.isValid && allChecksPassed) {
  console.log('🎉 COMPLETE CURRICULUM VALIDATION PASSED!');
  console.log('✅ All 5 grades validated successfully');
  console.log('✅ 25 modules, 200 lessons, 1,600 exercises ready');
  console.log('✅ Total 24,000 XP available');
  console.log('✅ Production-ready curriculum!');
} else {
  console.log('❌ CURRICULUM VALIDATION FAILED');
  console.log('Please review errors above');
}
console.log('═══════════════════════════════════════════════════════════════\n');

process.exit(result.isValid && allChecksPassed ? 0 : 1);
