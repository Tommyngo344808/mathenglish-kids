# Google Cloud Text-to-Speech Setup Guide

## Step-by-Step Instructions

### Step 1: Create Google Cloud Account (2 minutes)

1. Go to: https://console.cloud.google.com
2. Sign in with your Google account
3. Accept terms of service
4. **Note:** Free tier includes:
   - $300 credit for 90 days
   - 1 million characters/month (Standard voices) - FREE forever
   - 100,000 characters/month (WaveNet/Neural2) - FREE forever
   - Our app needs: ~16,000 characters = **100% FREE**

### Step 2: Create Project (1 minute)

1. Click "Select a project" at the top
2. Click "NEW PROJECT"
3. Project name: `mathenglish-kids`
4. Click "CREATE"
5. Wait for project creation (10-20 seconds)
6. Select the new project

### Step 3: Enable Text-to-Speech API (1 minute)

1. In the search bar, type: "Text-to-Speech API"
2. Click on "Cloud Text-to-Speech API"
3. Click "ENABLE"
4. Wait for API to be enabled (10-20 seconds)

### Step 4: Create Service Account (3 minutes)

1. Go to: https://console.cloud.google.com/iam-admin/serviceaccounts
2. Click "CREATE SERVICE ACCOUNT"
3. Service account details:
   - Name: `mathenglish-tts`
   - Description: `Text-to-Speech for MathEnglish Kids`
4. Click "CREATE AND CONTINUE"
5. Grant role:
   - Select role: "Cloud Text-to-Speech User"
6. Click "CONTINUE"
7. Click "DONE"

### Step 5: Create and Download Key (2 minutes)

1. Find your service account in the list
2. Click on the service account email
3. Go to "KEYS" tab
4. Click "ADD KEY" → "Create new key"
5. Choose "JSON"
6. Click "CREATE"
7. **IMPORTANT:** A JSON file will download automatically
8. Rename it to: `google-cloud-key.json`
9. Move it to your project root folder: `F:\Dự án\mathenglish-kids\`

### Step 6: Secure the Key File

**CRITICAL:** Add to `.gitignore` to prevent committing to Git:

```bash
# Add this line to .gitignore
google-cloud-key.json
```

### Step 7: Install Dependencies (1 minute)

```bash
npm install @google-cloud/text-to-speech
```

### Step 8: Set Environment Variable (Windows)

**Option A: PowerShell (Temporary - for current session)**
```powershell
$env:GOOGLE_APPLICATION_CREDENTIALS="F:\Dự án\mathenglish-kids\google-cloud-key.json"
```

**Option B: Command Prompt (Temporary - for current session)**
```cmd
set GOOGLE_APPLICATION_CREDENTIALS=F:\Dự án\mathenglish-kids\google-cloud-key.json
```

**Option C: Permanent (System Environment Variable)**
1. Open "System Properties" → "Environment Variables"
2. Under "User variables", click "New"
3. Variable name: `GOOGLE_APPLICATION_CREDENTIALS`
4. Variable value: `F:\Dự án\mathenglish-kids\google-cloud-key.json`
5. Click "OK"
6. Restart terminal/IDE

### Step 9: Test Connection (1 minute)

Create a test file to verify setup:

```bash
# Create test file
echo "console.log('Testing Google Cloud TTS...');" > test-tts.js

# Run test (will be created in next step)
npm run test-tts
```

### Step 10: Generate Audio Files (5-10 minutes)

```bash
# Generate all 320 audio files
npm run generate-audio-cloud
```

Expected output:
```
🎵 Google Cloud Text-to-Speech Generator

✅ Created directory: F:\Dự án\mathenglish-kids\public\audio

📋 Loaded 320 texts to generate

⏳ Generated 50/320 files...
⏳ Generated 100/320 files...
⏳ Generated 150/320 files...
⏳ Generated 200/320 files...
⏳ Generated 250/320 files...
⏳ Generated 300/320 files...

✅ Audio generation complete!
   Generated: 320
   Skipped (already exists): 0
   Errors: 0
   Total: 320

📦 Total size: 15.23 MB

🎉 Audio files ready for use!
   Location: public/audio/
   Files will be included in production build
```

## Troubleshooting

### Error: "Could not load the default credentials"
**Solution:** Environment variable not set correctly
```bash
# Check if variable is set (PowerShell)
echo $env:GOOGLE_APPLICATION_CREDENTIALS

# Should output: F:\Dự án\mathenglish-kids\google-cloud-key.json
```

### Error: "API has not been used in project"
**Solution:** Enable Text-to-Speech API
- Go to: https://console.cloud.google.com/apis/library/texttospeech.googleapis.com
- Click "ENABLE"

### Error: "Permission denied"
**Solution:** Service account needs correct role
- Go to: https://console.cloud.google.com/iam-admin/iam
- Find your service account
- Add role: "Cloud Text-to-Speech User"

### Error: "Quota exceeded"
**Solution:** You've exceeded free tier (unlikely with 320 files)
- Check usage: https://console.cloud.google.com/apis/api/texttospeech.googleapis.com/quotas
- Our app uses ~16,000 chars, well within 1M free tier

## Cost Breakdown

### Our Usage:
- 320 exercises
- Average 50 characters per question
- Total: 16,000 characters

### Google Cloud Pricing:
- Standard voices: $4 per 1M characters
- Neural2 voices: $16 per 1M characters
- Free tier: 1M Standard / 100K Neural2 per month

### Our Cost:
- Using Neural2: 16,000 chars = **$0.00** (within free tier)
- Even if we had 10,000 exercises: Still FREE

## Security Best Practices

1. ✅ Never commit `google-cloud-key.json` to Git
2. ✅ Add to `.gitignore`
3. ✅ Don't share the key file
4. ✅ Rotate keys periodically (every 90 days)
5. ✅ Use service accounts (not personal accounts)

## Next Steps After Generation

1. ✅ Verify audio files in `public/audio/`
2. ✅ Test in browser: `npm run dev`
3. ✅ Click Listen button on any exercise
4. ✅ Should hear high-quality female voice
5. ✅ Commit audio files to Git (they're part of the app)
6. ✅ Deploy with audio included

## Alternative: Use Free TTS (No Google Cloud)

If you prefer not to use Google Cloud, you can use free alternatives:

### Option 1: Microsoft Edge TTS (Free, No API Key)
```bash
npm install edge-tts
npm run generate-audio-edge
```

### Option 2: Continue with Web Speech API
- Already working
- No setup needed
- Variable quality

## Questions?

If you encounter any issues during setup, let me know at which step and I'll help troubleshoot!
