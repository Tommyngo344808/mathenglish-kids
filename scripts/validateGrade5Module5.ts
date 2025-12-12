/**
 * Validation Script for Grade 5 Module 5
 * Validates: Coordinate Planes and Advanced Geometry
 */

import { grade5Module5CPALessons } from '../data/lessons/grade5-module5-cpa';
import { LessonContent, ExerciseType, DifficultyLevel } from '../types/exercise';

interface ValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
  stats: {
    totalLessons: number;
    totalExercises: number;
    totalXP: number;
    exercisesByType: Record<string, number>;
    exercisesByDifficulty: Record<string, number>;
  };
}

function validateGrade5Module5(): ValidationResult {
  const result: ValidationResult = {
    isValid: true,
    errors: [],
    warnings: [],
    stats: {
      totalLessons: 0,
      totalExercises: 0,
      totalXP: 0,
      exercisesByType: {},
      exercisesByDifficulty: {}
    }
  };

  console.log('🔍 Validating Grade 5 Module 5: Coordinate Planes and Advanced Geometry\n');

  // Check if lessons exist
  if (!grade5Module5CPALessons || grade5Module5CPALessons.length === 0) {
    result.errors.push('❌ No lessons found in grade5Module5CPALessons');
    result.isValid = false;
    return result;
  }

  result.stats.totalLessons = grade5Module5CPALessons.length;

  // Expected lesson count
  if (grade5Module5CPALessons.length !== 8) {
    result.errors.push(`❌ Expected 8 lessons, found ${grade5Module5CPALessons.length}`);
    result.isValid = false;
  } else {
    console.log('✅ Lesson count: 8/8');
  }

  // Validate each lesson
  grade5Module5CPALessons.forEach((lesson, index) => {
    const lessonNum = index + 1;
    console.log(`\n📖 Validating Lesson ${lessonNum}: ${lesson.introduction?.title.en || 'Untitled'}`);

    // Check lesson structure
    if (!lesson.lessonId) {
      result.errors.push(`❌ Lesson ${lessonNum}: Missing lessonId`);
      result.isValid = false;
    }

    if (!lesson.introduction) {
      result.errors.push(`❌ Lesson ${lessonNum}: Missing introduction`);
      result.isValid = false;
    }

    if (!lesson.exercises || lesson.exercises.length === 0) {
      result.errors.push(`❌ Lesson ${lessonNum}: No exercises found`);
      result.isValid = false;
      return;
    }

    // Check exercise count (should be 8)
    if (lesson.exercises.length !== 8) {
      result.errors.push(`❌ Lesson ${lessonNum}: Expected 8 exercises, found ${lesson.exercises.length}`);
      result.isValid = false;
    } else {
      console.log(`  ✅ Exercise count: 8/8`);
    }

    // Validate CPA distribution (2-2-2-1-1)
    const difficulties = lesson.exercises.map(ex => ex.difficulty);
    const easyCount = difficulties.filter(d => d === DifficultyLevel.EASY).length;
    const mediumCount = difficulties.filter(d => d === DifficultyLevel.MEDIUM).length;
    const hardCount = difficulties.filter(d => d === DifficultyLevel.HARD).length;

    if (easyCount !== 2) {
      result.errors.push(`❌ Lesson ${lessonNum}: Expected 2 EASY exercises, found ${easyCount}`);
      result.isValid = false;
    }
    if (mediumCount !== 4) {
      result.errors.push(`❌ Lesson ${lessonNum}: Expected 4 MEDIUM exercises, found ${mediumCount}`);
      result.isValid = false;
    }
    if (hardCount !== 2) {
      result.errors.push(`❌ Lesson ${lessonNum}: Expected 2 HARD exercises, found ${hardCount}`);
      result.isValid = false;
    }

    if (easyCount === 2 && mediumCount === 4 && hardCount === 2) {
      console.log(`  ✅ CPA distribution: 2 EASY, 4 MEDIUM, 2 HARD`);
    }

    // Validate XP distribution
    let lessonXP = 0;
    lesson.exercises.forEach((exercise, exIndex) => {
      lessonXP += exercise.xpReward;
      result.stats.totalXP += exercise.xpReward;

      // Track exercise types
      const type = exercise.type;
      result.stats.exercisesByType[type] = (result.stats.exercisesByType[type] || 0) + 1;

      // Track difficulty
      const diff = exercise.difficulty;
      result.stats.exercisesByDifficulty[diff] = (result.stats.exercisesByDifficulty[diff] || 0) + 1;

      // Validate bilingual content
      if (!exercise.question.en || !exercise.question.vi) {
        result.errors.push(`❌ Lesson ${lessonNum}, Exercise ${exIndex + 1}: Missing bilingual question`);
        result.isValid = false;
      }

      // Validate explanation
      if (!exercise.explanation || !exercise.explanation.en || !exercise.explanation.vi) {
        result.warnings.push(`⚠️  Lesson ${lessonNum}, Exercise ${exIndex + 1}: Missing bilingual explanation`);
      }

      // Validate exercise-specific content
      if (exercise.type === ExerciseType.MULTIPLE_CHOICE) {
        if (!exercise.options || exercise.options.length === 0) {
          result.errors.push(`❌ Lesson ${lessonNum}, Exercise ${exIndex + 1}: Multiple choice has no options`);
          result.isValid = false;
        }
        if (!exercise.correctAnswerId) {
          result.errors.push(`❌ Lesson ${lessonNum}, Exercise ${exIndex + 1}: Multiple choice missing correctAnswerId`);
          result.isValid = false;
        }
      }

      if (exercise.type === ExerciseType.DRAG_DROP) {
        if (!exercise.draggableItems || exercise.draggableItems.length === 0) {
          result.errors.push(`❌ Lesson ${lessonNum}, Exercise ${exIndex + 1}: Drag-drop has no draggable items`);
          result.isValid = false;
        }
        if (!exercise.dropZones || exercise.dropZones.length === 0) {
          result.errors.push(`❌ Lesson ${lessonNum}, Exercise ${exIndex + 1}: Drag-drop has no drop zones`);
          result.isValid = false;
        }
      }

      if (exercise.type === ExerciseType.MATCHING) {
        if (!exercise.leftItems || exercise.leftItems.length === 0) {
          result.errors.push(`❌ Lesson ${lessonNum}, Exercise ${exIndex + 1}: Matching has no left items`);
          result.isValid = false;
        }
        if (!exercise.rightItems || exercise.rightItems.length === 0) {
          result.errors.push(`❌ Lesson ${lessonNum}, Exercise ${exIndex + 1}: Matching has no right items`);
          result.isValid = false;
        }
        if (!exercise.correctPairs || exercise.correctPairs.length === 0) {
          result.errors.push(`❌ Lesson ${lessonNum}, Exercise ${exIndex + 1}: Matching has no correct pairs`);
          result.isValid = false;
        }
      }
    });

    // Check total XP per lesson (should be 120)
    if (lessonXP !== 120) {
      result.errors.push(`❌ Lesson ${lessonNum}: Expected 120 XP, found ${lessonXP}`);
      result.isValid = false;
    } else {
      console.log(`  ✅ Total XP: 120`);
    }

    result.stats.totalExercises += lesson.exercises.length;

    // Check summary
    if (!lesson.summary) {
      result.warnings.push(`⚠️  Lesson ${lessonNum}: Missing summary`);
    } else {
      if (!lesson.summary.keyPoints || lesson.summary.keyPoints.length === 0) {
        result.warnings.push(`⚠️  Lesson ${lessonNum}: Summary has no key points`);
      }
      if (!lesson.summary.vocabularyReview || lesson.summary.vocabularyReview.length === 0) {
        result.warnings.push(`⚠️  Lesson ${lessonNum}: Summary has no vocabulary review`);
      }
    }
  });

  return result;
}

