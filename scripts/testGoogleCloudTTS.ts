/**
 * Test Google Cloud Text-to-Speech connection
 */

import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function testConnection() {
  console.log('🧪 Testing Google Cloud Text-to-Speech Connection\n');
  
  // Check if @google-cloud/text-to-speech is installed
  let textToSpeech;
  try {
    textToSpeech = await import('@google-cloud/text-to-speech');
    console.log('✅ @google-cloud/text-to-speech package installed\n');
  } catch (error) {
    console.error('❌ @google-cloud/text-to-speech not installed');
    console.log('\nInstall it with:');
    console.log('  npm install @google-cloud/text-to-speech\n');
    process.exit(1);
  }
  
  // Check if credentials are set
  const credsPath = process.env.GOOGLE_APPLICATION_CREDENTIALS;
  if (!credsPath) {
    console.error('❌ GOOGLE_APPLICATION_CREDENTIALS not set');
    console.log('\nSet it with (PowerShell):');
    console.log('  $env:GOOGLE_APPLICATION_CREDENTIALS="F:\\Dự án\\mathenglish-kids\\google-cloud-key.json"\n');
    console.log('Or (CMD):');
    console.log('  set GOOGLE_APPLICATION_CREDENTIALS=F:\\Dự án\\mathenglish-kids\\google-cloud-key.json\n');
    process.exit(1);
  }
  
  console.log(`✅ GOOGLE_APPLICATION_CREDENTIALS set to:\n   ${credsPath}\n`);
  
  // Check if credentials file exists
  if (!fs.existsSync(credsPath)) {
    console.error(`❌ Credentials file not found at: ${credsPath}`);
    console.log('\nMake sure you:');
    console.log('1. Downloaded the JSON key from Google Cloud Console');
    console.log('2. Renamed it to: google-cloud-key.json');
    console.log('3. Placed it in project root\n');
    process.exit(1);
  }
  
  console.log('✅ Credentials file exists\n');
  
  // Try to create client
  try {
    const client = new textToSpeech.TextToSpeechClient();
    console.log('✅ Text-to-Speech client created\n');
    
    // Try to list voices
    console.log('🎤 Testing API connection by listing voices...\n');
    const [result] = await client.listVoices({});
    const voices = result.voices || [];
    
    console.log(`✅ API connection successful!`);
    console.log(`   Found ${voices.length} voices\n`);
    
    // Show some female English voices
    const femaleEnVoices = voices.filter((v: any) => 
      v.languageCodes?.some((l: string) => l.startsWith('en')) &&
      v.ssmlGender === 'FEMALE'
    ).slice(0, 5);
    
    console.log('🗣️  Sample female English voices:');
    femaleEnVoices.forEach((v: any) => {
      console.log(`   - ${v.name} (${v.languageCodes?.join(', ')})`);
    });
    console.log();
    
    // Try to generate a test audio
    console.log('🎵 Generating test audio file...\n');
    const request = {
      input: { text: 'Hello! This is a test of Google Cloud Text-to-Speech.' },
      voice: {
        languageCode: 'en-US',
        name: 'en-US-Neural2-F',
        ssmlGender: 'FEMALE' as const,
      },
      audioConfig: {
        audioEncoding: 'MP3' as const,
        speakingRate: 0.85,
        pitch: 1.0,
      },
    };
    
    const [response] = await client.synthesizeSpeech(request);
    
    if (response.audioContent) {
      const testPath = path.join(__dirname, '../public/test-audio.mp3');
      fs.writeFileSync(testPath, response.audioContent, 'binary');
      console.log(`✅ Test audio generated successfully!`);
      console.log(`   Saved to: ${testPath}`);
      console.log(`   Size: ${(response.audioContent.length / 1024).toFixed(2)} KB\n`);
    }
    
    console.log('🎉 All tests passed! You\'re ready to generate audio files.\n');
    console.log('Next step:');
    console.log('  npm run generate-audio-cloud\n');
    
  } catch (error: any) {
    console.error('❌ API connection failed:', error.message);
    console.log('\nPossible issues:');
    console.log('1. Text-to-Speech API not enabled');
    console.log('   → Go to: https://console.cloud.google.com/apis/library/texttospeech.googleapis.com');
    console.log('   → Click ENABLE\n');
    console.log('2. Service account lacks permissions');
    console.log('   → Go to: https://console.cloud.google.com/iam-admin/iam');
    console.log('   → Add role: Cloud Text-to-Speech User\n');
    console.log('3. Invalid credentials file');
    console.log('   → Re-download from Google Cloud Console\n');
    process.exit(1);
  }
}

testConnection().catch(console.error);
