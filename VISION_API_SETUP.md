# Google Vision API Setup Guide

## Overview

The Google Vision API automatically detects:
- **Clothing type** (shirt, pants, dress, etc.)
- **Dominant colors** (red, blue, black, etc.)
- **Patterns** (striped, floral, solid, etc.)
- **Attributes** (casual, formal, cotton, etc.)

This makes wardrobe uploads magical - users just upload a photo and AI fills in all the details!

## Cost

- **Free tier**: 1,000 requests/month
- **After free tier**: $1.50 per 1,000 requests
- **For development**: Likely $0-5/month
- **For production**: ~$20-50/month (estimated)

## Setup Steps (10 minutes)

### Step 1: Create Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click "Select a project" > "New Project"
3. Name: "Outfit AI" (or your choice)
4. Click "Create"
5. Wait ~30 seconds for project creation

### Step 2: Enable Vision API

1. In the search bar, type "Vision API"
2. Click "Cloud Vision API"
3. Click "Enable"
4. Wait ~1 minute for API to enable

### Step 3: Create API Key

1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "API Key"
3. Copy the API key (looks like: `AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXX`)
4. Click "Restrict Key" (recommended)

### Step 4: Restrict API Key (Security)

1. Under "API restrictions":
   - Select "Restrict key"
   - Check "Cloud Vision API"
2. Under "Application restrictions":
   - Choose "HTTP referrers" (for web)
   - Add: `http://localhost:3000/*` (development)
   - Add: `https://yourdomain.com/*` (production)
3. Click "Save"

### Step 5: Add to Environment

```bash
# Edit .env file
GOOGLE_VISION_API_KEY="AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXX"
```

### Step 6: Test It

```bash
# Restart your dev server
npm run dev

# Upload a clothing image
# Check terminal logs for "Vision API analysis:"
```

## What It Does

When a user uploads an image:

1. **Image Analyzed** - Vision API scans the photo
2. **Data Extracted**:
   - Category: "shirt", "pants", "dress", etc.
   - Colors: ["blue", "white"]
   - Patterns: ["striped"]
   - Attributes: ["casual", "cotton"]
3. **Auto-Populated** - Fields filled automatically
4. **User Can Edit** - User can override any field

## Example Analysis

**Input**: Photo of blue striped t-shirt

**Output**:
```json
{
  "detectedCategory": "shirt",
  "colors": ["blue", "white"],
  "patterns": ["striped"],
  "attributes": ["casual", "cotton"],
  "confidence": 87
}
```

**Result**: Wardrobe item created with:
- Category: shirt
- Colors: blue, white
- Pattern: striped
- Tags: casual, cotton
- Season: all-season (auto-detected)
- Occasion: casual (auto-detected)

## Graceful Degradation

**Without API Key**: App still works! Users just need to manually fill in fields.

**With API Key**: Magical experience - AI fills everything automatically.

## API Response Examples

### Successful Detection
```javascript
Vision API analysis: {
  detectedCategory: 'shirt',
  colors: ['blue', 'white'],
  patterns: ['solid'],
  attributes: ['casual', 'cotton', 'comfortable'],
  confidence: 85
}
```

### Failed Detection
```javascript
Vision API analysis: {
  detectedCategory: null,
  colors: [],
  patterns: [],
  attributes: [],
  confidence: 0
}
// App falls back to user input
```

## Monitoring Usage

### Check Usage
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Navigate to "APIs & Services" > "Dashboard"
3. Click "Cloud Vision API"
4. View requests chart

### Set Budget Alerts
1. Go to "Billing" > "Budgets & alerts"
2. Create budget: $50/month
3. Set alert at 50%, 90%, 100%
4. Add your email

## Cost Optimization

### Development
- Use API key only in development
- Delete test images regularly
- Limit testing to ~100 images/day

### Production
- Cache results (already implemented in metadata)
- Only analyze on upload (not on every view)
- Consider batch processing for bulk uploads
- Monitor usage monthly

## Troubleshooting

### Error: API key not valid

**Solution**:
1. Check API key is correct in `.env`
2. Ensure Vision API is enabled
3. Check API restrictions allow your domain
4. Wait 5 minutes after creating key

### Error: Permission denied

**Solution**:
1. Enable Cloud Vision API in console
2. Check billing is enabled
3. Verify project has Vision API enabled

### Error: Quota exceeded

**Solution**:
1. Check current usage in console
2. Request quota increase if needed
3. Or wait until next month for free tier reset

### No analysis results

**Solution**:
- Image might be unclear
- Try with better quality photo
- Check console logs for errors
- API key might not be configured

## Testing Checklist

- [ ] API key added to `.env`
- [ ] Dev server restarted
- [ ] Upload a shirt photo
- [ ] Check console logs for analysis
- [ ] Verify colors detected
- [ ] Verify category detected
- [ ] Try different clothing types
- [ ] Test with unclear photo (should fallback gracefully)

## Alternative: Azure Computer Vision

If you prefer Azure:

1. Create Azure account
2. Create Computer Vision resource
3. Get API key and endpoint
4. Update `lib/api-clients/vision.ts` to use Azure SDK

**Code structure supports easy swap between providers!**

## Next Steps

Once Vision API is working:
1. ✅ Automatic clothing detection works
2. ⏭️ Add OpenAI for outfit recommendations
3. ⏭️ Add weather API for context
4. ⏭️ Complete the AI-powered experience!

---

**Estimated setup time**: 10 minutes
**Monthly cost (dev)**: $0-5
**Monthly cost (prod)**: $20-50
**Value**: Priceless user experience! ✨

---

**Need help?** Check the [Google Vision API docs](https://cloud.google.com/vision/docs)
