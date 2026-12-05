# Rajan Udhaar Recovery Department 😂

A playful, responsive HTML/CSS/JavaScript reminder website for Rajan.

## Run locally
1. Extract this ZIP.
2. Open the `rajan_udhaar_recovery` folder in VS Code.
3. Open `index.html` in a browser, or use the Live Server extension.
4. Tap **Music चालू करो** to play the included original instrumental loop.

## Replace the music
The included `assets/funny-background-music.wav` is an original short instrumental tune made for this demo.
To use your own music:
1. Put your audio file inside `assets/` (for example `my-song.mp3`).
2. Open `index.html`.
3. Find the `<audio id="bgMusic"...>` line near the bottom.
4. Change `src="assets/funny-background-music.wav"` to `src="assets/my-song.mp3"`.

Most mobile browsers block autoplay. The music starts only after the visitor taps the music button.

## Edit the amount
The current itemized amount is:
- Jeans: ₹500
- Cycle repair: ₹400
- Coat washing: ₹200
- Total: ₹1,100

Edit the visible amounts in `index.html` and the WhatsApp text in `script.js` if needed.

Files:
- `index.html` - page structure and content
- `style.css` - responsive styling and animations
- `script.js` - music, scanner, copy and WhatsApp interactions
- `assets/funny-background-music.wav` - included original instrumental loop
