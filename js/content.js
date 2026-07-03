/* ==========================================================================
   📖  CONTENT — this is YOUR scrapbook. Edit everything below!

   HOW IT WORKS
   ------------
   The scrapbook is a list of pages. Pages appear in order, two at a time
   (like an open book). There are 4 kinds of pages:

   1. DIVIDER — a big title page for a section (a week, an event, a cabin)
        { type: "divider", title: "WEEK ONE", note: "some handwriting..." }

   2. COLLAGE — a photo page (1 to 4 photos, each with an optional caption)
        { type: "collage", title: "MOVE-IN DAY", photos: [
            { src: "photos/movein-1.jpg", caption: "the squad arrives" },
            { src: "", caption: "leave src empty = placeholder slot" },
        ]}

   3. NOTES — a lined page for written memories, inside jokes, signatures
        { type: "notes", title: "OVERHEARD AT CAMP", lines: [
            "\"is the robot supposed to be on fire?\" — someone, day 2",
            "write more memories here...",
        ]}

   4. Quote page — a divider with just a big quote works great too!

   ADDING PHOTOS
   -------------
   1. Drop your image files into the  photos/  folder
   2. Set  src: "photos/your-file-name.jpg"  on a photo below
   3. That's it. Empty src ("") shows a styled "tape a photo here" slot.

   TIPS
   ----
   • Photos look best under ~1600px wide (export/compress before adding —
     tinypng.com or squoosh.app are free)
   • The cover and back cover are automatic — don't add them here.
   • Keep captions short & fun, like you'd write on real polaroids.
   ========================================================================== */

const PAGES = [

  // ---- opening ----
  {
    type: "divider",
    title: "HELLO CAMPER",
    kicker: "you found the password 🎉",
    note: "This is the official unofficial scrapbook of Tech Trek at Camp Carson, summer 2026. Everything that happened — the builds, the bugs, the bonfires — lives in these pages. Flip on →",
  },

  {
    type: "collage",
    title: "MOVE-IN DAY",
    photos: [
      { src: "", caption: "the squad arrives" },
      { src: "", caption: "bunk assignments!!" },
      { src: "", caption: "first look at the lab" },
    ],
  },

  // ---- week one ----
  {
    type: "divider",
    title: "WEEK ONE",
    kicker: "in which nobody knows anyone yet",
    note: "Add a little intro about week one here — first impressions, icebreakers, who got lost on the way to the mess hall...",
  },

  {
    type: "collage",
    title: "ROBOT BUILDS",
    photos: [
      { src: "", caption: "v1... it did not survive" },
      { src: "", caption: "the wiring situation" },
      { src: "", caption: "IT MOVED!!" },
      { src: "", caption: "team debug squad" },
    ],
  },

  {
    type: "collage",
    title: "CAMPFIRE NIGHT",
    photos: [
      { src: "", caption: "s'mores engineering" },
      { src: "", caption: "ghost stories (allegedly scary)" },
    ],
  },

  {
    type: "notes",
    title: "OVERHEARD AT CAMP",
    lines: [
      "\"is it supposed to be doing that?\" — everyone, constantly",
      "add your favorite quotes and inside jokes here...",
      "",
      "",
    ],
  },

  // ---- week two ----
  {
    type: "divider",
    title: "WEEK TWO",
    kicker: "chaos, but organized",
    note: "Write about week two here...",
  },

  {
    type: "collage",
    title: "LAKE DAY",
    photos: [
      { src: "", caption: "" },
      { src: "", caption: "" },
      { src: "", caption: "" },
    ],
  },

  {
    type: "collage",
    title: "DEMO DAY",
    photos: [
      { src: "", caption: "the big presentation" },
      { src: "", caption: "" },
      { src: "", caption: "" },
      { src: "", caption: "we did it!!" },
    ],
  },

  // ---- closing ----
  {
    type: "notes",
    title: "SIGN THE BOOK",
    lines: [
      "leave a note for future trekkers...",
      "",
      "",
      "",
      "",
    ],
  },

  {
    type: "divider",
    title: "SEE YOU IN '27",
    kicker: "the end (for now)",
    note: "Same forest. Same lab. New robots. 🌲🤖",
  },

];
