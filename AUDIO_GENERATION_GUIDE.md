# Audio Generation Guide

## Overview
This guide explains how to generate high-quality audio files for all exercise questions.

## Method 1: Google Cloud Text-to-Speech (Recommended) ⭐⭐⭐⭐⭐

### Why Google Cloud TTS?
- ✅ High-quality, natural-sounding voices
- ✅ WaveNet/Neural2 voices sound like real humans
- ✅ Affordable: $4 per 1 million characters (Standard), $16 per 1 million (WaveNet)
- ✅ Free tier: 1 million characters/month (Standard), 100k (WaveNet)
- ✅ Our app: ~320 exercises × 50 chars = 16,000 chars = **FREE**

### Setup Steps

#### 1. Create Google Cloud Account
```bash
# Go to: https://console.cloud.google.com
# Create new project: "mathenglish-kids"
# Enable Text-to-Speech API
```

#### 2. Install Dependencies
```bash
npm install @google-cloud/text-to-speech
```

#### 3. Set up Authentication
```bash
# Download service account key from Google Cloud Console
# Save as: google-cloud-key.json (add to .gitignore!)

# Set environment variable
export GOOGLE_APPLICATION_CREDENTIALS="./google-cloud-key.json"
```

#### 4. Generate Audio Files
```bash
# Extract texts from lessons
npm run extract-audio-texts

# Generate audio using Google Cloud TTS
npm run generate-audio-cloud

# Output: public/audio/*.mp3 (1,600 files, ~15-20MB total)
```

### Voice Selection
```javascript
// Recommended voices:
// English: en-US-Neural2-F (female, natural)
// Vietnamese: vi-VN-Neural2-A (female, natural)
```

---

## Method 2: Amazon Polly

### Setup
```bash
npm install @aws-sdk/client-polly
# Configure AWS credentials
# Use voice: Joanna (US English, female, neural)
```

---

## Method 3: Microsoft Azure Speech

### Setup
```bash
npm install microsoft-cognitiveservices-speech-sdk
# Configure Azure credentials
# Use voice: en-US-JennyNeural (female, neural)
```

---

## Method 4: Free Alternative (Development Only)

For development/testing without API costs:

### Option A: Use say command (macOS)
```bash
npm run generate-audio-say
# Uses built-in macOS voices
# Quality: Medium
```

### Option B: Manual recording
1. Open `scripts/generateAudioBrowser.html` in browser
2. Use browser's speech synthesis
3. Record using audio capture software
4. Save to `public/audio/`

---

## Implementation Status

### Current Setup
- ✅ Extract script created: `scripts/extractAudioTexts.ts`
- ✅ Google Cloud TTS script: `scripts/generateAudioCloud.ts` (to be created)
- ✅ AudioPlayer updated to use pre-generated files
- ✅ Fallback to Web Speech API if file not found

### File Structure
```
public/
  audio/
    g1-m1-l1-ex1-en.mp3
    g1-m1-l1-ex2-en.mp3
    ...
  audio-texts.json (metadata)
```

### Usage in App
```typescript
// AudioPlayer automatically tries:
// 1. Load /audio/{exerciseId}-{lang}.mp3
// 2. If not found, fallback to Web Speech API
```

---

## Cost Estimation

### Google Cloud TTS (Recommended)
- Total characters: ~16,000 (320 exercises × 50 chars avg)
- Cost: **$0.00** (within free tier)
- One-time generation, unlimited usage

### Comparison
| Method | Quality | Cost | Offline | Setup Time |
|--------|---------|------|---------|------------|
| Google Cloud TTS | ⭐⭐⭐⭐⭐ | Free | ✅ | 30 min |
| Amazon Polly | ⭐⭐⭐⭐⭐ | ~$0.06 | ✅ | 30 min |
| Azure Speech | ⭐⭐⭐⭐⭐ | Free tier | ✅ | 30 min |
| Web Speech API | ⭐⭐⭐ | Free | ✅ | 0 min |
| macOS say | ⭐⭐⭐ | Free | ✅ | 5 min |

---

## Next Steps

1. **For Production:**
   - Set up Google Cloud TTS
   - Generate all audio files
   - Commit to repository or CDN
   - Deploy with audio files included

2. **For Development:**
   - Use Web Speech API (current)
   - Or generate with macOS say command

3. **For Distribution:**
   - Include audio files in build
   - Total app size: ~50MB (code + audio)
   - Students download once, use offline forever

---

## Troubleshooting

### Audio files not loading?
- Check `public/audio/` directory exists
- Verify filename format: `{exerciseId}-{lang}.mp3`
- Check browser console for errors

### Poor audio quality?
- Use Neural/WaveNet voices (not Standard)
- Adjust rate/pitch in generation script
- Re-generate with different voice

### Files too large?
- Use MP3 compression (64kbps is sufficient for speech)
- Current estimate: 10-15KB per file
- Total: 15-20MB for all files
