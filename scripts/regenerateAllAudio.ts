/**
 * Regenerate ALL audio files with new settings
 * Use this when you want to update speaking rate or voice settings
 */

import * as fs from 'fs';
import * as path from 'path';
import { TextToSpeechClient } from '@google-cloud/text-to-speech';

const __dirname = process.cwd();

interface AudioText {
  id: string;
  lessonId: string;
  exerciseId: string;
  text: string;
  language: 'en' | 'vi';
  filename: string;
}

const INPUT_FILE = path.join(__dirname, 'public/audio-texts.json');
const OUTPUT_DIR = path.join(__dirname, 'public/audio');

async function regenerateAllAudio() {
  console.log('🔄 Regenerating ALL audio files with new settings\n');
  console.log('⚙️  Settings:');
  console.log('   - Speaking Rate: 0.85x (slower for young learners)');
  console.log('   - Voice: Female Neural2 (high quality)');
  console.log('   - Pitch: Neutral');
  console.log('   - Volume: +2dB (clearer)\n');
  
  // Create client
  const client = new TextToSpeechClient();
  
  // Create output directory
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }
  
  // Load audio texts
  if (!fs.existsSync(INPUT_FILE)) {
    console.error(`❌ ${INPUT_FILE} not found`);
    process.exit(1);
  }
  
  const audioTexts: AudioText[] = JSON.parse(fs.readFileSync(INPUT_FILE, 'utf-8'));
  console.log(`📋 Total files to regenerate: ${audioTexts.length}\n`);
  
  // Confirm before proceeding
  console.log('⚠️  This will overwrite all existing audio files!');
  console.log('   Press Ctrl+C to cancel, or wait 3 seconds to continue...\n');
  
  await new Promise(resolve => setTimeout(resolve, 3000));
  
  let generated = 0;
  let errors = 0;
  const startTime = Date.now();
  
  for (const item of audioTexts) {
    const outputPath = path.join(OUTPUT_DIR, item.filename);
    
    try {
      // Use SSML for better control
      const ssmlText = `<speak><prosody rate="0.85">${escapeXml(item.text)}</prosody></speak>`;
      
      // Configure request
      const request = {
        input: { ssml: ssmlText },
        voice: {
          languageCode: item.language === 'en' ? 'en-US' : 'vi-VN',
          name: item.language === 'en' ? 'en-US-Neural2-F' : 'vi-VN-Neural2-A',
          ssmlGender: 'FEMALE' as const,
        },
        audioConfig: {
          audioEncoding: 'MP3' as const,
          speakingRate: 1.0, // Use SSML prosody instead
          pitch: 0.0,
          volumeGainDb: 2.0,
          sampleRateHertz: 24000,
        },
      };
      
      // Generate audio
      const [response] = await client.synthesizeSpeech(request);
      
      // Save to file
      if (response.audioContent) {
        fs.writeFileSync(outputPath, response.audioContent, 'binary');
        generated++;
        
        // Progress indicator
        if (generated % 10 === 0) {
          const progress = ((generated / audioTexts.length) * 100).toFixed(1);
          console.log(`⏳ Progress: ${generated}/${audioTexts.length} (${progress}%)`);
        }
      }
    } catch (error: any) {
      console.error(`❌ Error: ${item.filename} - ${error.message}`);
      errors++;
    }
  }
  
  const duration = ((Date.now() - startTime) / 1000).toFixed(1);
  
  console.log(`\n✅ Regeneration complete!`);
  console.log(`   Generated: ${generated}`);
  console.log(`   Errors: ${errors}`);
  console.log(`   Time: ${duration}s\n`);
  
  // Calculate total size
  let totalSize = 0;
  fs.readdirSync(OUTPUT_DIR).forEach(file => {
    const stats = fs.statSync(path.join(OUTPUT_DIR, file));
    totalSize += stats.size;
  });
  
  console.log(`📦 Total size: ${(totalSize / 1024 / 1024).toFixed(2)} MB`);
  console.log(`🎉 All audio files updated with new settings!\n`);
}

function escapeXml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

regenerateAllAudio().catch(console.error);
