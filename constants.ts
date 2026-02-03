import { GifAsset, Memory } from './types';

// Main state GIFs
export const GIFS: { [key: string]: GifAsset } = {
  idle: {
    url: "https://media.tenor.com/pdv5YIMB-hkAAAAi/cute.gif",
    alt: "Cartoon panda bear holding a pink rose"
  },
  success: {
    url: "https://media.tenor.com/NiADkX0mgJgAAAAi/happy-couple-love.gif",
    alt: "Happy hugging bears with hearts"
  }
};

// Cycle of 8 different reaction GIFs for the "No" button
export const REJECTION_GIFS: GifAsset[] = [
  {
    url: "https://media.tenor.com/C35t4Pf5GlgAAAAi/peach-and-goma-cute.gif",
    alt: "Cat with a pink ear and a pink nose holding its paws up"
  },
  {
    url: "https://media1.tenor.com/m/WXpRmKSwyncAAAAC/peach-and-goma-peach.gif",
    alt: "Cartoon cat peeking behind a brick wall"
  },
  {
    url: "https://media.tenor.com/VN0fWv-D8WoAAAAi/please.gif",
    alt: "Crying bear begging"
  },
  {
    url: "https://media1.tenor.com/m/qFmoHEJt6p8AAAAC/don%E2%80%99t-make-me-beg.gif",
    alt: "Very sad bear"
  },
  {
    url: "https://media.tenor.com/rO1D1Ljvc94AAAAj/please-asking.gif",
    alt: "Bear asking please"
  },
  {
    url: "https://media.tenor.com/Va7C6yDci2MAAAAi/cute-girl-d%E1%BB%97i.gif",
    alt: "Sulking bear"
  },
  {
    url: "https://media.tenor.com/UfG5uU-K4DIAAAAi/sad-cry.gif",
    alt: "Lying down crying"
  },
  {
     url: "https://media.tenor.com/tzvzrz4famQAAAAj/couple-forgive-me.gif",
     alt: "Running away crying"
  }
];

export const REJECTION_PHRASES = [
  "No",
  "Kharach...?",
  "Asa kaa ga?",
  "Think again!",
  "Asa karu naka oooo",
  "maza shana baal hais na tu?",
  "Please OOOOOooooooo!",
  "maza cutu hais na tu!",
  "This could be a mistake!",
  "Have a heart!",
  "Don't be so cold!",
  "Change of heart?",
  "Wouldn't you reconsider?",
  "Is that your final answer?",
  "You're breaking my heart ;("
];

export const SUCCESS_TITLE = "Maza cutu pilluuuu te uuuummmhhaaaaaaaa! ❤";
export const SUCCESS_MESSAGE = "I knew you had elite taste. Honestly, I’d have said yes to me too. 😉";

// The Letter Content
export const LETTER_TEXT = `Hi Vasuu, this is Shreyash.

This is my proposal. I was so nervous and couldn't figure out the perfect way to say this to you in person, so I built this universe for you instead.

Since June 11, 2023, you have been my favorite person. You make the ordinary days feel special and the crazy days feel worth it. I don't need a perfect world, I just need you in mine.

Vasuu, will you be mine forever? Will you be my girlfriend?????????`;

// Audio Assets
export const AUDIO_HAPPY = "https://www.myinstants.com/media/sounds/happy-happy-happy-song.mp3";
export const AUDIO_OCEAN = "https://cdn.pixabay.com/download/audio/2022/03/24/audio_03c62c2356.mp3?filename=ocean-waves-112906.mp3"; 
export const AUDIO_TWINKLE = "https://cdn.pixabay.com/download/audio/2022/03/24/audio_824e756656.mp3?filename=magic-mallet-6262.mp3"; 

// Placeholder for the Letter Song. Replace with your GitHub uploaded file path (e.g., "./my-song.mp3")
export const AUDIO_ROMANTIC = "/letter-song.mp3"
// Shell Memories
export const SHELL_MEMORIES = [
  "Walking through Belagavi with you felt like a dream I never wanted to wake up from.",
  "Seeing you at my sister's wedding in June took my breath away. You outshined the stars.",
  "That time we looked at the sky and I realized my favorite view was right next to me.",
  "Your kindness makes my world a softer, better place.",
  "I love how we can talk about everything and nothing at all."
];

// Star Memories - 10 Moments
export const STAR_MEMORIES: Memory[] = [
  {
    date: "14 june 2025",
    description: "Chapter closed. World opened.",
    image: "https://i.postimg.cc/h4s70t8v/14_june_25.jpg" 
  },
  {
    date: "14 november 2025",
    description: "From the quiet beaches to the late-night laughs, every moment felt like a scene from a movie. My favorite getaway with my favorite person.'",
    image: "https://i.postimg.cc/qBwCGvch/14_nov_25.jpg"
  },
  {
    date: "19 december 2022",
    description: "The flowers were blooming, and so were the butterflies in my stomach. A quiet walk that changed everything.",
    image: "https://i.postimg.cc/T20Wc3jh/19-12-22-garden-date.jpg"
  },
  {
    date: "19 october 2023",
    description: "Freezing winds and misty views, but holding you made everything feel warm. The perfect start to a winter day.",
    image: "https://i.postimg.cc/yYrgwpbk/19_oct_23_morning_date.jpg"
  },
  {
    date: "30 May 2025",
    description: "Suited up, showing off, and dancing the night away. It felt like a scene straight out of a movie, with you as the leading lady.",
    image: "https://i.postimg.cc/9XbqBQPT/30_may_2025.jpg"
  },
  {
    date: "7 july 2023",
    description: "Jumping off moving trains, riding the engine, and trekking through the pouring rain. We got soaked to the bone, but the thrill was worth every second.",
    image: "https://i.postimg.cc/dQ6T9VRh/7th_july.jpg"
  },
  {
    date: "",
    description: "If pictures could talk, this one would be whispering our inside joke.",
    image: "https://i.postimg.cc/y6jST8hF/hope_you_rember_waht_happened.jpg" 
  },
  {
    date: "26 november 2022",
    description: "We came, we saw, we danced (maybe a little badly?). Unforgettable first time hitting the club scene.",
    image: "https://i.postimg.cc/xj5bP1GL/insomnia.jpg"
  },
  {
    date: "19 november 2022",
    description: "Where it all began. Just us, the quiet lake, and a sunset I’ll never forget.",
    image: "https://i.postimg.cc/L6sgQFvP/killa_kerri.jpg"
  },
  {
    date: "11 june 2023",
    description: "June 11, 2023. The best 'Yes' of my life.",
    image: "https://placehold.co/600x600/rose/white?text=Us+Forever"
  }
];