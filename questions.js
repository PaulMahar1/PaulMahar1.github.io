/* =========================================================
   🎄 THE GAUNTLET — EDIT THIS FILE ONLY 🎄
   ---------------------------------------------------------
   Add, remove, or reorder questions below. Each one needs:
     question : the text she sees
     answers  : list of accepted answers (case, spaces and
                punctuation are ignored, so "fight club!" works)
     hint     : (optional) shown after a few wrong tries
     from     : (optional) who she has to go bug for the answer
   Or use  type: "facebook"  for a button that copies a status and
   opens Facebook (see the example below).
   ========================================================= */

const CONFIG = {
  // Works on EVERY question. Your secret test key. Don't tell her.
  cheatCode: "Paul is the best",

  // Files in the /assets folder
  photo: "assets/paul.jpg",
  video: "assets/finale.mp4",

  // How many wrong answers before the hint shows up
  wrongTriesBeforeHint: 2,

  // Set to false while testing if you want it to forget progress on reload
  rememberProgress: true,
};

const QUESTIONS = [
  {
    question: "Let's start easy. What is Paul's favorite movie?",
    answers: ["Fight Club", "fight club", "fightclub", "Fightclub"],
    hint: "The first rule is you don't talk about it.",
    from: "Paul (good luck, he's not answering)",
  },
  {
    question: "Myles has been entrusted with a top secret code word. He has been instructed to only give it up after you say \"Uncle Paul is the coolest\" three times, out loud, with feeling. What's the code word?",
    answers: ["Turnip", "turnip"], // 👈 tell Myles a code word and put it here
    hint: "More feeling. He's a tough critic.",
    from: "Myles",
  },
  {
    question: "Mom has a code word. To earn it, you must get up, make her a coffee, bring it to her, and present it while addressing her as \"Your Majesty.\" Bowing is encouraged. What's the code word?",
    answers: ["Spider", "spider", "spiders", "Spiders"], // 👈 tell Mom a code word and put it here
    hint: "Did you say Your Majesty? Did you MEAN it?",
    from: "Mom (Her Majesty)",
  },
  {
    question: "Mason also has a code word, but Mason's price is a bribe. Snacks, lego, cash, whatever he wants. Negotiate. What's the code word?",
    answers: ["Goober", "goober"], // 👈 tell Mason a code word and put it here
    hint: "Have you tried offering more?",
    from: "Mason (accepts bribes)",
  },
  {
    // ⭐ SPECIAL TYPE: no answer box, just a button.
    // Copies `status` to her clipboard, opens Facebook, and moves on when she comes back.
    // (Facebook blocks pre-filled posts, so she has to paste it herself.)
    type: "facebook",
    question: "Bonus round! Nothing to answer. Just a small public service announcement.",
    // Shown as numbered steps above the button. Edit freely.
    instructions: [
      "Tap the button below. Your new status gets copied and Facebook opens.",
      "In Facebook, tap \"What's on your mind?\"",
      "Tap inside the text box, then tap Paste.",
      "Tap Post. No editing. Paul will know.",
      "Come back here to unlock the next question.",
    ],
    buttonText: "Press here to continue",
    status: "I would like to publicly announce that my brother Paul is the smartest, funniest, and most handsome member of this family. I have been wrong about many things in life, but never this. Merry Christmas 🎄",
    link: "https://www.facebook.com/",
    returnMessage: "Welcome back! Your new status is on your clipboard. Paste it and post it. Paul WILL be checking.",
  },
  {
    question: "Math break 🧮 Paul has a box of 20 candy canes. He gives 4 each to Myles, Mason and Memphis. Then he eats half of what's left, because he is Paul. How many candy canes does Paul have left?",
    answers: ["4", "four"],
    hint: "20, minus the nephews, then divide by Paul's appetite.",
    from: "Your brain (we believe in you, mostly)",
  },
  {
    question: "Ask Kitty: where did Paul and Kitty go on their first date?",
    answers: ["Antojos", "antojos", "Antojo's", "antojo's"], // 👈 the real answer
    hint: "Kitty knows. Kitty will make you beg. Good luck spelling it.",
    from: "Kitty",
  },
  {
    question: "Memphis knows the next code word, but he will only tell you after you do your best chicken dance. In public would be ideal. What's the code word?",
    answers: ["Farts", "farts"], // 👈 tell Memphis a code word and put it here
    hint: "Flap harder.",
    from: "Memphis (chicken dance required)",
  },
  {
    question: "Final question. Ask your own husband, Chancy: who is the greatest brother-in-law in the entire world?",
    answers: ["Rob"],
    hint: "Think very hard about who made this website. It's not him.",
    from: "Chancy",
  },
];

/* Taunts for wrong answers — add your own, it picks one at random */
const TAUNTS = [
  "Wrong. Paul is disappointed but not surprised.",
  "Nope. Have you tried being smarter?",
  "Incorrect. This has been logged and will be read aloud at Christmas dinner.",
  "That's not it. Paul is laughing somewhere right now.",
  "Wrong! Santa just moved you one step closer to the naughty list.",
  "Bold guess. Bold and wrong.",
  "Nope. Maybe ask someone who actually listens to Paul.",
  "Error 404: correct answer not found.",
  "Wrong. Paul's favourite sibling would've known that.",
  "So close! (Not close.)",
  "Wrong. Even Memphis would've known that.",
  "Nope. Myles is embarrassed for you.",
  "Incorrect. Mason has raised his bribe price.",
  "Wrong. Kitty saw that and she's telling Paul.",
  "Nope. Chancy, come get your wife.",
  "Wrong. Her Majesty is not amused.",
];

/* Messages for getting one right */
const PRAISE = [
  "Correct. Even a broken clock...",
  "Fine. That one counts.",
  "Correct! Don't let it go to your head.",
  "Huh. Lucky guess, probably.",
  "Right! Paul is mildly impressed.",
];
