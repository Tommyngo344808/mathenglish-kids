/**
 * FOUR SKILLS VALIDATION SCRIPT
 * Kiểm tra tỷ lệ 4 kỹ năng (Listening, Speaking, Reading, Writing) trong tất cả bài học
 */

const fs = require('fs');
const path = require('path');

// Detect skills from exercise content
function detectSkills(exercise) {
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
function analyzeLessonSkills(lessonData) {
  const stats = {
    listening: 0,
    speaking: 0,
    reading: 0,
    writing: 0,
    total: 0
  };

  const exercises = lessonData.exercises || [];
  stats.total = exercises.length;

  exercises.forEach((exercise) => {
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

  const missingSkills = [];
  if (stats.listening === 0) missingSkills.push('🎧 Listening');
  if (stats.speaking === 0) missingSkills.push('🗣️ Speaking');
  if (stats.reading === 0) missingSkills.push('📖 Reading');
  if (stats.writing === 0) missingSkills.push('✍️ Writing');

  const hasAllFourSkills = missingSkills.length === 0;

  return {
    lessonId: lessonData.id,
    lessonTitle: lessonData.title?.en || lessonData.id,
    exerciseCount: stats.total,
    skills: stats,
    percentages,
    hasAllFourSkills,
    missingSkills
  };
}

// Main validation function
function validateAllFourSkills() {
  console.log('🎯 FOUR SKILLS VALIDATION - ALL GRADES\n');
  console.log('Checking Listening 🎧, Speaking 🗣️, Reading 📖, Writing ✍️\n');
  console.log('='.repeat(80) + '\n');

  const gradeReports = [];
  const grandTotal = {
    listening: 0, speaking: 0, reading: 0, writing: 0, total: 0
  };

  for (let grade = 1; grade <= 5; grade++) {
    console.log(`\n📚 GRADE ${grade}`);
    console.log('='.repeat(80));

    const gradeTotalSkills = {
      listening: 0, speaking: 0, reading: 0, writing: 0, total: 0
    };

    for (let module = 1; module <= 5; module++) {
      const filename = `grade${grade}-module${module}-cpa.ts`;
      const filepath = path.join(__dirname, '..', 'data', 'lessons', filename);

      if (!fs.existsSync(filepath)) {
        console.log(`  ⚠️  Module ${module}: File not found`);
        continue;
      }

      try {
        // Read file content
        const fileContent = fs.readFileSync(filepath, 'utf-8');
        
        // Extract lessons array using regex
        const match = fileContent.match(/export default \[([\s\S]*)\];/);
        if (!match) {
          console.log(`  ⚠️  Module ${module}: Could not parse lessons`);
          continue;
        }

        // Parse the lessons (using eval - safe since we control the files)
        const lessons = eval(`[${match[1]}]`);

        console.log(`\n  📖 Module ${module}:`);

        const moduleTotalSkills = {
          listening: 0, speaking: 0, reading: 0, writing: 0, total: 0
        };

        lessons.forEach((lesson, index) => {
          const report = analyzeLessonSkills(lesson);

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

        // Accumulate grade totals
        gradeTotalSkills.listening += moduleTotalSkills.listening;
        gradeTotalSkills.speaking += moduleTotalSkills.speaking;
        gradeTotalSkills.reading += moduleTotalSkills.reading;
        gradeTotalSkills.writing += moduleTotalSkills.writing;
        gradeTotalSkills.total += moduleTotalSkills.total;

      } catch (error) {
        console.log(`    ❌ Error loading module: ${error.message}`);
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
      totalSkills: gradeTotalSkills,
      overallPercentages
    });

    // Accumulate grand totals
    grandTotal.listening += gradeTotalSkills.listening;
    grandTotal.speaking += gradeTotalSkills.speaking;
    grandTotal.reading += gradeTotalSkills.reading;
    grandTotal.writing += gradeTotalSkills.writing;
    grandTotal.total += gradeTotalSkills.total;
  }

  // Overall summary
  console.log('\n\n' + '='.repeat(80));
  console.log('📊 OVERALL SUMMARY - ALL GRADES');
  console.log('='.repeat(80) + '\n');

  gradeReports.forEach(gradeReport => {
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
validateAllFourSkills();
