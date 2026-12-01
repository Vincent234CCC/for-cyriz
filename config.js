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
     sticker: (optional) the reference photo shown on that page, e.g. "cyriz-hand-in-hair"
              = the file name inside images/stickers (no .png / .webp)
     Add or remove entries freely; the pages adjust automatically. */
  drawings: [
    {
      src: "drawings/first drawing.jpg",
      caption: "My first ever drawing for you and still my favorite one.",
      alt: "btw thanks for being my muse."
    },
    {
      src: "drawings/drawing 2.jpg",
      caption: "One of my favorite drawings of you, I like how it turned out such a baddie.",
      alt: "Pencil drawing of her",
      sticker: "cyriz-7-selfie"
    },
    {
      src: "drawings/drawing 3.jpg",
      caption: "Really love your pose on this one, looks simpler but dito ako pinaka nahirapan kasi sobrang messy ng strokes ko HAHAHAHHAHA.",
      alt: "Pencil drawing of her",
      sticker: "cyriz-hand-in-hair"
    },
    {
      src: "drawings/drawing 4.jpg",
      caption: "My 2nd drawing that I ask on you, hindi man ganon ka accurate pero still one of my best.",
      alt: "Pencil drawing of her",
      sticker: "cyriz-close-selfie"
    },
    {
      src: "drawings/drawing 5.jpg",
      caption: "Did it in a rush, sinaglit ko lang mag-drawing habang nagawa ng research sorry na agad HAHAHAHHAHA.",
      alt: "Did it in a rush, sinaglit ko lang magdrawing habang nagawa ng research sorry na agadHAHAHAHHAHA. This is the last one so far but I hope to add more .",
      sticker: "cyriz-yellow-top"
    },
    {
      src: "drawings/drawing 6.jpg",
      caption: "So far ito yung mga nagawa ko for you and I hope to add more soon.",
      alt: "Pencil drawing of her"
    }
  ],

  /* ---------- Doomsdate invitation (before the note) ----------
     src:      the poster image (put it in the project folder; /images and
               /drawings are checked too).
     tickets:  the ticket images shown AFTER she says yes, e.g.
               ["ticket-1.jpg", "ticket-2.jpg"]  (leave [] to just keep the poster)
     question: the first thing she sees.
     noReplies: what shows each time she taps No (in order).
     kindNote: shown after the last reply so she always has a gentle way out.
     answerLink: optional. A link that opens when she's done, so YOU get her answer
               (e.g. your Messenger link https://m.me/yourusername). "" = no button.
     Remove this whole block to hide the page.                                  */
  doomsday: {
    src: "doomsday.jpg",
    sticker: "",   // optional ticket sticker beside the poster ("" = none)
    tickets: ["images/doomsday1.png"],
    question: "Doomsdate ano tara? Hindi kita nakasama sa spider-man brand new day eh, pero dito kaya?",
    yesLabel: "Yes",
    noLabel: "No",
    noReplies: [
      "Ay bakit no :(",
      "Payag kana payag na nga ako e HAHAHHAHAHA",
      "Sige na plsss"
    ],
    kindNote: "Okay lang naman if hindi pwede, no means no nga sabi mo",
    softNoLabel: "Next time nalang",
    softNoReply: " Next time nalang kapag pwede na btw...",
    yesReply: "Yownn! Doomsdate na 'to ha, btw...",
    answerLink: "",
    answerLabel: "I-send kay Beans ♡",
    alt: "Avengers: Doomsday poster"
  },

  /* ---------- White rose page (after the drawings) ----------
     note: the line shown under the rose.  "" = no note.            */
  rose: {
    note: "Here's a bouquet of white roses for you, ito lang kinaya ng budget ko e HASHAHAHA"
  },

  /* ---------- Small labels ---------- */
  coverButton: "Open Journal",
  favoriteBadge: "my favorite ♡",
  noteLabel: "I just wanted to say something, so I made this for you:)",

  /* ---------- The letter ---------- */
  letter: {
    greeting: "Hi {herNickname},",

    before: [
      "Hello Cyriz hindi ko din alam kung paano ko sasabihin ng direkta sa'yo, nahihiya ako HAHAHAHHAHAH pero una sa lahat thank you if binabasa mo'to ngayon and sorry din pala if wala akong permission sa mga pics mo para gamitin ko at gawin kong reference. So ayun, I know na sobrang random na nagkakilala tayo pero the very first time na nakausap kita alam ko agad na pwede kitang pagkatiwalaan. Oo weirdo ng unang interaction ko sa'yo sabihin ko ba naman \"ay brownie bad dog...come here\" kahit na unggoy yung sinend ko na emoji HAHAHAHA. Then ayun yung mga sumunod na conversations natin ay buo na agad tiwala ko sa'yo na kaya ko nang ikwento lahat even the smallest things about me, na kahit sobrang random or mga secret nakekwento ko na and thank you kasi you did the same as well. You also shared some of your personal perspective and struggles in life too, although I don't know everything about you yet at kakakilala palang natin you trusted me na din, especially yung time na you allowed me na gawin kitang muse for my drawing.",
      "I really admire your beauty Ja. I've never seen a beauty like yours, so the first thing that I thought of was to draw you especially those gorgeous eye of yours. I don't care if they say na drawing someone you admire of was a curse, kasi I feel lucky to be trusted by you as your artist. Hindi man ako ganon kagaling but I'll do it for you and it would be the way where I can improve my skills. Naalala ko din sinabi mo noong nakaraan \"good luck forgetting my eyes\" but how could I forget those eyes when they're one of the reasons I found myself and inspired me to draw again? Thank you kasi isa ka sa naging reason kung bakit sinubukan ko ulit, na kahit wala na talaga akong time kasi sobrang busy ko sa research at work kaya kong sumaglit basta ikaw yung i-drawing ko.",
      "Anyway I have my thoughts na palaging gumgulo sa isipan ko. Sorry pala kung sobrang gulo ng mga pinapakita ko sa'yo, nakakalito na kahit ako noong una litong-lito din kung ano nga ba talaga 'tong nararamdaman ko sa'yo. Napapatanong ako sa sarili ko kung admiration lang ba 'to o gusto na talaga kita, hindi ko mapaliwanag kung ano, hindi ko rin alam kung bakit bigla na lang lumalim 'to. But honestly gusto kita Ja, gusto kita hindi lang dahil sa maganda ka but I really like your personality, your vibe, and your humor. Oo wala man akong sapat na dahilan kasi recently palang tayo nagkakilala and hindi din kita nakakasama personally, pero sure naman ako sa'yo na gusto kita. Pasensya na kung ngayon ko lang nagawang aminin sa'yo kasi hindi ko maiwasan na magkaroon ng pangamba na baka sa pag-amin ko ay iwasan mo ako, kung kaya't hindi ko magawang umamin kahit na sobrang halata na. Pero sa tingin ko kahit na umamin man ako o hindi, alam kong iiwasan mo pa din ako dahil sinabi mo una palang na you're not ready yet. I'm sorry if I felt something for you even though I'm supposed to treat you only as friend, sorry kung may mga pagkakataon na nagiging makulit ako sa'yo and if I make you feel uncomfy sa mga nasasabi ko and also sorry if nagugulo kita kahit na alam ko na busy ka. Kaya nung mga nakaraan hindi na din kita masyado ginugulo kasi alam kong pressured kana sa mga ginagawa mo lalo't sabi mo tambak kayo sa mga gawain; ime, newspaper, presentation ig? kaya't hindi na para dagdagan ko pa. Although gusto naman kita kausapin at kamustahin kasi baka sakaling mapagaan ko loob mo, pero tingin ko mas okay kung manahimik nalang ako kesa mang-abala kaya hanggang sa isip ko nalang at hinihiling na you're fine and doing well. I'm still grateful na you give me a slot as your friend and it's already enough na din naman for me. I'm not expecting for more, enough na yung maging masaya ka and mabigyan ka ng peace of mind without being pressured by me, nireject ko na nga din agad sarili ko para sa'yo e jk HAHHAHAHA, but if I ever get a chance then I will not hesitate to go for it. But for now, here I am will keep on admiring you from afar. I'm still here pa din for you whenever you want to talk to and whenever you need help, I hope na makabawi din ako sa'yo."
    ],

    confession: "",
    after: [
      "So ayun ginawa ko pala 'to para ipagyabang coding skills ko eme HAHAHHAHA. I made this to confess my feelings for you and to show how special you are to me by keeping those drawings of you, sana madagdagan ko pa 'to soon. I hope you have peace of mind and take time to rest whenever you feel tired. Even when my words stay unspoken, solace lingers like ink that has soaked deep enough not to smear. My intentions towards you are all pure and I hope you know how much I really like you Ja."
    ],

    closing: "",
    signature: "Beans:)"
  },

  /* ---------- Optional reply button ----------
     Leave link as "" to hide it. You can use a Messenger link
     (https://m.me/yourusername) or an email link (mailto:you@example.com). */
  reply: {
    label: "Sagutin kapag ready ka na",
    link: ""
  }
};