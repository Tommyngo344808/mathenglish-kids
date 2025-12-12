/**
 * Exercise Type Balancer
 * 
 * Validates that lessons have a balanced distribution of exercise types
 * according to Dimensions Math standards.
 * 
 * Target Distribution (per 8-exercise lesson):
 * - 2 Concrete exercises (positions 1-2)
 * - 2 Pictorial exercises (positions 3-4)
 * - 2 Abstract exercises (positions 5-6)
 * - 1 Word problem (position 7)
 * - 1 Review/Challenge (position 8)
 */

import { 
  LessonContent,
  EnhancedExerciseBase,
  CPAStage,
  BalanceReport,
  ExerciseType
} from '../../types/exercise';

export class ExerciseTypeBalancer {
  /**
   * Analyze exercise distribution in a lesson
   */
  static analyzeLesson(lesson: LessonContent): BalanceReport {
    let concreteCount = 0;
    let pictorialCount = 0;
    let abstractCount = 0;
    let wordProblemCount = 0;
    let reviewCount = 0;

    const suggestions: string[] = [];

    // Count exercises by CPA stage and position
    lesson.exercises.forEach((exercise, index) => {
      const position = index + 1;
      const enhanced = exercise as EnhancedExerciseBase;
      const stage = enhanced.metadata?.cpaStage;

      if (position <= 2) {
        if (stage === CPAStage.CONCRETE) concreteCount++;
      } else if (position <= 4) {
        if (stage === CPAStage.PICTORIAL) pictorialCount++;
      } else if (position <= 6) {
        if (stage === CPAStage.ABSTRACT) abstractCount++;
      } else if (position === 7) {
        wordProblemCount++;
      } else if (position === 8) {
        reviewCount++;
      }
    });

    // Check balance
    const isBalanced = 
      concreteCount === 2 &&
      pictorialCount === 2 &&
      abstractCount === 2 &&
      wordProblemCount === 1 &&
      reviewCount === 1;

    // Generate suggestions
    if (concreteCount < 2) {
      suggestions.push(
        `Add ${2 - concreteCount} more CONCRETE exercise(s) in positions 1-2. ` +
        `Use real objects, emojis, or physical representations.`
      );
    } else if (concreteCount > 2) {
      suggestions.push(
        `Too many CONCRETE exercises (${concreteCount}). Should have exactly 2 in positions 1-2.`
      );
    }

    if (pictorialCount < 2) {
      suggestions.push(
        `Add ${2 - pictorialCount} more PICTORIAL exercise(s) in positions 3-4. ` +
        `Use number bonds, bar models, or diagrams.`
      );
    } else if (pictorialCount > 2) {
      suggestions.push(
        `Too many PICTORIAL exercises (${pictorialCount}). Should have exactly 2 in positions 3-4.`
      );
    }

    if (abstractCount < 2) {
      suggestions.push(
        `Add ${2 - abstractCount} more ABSTRACT exercise(s) in positions 5-6. ` +
        `Use only numbers and symbols.`
      );
    } else if (abstractCount > 2) {
      suggestions.push(
        `Too many ABSTRACT exercises (${abstractCount}). Should have exactly 2 in positions 5-6.`
      );
    }

    if (wordProblemCount < 1) {
      suggestions.push(
        `Add a WORD PROBLEM in position 7. Include a real-world story context.`
      );
    } else if (wordProblemCount > 1) {
      suggestions.push(
        `Too many word problems (${wordProblemCount}). Should have exactly 1 in position 7.`
      );
    }

    if (reviewCount < 1) {
      suggestions.push(
        `Add a REVIEW exercise in position 8. Mix concepts from the lesson.`
      );
    }

    if (isBalanced) {
      suggestions.push('✅ Perfect balance! Lesson follows the 2-2-2-1-1 distribution.');
    }

    return {
      concreteCount,
      pictorialCount,
      abstractCount,
      wordProblemCount,
      reviewCount,
      isBalanced,
      suggestions
    };
  }

  /**
   * Analyze exercise type variety
   */
  static analyzeExerciseTypeVariety(lesson: LessonContent): {
    typeDistribution: Record<ExerciseType, number>;
    uniqueTypes: number;
    suggestions: string[];
  } {
    const typeDistribution: Record<string, number> = {};
    const suggestions: string[] = [];

    // Count exercise types
    lesson.exercises.forEach(exercise => {
      const type = exercise.type;
      typeDistribution[type] = (typeDistribution[type] || 0) + 1;
    });

    const uniqueTypes = Object.keys(typeDistribution).length;

    // Check variety
    if (uniqueTypes < 3) {
      suggestions.push(
        `Low exercise type variety (${uniqueTypes} types). ` +
        `Try to use at least 3-4 different exercise types per lesson.`
      );
    }

    // Check for over-reliance on one type
    Object.entries(typeDistribution).forEach(([type, count]) => {
      if (count > 4) {
        suggestions.push(
          `Too many ${type} exercises (${count}). ` +
          `Vary exercise types for better engagement.`
        );
      }
    });

    if (suggestions.length === 0) {
      suggestions.push('✅ Good exercise type variety!');
    }

    return {
      typeDistribution: typeDistribution as Record<ExerciseType, number>,
      uniqueTypes,
      suggestions
    };
  }

