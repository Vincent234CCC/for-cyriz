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
      caption: "My first ever drawing for you and still my favorite one.",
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
  coverButton: "Open sketchbook",
  favoriteBadge: "my favorite ♡",
  noteLabel: "I just wanted to say something to you, so I made this for you:)",

  /* ---------- The letter ---------- */
  letter: {
    greeting: "Hi {herNickname},",

    // Paragraphs shown before the confession line
    before: [
      "Hello Cyriz hindi ko din alam kung paano ko sasabihin ng direkta sa'yo, sobrang nahihiya ako HAHAHAHHAHAH pero una sa lahat thank you if hanggang dito nakarating ka at binabasa mo 'to ngayon. Sorry din pala if wala akong permission sa mga pics mo para gawin kong reference ko ha. So ayun, I know na sobrang random na nagkakilala tayo pero the first time na nakausap kita alam ko agad na pwede kitang pagkatiwalaan. Oo weirdo ng unang interaction ko sa'yo sabihin ko ba naman \"ay brownie bad dog...comeback here\" kahit na unggoy yung sinend ko na emoji HAHAHAHA. Then ayun yung mga sumunod na conversations natin ay buo na agad tiwala ko sa'yo na kaya ko ng ikwento lahat even the smallest kind of things about me, na kahit sobrang random or mga secret nakekwento ko na agad sa'yo and thank you kasi you did the same as well, you also shared some of your personal perspective and struggles in life, although I don't know everything about you yet at kakakilala palang natin pinagkatiwalaan mo rin ako especially yung time na you allowed me na gawin kitang muse for my drawing.",
      "I really admire your beauty Ja. I've never seen a beauty like yours, so the first thing that I thought of was to draw you especially those gorgeous eye of yours. Naalala ko sinabi mo noong nakaraan \"good luck forgetting my eyes\" but how could I forget those eyes when they're one of the reasons I found myself and inspired me to draw again? Thank you kasi isa ka sa naging reason kung bakit sinubukan ko ulit na kahit wala na talaga akong time kasi sobrang busy ko kaya kong sumaglit basta ikaw yung iguguhit ko.",
      "Anyway I have my thoughts na palaging gumgulo sa isipan ko, pasensya na pala kung sobrang gulo ng mga pinakita ko sa'yo, sobrang nakakalito na kahit ako noong una litong-lito din kung ano nga ba talaga 'tong nararamdaman ko sa'yo.",
      "napapatanong ako sa sarili ko kung admiration lang ba 'to o gusto na talaga kita, hindi ko mapaliwanag kung ano, hindi ko din alam kung bakit gantong bigla nalang lumalim 'to."
    ],

    // The big, clear line
    confession: "Gusto kita.",

    // Paragraphs shown after the confession line
    after: [
      "Wala man akong sapat na dahilan pero sigurado naman akong gusto kita, gusto kita Ja hindi lang dahil sa maganda ka but I really like your personality, your vibe, your humor and the way you care for.",
      "Puno ako ng pangamba na baka sa pag-amin ko ay umalis ka, kung kaya't hindi ko magawang umamin kahit na sobrang halata na, pero sa tingin ko kahit na umamin man ako o hindi meron pa din talgang chance na aalis ka, kasi una palang sinabi mo na hindi kapa handa",
      "Although binalaan mo na ako noong una palang na sinabi mong hindi kapa handa.",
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