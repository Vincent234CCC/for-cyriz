/* ==========================================================================
   ✏️  PERSONALIZE EVERYTHING HERE
   This is the only file you need to edit.
   - Replace every [bracketed] value below.
   - Anywhere you see {herNickname}, {myName}, {admire} or {whyIDrewHer}
     inside the letter, it gets filled in automatically from the values here.
   ========================================================================== */

window.SKETCHBOOK = {

  /* ---------- Names ---------- */
  herNickname: "Cyriz",
  myName: "beans",

  /* ---------- Two personal details for the letter ----------
     These are dropped into full sentences, so write them as phrases.

     admire fits here:      "...isa sa mga paborito ko sa'yo? Yung ______."
       e.g. "paano ka tumatawa nang buo, kahit sa corny kong jokes"

     whyIDrewHer fits here: "Kaya kita dinrawing kasi ______."
       e.g. "ikaw yung laging pumapasok sa isip ko tuwing hawak ko yung lapis"
  */
  admire: "[one little thing I admire about her]",
  whyIDrewHer: "[why I decided to draw her]",

  /* ---------- Music ----------
     Put your MP3 in the /music folder and match the filename here.
     Set src to "" to hide the music button completely.            */
  song: {
    src: "music/diamond-boy.mp3",   // Diamond Boy by SZA
    volume: 0.6,        // 0 to 1
    loop: true
  },

  /* ---------- Drawings ----------
     The FIRST drawing is shown first, as your favorite.
     src:     path to the image (jpg, png, webp or svg)
     caption: short line shown under the drawing
     alt:     a short description (for screen readers)
     Add or remove entries freely; the pages adjust automatically. */
  drawings: [
    {
      src: "drawings/first drawing.jpg",
      caption: "my first ever drawing for you and still my favorrite among all.",
      alt: "btw thanks for being my muse."
    },
    {
      src: "drawings/drawing-2.svg",
      caption: "Nung nag-iisip ka nang malalim. Ang cute mo pala pag seryoso.",
      alt: "Pencil drawing of her looking thoughtful"
    },
    {
      src: "drawings/drawing-3.svg",
      caption: "Ilang beses ko 'tong inulit kasi gusto ko perfect.",
      alt: "Pencil sketch study"
    },
    {
      src: "drawings/drawing-4.svg",
      caption: "Hindi pa rin kasing ganda ng totoo.",
      alt: "Pencil portrait"
    }
  ],

  /* ---------- Small labels ---------- */
  coverButton: "Open my sketchbook",
  favoriteBadge: "my favorite ♡",
  noteLabel: "I just wanted to say something to you, so I made this for you:)",

  /* ---------- The letter ---------- */
  letter: {
    greeting: "Hi {herNickname},",

    // Paragraphs shown before the confession line
    before: [
      "Hello Cyriz hindi ko din alam kung paano ko sasabihin ng direkta sa'yo HAHAHAHHAHAH pero una sa lahat thank you if hanggang dito nakarating ka at binabasa mo 'to ngayon.",  
      "I know na sobrang random na nagkakilala tayo, pero the first time na nakausap kita alam ko agad na pwede kitang pagkatiwalaan. Oo weirdo ng unang interaction ko sa'yo sabihin ko ba naman \"ay brownie bad dog...comeback here\" kahit na unggoy yung sinend ko na emoji HAHAHAHA. So ayon yung mga sumunod na conversation natin ay buo na agad tiwala ko sa'yo na kaya ko ng ikwento lahat even the smallest kind of detail about me na kahit sobrang random or mga secret nakekwento ko na agad sa'yo. I'm thankful kasi you gave me your trust too, na you let me to know some things from you kahit kakakilala palang natin and specially the time na you allow me to draw a piece of art like you. Sobrang ganda mo cy, kaya unang naisip ko agad ay ang iguhit ka lalo na yung mga matang mong ka'y ganda, naalala ko sinabi mo noong nakaraan \"good luck forgetting my eyes\" but how could I forget those eyes when they're one of the reasons I found myself and inspired me to draw again?",

      "So ayun pasensya na kung sobrang gulo ng mga pinakita ko sa'yo sobrang nakakalito kasi kahit ako noong una litong-lito din. Hindi ko alam kung anong ginawa mo kung bakit ganto nalang biglang lumalim yung nararamdaman ko sa'yo."
    ],

    // The big, clear line
    confession: "Gusto kita.",

    // Paragraphs shown after the confession line
    after: [
      "Hindi mo kailangang sumagot ngayon, ha. Take your time. Bukas man, next week, o mas matagal pa, kapag ready ka na, nandito lang ako.",
      "At kahit ano pa ang maging sagot mo, okay lang talaga. Hindi magbabago yung pagtrato ko sa’yo. Masaya na akong nasabi ko na sa’yo."
    ],

    closing: "Salamat sa pagbasa hanggang dulo,",
    signature: "Beans"
  },

  /* ---------- Optional reply button ----------
     Leave link as "" to hide it. You can use a Messenger link
     (https://m.me/yourusername) or an email link (mailto:you@example.com). */
  reply: {
    label: "Sagutin kapag ready ka na",
    link: ""
  }
};
