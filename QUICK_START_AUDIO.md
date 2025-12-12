# 🎵 Quick Start: Generate Audio Files

## TL;DR - 5 Steps to Audio Generation

### 1️⃣ Install Package (30 seconds)
```bash
npm install @google-cloud/text-to-speech
```

### 2️⃣ Setup Google Cloud (5 minutes)
1. Go to: https://console.cloud.google.com
2. Create project: "mathenglish-kids"
3. Enable "Text-to-Speech API"
4. Create service account with role: "Cloud Text-to-Speech User"
5. Download JSON key → rename to `google-cloud-key.json`
6. Place in project root: `F:\Dự án\mathenglish-kids\`

**Detailed guide:** See `GOOGLE_CLOUD_SETUP_GUIDE.md`

### 3️⃣ Set Environment Variable (10 seconds)

**PowerShell:**
```powershell
$env:GOOGLE_APPLICATION_CREDENTIALS="F:\Dự án\mathenglish-kids\google-cloud-key.json"
```

**CMD:**
```cmd
set GOOGLE_APPLICATION_CREDENTIALS=F:\Dự án\mathenglish-kids\google-cloud-key.json
```

### 4️⃣ Test Connection (30 seconds)
```bash
npm run test-tts
```

Expected output:
```
✅ @google-cloud/text-to-speech package installed
✅ GOOGLE_APPLICATION_CREDENTIALS set
✅ Credentials file exists
✅ Text-to-Speech client created
✅ API connection successful!
✅ Test audio generated successfully!
🎉 All tests passed!
```

### 5️⃣ Generate All Audio Files (5-10 minutes)
```bash
npm run generate-audio-cloud
```

Expected output:
```
✅ Generated 320 audio files
📦 Total size: ~15 MB
🎉 Audio files ready!
```

## ✅ Done!

Audio files are now in `public/audio/` and will be used automatically by the app.

Test it:
```bash
npm run dev
# Open browser, click any "Listen" button
# Should hear high-quality female voice!
```

## Troubleshooting

### "Could not load credentials"
→ Environment variable not set. Run step 3 again.

### "API not enabled"
→ Go to: https://console.cloud.google.com/apis/library/texttospeech.googleapis.com
→ Click "ENABLE"

### "Permission denied"
→ Service account needs role: "Cloud Text-to-Speech User"

### Need help?
→ See `GOOGLE_CLOUD_SETUP_GUIDE.md` for detailed instructions
→ Or ask me!

## Cost: $0 (FREE)

- Free tier: 1M characters/month
- Our usage: 16,000 characters
- Cost: **$0.00** ✅

## What You Get

- ✅ 320 high-quality audio files
- ✅ Natural female voice (Neural2)
- ✅ Consistent across all devices
- ✅ Fast loading
- ✅ Offline support
- ✅ No per-user costs

## Alternative: Skip Google Cloud

If you prefer not to use Google Cloud:

**Option 1:** Continue with Web Speech API (current)
- Already working
- No setup needed
- Variable quality

**Option 2:** Use Microsoft Edge TTS (free, no API key)
```bash
npm install edge-tts
# Script coming soon
```

Your choice! Both work fine.
