# 🎵 Music Auto-Play - Updated Configuration

## What Changed

The music player now attempts to play automatically in multiple ways:

### 1. **Immediate Auto-Play Attempt** (Page Load)
- Tries to play music 500ms after page loads
- Works on desktop browsers
- Blocked on mobile (browser security) - will retry on user interaction

### 2. **First User Interaction**
- Any touch or click triggers music
- Works on mobile devices

### 3. **Gate Opening** ("Open Invitation" button)
- When user clicks the gate button, music starts immediately
- This is the primary trigger for most users

### 4. **Manual Play Button**
- Floating button in bottom-left corner
- Always available as fallback
- Pulses when autoplay is blocked

## Browser Behavior

| Device/Browser | Auto-Play on Load | Auto-Play on Gate | Manual Button |
|----------------|-------------------|-------------------|---------------|
| Desktop Chrome | ✅ Yes | ✅ Yes | ✅ Yes |
| Desktop Safari | ⚠️ Maybe | ✅ Yes | ✅ Yes |
| iPhone Safari  | ❌ No | ✅ Yes | ✅ Yes |
| Android Chrome | ❌ No | ✅ Yes | ✅ Yes |

**Key Point**: On mobile, clicking "Open Invitation" counts as user interaction and allows music to play!

## Technical Details

### What Was Changed:

1. **Preload Strategy**: Changed from `metadata` to `auto` - fully loads audio for instant playback
2. **Multiple Play Attempts**: 
   - 500ms after page load
   - On first touch/click anywhere
   - When gate opens
   - When manual button is clicked
3. **Better Error Handling**: Retry logic with 500ms delay if first attempt fails
4. **Visual Feedback**: Player button pulses if autoplay is blocked

### Audio Loading:
- **Desktop**: Both formats load immediately (auto preload)
- **Mobile**: 
  - iOS: Loads MP3 (6.75 MB)
  - Android: Loads WebM (5 MB)
- Loading happens in background while user views gate screen

## Expected User Experience

### Desktop:
1. User lands on site → Music MAY start immediately
2. If not, music starts when they click anywhere
3. If not, music starts when they click "Open Invitation"

### Mobile:
1. User lands on site → Music does NOT start (browser blocks it)
2. User clicks "Open Invitation" → **Music STARTS automatically**
3. If blocked, play button pulses → User can click it

## Testing

### Quick Test:
```bash
npm run dev
```

Then test:
1. **Desktop**: 
   - Open in Chrome → Should auto-play within 1 second
   - Open in Safari → May need to click anywhere first

2. **Mobile**: 
   - Open site → Click "Open Invitation" → Music should start
   - If not, click the floating play button (bottom-left)

### Console Logs:

You should see:
```
Initializing music player with: audio/music.webm
Music auto-started on page load   (Desktop only)
// OR
Auto-play blocked, will retry when gate opens   (Mobile)

// Then when gate opens:
Attempting to start music from gate opening...
Music started successfully!
```

## Troubleshooting

### "Still doesn't auto-play on mobile"

This is EXPECTED behavior! Mobile browsers block auto-play unless triggered by user interaction.

**Solution**: Clicking "Open Invitation" IS a user interaction - music should start then.

### "Doesn't play even after clicking gate"

Check:
1. Device volume is up
2. Not in silent/vibrate mode (iPhone side switch)
3. Browser console for errors
4. Try the floating play button manually

### "Takes long to load"

The music files are:
- WebM: 5 MB
- MP3: 6.75 MB

On slow connections:
- Desktop: Use `preload="auto"` (current setting)
- Mobile: Consider `preload="metadata"` to save data

To change back to metadata preload (saves mobile data):
```javascript
// In js/main.js, line ~1097
bgMusic.preload = 'metadata';  // Instead of 'auto'
```

## Mobile Data Considerations

Current setup loads full audio immediately (`preload="auto"`).

**Pros**:
- Instant playback when user clicks
- No loading delay

**Cons**:
- Uses ~5-7 MB on mobile data
- May be slow on 3G/4G

**Alternative** (if users have slow connections):
Set `preload="metadata"` - only loads when user clicks play button.

## Summary

✅ **Desktop**: Music attempts auto-play immediately
✅ **Mobile**: Music plays when clicking "Open Invitation"  
✅ **Fallback**: Manual play button always available
✅ **Format**: MP3 for iOS, WebM for others
✅ **Loading**: Full audio preloaded for instant playback

**The music will now start playing much faster, especially when users open the invitation gate!** 🎵
