/**
 * Extract all question texts from lessons for audio generation
 * Output: JSON file with all texts that need audio
 */

import { LessonContent } from '../types/exercise';
import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Import all lesson modules
import { LESSON_G1_M1_L1_CPA, LESSON_G1_M1_L2_CPA, LESSON_G1_M1_L3_CPA, LESSON_G1_M1_L4_CPA, LESSON_G1_M1_L5_CPA, LESSON_G1_M1_L6_CPA, LESSON_G1_M1_L7_CPA, LESSON_G1_M1_L8_CPA } from '../data/lessons/grade1-module1-cpa';
import { LESSON_G1_M2_L1_CPA, LESSON_G1_M2_L2_CPA, LESSON_G1_M2_L3_CPA, LESSON_G1_M2_L4_CPA, LESSON_G1_M2_L5_CPA, LESSON_G1_M2_L6_CPA, LESSON_G1_M2_L7_CPA, LESSON_G1_M2_L8_CPA } from '../data/lessons/grade1-module2-cpa';
import { LESSON_G1_M3_L1_CPA, LESSON_G1_M3_L2_CPA, LESSON_G1_M3_L3_CPA, LESSON_G1_M3_L4_CPA, LESSON_G1_M3_L5_CPA, LESSON_G1_M3_L6_CPA, LESSON_G1_M3_L7_CPA, LESSON_G1_M3_L8_CPA } from '../data/lessons/grade1-module3-cpa';
import { LESSON_G1_M4_L1_CPA, LESSON_G1_M4_L2_CPA, LESSON_G1_M4_L3_CPA, LESSON_G1_M4_L4_CPA, LESSON_G1_M4_L5_CPA, LESSON_G1_M4_L6_CPA, LESSON_G1_M4_L7_CPA, LESSON_G1_M4_L8_CPA } from '../data/lessons/grade1-module4-cpa';
import { LESSON_G1_M5_L1_CPA, LESSON_G1_M5_L2_CPA, LESSON_G1_M5_L3_CPA, LESSON_G1_M5_L4_CPA, LESSON_G1_M5_L5_CPA, LESSON_G1_M5_L6_CPA, LESSON_G1_M5_L7_CPA, LESSON_G1_M5_L8_CPA } from '../data/lessons/grade1-module5-cpa';

interface AudioText {
  id: string;
  lessonId: string;
  exerciseId: string;
  text: string;
  language: 'en' | 'vi';
  filename: string;
}

const allLessons: LessonContent[] = [
  // Grade 1
  LESSON_G1_M1_L1_CPA, LESSON_G1_M1_L2_CPA, LESSON_G1_M1_L3_CPA, LESSON_G1_M1_L4_CPA,
  LESSON_G1_M1_L5_CPA, LESSON_G1_M1_L6_CPA, LESSON_G1_M1_L7_CPA, LESSON_G1_M1_L8_CPA,
  LESSON_G1_M2_L1_CPA, LESSON_G1_M2_L2_CPA, LESSON_G1_M2_L3_CPA, LESSON_G1_M2_L4_CPA,
  LESSON_G1_M2_L5_CPA, LESSON_G1_M2_L6_CPA, LESSON_G1_M2_L7_CPA, LESSON_G1_M2_L8_CPA,
  LESSON_G1_M3_L1_CPA, LESSON_G1_M3_L2_CPA, LESSON_G1_M3_L3_CPA, LESSON_G1_M3_L4_CPA,
  LESSON_G1_M3_L5_CPA, LESSON_G1_M3_L6_CPA, LESSON_G1_M3_L7_CPA, LESSON_G1_M3_L8_CPA,
  LESSON_G1_M4_L1_CPA, LESSON_G1_M4_L2_CPA, LESSON_G1_M4_L3_CPA, LESSON_G1_M4_L4_CPA,
  LESSON_G1_M4_L5_CPA, LESSON_G1_M4_L6_CPA, LESSON_G1_M4_L7_CPA, LESSON_G1_M4_L8_CPA,
  LESSON_G1_M5_L1_CPA, LESSON_G1_M5_L2_CPA, LESSON_G1_M5_L3_CPA, LESSON_G1_M5_L4_CPA,
  LESSON_G1_M5_L5_CPA, LESSON_G1_M5_L6_CPA, LESSON_G1_M5_L7_CPA, LESSON_G1_M5_L8_CPA,
];

const audioTexts: AudioText[] = [];

console.log('🎵 Extracting audio texts from lessons...\n');

allLessons.forEach(lesson => {
  lesson.exercises.forEach(exercise => {
    // Extract English question
    const enText = exercise.question.en;
    const enFilename = `${exercise.id}-en.mp3`;
    
    audioTexts.push({
      id: `${exercise.id}-en`,
      lessonId: lesson.lessonId,
      exerciseId: exercise.id,
      text: enText,
      language: 'en',
      filename: enFilename
    });
  });
});

console.log(`✅ Extracted ${audioTexts.length} audio texts`);
console.log(`📊 Breakdown:`);
console.log(`   - English: ${audioTexts.filter(a => a.language === 'en').length}`);
console.log(`   - Lessons: ${allLessons.length}`);
console.log(`   - Exercises per lesson: ${audioTexts.length / allLessons.length}\n`);

// Save to JSON file
const outputPath = path.join(__dirname, '../public/audio-texts.json');
fs.writeFileSync(outputPath, JSON.stringify(audioTexts, null, 2));

console.log(`💾 Saved to: ${outputPath}\n`);
console.log('Next steps:');
console.log('1. Run: npm run generate-audio');
console.log('2. Audio files will be created in public/audio/\n');
