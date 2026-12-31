// All the words on the website live here. Edit freely.

export const personal = {
  herName: '', // e.g. 'Priya'  -> the first card says "Hey Priya!"
  fromName: '', // e.g. 'Arun'  -> signs the secret note and the last card
};

export const content = {
  welcome: {
    title: personal.herName ? `Hey ${personal.herName}! 👋` : 'Hey You! ',
    subtitle: 'I made something for you...',
    description: 'Will you see it?',
    yes: 'YES! 😄',
    no: 'NO 🙄',
  },
  funny: {
    title: 'HOW DARE YOU?! 😤',
    subtitle: 'Excuse me?! I spent my precious time making this!',
    description: 'You really clicked NO? Seriously?! 😂',
    button: 'Okay okay, let me see 😂',
  },
newYear: {
  title: 'HAPPY NEW YEAR',
  year: '2027!',

  subtitle: 'Same girl, new year, unlimited attitude! 😎',

  description:
    '2027 forecast: iPhone in hand, foreign trips on the list, dream job loading, Instagram followers going crazy... Basically, future celebrity. Autograph vaanga queue-la nikka vendiyadhu dhaan! 😂',

  forecast: [
    [
      'One thing is guaranteed 😉',
      'Dreams ellam achieve pannu... but konjam time enakkum kudu, celebrity madam!'
    ],
  ],

  button: 'Okay, next surprise! ✨',
},
  dreams: {
    title: 'Unnoda 2027 Wishlist 😎',
    subtitle: 'Enaku theriyadhu nu nenachiya? Ovvonna tap pannu.',
    items: [
      { icon: '📱', label: 'iPhone vaanganum', reply: 'Vaangu! First photo edukka photographer ready. Fees: oru treat.' },
      { icon: '✈️', label: 'Foreign poganum', reply: 'Poi jolly-a suthu. Aana anga irundhaalum "saptiya?" nu kekka inga oru aal irupaan.' },
      { icon: '💼', label: 'Nalla job', reply: 'Kandippa kedaikum. Interview tension-na mokka joke supply en poruppu.' },
    ],
    done: 'Idhellam nee vaanguva. Appo first row-la clap panna oru aal irupaan. Yaaru nu kekaadha 👀',
    button: 'Sari, next 👉',
  },
  boring: {
    title: 'Life Boring-a? 🥱',
    subtitle: 'Oru nimisham kudu. Lecture illa, promise.',
    start: 'Life romba mosam illa nu prove panren.',
 reasons: [
  'Sila neram nalla kaathu, favourite song, oru cup tea... idhellam enjoy panna periya reason thevai illa. ☕',
  'Pudichavanga kooda summa veliya nadandhu poradhu, favourite food saapdradhu, pesi sirikkuradhu... idhellam dhaan memories! 😂',
  'Mazhai varumbodhu konjam ninnu rasichu paaru. Ellathayum phone-la capture pannaama, sila moments-ah direct-ah enjoy pannu! 🌧️',
  'Phone-la scroll pannitu irukkuradha vida, pudichavangalukku call pannu, konjam pesu, time spend pannu. Time ponadhe theriyadhu!',
  'Ellaa naalum exciting-ah irukkaadhu. Aana periya achievements mattum life illa... indha chinna chinna moments-ah rasikkuradhum dhaan life! ❤️',
],
    more: 'Oru reason sollu 🤔',
    done: 'Paathiya? Ivlo irukku. Company venumna... naan summa thaan irukken 😌',
    button: 'Ok ok, gift enga? 🎁',
  },
  gift: {
    title: "Wait... There's Something Special! 🎁",
    subtitle: 'I saved a little surprise just for you.',
    description: "Don't just stare at the gift. Open it! 😂",
  },
  camera: {
    title: 'A Special Moment 📸',
    subtitle: 'Get ready! Your beautiful moment is being captured.',
    sequence: ['3', '2', '1', 'SMILE! 📸'],
    stepMs: 1000,
  },
  photo: {
    title: 'A Little Memory 📸',
    subtitle: 'Some moments deserve to be kept forever.',
    description: 'A little picture, a little happiness, and a beautiful memory.',
    caption: 'proof: nee siricha naal',
    button: 'One More Surprise 📝',
  },
note: {
  title: 'A Little Secret For You 🤫',
  subtitle: 'Konjam sollanum nu thonuchu...',

  open: 'Open My Little Note 💌',

  letter: [
    'வருடம் முடிவில் சந்தித்தோம்,',
    'வருடம் துவங்கும் முன்பே தொலைந்து சென்றோம்.',
    'பிறகு நான் இவ்வுலகில் தோன்றிய நாளில் சந்தித்தோம்,',
    'இம்முறை தொலைந்து செல்லவில்லை...',
    'அந்நாளில் பிரிந்து சென்றோம்.',
    'மீண்டும் பல நாட்கள் சந்தித்தோம்,',
    'இம்முறை அந்த நாளையும் கடந்து சென்றோம்.',
    'பிறகு மீண்டும், முதலில் சந்தித்த அதே நாளில் சந்தித்தோம்.',

    'இம்முறை நான் உன்னைக் கடந்து செல்லவோ,',
    'பிரிந்து செல்லவோ, தொலைந்து செல்லவோ',
    'விரும்பவில்லை.',

    'Idhu oru kavidhai dhaan...',
    'Konjam cringe-ah kooda irukkalaam 😂',
    'Aana enakku thonuchu, ezhuthitten.',
    'Avlodhaan. No expectations. ❤️',
  ],

  next: 'One Last Thing 👀',
},
message: {
  title: 'One Little Wish For You ✨',
  subtitle: 'My wish for your 2027...',
  description:
    '2027-la un iPhone dream, foreign plans, dream job, Instagram fame ellame nadakkanum. Reels viral aaganum, followers increase aaganum... appo celebrity madam-ku DM panna appointment vaanganumo! 😂',

  highlight:
    'Last year unexpected-ah meet aanom, konjam pesinom, konjam memories create pannom. Indha year-um ippadiye pesitu, sirichitu, pudhu memories create pannite irukkanum. 😌',
  button: 'Final Surprise 🎀',
},
  final: {
    title: 'Once Again, Happy New Year!',
    subtitle: "Here's to more smiles, happiness and beautiful beginnings.",
    highlight: 'Stay happy, stay crazy, and keep being YOU! ',
    ps: 'PS: Indha maari website ellarukum panradhu illa. Just saying 👀',
    footer: 'Made with a little creativity and lots of good wishes.',
    button: 'Replay Our Little Surprise ↻',
  },
};
