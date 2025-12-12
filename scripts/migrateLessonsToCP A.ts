/**
 * Migrate Lessons to CPA Format
 * 
 * This script helps migrate existing lessons to include:
 * - CPA stage metadata
 * - Visual models where appropriate
 * - Proper 2-2-2-1-1 distribution
 * 
 * Usage:
 *   npx ts-node scripts/migrateLessonsToCPA.ts
 */

import {
  LessonContent,
  Exercise,
  EnhancedExerciseBase,
  CPAStage,
  DifficultyLevel,
  VisualModelType,
  VisualModelPosition
} from '../types/exercise';

/**
 * Add CPA metadata to an exercise based on its position
 */
function addCPAMetadata(
  exercise: Exercise,
  position: number
): EnhancedExerciseBase {
  const enhanced = exercise as EnhancedExerciseBase;

  // Determine CPA stage based on position
  let cpaStage: CPAStage;
  if (position <= 2) {
    cpaStage = CPAStage.CONCRETE;
  } else if (position <= 4) {
    cpaStage = CPAStage.PICTORIAL;
  } else if (position <= 6) {
    cpaStage = CPAStage.ABSTRACT;
  } else {
    // Position 7-8: Keep as PICTORIAL or ABSTRACT based on content
    cpaStage = CPAStage.PICTORIAL;
  }

  // Add metadata
  enhanced.metadata = {
    cpaStage,
    difficultyLevel: exercise.difficulty,
    conceptTags: generateConceptTags(exercise, position),
    standardsAlignment: ['Dimensions Math Grade 1']
  };

  // Add visual models for pictorial exercises
  if (cpaStage === CPAStage.PICTORIAL && position >= 3 && position <= 4) {
    enhanced.metadata.visualModels = suggestVisualModels(exercise);
  }

  return enhanced;
}

/**
 * Generate concept tags based on exercise content
 */
function generateConceptTags(exercise: Exercise, position: number): string[] {
  const tags: string[] = [];

  // Add position-based tags
  if (position <= 2) tags.push('concrete');
  else if (position <= 4) tags.push('pictorial');
  else if (position <= 6) tags.push('abstract');
  else if (position === 7) tags.push('word-problem');
  else tags.push('review');

  // Add content-based tags
  const questionText = exercise.question.en.toLowerCase();
  
  if (questionText.includes('count')) tags.push('counting');
  if (questionText.includes('add') || questionText.includes('+')) tags.push('addition');
  if (questionText.includes('subtract') || questionText.includes('-')) tags.push('subtraction');
  if (questionText.includes('greater') || questionText.includes('less')) tags.push('comparison');
  if (questionText.includes('order')) tags.push('ordering');
  
  // Add number range tags
  if (questionText.match(/\b[0-5]\b/)) tags.push('numbers-1-5');
  else if (questionText.match(/\b[6-9]|10\b/)) tags.push('numbers-6-10');
  else if (questionText.match(/\b1[1-9]|20\b/)) tags.push('numbers-11-20');

  return tags;
}

/**
 * Suggest visual models based on exercise content
 */
function suggestVisualModels(exercise: Exercise): any[] {
  const models: any[] = [];
  const questionText = exercise.question.en.toLowerCase();

  // Suggest ten frame for counting exercises
  if (questionText.includes('count') || questionText.includes('how many')) {
    // Extract number from question or use default
    const numberMatch = questionText.match(/\d+/);
    const count = numberMatch ? parseInt(numberMatch[0]) : 5;
    
    if (count <= 20) {
      models.push({
        type: VisualModelType.TEN_FRAME,
        position: VisualModelPosition.QUESTION,
        data: {
          count,
          showNumbers: false
        }
      });
    }
  }

  // Suggest number bond for part-whole or addition/subtraction
  if (questionText.includes('part') || questionText.includes('missing') ||
      questionText.includes('+') || questionText.includes('-')) {
    models.push({
      type: VisualModelType.NUMBER_BOND,
      position: VisualModelPosition.SOLUTION,
      data: {
        whole: 10,
        part1: 6,
        part2: 4,
        interactive: false
      }
    });
  }

  // Suggest bar model for word problems
  if (questionText.length > 50 && 
      (questionText.includes('has') || questionText.includes('have'))) {
    models.push({
      type: VisualModelType.BAR_MODEL,
      position: VisualModelPosition.SOLUTION,
      data: {
        type: 'part-whole',
        bars: [
          {
            value: 10,
            label: 'Total',
            color: '#10b981',
            segments: [6, 4]
          }
        ]
      }
    });
  }

  return models;
}

/**
 * Migrate a lesson to CPA format
 */
export function migrateLessonToCPA(lesson: LessonContent): LessonContent {
  const migratedLesson = { ...lesson };

  // Migrate each exercise
  migratedLesson.exercises = lesson.exercises.map((exercise, index) => {
    const position = index + 1;
    return addCPAMetadata(exercise, position);
  });

  return migratedLesson;
}

/**
 * Generate migration report
 */
export function generateMigrationReport(
  originalLesson: LessonContent,
  migratedLesson: LessonContent
): string {
  let report = `\n=== Migration Report ===\n`;
  report += `Lesson: ${originalLesson.lessonId}\n`;
  report += `Exercises: ${migratedLesson.exercises.length}\n\n`;

  migratedLesson.exercises.forEach((exercise, index) => {
    const enhanced = exercise as EnhancedExerciseBase;
    const position = index + 1;
    
    report += `Exercise ${position}:\n`;
    report += `  CPA Stage: ${enhanced.metadata?.cpaStage || 'NONE'}\n`;
    report += `  Visual Models: ${enhanced.metadata?.visualModels?.length || 0}\n`;
    report += `  Concept Tags: ${enhanced.metadata?.conceptTags?.join(', ') || 'none'}\n`;
    report += `\n`;
  });

  return report;
}

/**
 * Example usage
 */
if (require.main === module) {
  console.log('Migration tool ready!');
  console.log('Import this module to migrate your lessons.');
  console.log('\nExample:');
  console.log('  import { migrateLessonToCPA } from "./scripts/migrateLessonsToCPA";');
  console.log('  const migratedLesson = migrateLessonToCPA(myLesson);');
}
