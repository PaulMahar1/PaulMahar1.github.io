# 🎄 Paul's Christmas Gauntlet

A phone-only quiz that makes my sister hunt down answers from everyone, then plays a video at the end.

## Setup
1. Put a photo of yourself at `assets/paul.jpg`
2. Put your video at `assets/finale.mp4` (MP4/H.264 plays everywhere; keep it under ~50 MB for GitHub)
3. Edit questions in `questions.js`. That's the only file you need to touch.

## Testing
- Cheat code `Paul is the best` passes every question (change it in `questions.js`).
- Progress is saved on the phone. To reset, finish and tap "Do it all again", or set `rememberProgress: false` while testing.
- Answers ignore capitals, spaces and punctuation. Add alternates to the `answers` list (e.g. `["Fight Club", "fightclub"]`).

## Hosting on GitHub Pages
Push this folder to a repo → Settings → Pages → deploy from the `main` branch, root folder.
Then turn the Pages URL into a QR code.
