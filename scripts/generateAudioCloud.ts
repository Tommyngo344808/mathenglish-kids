/**
 * Generate audio files using Google Cloud Text-to-Speech
 * High-quality Neural2 voices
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

async function generateWithGoogleCloud() {
  console.log('🎵 Google Cloud Text-to-Speech Generator\n');
  
  // Create client
  const client = new TextToSpeechClient();
  
  // Create output directory
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
    console.log(`✅ Created directory: ${OUTPUT_DIR}\n`);
  }
  
  // Load audio texts
  if (!fs.existsSync(INPUT_FILE)) {
    console.error(`❌ ${INPUT_FILE} not found`);
    console.log('Run: npm run extract-audio-texts first\n');
    process.exit(1);
  }
  
  const audioTexts: AudioText[] = JSON.parse(fs.readFileSync(INPUT_FILE, 'utf-8'));
  console.log(`📋 Loaded ${audioTexts.length} texts to generate\n`);
  
  let generated = 0;
  let skipped = 0;
  let errors = 0;
  
  for (const item of audioTexts) {
    const outputPath = path.join(OUTPUT_DIR, item.filename);
    
    // Skip if already exists
    if (fs.existsSync(outputPath)) {
      skipped++;
      continue;
    }
    
    try {
      // Escape XML special characters for SSML
      const escapeXml = (text: string) => text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');
      
      // Add pauses for better comprehension using SSML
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
          pitch: 0.0, // Slightly lower pitch for clarity
          volumeGainDb: 2.0, // Slightly louder
          sampleRateHertz: 24000,
        },
      };
      
      // Generate audio
      const [response] = await client.synthesizeSpeech(request);
      
      // Save to file
      if (response.audioContent) {
        fs.writeFileSync(outputPath, response.audioContent, 'binary');
        generated++;
        
        if (generated % 50 === 0) {
          console.log(`⏳ Generated ${generated}/${audioTexts.length} files...`);
        }
      }
    } catch (error: any) {
      console.error(`❌ Error generating ${item.filename}: ${error.message}`);
      errors++;
    }
  }
  
  console.log(`\n✅ Audio generation complete!`);
  console.log(`   Generated: ${generated}`);
  console.log(`   Skipped (already exists): ${skipped}`);
  console.log(`   Errors: ${errors}`);
  console.log(`   Total: ${audioTexts.length}\n`);
  
  // Calculate total size
  let totalSize = 0;
  fs.readdirSync(OUTPUT_DIR).forEach(file => {
    const stats = fs.statSync(path.join(OUTPUT_DIR, file));
    totalSize += stats.size;
  });
  
  console.log(`📦 Total size: ${(totalSize / 1024 / 1024).toFixed(2)} MB\n`);
  console.log('🎉 Audio files ready for use!');
  console.log('   Location: public/audio/');
  console.log('   Files will be included in production build\n');
}

generateWithGoogleCloud().catch(console.error);
