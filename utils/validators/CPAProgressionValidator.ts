/**
 * CPA Progression Validator
 * 
 * Validates that lessons follow the Concrete-Pictorial-Abstract progression
 * according to Dimensions Math standards.
 * 
 * Rules:
 * - Exercises 1-2: CONCRETE (real objects, emojis, images)
 * - Exercises 3-4: PICTORIAL (diagrams, visual models)
 * - Exercises 5-6: ABSTRACT (numbers, symbols only)
 * - Exercise 7: Word problem (can be PICTORIAL or ABSTRACT)
 * - Exercise 8: Review/Challenge (mixed)
 */

import { 
  LessonContent, 
  EnhancedLessonContent,
  EnhancedExerciseBase,
  CPAStage,
  ValidationResult 
} from '../../types/exercise';

export class CPAProgressionValidator {
  /**
   * Validate a single lesson for CPA progression
   */
  static validateLesson(lesson: LessonContent): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];
    let score = 100;

    // Check if lesson has exercises
    if (!lesson.exercises || lesson.exercises.length === 0) {
      errors.push('Lesson has no exercises');
      return { isValid: false, errors, warnings, score: 0 };
    }

    // Check if lesson has exactly 8 exercises
    if (lesson.exercises.length !== 8) {
      warnings.push(`Lesson should have 8 exercises, found ${lesson.exercises.length}`);
      score -= 10;
    }

    // Validate each exercise position
    lesson.exercises.forEach((exercise, index) => {
      const position = index + 1;
      const enhanced = exercise as EnhancedExerciseBase;
      const stage = enhanced.metadata?.cpaStage;

      // Check if exercise has metadata
      if (!enhanced.metadata) {
        warnings.push(`Exercise ${position} missing metadata`);
        score -= 5;
        return;
      }

      // Check if exercise has CPA stage
      if (!stage) {
        errors.push(`Exercise ${position} missing CPA stage`);
        score -= 10;
        return;
      }

      // Validate CPA progression by position
      if (position <= 2) {
        // Exercises 1-2 should be CONCRETE
        if (stage !== CPAStage.CONCRETE) {
          errors.push(
            `Exercise ${position} should be CONCRETE but is ${stage}. ` +
            `Use real objects, emojis, or concrete images.`
          );
          score -= 15;
        }

        // Check for concrete elements
        if (!exercise.image && !enhanced.metadata.visualModels?.length) {
          warnings.push(
            `Exercise ${position} is marked CONCRETE but has no images or visual models. ` +
            `Add emojis, photos, or ten frames.`
          );
          score -= 5;
        }
      } else if (position <= 4) {
        // Exercises 3-4 should be PICTORIAL
        if (stage !== CPAStage.PICTORIAL) {
          errors.push(
            `Exercise ${position} should be PICTORIAL but is ${stage}. ` +
            `Use diagrams, number bonds, or bar models.`
          );
          score -= 15;
        }

        // Check for pictorial elements
        if (!enhanced.metadata.visualModels?.length) {
          warnings.push(
            `Exercise ${position} is marked PICTORIAL but has no visual models. ` +
            `Add number bonds, bar models, or diagrams.`
          );
          score -= 5;
        }
      } else if (position <= 6) {
        // Exercises 5-6 should be ABSTRACT
        if (stage !== CPAStage.ABSTRACT) {
          errors.push(
            `Exercise ${position} should be ABSTRACT but is ${stage}. ` +
            `Use only numbers and symbols.`
          );
          score -= 15;
        }

        // Check that abstract exercises don't have images
        if (exercise.image) {
          warnings.push(
            `Exercise ${position} is marked ABSTRACT but has an image. ` +
            `Remove images for pure abstract practice.`
          );
          score -= 5;
        }
      } else if (position === 7) {
        // Exercise 7 should be a word problem (PICTORIAL or ABSTRACT)
        if (stage !== CPAStage.PICTORIAL && stage !== CPAStage.ABSTRACT) {
          warnings.push(
            `Exercise ${position} (word problem) should be PICTORIAL or ABSTRACT, found ${stage}`
          );
          score -= 5;
        }

        // Check for word problem characteristics
        const questionText = exercise.question.en.toLowerCase();
        const hasStory = questionText.length > 50 || 
                        questionText.includes('has') || 
                        questionText.includes('have') ||
                        questionText.includes('bought') ||
                        questionText.includes('gave');
        
        if (!hasStory) {
          warnings.push(
            `Exercise ${position} should be a word problem with a story context`
          );
          score -= 5;
        }
      }
      // Exercise 8 is review - can be any stage
    });

    // Calculate final score
    score = Math.max(0, Math.min(100, score));

    return {
      isValid: errors.length === 0,
      errors,
      warnings,
      score
    };
  }

  /**
   * Validate multiple lessons
   */
  static validateLessons(lessons: LessonContent[]): {
    totalLessons: number;
    validLessons: number;
    invalidLessons: number;
    averageScore: number;
    results: Array<{
      lessonId: string;
      result: ValidationResult;
    }>;
  } {
    const results = lessons.map(lesson => ({
      lessonId: lesson.lessonId,
      result: this.validateLesson(lesson)
    }));

    const validLessons = results.filter(r => r.result.isValid).length;
    const invalidLessons = results.length - validLessons;
    const averageScore = results.reduce((sum, r) => sum + r.result.score, 0) / results.length;

    return {
      totalLessons: lessons.length,
      validLessons,
      invalidLessons,
      averageScore: Math.round(averageScore * 10) / 10,
      results
    };
  }

  /**
   * Generate a detailed report for a lesson
   */
  static generateReport(lesson: LessonContent): string {
    const result = this.validateLesson(lesson);
    
    let report = `\n=== CPA Progression Report ===\n`;
    report += `Lesson: ${lesson.lessonId}\n`;
    report += `Score: ${result.score}/100\n`;
    report += `Status: ${result.isValid ? '✅ VALID' : '❌ INVALID'}\n\n`;

    if (result.errors.length > 0) {
      report += `🔴 ERRORS (${result.errors.length}):\n`;
      result.errors.forEach((error, i) => {
        report += `  ${i + 1}. ${error}\n`;
      });
      report += '\n';
    }

    if (result.warnings.length > 0) {
      report += `⚠️  WARNINGS (${result.warnings.length}):\n`;
      result.warnings.forEach((warning, i) => {
        report += `  ${i + 1}. ${warning}\n`;
      });
      report += '\n';
    }

    if (result.isValid && result.warnings.length === 0) {
      report += `✨ Perfect! This lesson follows CPA progression correctly.\n\n`;
    }

    // Show exercise breakdown
    report += `📊 Exercise Breakdown:\n`;
    lesson.exercises.forEach((exercise, index) => {
      const enhanced = exercise as EnhancedExerciseBase;
      const stage = enhanced.metadata?.cpaStage || 'UNKNOWN';
      const position = index + 1;
      
      let expectedStage = '';
      if (position <= 2) expectedStage = 'CONCRETE';
      else if (position <= 4) expectedStage = 'PICTORIAL';
      else if (position <= 6) expectedStage = 'ABSTRACT';
      else if (position === 7) expectedStage = 'WORD PROBLEM';
      else expectedStage = 'REVIEW';

      const match = (position <= 2 && stage === CPAStage.CONCRETE) ||
                   (position >= 3 && position <= 4 && stage === CPAStage.PICTORIAL) ||
                   (position >= 5 && position <= 6 && stage === CPAStage.ABSTRACT);

      const icon = match ? '✅' : '❌';
      report += `  ${icon} Exercise ${position}: ${stage} (expected: ${expectedStage})\n`;
    });

    report += `\n`;
    return report;
  }

  /**
   * Get suggestions for fixing a lesson
   */
  static getSuggestions(lesson: LessonContent): string[] {
    const result = this.validateLesson(lesson);
    const suggestions: string[] = [];

    if (result.isValid && result.warnings.length === 0) {
      return ['Lesson is perfect! No changes needed.'];
    }

    // Analyze exercises and provide specific suggestions
    lesson.exercises.forEach((exercise, index) => {
      const position = index + 1;
      const enhanced = exercise as EnhancedExerciseBase;
      const stage = enhanced.metadata?.cpaStage;

      if (position <= 2 && stage !== CPAStage.CONCRETE) {
        suggestions.push(
          `Exercise ${position}: Change to CONCRETE. Add emojis, real object images, or ten frames.`
        );
      }

      if (position >= 3 && position <= 4 && stage !== CPAStage.PICTORIAL) {
        suggestions.push(
          `Exercise ${position}: Change to PICTORIAL. Add number bonds, bar models, or diagrams.`
        );
      }

      if (position >= 5 && position <= 6 && stage !== CPAStage.ABSTRACT) {
        suggestions.push(
          `Exercise ${position}: Change to ABSTRACT. Remove images, use only numbers and symbols.`
        );
      }

      if (position === 7) {
        const questionText = exercise.question.en.toLowerCase();
        const hasStory = questionText.length > 50;
        if (!hasStory) {
          suggestions.push(
            `Exercise ${position}: Convert to a word problem with a real-world story context.`
          );
        }
      }
    });

    return suggestions;
  }
}

export default CPAProgressionValidator;
