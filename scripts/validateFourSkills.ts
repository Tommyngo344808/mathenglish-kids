/**
 * FOUR SKILLS VALIDATION SCRIPT
 * Kiểm tra tỷ lệ 4 kỹ năng (Listening, Speaking, Reading, Writing) trong tất cả bài học
 */

import * as fs from 'fs';
import * as path from 'path';

interface FourSkillsStats {
  listening: number;  // 🎧 Exercises with audio/listening component
  speaking: number;   // 🗣️ Exercises with speaking prompts
  reading: number;    // 📖 Exercises with reading content
  writing: number;    // ✍️ Exercises with writing/input component
  total: number;
}

interface LessonSkillsReport {
  lessonId: string;
  lessonTitle: string;
  exerciseCount: number;
  skills: FourSkillsStats;
  percentages: {
    listening: number;
    speaking: number;
    reading: number;
    writing: number;
  };
  hasAllFourSkills: boolean;
  missingSkills: string[];
  recommendations: string[];
}

interface ModuleSkillsReport {
  moduleId: string;
  moduleName: string;
  lessons: LessonSkillsReport[];
  totalSkills: FourSkillsStats;
  averagePercentages: {
    listening: number;
    speaking: number;
    reading: number;
    writing: number;
  };
}

interface GradeSkillsReport {
  grade: number;
  modules: ModuleSkillsReport[];
  totalSkills: FourSkillsStats;
  overallPercentages: {
    listening: number;
    speaking: number;
    reading: number;
    writing: number;
  };
}

// Detect skills from exercise content
function detectSkills(exercise: any): { listening: boolean; speaking: boolean; reading: boolean; writing: boolean } {
  const skills = {
    listening: false,
    speaking: false,
    reading: false,
    writing: false
  };

  const questionText = JSON.stringify(exercise.question || '').toLowerCase();
  const explanationText = JSON.stringify(exercise.explanation || '').toLowerCase();
  const allText = questionText + explanationText;

  // Detect LISTENING (🎧)
  if (
    allText.includes('🎧') ||
    allText.includes('listen') ||
    allText.includes('nghe') ||
    allText.includes('audio') ||
    allText.includes('🔊') ||
    exercise.questionAudio ||
    exercise.audio
  ) {
    skills.listening = true;
  }

  // Detect SPEAKING (🗣️)
  if (
    allText.includes('🗣️') ||
    allText.includes('speak') ||
    allText.includes('say') ||
    allText.includes('nói') ||
    allText.includes('pronunciation') ||
    allText.includes('phát âm') ||
    allText.includes('read aloud') ||
    allText.includes('đọc to') ||
    allText.includes('repeat') ||
    allText.includes('nhắc lại')
  ) {
    skills.speaking = true;
  }

  // Detect READING (📖)
  if (
    allText.includes('📖') ||
    allText.includes('read') ||
    allText.includes('đọc') ||
    allText.includes('story') ||
    allText.includes('câu chuyện') ||
    exercise.type === 'MULTIPLE_CHOICE' ||
    exercise.type === 'TRUE_FALSE' ||
    exercise.type === 'MATCHING'
  ) {
    skills.reading = true;
  }

  // Detect WRITING (✍️)
  if (
    allText.includes('✍️') ||
    allText.includes('write') ||
    allText.includes('viết') ||
    allText.includes('type') ||
    allText.includes('gõ') ||
    exercise.type === 'NUMBER_INPUT' ||
    exercise.type === 'FILL_IN_BLANK' ||
    allText.includes('input') ||
    allText.includes('nhập')
  ) {
    skills.writing = true;
  }

  return skills;
}

