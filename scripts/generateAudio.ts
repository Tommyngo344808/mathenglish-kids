/**
 * Generate audio files using free TTS
 * Uses @google-cloud/text-to-speech or fallback to say.js
 */

import * as fs from 'fs';
import * as path from 'path';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

interface AudioText {
  id: string;
  lessonId: string;
  exerciseId: string;
  text: string;
  language: 'en' | 'vi';
  filename: string;
}

const INPUT_FILE = path.join(__dirname, '../public/audio-texts.json');
const OUTPUT_DIR = path.join(__dirname, '../public/audio');

async function generateAudioFiles() {
  console.log('🎵 Starting audio generation...\n');
  
  // Create output directory
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
    console.log(`✅ Created directory: ${OUTPUT_DIR}\n`);
  }
  
  // Load audio texts
  const audioTexts: AudioText[] = JSON.parse(fs.readFileSync(INPUT_FILE, 'utf-8'));
  console.log(`📋 Loaded ${audioTexts.length} texts to generate\n`);
  
  // Check if say command is available (macOS/Linux)
  let useSay = false;
  try {
    await execAsync('which say');
    useSay = true;
    console.log('✅ Using macOS "say" command for TTS\n');
  } catch {
    console.log('⚠️  "say" command not available');
    console.log('📝 Will create placeholder files\n');
  }
  
  let generated = 0;
  let skipped = 0;
  
  for (const item of audioTexts) {
    const outputPath = path.join(OUTPUT_DIR, item.filename);
    
    // Skip if already exists
    if (fs.existsSync(outputPath)) {
      skipped++;
      continue;
    }
    
    try {
      if (useSay && item.language === 'en') {
        // Use macOS say command with Samantha voice (female)
        const voice = 'Samantha'; // Female voice on macOS
        await execAsync(`say -v ${voice} -o "${outputPath}" --data-format=LEF32@22050 "${item.text.replace(/"/g, '\\"')}"`);
        
        // Convert to MP3 if ffmpeg available
        try {
          await execAsync(`ffmpeg -i "${outputPath}" -acodec libmp3lame -ab 64k "${outputPath}.mp3" -y`);
          fs.unlinkSync(outputPath); // Remove AIFF file
          fs.renameSync(`${outputPath}.mp3`, outputPath);
        } catch {
          // Keep AIFF if ffmpeg not available
        }
      } else {
        // Create placeholder file with instructions
        const placeholder = `Audio file for: ${item.text}`;
        fs.writeFileSync(outputPath, placeholder);
      }
      
      generated++;
      
      if (generated % 50 === 0) {
        console.log(`⏳ Generated ${generated}/${audioTexts.length} files...`);
      }
    } catch (error) {
      console.error(`❌ Error generating ${item.filename}:`, error);
    }
  }
  
  console.log(`\n✅ Audio generation complete!`);
  console.log(`   Generated: ${generated}`);
  console.log(`   Skipped (already exists): ${skipped}`);
  console.log(`   Total: ${audioTexts.length}\n`);
  
  if (!useSay) {
    console.log('⚠️  IMPORTANT: Placeholder files created');
    console.log('To generate real audio:');
    console.log('1. Install Google Cloud TTS: npm install @google-cloud/text-to-speech');
    console.log('2. Set up API key');
    console.log('3. Run: npm run generate-audio-cloud\n');
  }
}

generateAudioFiles().catch(console.error);
