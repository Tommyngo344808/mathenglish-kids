# Audio Files Directory

This directory contains pre-generated audio files for all exercise questions.

## File Naming Convention
- Format: `{exerciseId}-{language}.mp3`
- Example: `g1-m1-l1-ex1-en.mp3`

## Generation
Audio files are generated using Google Cloud Text-to-Speech API.

To generate audio files:
```bash
# 1. Extract texts from lessons
npm run extract-audio-texts

# 2. Generate audio files (requires Google Cloud setup)
npm run generate-audio-cloud
```

See `AUDIO_GENERATION_GUIDE.md` for detailed instructions.

## Current Status
- Total files: 0 (not generated yet)
- Total size: 0 MB

## Voice Configuration
- English: en-US-Neural2-F (Female, Neural)
- Vietnamese: vi-VN-Neural2-A (Female, Neural)
- Rate: 0.85x (slower for clarity)
- Pitch: 1.0 (natural)

## Fallback
If audio files are not available, the app automatically falls back to Web Speech API (browser's built-in TTS).