// Analyze a single lesson
function analyzeLessonSkills(lessonData: any): LessonSkillsReport {
  const stats: FourSkillsStats = {
    listening: 0,
    speaking: 0,
    reading: 0,
    writing: 0,
    total: 0
  };

  const exercises = lessonData.exercises || [];
  stats.total = exercises.length;

  exercises.forEach((exercise: any) => {
    const skills = detectSkills(exercise);
    if (skills.listening) stats.listening++;
    if (skills.speaking) stats.speaking++;
    if (skills.reading) stats.reading++;
    if (skills.writing) stats.writing++;
  });

  const percentages = {
    listening: stats.total > 0 ? Math.round((stats.listening / stats.total) * 100) : 0,
    speaking: stats.total > 0 ? Math.round((stats.speaking / stats.total) * 100) : 0,
    reading: stats.total > 0 ? Math.round((stats.reading / stats.total) * 100) : 0,
    writing: stats.total > 0 ? Math.round((stats.writing / stats.total) * 100) : 0
  };

  const missingSkills: string[] = [];
  if (stats.listening === 0) missingSkills.push('🎧 Listening');
  if (stats.speaking === 0) missingSkills.push('🗣️ Speaking');
  if (stats.reading === 0) missingSkills.push('📖 Reading');
  if (stats.writing === 0) missingSkills.push('✍️ Writing');

  const hasAllFourSkills = missingSkills.length === 0;

  const recommendations: string[] = [];
  if (!hasAllFourSkills) {
    recommendations.push(`⚠️ Missing skills: ${missingSkills.join(', ')}`);
    
    if (stats.listening === 0) {
      recommendations.push('• Add 🎧 listening: Include audio prompts or "Listen and..." exercises');
    }
    if (stats.speaking === 0) {
      recommendations.push('• Add 🗣️ speaking: Include pronunciation guides or "Say out loud" prompts');
    }
    if (stats.reading === 0) {
      recommendations.push('• Add 📖 reading: Include story problems or reading comprehension');
    }
    if (stats.writing === 0) {
      recommendations.push('• Add ✍️ writing: Include number input or fill-in-blank exercises');
    }
  }

  // Check balance (ideal: 25% each for grades 3-5, adjusted for grades 1-2)
  const grade = parseInt(lessonData.id?.match(/g(\d)/)?.[1] || '1');
  let idealListening = 25, idealSpeaking = 25, idealReading = 25, idealWriting = 25;
  
  if (grade === 1) {
    idealListening = 30; idealSpeaking = 30; idealReading = 25; idealWriting = 15;
  } else if (grade === 2) {
    idealListening = 25; idealSpeaking = 25; idealReading = 30; idealWriting = 20;
  }

  if (Math.abs(percentages.listening - idealListening) > 15) {
    recommendations.push(`• Listening: ${percentages.listening}% (ideal: ~${idealListening}%)`);
  }
  if (Math.abs(percentages.speaking - idealSpeaking) > 15) {
    recommendations.push(`• Speaking: ${percentages.speaking}% (ideal: ~${idealSpeaking}%)`);
  }
  if (Math.abs(percentages.reading - idealReading) > 15) {
    recommendations.push(`• Reading: ${percentages.reading}% (ideal: ~${idealReading}%)`);
  }
  if (Math.abs(percentages.writing - idealWriting) > 15) {
    recommendations.push(`• Writing: ${percentages.writing}% (ideal: ~${idealWriting}%)`);
  }

  return {
    lessonId: lessonData.id,
    lessonTitle: lessonData.title?.en || lessonData.id,
    exerciseCount: stats.total,
    skills: stats,
    percentages,
    hasAllFourSkills,
    missingSkills,
    recommendations
  };
}