  /**
   * Generate a detailed balance report
   */
  static generateReport(lesson: LessonContent): string {
    const balance = this.analyzeLesson(lesson);
    const variety = this.analyzeExerciseTypeVariety(lesson);

    let report = `\n=== Exercise Balance Report ===\n`;
    report += `Lesson: ${lesson.lessonId}\n`;
    report += `Status: ${balance.isBalanced ? '✅ BALANCED' : '❌ UNBALANCED'}\n\n`;

    // CPA Distribution
    report += `📊 CPA Distribution:\n`;
    report += `  Concrete (1-2):   ${balance.concreteCount}/2 ${balance.concreteCount === 2 ? '✅' : '❌'}\n`;
    report += `  Pictorial (3-4):  ${balance.pictorialCount}/2 ${balance.pictorialCount === 2 ? '✅' : '❌'}\n`;
    report += `  Abstract (5-6):   ${balance.abstractCount}/2 ${balance.abstractCount === 2 ? '✅' : '❌'}\n`;
    report += `  Word Problem (7): ${balance.wordProblemCount}/1 ${balance.wordProblemCount === 1 ? '✅' : '❌'}\n`;
    report += `  Review (8):       ${balance.reviewCount}/1 ${balance.reviewCount === 1 ? '✅' : '❌'}\n\n`;

    // Exercise Type Variety
    report += `🎯 Exercise Type Variety:\n`;
    report += `  Unique Types: ${variety.uniqueTypes}\n`;
    Object.entries(variety.typeDistribution).forEach(([type, count]) => {
      report += `  - ${type}: ${count}\n`;
    });
    report += '\n';

    // Suggestions
    if (balance.suggestions.length > 0) {
      report += `💡 Suggestions:\n`;
      balance.suggestions.forEach((suggestion, i) => {
        report += `  ${i + 1}. ${suggestion}\n`;
      });
      report += '\n';
    }

    if (variety.suggestions.length > 0 && !variety.suggestions[0].includes('✅')) {
      report += `💡 Variety Suggestions:\n`;
      variety.suggestions.forEach((suggestion, i) => {
        report += `  ${i + 1}. ${suggestion}\n`;
      });
      report += '\n';
    }

    return report;
  }

  /**
   * Check if lesson meets minimum quality standards
   */
  static meetsQualityStandards(lesson: LessonContent): {
    passes: boolean;
    score: number;
    issues: string[];
  } {
    const balance = this.analyzeLesson(lesson);
    const variety = this.analyzeExerciseTypeVariety(lesson);
    const issues: string[] = [];
    let score = 100;

    // Check CPA balance (40 points)
    if (!balance.isBalanced) {
      score -= 40;
      issues.push('CPA distribution not balanced (2-2-2-1-1)');
    }

    // Check exercise count (20 points)
    if (lesson.exercises.length !== 8) {
      score -= 20;
      issues.push(`Should have 8 exercises, found ${lesson.exercises.length}`);
    }

    // Check variety (20 points)
    if (variety.uniqueTypes < 3) {
      score -= 20;
      issues.push('Insufficient exercise type variety (need at least 3 types)');
    }

    // Check metadata presence (20 points)
    const exercisesWithMetadata = lesson.exercises.filter(ex => {
      const enhanced = ex as EnhancedExerciseBase;
      return enhanced.metadata !== undefined;
    }).length;

    if (exercisesWithMetadata < lesson.exercises.length) {
      const missing = lesson.exercises.length - exercisesWithMetadata;
      score -= Math.min(20, missing * 3);
      issues.push(`${missing} exercise(s) missing metadata`);
    }

    return {
      passes: score >= 70,
      score: Math.max(0, score),
      issues
    };
  }

  /**
   * Validate multiple lessons
   */
  static validateLessons(lessons: LessonContent[]): {
    totalLessons: number;
    balancedLessons: number;
    unbalancedLessons: number;
    averageScore: number;
    results: Array<{
      lessonId: string;
      balance: BalanceReport;
      quality: ReturnType<typeof ExerciseTypeBalancer.meetsQualityStandards>;
    }>;
  } {
    const results = lessons.map(lesson => ({
      lessonId: lesson.lessonId,
      balance: this.analyzeLesson(lesson),
      quality: this.meetsQualityStandards(lesson)
    }));

    const balancedLessons = results.filter(r => r.balance.isBalanced).length;
    const unbalancedLessons = results.length - balancedLessons;
    const averageScore = results.reduce((sum, r) => sum + r.quality.score, 0) / results.length;

    return {
      totalLessons: lessons.length,
      balancedLessons,
      unbalancedLessons,
      averageScore: Math.round(averageScore * 10) / 10,
      results
    };
  }
}

export default ExerciseTypeBalancer;
