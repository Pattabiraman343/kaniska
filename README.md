# Her New Beginning - 2027

An eleven-screen interactive New Year surprise (React + Vite + Framer Motion + Lucide, pure CSS).

## Quickest way to use it
Open `dist/index.html` in a browser. It is one self-contained file and works offline.

## Make it personal
1. **Her photo:** put it in `src/assets/images/` named `surprise-photo.jpg` (replace the placeholder).
   A portrait photo (4:5) fits best. If a face gets cut off, set `surprisePhotoPosition: 'center top'`
   in `src/data/images.js`. iPhone HEIC photos need converting to JPG first.
2. **Names and words:** edit `src/data/content.js` (`herName`, `fromName`, all text, the letter).
3. **Other pictures:** same folder, same names: welcome, funny, new-year, dreams, boring, camera-frame,
   secret-letter, dreamy-sky, final-celebration (.jpg/.png/.webp) and gift-box.png.
   The gift screen shows a drawn, animated box; set `useCustomGiftImage: true` to use your PNG.
4. **Music:** replace `src/assets/sounds/music.mp3` with your own track, same name.

## Run and build (needs Node.js 20.19+ or 22.12+)
    npm install
    npm run dev       # live preview while editing
    npm run build     # writes dist/index.html

After any change, run `npm run build` again.

## Put it online
Go to https://app.netlify.com/drop and drag the `dist` folder onto the page to get a link.
Anyone with the link can see it, including her photo, so share it only with her.
(GitHub Pages or Vercel also work.)

## Before you send it
Open it on a phone, tap through all the screens, and check the photo and sound.
Sound starts after the first tap (browsers block autoplay); the speaker button mutes it.