// Load and analyze all lessons
async function validateAllFourSkills(): Promise<void> {
  console.log('🎯 FOUR SKILLS VALIDATION - ALL GRADES\n');
  console.log('Checking Listening 🎧, Speaking 🗣️, Reading 📖, Writing ✍️\n');
  console.log('='.repeat(80) + '\n');

  const gradeReports: GradeSkillsReport[] = [];

  for (let grade = 1; grade <= 5; grade++) {
    console.log(`\n📚 GRADE ${grade}`);
    console.log('='.repeat(80));

    const moduleReports: ModuleSkillsReport[] = [];
    const gradeTotalSkills: FourSkillsStats = {
      listening: 0, speaking: 0, reading: 0, writing: 0, total: 0
    };

    for (let module = 1; module <= 5; module++) {
      const filename = `grade${grade}-module${module}-cpa.ts`;
      const filepath = path.join(process.cwd(), 'data', 'lessons', filename);

      if (!fs.existsSync(filepath)) {
        console.log(`⚠️  Module ${module}: File not found`);
        continue;
      }

      try {
        // Read and evaluate the file content
        const fileContent = fs.readFileSync(filepath, 'utf-8');
        
        // Extract the lessons array from the file
        // This is a simple approach - assumes the file exports a default array
        const match = fileContent.match(/export default \[([\s\S]*)\];/);
        if (!match) {
          console.log(`    ⚠️  Module ${module}: Could not parse lessons`);
          continue;
        }
        
        // Use eval to parse the lessons (safe in this context as we control the files)
        const lessons = eval(`[${match[1]}]`);

        console.log(`\n  📖 Module ${module}:`);

        const lessonReports: LessonSkillsReport[] = [];
        const moduleTotalSkills: FourSkillsStats = {
          listening: 0, speaking: 0, reading: 0, writing: 0, total: 0
        };

        lessons.forEach((lesson: any, index: number) => {
          const report = analyzeLessonSkills(lesson);
          lessonReports.push(report);

          // Accumulate module totals
          moduleTotalSkills.listening += report.skills.listening;
          moduleTotalSkills.speaking += report.skills.speaking;
          moduleTotalSkills.reading += report.skills.reading;
          moduleTotalSkills.writing += report.skills.writing;
          moduleTotalSkills.total += report.skills.total;

          // Print lesson summary
          const statusIcon = report.hasAllFourSkills ? '✅' : '⚠️';
          console.log(`    ${statusIcon} Lesson ${index + 1}: ${report.lessonTitle}`);
          console.log(`       🎧 ${report.percentages.listening}% | 🗣️ ${report.percentages.speaking}% | 📖 ${report.percentages.reading}% | ✍️ ${report.percentages.writing}%`);
          
          if (!report.hasAllFourSkills) {
            console.log(`       Missing: ${report.missingSkills.join(', ')}`);
          }
        });

        // Calculate module averages
        const avgPercentages = {
          listening: moduleTotalSkills.total > 0 ? Math.round((moduleTotalSkills.listening / moduleTotalSkills.total) * 100) : 0,
          speaking: moduleTotalSkills.total > 0 ? Math.round((moduleTotalSkills.speaking / moduleTotalSkills.total) * 100) : 0,
          reading: moduleTotalSkills.total > 0 ? Math.round((moduleTotalSkills.reading / moduleTotalSkills.total) * 100) : 0,
          writing: moduleTotalSkills.total > 0 ? Math.round((moduleTotalSkills.writing / moduleTotalSkills.total) * 100) : 0
        };

        console.log(`\n    📊 Module ${module} Average:`);
        console.log(`       🎧 Listening: ${avgPercentages.listening}%`);
        console.log(`       🗣️ Speaking: ${avgPercentages.speaking}%`);
        console.log(`       📖 Reading: ${avgPercentages.reading}%`);
        console.log(`       ✍️ Writing: ${avgPercentages.writing}%`);

        moduleReports.push({
          moduleId: `g${grade}-m${module}`,
          moduleName: `Grade ${grade} Module ${module}`,
          lessons: lessonReports,
          totalSkills: moduleTotalSkills,
          averagePercentages: avgPercentages
        });

        // Accumulate grade totals
        gradeTotalSkills.listening += moduleTotalSkills.listening;
        gradeTotalSkills.speaking += moduleTotalSkills.speaking;
        gradeTotalSkills.reading += moduleTotalSkills.reading;
        gradeTotalSkills.writing += moduleTotalSkills.writing;
        gradeTotalSkills.total += moduleTotalSkills.total;

      } catch (error) {
        console.log(`    ❌ Error loading module: ${error}`);
      }
    }

    // Calculate grade overall percentages
    const overallPercentages = {
      listening: gradeTotalSkills.total > 0 ? Math.round((gradeTotalSkills.listening / gradeTotalSkills.total) * 100) : 0,
      speaking: gradeTotalSkills.total > 0 ? Math.round((gradeTotalSkills.speaking / gradeTotalSkills.total) * 100) : 0,
      reading: gradeTotalSkills.total > 0 ? Math.round((gradeTotalSkills.reading / gradeTotalSkills.total) * 100) : 0,
      writing: gradeTotalSkills.total > 0 ? Math.round((gradeTotalSkills.writing / gradeTotalSkills.total) * 100) : 0
    };

    console.log(`\n  🎯 GRADE ${grade} OVERALL:`);
    console.log(`     🎧 Listening: ${overallPercentages.listening}%`);
    console.log(`     🗣️ Speaking: ${overallPercentages.speaking}%`);
    console.log(`     📖 Reading: ${overallPercentages.reading}%`);
    console.log(`     ✍️ Writing: ${overallPercentages.writing}%`);

    gradeReports.push({
      grade,
      modules: moduleReports,
      totalSkills: gradeTotalSkills,
      overallPercentages
    });
  }

  // Overall summary
  console.log('\n\n' + '='.repeat(80));
  console.log('📊 OVERALL SUMMARY - ALL GRADES');
  console.log('='.repeat(80) + '\n');

  const grandTotal: FourSkillsStats = {
    listening: 0, speaking: 0, reading: 0, writing: 0, total: 0
  };

  gradeReports.forEach(gradeReport => {
    grandTotal.listening += gradeReport.totalSkills.listening;
    grandTotal.speaking += gradeReport.totalSkills.speaking;
    grandTotal.reading += gradeReport.totalSkills.reading;
    grandTotal.writing += gradeReport.totalSkills.writing;
    grandTotal.total += gradeReport.totalSkills.total;

    console.log(`Grade ${gradeReport.grade}:`);
    console.log(`  🎧 ${gradeReport.overallPercentages.listening}% | 🗣️ ${gradeReport.overallPercentages.speaking}% | 📖 ${gradeReport.overallPercentages.reading}% | ✍️ ${gradeReport.overallPercentages.writing}%`);
  });

  const grandPercentages = {
    listening: grandTotal.total > 0 ? Math.round((grandTotal.listening / grandTotal.total) * 100) : 0,
    speaking: grandTotal.total > 0 ? Math.round((grandTotal.speaking / grandTotal.total) * 100) : 0,
    reading: grandTotal.total > 0 ? Math.round((grandTotal.reading / grandTotal.total) * 100) : 0,
    writing: grandTotal.total > 0 ? Math.round((grandTotal.writing / grandTotal.total) * 100) : 0
  };

  console.log(`\n🌟 CURRICULUM-WIDE AVERAGE:`);
  console.log(`  🎧 Listening: ${grandPercentages.listening}%`);
  console.log(`  🗣️ Speaking: ${grandPercentages.speaking}%`);
  console.log(`  📖 Reading: ${grandPercentages.reading}%`);
  console.log(`  ✍️ Writing: ${grandPercentages.writing}%`);

  console.log(`\n📈 Total Exercises Analyzed: ${grandTotal.total}`);
  console.log(`   🎧 With Listening: ${grandTotal.listening}`);
  console.log(`   🗣️ With Speaking: ${grandTotal.speaking}`);
  console.log(`   📖 With Reading: ${grandTotal.reading}`);
  console.log(`   ✍️ With Writing: ${grandTotal.writing}`);

  // Recommendations
  console.log('\n\n' + '='.repeat(80));
  console.log('💡 RECOMMENDATIONS');
  console.log('='.repeat(80) + '\n');

  console.log('Target Distribution by Grade:');
  console.log('  Grade 1: 🎧 30% | 🗣️ 30% | 📖 25% | ✍️ 15%');
  console.log('  Grade 2: 🎧 25% | 🗣️ 25% | 📖 30% | ✍️ 20%');
  console.log('  Grade 3-5: 🎧 25% | 🗣️ 25% | 📖 25% | ✍️ 25%');

  console.log('\n✅ To improve skill balance:');
  console.log('  1. Add 🎧 listening: Include audio prompts, "Listen and..." exercises');
  console.log('  2. Add 🗣️ speaking: Include pronunciation guides, "Say out loud" prompts');
  console.log('  3. Add 📖 reading: Include story problems, reading comprehension');
  console.log('  4. Add ✍️ writing: Include number input, fill-in-blank exercises');

  console.log('\n✨ Validation Complete!\n');
}

// Run validation
validateAllFourSkills().catch(console.error);