// Run validation
console.log('═══════════════════════════════════════════════════════════════');
console.log('  GRADE 5 MODULE 5 VALIDATION');
console.log('  Coordinate Planes and Advanced Geometry');
console.log('═══════════════════════════════════════════════════════════════\n');

const result = validateGrade5Module5();

console.log('\n═══════════════════════════════════════════════════════════════');
console.log('  VALIDATION SUMMARY');
console.log('═══════════════════════════════════════════════════════════════\n');

console.log('📊 Statistics:');
console.log(`  Total Lessons: ${result.stats.totalLessons}`);
console.log(`  Total Exercises: ${result.stats.totalExercises}`);
console.log(`  Total XP: ${result.stats.totalXP}`);

console.log('\n📈 Exercise Distribution by Type:');
Object.entries(result.stats.exercisesByType).forEach(([type, count]) => {
  console.log(`  ${type}: ${count}`);
});

console.log('\n📊 Exercise Distribution by Difficulty:');
Object.entries(result.stats.exercisesByDifficulty).forEach(([diff, count]) => {
  console.log(`  ${diff}: ${count}`);
});

if (result.errors.length > 0) {
  console.log('\n❌ ERRORS:');
  result.errors.forEach(error => console.log(`  ${error}`));
}

if (result.warnings.length > 0) {
  console.log('\n⚠️  WARNINGS:');
  result.warnings.forEach(warning => console.log(`  ${warning}`));
}

console.log('\n═══════════════════════════════════════════════════════════════');
if (result.isValid) {
  console.log('✅ VALIDATION PASSED - Module is ready for use!');
} else {
  console.log('❌ VALIDATION FAILED - Please fix errors above');
}
console.log('═══════════════════════════════════════════════════════════════\n');

export { validateGrade5Module5, ValidationResult };
