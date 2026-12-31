// TO REPLACE A PICTURE: put your file in src/assets/images/ with the SAME NAME
// (e.g. surprise-photo.jpg) and delete the old one if the extension differs.
// jpg, jpeg, png and webp all work. iPhone HEIC photos must be converted to jpg first.

const files = import.meta.glob('../assets/images/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', {
  eager: true,
  query: '?inline',
  import: 'default',
});

// Shown if a picture is missing or broken.
export const fallback =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="#F8DDE3"/><circle cx="200" cy="150" r="55" fill="#B86B80"/></svg>',
  );

const find = (name) => {
  const hit = Object.entries(files).find(
    ([path]) => path.split('/').pop().replace(/\.[^.]+$/, '') === name,
  );
  return hit ? hit[1] : fallback;
};

export const images = {
  welcome: 'https://media1.tenor.com/m/0IX0RcRkzI0AAAAC/hello-shy.gif',
  funny: find('funny'),
newYear: 'https://media1.tenor.com/m/uo6y8vuwoZIAAAAC/happy-happy-happy.gif',  
dreams: 'https://media.tenor.com/d-HSksPE2dMAAAAi/cat-dance-happy-dance-cat.gif',
  boring: 'https://media.tenor.com/s7fctIaJ_IYAAAAM/milk-and-mocha.gif',
  giftBox:   'https://media1.tenor.com/m/MZB1EP2Lrk4AAAAC/cat-cats.gif',
  cameraFrame: 'https://media1.tenor.com/m/-5BIqnhhcQAAAAAC/cringe-are-you-kidding-me.gif',
  surprisePhoto: 'https://media1.tenor.com/m/xBeCz1pbdKMAAAAC/iphone-iphone-13-cat.gif',
  secretLetter: 'https://media1.tenor.com/m/aT0pjJ7BNywAAAAC/please-cat.gif',
  dreamySky: 'https://media1.tenor.com/m/Sn0K8jtnxFkAAAAd/orange-cat-smiling.gif',
  finalCelebration: 'https://media1.tenor.com/m/k3_jw30gR1QAAAAC/gato-feliz-smiling-cat.gif',

};

export const imageSettings = {
  // Which part of her photo stays visible when cropped. Try 'center top' if a face is cut off.
  surprisePhotoPosition: 'center',
  // false: the animated drawn gift box. true: your own gift-box.png.
  useCustomGiftImage: false,
  // true: show every picture whole, without cropping (good for memes with text).
  showFullPicture: false,
};
