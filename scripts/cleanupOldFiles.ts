/**
 * Cleanup Script - Remove Old/Unused Files
 * Moves old lesson files to archive folder
 */

import * as fs from 'fs';
import * as path from 'path';

console.log('═══════════════════════════════════════════════════════════════');
console.log('  FILE CLEANUP SCRIPT');
console.log('  Moving old files to archive');
console.log('═══════════════════════════════════════════════════════════════\n');

// Files to archive (old non-CPA versions)
const filesToArchive = [
  // Old Grade 1 files
  'data/lessons/grade1-module1.ts',
  'data/lessons/grade1-module1-enhanced.ts',
  'data/lessons/grade1-module1-enhanced-part2.ts',
  'data/lessons/grade1-module2.ts',
  'data/lessons/grade1-modules-complete.ts',
  
  // Old Grade 2 files
  'data/lessons/grade2-module1.ts',
  'data/lessons/grade2-module2.ts',
  'data/lessons/grade2-module3.ts',
  'data/lessons/grade2-module4.ts',
  'data/lessons/grade2-module5.ts',
  
  // Old Grade 3 files
  'data/lessons/grade3-module1.ts',
  'data/lessons/grade3-module2.ts',
  'data/lessons/grade3-module3.ts',
  'data/lessons/grade3-module4.ts',
  'data/lessons/grade3-module5.ts',
  
  // Old Grade 4 files
  'data/lessons/grade4-module1.ts',
  'data/lessons/grade4-module2.ts',
  'data/lessons/grade4-module3.ts',
  'data/lessons/grade4-module4.ts',
  'data/lessons/grade4-module5.ts',
  
  // Old Grade 5 files
  'data/lessons/grade5-module1.ts',
  'data/lessons/grade5-module2.ts',
  'data/lessons/grade5-module3.ts',
  'data/lessons/grade5-module4.ts',
  'data/lessons/grade5-module5.ts',
  
  // Other old files
  'data/lessons/all-lessons-complete.ts',
  'data/lessons/improved-lessons-all-grades.ts',
  'data/lessons/lesson-templates.ts',
  'data/lessons/four-skills-sample.ts',
  'data/lessons/sample-visual-models-lesson.ts',
  
  // Old curriculum file
  'data/curriculum/grade1-complete.ts'
];

// Create archive directory
const archiveDir = 'archive/old-lessons';
if (!fs.existsSync(archiveDir)) {
  fs.mkdirSync(archiveDir, { recursive: true });
  console.log(`✅ Created archive directory: ${archiveDir}\n`);
}

let movedCount = 0;
let notFoundCount = 0;
let errorCount = 0;

console.log('📦 Moving files to archive...\n');

filesToArchive.forEach(filePath => {
  try {
    if (fs.existsSync(filePath)) {
      const fileName = path.basename(filePath);
      const destPath = path.join(archiveDir, fileName);
      
      // Move file
      fs.renameSync(filePath, destPath);
      console.log(`✅ Moved: ${filePath} → ${destPath}`);
      movedCount++;
    } else {
      console.log(`⚠️  Not found: ${filePath}`);
      notFoundCount++;
    }
  } catch (error) {
    console.log(`❌ Error moving ${filePath}: ${error}`);
    errorCount++;
  }
});

console.log('\n═══════════════════════════════════════════════════════════════');
console.log('  CLEANUP SUMMARY');
console.log('═══════════════════════════════════════════════════════════════\n');

console.log(`📊 Results:`);
console.log(`  ✅ Files moved: ${movedCount}`);
console.log(`  ⚠️  Files not found: ${notFoundCount}`);
console.log(`  ❌ Errors: ${errorCount}`);

console.log('\n📁 Current CPA Files (Active):');
console.log('  Grade 1: 5 modules (grade1-module1-cpa.ts to grade1-module5-cpa.ts)');
console.log('  Grade 2: 5 modules (grade2-module1-cpa.ts to grade2-module5-cpa.ts)');
console.log('  Grade 3: 5 modules (grade3-module1-cpa.ts to grade3-module5-cpa.ts)');
console.log('  Grade 4: 5 modules (grade4-module1-cpa.ts to grade4-module5-cpa.ts)');
console.log('  Grade 5: 5 modules (grade5-module1-cpa.ts to grade5-module5-cpa.ts)');

console.log('\n📦 Archived Files Location:');
console.log(`  ${archiveDir}/`);

console.log('\n═══════════════════════════════════════════════════════════════');
if (errorCount === 0) {
  console.log('✅ CLEANUP COMPLETE - Project is now cleaner!');
} else {
  console.log('⚠️  CLEANUP COMPLETED WITH ERRORS - Check messages above');
}
console.log('═══════════════════════════════════════════════════════════════\n');
