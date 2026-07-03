/* ==========================================================================
   ✨ STICKERS — hand-drawn SVG doodles sprinkled on pages.
   You shouldn't need to edit this file, but if you're curious: each sticker
   is an SVG string; book.js places them on pages automatically.
   ========================================================================== */

const STICKERS = {

  // scribbly star (like the teal ones in scrapbooks)
  star: (color) => `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 6 L38 24 L57 25 L42 37 L48 56 L32 44 L16 56 L22 37 L7 25 L26 24 Z"
        stroke="${color}" stroke-width="3.5" stroke-linejoin="round" fill="none"/>
      <path d="M32 12 L36 25 L49 26 L39 34 L43 48 L32 39 L21 48 L25 34 L15 26 L28 25 Z"
        stroke="${color}" stroke-width="2" stroke-linejoin="round" fill="none" opacity="0.55"/>
    </svg>`,

  // solid heart with cutout look
  heart: (color) => `
    <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 54 C18 42 8 33 8 22 C8 13 15 8 22 8 C27 8 30 11 32 15 C34 11 37 8 42 8 C49 8 56 13 56 22 C56 33 46 42 32 54 Z"
        fill="${color}"/>
      <path d="M18 20 C18 16 21 14 23 14" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.7"/>
    </svg>`,

  // lightning bolt
  bolt: (color) => `
    <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <path d="M36 4 L14 36 L28 36 L24 60 L50 26 L34 26 Z"
        fill="${color}" stroke="#2c2b33" stroke-width="2.5" stroke-linejoin="round"/>
    </svg>`,

  // sparkle / plus twinkle
  spark: (color) => `
    <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 6 C34 20 38 26 54 32 C38 38 34 44 32 58 C30 44 26 38 10 32 C26 26 30 20 32 6 Z"
        fill="${color}"/>
    </svg>`,

  // little flower doodle
  flower: (color) => `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="7" stroke="${color}" stroke-width="3.5"/>
      <path d="M32 24 C28 14 36 12 32 6 M40 28 C50 24 52 32 58 30 M38 40 C46 48 40 54 46 58 M24 38 C14 44 10 36 6 40 M26 26 C18 18 24 12 18 8"
        stroke="${color}" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`,

  // squiggle ribbon (like the coral ribbons)
  ribbon: (color) => `
    <svg viewBox="0 0 100 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 24 C18 4 26 4 30 16 C34 28 42 30 48 18 C54 6 64 6 68 18 C72 30 82 30 94 14"
        stroke="${color}" stroke-width="5" stroke-linecap="round"/>
    </svg>`,

  // friendly robot (tech trek!)
  robot: (color) => `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="16" y="20" width="32" height="26" rx="5" stroke="${color}" stroke-width="3.5"/>
      <circle cx="26" cy="31" r="3.5" fill="${color}"/>
      <circle cx="38" cy="31" r="3.5" fill="${color}"/>
      <path d="M25 40 L39 40" stroke="${color}" stroke-width="3" stroke-linecap="round"/>
      <path d="M32 20 L32 12 M32 12 L32 10" stroke="${color}" stroke-width="3" stroke-linecap="round"/>
      <circle cx="32" cy="8" r="3" fill="${color}"/>
      <path d="M16 28 L9 30 M48 28 L55 30" stroke="${color}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M24 46 L24 54 M40 46 L40 54" stroke="${color}" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`,

  // rocket
  rocket: (color) => `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 6 C40 14 42 26 40 38 L24 38 C22 26 24 14 32 6 Z" stroke="${color}" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="32" cy="24" r="4.5" stroke="${color}" stroke-width="3"/>
      <path d="M24 34 L16 44 L24 42 M40 34 L48 44 L40 42" stroke="${color}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M29 42 C29 48 32 52 32 56 C32 52 35 48 35 42" stroke="${color}" stroke-width="3" stroke-linecap="round"/>
    </svg>`,

  // pine tree (camp carson)
  pine: (color) => `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 6 L20 24 L26 23 L16 40 L24 38 L12 54 L52 54 L40 38 L48 40 L38 23 L44 24 Z"
        stroke="${color}" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M32 54 L32 60" stroke="${color}" stroke-width="4" stroke-linecap="round"/>
    </svg>`,

  // little digital camera (like the cutouts in the refs)
  camera: (color) => `
    <svg viewBox="0 0 80 56" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="10" width="72" height="42" rx="8" stroke="${color}" stroke-width="3.5"/>
      <circle cx="40" cy="31" r="13" stroke="${color}" stroke-width="3.5"/>
      <circle cx="40" cy="31" r="6" stroke="${color}" stroke-width="3"/>
      <rect x="10" y="4" width="16" height="8" rx="3" stroke="${color}" stroke-width="3"/>
      <circle cx="66" cy="20" r="3" fill="${color}"/>
    </svg>`,

  // smiley
  smiley: (color) => `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="24" stroke="${color}" stroke-width="3.5"/>
      <circle cx="24" cy="27" r="3" fill="${color}"/>
      <circle cx="40" cy="27" r="3" fill="${color}"/>
      <path d="M22 38 C26 44 38 44 42 38" stroke="${color}" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`,
};

/* deterministic sticker sprinkles per page (so layouts don't jump around) */
const STICKER_SETS = [
  [ { name: "star",   color: "#3fa8a0", size: 44, top: "4%",  left: "84%", rot: 12 },
    { name: "heart",  color: "#22375c", size: 30, top: "78%", left: "6%",  rot: -10 } ],
  [ { name: "bolt",   color: "#e8b53a", size: 40, top: "6%",  left: "6%",  rot: -14 },
    { name: "spark",  color: "#e05d55", size: 26, top: "84%", left: "88%", rot: 0 } ],
  [ { name: "flower", color: "#3fa8a0", size: 38, top: "3%",  left: "8%",  rot: 8 },
    { name: "star",   color: "#e8b53a", size: 30, top: "82%", left: "85%", rot: -18 } ],
  [ { name: "ribbon", color: "#e05d55", size: 64, top: "2%",  left: "70%", rot: -6 },
    { name: "pine",   color: "#3e6b52", size: 36, top: "80%", left: "8%",  rot: 6 } ],
  [ { name: "robot",  color: "#22375c", size: 44, top: "80%", left: "84%", rot: 8 },
    { name: "spark",  color: "#e8b53a", size: 24, top: "5%",  left: "10%", rot: 0 } ],
  [ { name: "rocket", color: "#e05d55", size: 40, top: "4%",  left: "86%", rot: 16 },
    { name: "smiley", color: "#3fa8a0", size: 28, top: "84%", left: "10%", rot: -8 } ],
];
