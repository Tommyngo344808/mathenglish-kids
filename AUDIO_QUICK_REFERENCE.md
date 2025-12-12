# Audio System Quick Reference 🎵

## Current Status ✅

All 320 audio files have been successfully regenerated with optimized settings for young English learners.

## Audio Settings

| Setting | Value | Purpose |
|---------|-------|---------|
| Speaking Rate | 0.85x | 15% slower for better comprehension |
| Voice | Female Neural2 | High-quality, engaging for children |
| Volume | +2dB | Clearer and easier to hear |
| Quality | 24kHz MP3 | Professional audio quality |
| Total Files | 320 | All exercises covered |
| Total Size | 12.17 MB | Reasonable for offline use |

## How Audio Works

### Priority System
1. **Pre-generated MP3** (preferred) - High quality, consistent
2. **Web Speech API** (fallback) - Browser-based, variable quality

### File Naming Convention
```
{exerciseId}-en.mp3
```

Examples:
- `g1-m1-l1-ex1-en.mp3` - Grade 1, Module 1, Lesson 1, Exercise 1
- `g2-m3-l2-ex4-en.mp3` - Grade 2, Module 3, Lesson 2, Exercise 4

## Testing Audio

### Method 1: Test Page
```bash
npm run dev
# Open: http://localhost:3000/test-audio-speed.html
```

### Method 2: In Application
```bash
npm run dev
# Navigate to any lesson
# Click 🔊 Listen button on exercises
```

## Regenerating Audio

### When to Regenerate
- Change speaking rate (currently 0.85x)
- Update voice settings
- Fix audio quality issues
- Add new exercises

### How to Regenerate

#### All Files (320 files)
```bash
npm run regenerate-all-audio
```
⏱️ Takes ~2-3 minutes

#### Only Missing Files
```bash
npm run generate-audio-cloud
```
⏱️ Faster, only generates new files

## Common Commands

```bash
# Extract audio texts from lessons
npm run extract-audio-texts

# Generate missing audio files
npm run generate-audio-cloud

# Regenerate ALL audio files
npm run regenerate-all-audio

# Fix repeated emoji audio
npm run fix-emoji-audio

# Start dev server
npm run dev
```

## Adjusting Speaking Rate

### Current: 0.85x (Recommended)
Good for young learners new to English.

### To Change Rate

1. Edit `scripts/generateAudioCloud.ts`:
```typescript
const ssmlText = `<speak><prosody rate="0.85">${escapeXml(item.text)}</prosody></speak>`;
//                                          ^^^^
//                                          Change this value
```

2. Edit `scripts/regenerateAllAudio.ts` (same change)

3. Regenerate:
```bash
npm run regenerate-all-audio
```

### Rate Guidelines
- **0.75x** - Very slow (struggling learners)
- **0.85x** - Slow (current, recommended)
- **0.90x** - Slightly slow
- **1.00x** - Normal speed
- **1.10x** - Slightly fast

## Troubleshooting

### Audio Not Playing
1. Check browser console for errors
2. Verify file exists in `public/audio/`
3. Check exerciseId matches filename
4. Test with test page

### Regeneration Fails
1. Check Google Cloud credentials:
```bash
# Should exist
dir google-cloud-key.json
```

2. Check environment variable:
```bash
# Should be set in .env.local
GOOGLE_APPLICATION_CREDENTIALS=google-cloud-key.json
```

3. Verify internet connection (needed for Google Cloud API)

### Audio Too Fast/Slow
1. Adjust rate in scripts (see above)
2. Regenerate all files
3. Test with young learners
4. Iterate based on feedback

## File Locations

```
project/
├── public/
│   ├── audio/              # 320 MP3 files (12.17 MB)
│   ├── audio-texts.json    # Source text data
│   ├── test-audio-speed.html  # Test page
│   └── test-audio.html     # Original test page
├── scripts/
│   ├── extractAudioTexts.ts      # Extract texts from lessons
│   ├── generateAudioCloud.ts     # Generate missing files
│   ├── regenerateAllAudio.ts     # Regenerate all files
│   └── fixRepeatedEmojiAudio.ts  # Fix emoji repetition
├── components/
│   └── AudioPlayer.tsx     # Audio player component
└── google-cloud-key.json   # Google Cloud credentials
```

## Best Practices

### For Development
- Use test page to verify audio before deploying
- Test with actual target age group
- Keep audio files in version control
- Document any rate changes

### For Production
- Pre-generate all audio files
- Include files in build
- Test offline functionality
- Monitor file sizes

### For Content Updates
1. Update lesson content
2. Run `npm run extract-audio-texts`
3. Run `npm run generate-audio-cloud`
4. Test new audio files
5. Commit to version control

## Performance

### Load Time
- First load: ~12 MB download
- Cached: Instant playback
- Offline: Works perfectly

### Browser Support
- Chrome: ✅ Excellent
- Firefox: ✅ Excellent
- Safari: ✅ Excellent
- Edge: ✅ Excellent
- Mobile: ✅ Works on all modern browsers

## Future Improvements

### Possible Enhancements
- [ ] Different rates per grade level
- [ ] Emphasis on key words (SSML)
- [ ] Pauses between sentences
- [ ] Background music option
- [ ] Multiple voice options

### Advanced SSML Features
```xml
<speak>
  <prosody rate="0.85">
    Count the apples.
    <break time="500ms"/>
    How many apples are there?
  </prosody>
</speak>
```

---

**Last Updated:** December 12, 2025  
**Audio Files:** 320  
**Speaking Rate:** 0.85x  
**Status:** ✅ Production Ready
