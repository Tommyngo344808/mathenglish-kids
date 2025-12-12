/**
 * Fix Repeated Emoji Audio Issue
 * 
 * Problem: Questions with repeated emojis like "⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐" cause TTS to say
 * "star star star star..." 10 times which is very annoying.
 * 
 * Solution: Replace repeated emojis with descriptive text like "10 stars"
 */

import * as fs from 'fs';
import * as path from 'path';

interface AudioText {
  id: string;
  lessonId: string;
  exerciseId: string;
  text: string;
  language: string;
  filename: string;
}

// Emoji to word mapping
const emojiWords: Record<string, string> = {
  '⭐': 'star',
  '🍎': 'apple',
  '🍪': 'cookie',
  '🎈': 'balloon',
  '🌟': 'star',
  '❤️': 'heart',
  '🟦': 'blue square',
  '🟨': 'yellow square',
  '🟥': 'red square',
  '🟩': 'green square',
  '🟧': 'orange square',
  '🟪': 'purple square',
  '✏️': 'pencil',
  '📐': 'ruler',
  '📏': 'ruler',
  '🚗': 'car',
  '🚌': 'bus',
  '🔴': 'red circle',
  '🔵': 'blue circle',
  '🟢': 'green circle',
};

function replaceRepeatedEmojis(text: string): string {
  let newText = text;
  
  // Check each emoji
  for (const [emoji, word] of Object.entries(emojiWords)) {
    // Find all consecutive occurrences of this emoji (3 or more)
    const escapedEmoji = emoji.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(${escapedEmoji}){3,}`, 'g');
    
    newText = newText.replace(regex, (match) => {
      // Count how many times the emoji appears
      const count = match.length / emoji.length;
      // Just say the number, don't add the word (to avoid "3 apples apples")
      return `${count}`;
    });
  }
  
  return newText;
}

function main() {
  const audioTextsPath = path.join(process.cwd(), 'public', 'audio-texts.json');
  
  // Read audio texts
  const audioTexts: AudioText[] = JSON.parse(fs.readFileSync(audioTextsPath, 'utf-8'));
  
  let fixedCount = 0;
  const fixes: Array<{ id: string; old: string; new: string }> = [];
  
  // Process each audio text
  const updatedTexts = audioTexts.map(item => {
    if (item.language !== 'en') return item; // Only fix English
    
    const newText = replaceRepeatedEmojis(item.text);
    
    if (newText !== item.text) {
      fixedCount++;
      fixes.push({
        id: item.id,
        old: item.text,
        new: newText
      });
      
      return { ...item, text: newText };
    }
    
    return item;
  });
  
  // Save updated audio texts
  fs.writeFileSync(audioTextsPath, JSON.stringify(updatedTexts, null, 2));
  
  // Print report
  console.log(`\n✅ Fixed ${fixedCount} audio texts with repeated emojis\n`);
  
  if (fixes.length > 0) {
    console.log('📝 Changes made:\n');
    fixes.forEach(fix => {
      console.log(`ID: ${fix.id}`);
      console.log(`  OLD: ${fix.old}`);
      console.log(`  NEW: ${fix.new}`);
      console.log('');
    });
  }
  
  console.log('\n🎵 Next step: Regenerate MP3 files with:');
  console.log('   npm run generate-audio\n');
}

main();
