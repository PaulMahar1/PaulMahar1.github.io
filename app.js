/* Game logic — you shouldn't need to touch this. Edit questions.js instead. */
(() => {
  const $ = (id) => document.getElementById(id);
  const STORE = "paulGauntlet_v1";

  // Normalise answers: lowercase, strip accents, punctuation and extra spaces.
  const norm = (s) =>
    (s || "")
      .toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9 ]/g, "")
      .replace(/\s+/g, " ")
      .trim();

  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  let state = { index: 0, wrong: 0, totalWrong: 0, started: false };

  const save = () => { if (CONFIG.rememberProgress) try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) {} };
  const load = () => { if (CONFIG.rememberProgress) try { Object.assign(state, JSON.parse(localStorage.getItem(STORE)) || {}); } catch (e) {} };

  const show = (id) => {
    document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
    $(id).classList.add("active");
    window.scrollTo(0, 0);
  };

  // ---------- Rendering ----------
  function renderQuestion() {
    const q = QUESTIONS[state.index];
    $("counter").textContent = `Question ${state.index + 1} of ${QUESTIONS.length}`;
    $("question-text").textContent = q.question;
    $("from-text").textContent = q.from ? `Who knows: ${q.from}` : "";
    $("progress-bar").style.width = `${(state.index / QUESTIONS.length) * 100}%`;
    $("answer").value = "";
    $("feedback").textContent = "";
    $("feedback").className = "feedback";
    $("hint").textContent = "";
    $("wrong-count").textContent = "";
    const isAction = q.type === "facebook";
    $("answer-form").style.display = isAction ? "none" : "";
    $("hint-btn").style.display = isAction ? "none" : "";
    $("action-box").style.display = isAction ? "" : "none";
    if (isAction) {
      $("action-btn").textContent = q.buttonText || "Press here to continue";
      const steps = $("action-steps");
      steps.innerHTML = "";
      (q.instructions || []).forEach((t) => {
        const li = document.createElement("li");
        li.textContent = t;
        steps.appendChild(li);
      });
      steps.style.display = (q.instructions || []).length ? "" : "none";
    }
    hintPresses = 0;
    giveUpPresses = 0;
    $("giveup-btn").style.transform = "";
  }

  function finish() {
    state.index = QUESTIONS.length;
    save();
    $("progress-bar").style.width = "100%";
    const w = state.totalWrong;
    $("final-stats").textContent =
      w === 0 ? "Zero wrong answers?! Suspicious. Very suspicious."
      : `It only took you ${w} wrong answer${w === 1 ? "" : "s"}. Paul has been keeping count. Paul will always keep count.`;
    show("finale");
    confetti();
    const v = $("finale-video");
    // The tap that got here counts as a user gesture, so sound should be allowed.
    v.play().catch(() => {});
  }

  // ---------- Answer checking ----------
  function submit(e) {
    e.preventDefault();
    const q = QUESTIONS[state.index];
    const guess = norm($("answer").value);
    if (!guess) {
      flash("You have to actually type something. That's how answers work.", "bad");
      return;
    }

    const ok = guess === norm(CONFIG.cheatCode) || q.answers.some((a) => norm(a) === guess);

    if (ok) {
      flash(pick(PRAISE), "good");
      $("answer").blur();
      advance(1100);
    } else {
      state.wrong++;
      state.totalWrong++;
      save();
      flash(pick(TAUNTS), "bad");
      $("quiz").classList.remove("shake");
      void $("quiz").offsetWidth; // restart animation
      $("quiz").classList.add("shake");
      if (navigator.vibrate) navigator.vibrate(200);
      $("wrong-count").textContent = `Wrong answers on this one: ${state.wrong} (Paul can see this)`;
      if (q.hint && state.wrong >= CONFIG.wrongTriesBeforeHint) {
        $("hint").textContent = `💡 Fine. Hint: ${q.hint}`;
      }
    }
  }

  function advance(delay) {
    state.index++;
    state.wrong = 0;
    state.pendingAction = null;
    save();
    if (state.index >= QUESTIONS.length) setTimeout(finish, delay);
    else setTimeout(renderQuestion, delay);
  }

  // ---------- Facebook "action" step ----------
  function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
        return;
      }
    } catch (e) {}
    fallbackCopy(text);
  }
  function fallbackCopy(text) {
    const t = document.createElement("textarea");
    t.value = text;
    t.setAttribute("readonly", "");
    t.style.cssText = "position:fixed;top:0;left:0;opacity:0;font-size:16px";
    document.body.appendChild(t);
    t.select();
    t.setSelectionRange(0, text.length);
    try { document.execCommand("copy"); } catch (e) {}
    t.remove();
  }

  let leftPage = false;
  function doAction() {
    const q = QUESTIONS[state.index];
    copyText(q.status || "");
    state.pendingAction = state.index;
    save();
    leftPage = false;
    const url = q.link || "https://www.facebook.com/";
    const w = window.open(url, "_blank");
    if (!w) location.href = url; // popup blocked: go there directly; progress is saved
  }

  function returnedFromAction() {
    if (state.pendingAction !== state.index || state.index >= QUESTIONS.length) return;
    const q = QUESTIONS[state.index];
    flash(q.returnMessage || "Welcome back. Your status is on your clipboard. Paste it. Paul will check.", "good");
    $("action-box").style.display = "none";
    advance(4500); // long enough for her to read the threat
  }

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") leftPage = true;
    else if (leftPage) returnedFromAction();
  });
  window.addEventListener("pageshow", (e) => { if (e.persisted) returnedFromAction(); });

  function flash(msg, kind) {
    const f = $("feedback");
    f.textContent = msg;
    f.className = `feedback ${kind}`;
  }

  // ---------- Devilish extras ----------
  const USELESS_HINTS = [
    "Hint: the answer is the correct one.",
    "Hint: it's spelled with letters.",
    "Hint: have you tried asking literally anyone?",
    "Hint: Paul knows. Paul isn't telling.",
  ];
  let hintPresses = 0;
  function hint() {
    const q = QUESTIONS[state.index];
    if (q.hint && state.wrong >= CONFIG.wrongTriesBeforeHint) {
      $("hint").textContent = `💡 Fine. Hint: ${q.hint}`;
    } else {
      $("hint").textContent = USELESS_HINTS[hintPresses % USELESS_HINTS.length];
      hintPresses++;
    }
  }

  const GIVE_UP_LINES = [
    "Giving up is not an option. Try again.",
    "Are you sure? (It doesn't matter, you can't.)",
    "Request denied by the Department of Paul.",
    "Your gift is crying. Keep going.",
    "The button doesn't work. It never worked. Get back in there.",
  ];
  let giveUpPresses = 0;
  function giveUp() {
    flash(GIVE_UP_LINES[Math.min(giveUpPresses, GIVE_UP_LINES.length - 1)], "bad");
    giveUpPresses++;
    // After a couple tries, the button starts running away
    if (giveUpPresses >= 2) {
      const x = (Math.random() - 0.5) * 160;
      const y = (Math.random() - 0.5) * 60;
      $("giveup-btn").style.transform = `translate(${x}px, ${y}px) rotate(${x / 6}deg)`;
    }
  }

  function confetti() {
    const colors = ["#d7263d", "#f4c95d", "#ffffff", "#2ecc71"];
    for (let i = 0; i < 120; i++) {
      const c = document.createElement("div");
      c.className = "confetti";
      c.style.left = Math.random() * 100 + "vw";
      c.style.background = pick(colors);
      c.style.animationDuration = 2.5 + Math.random() * 3 + "s";
      c.style.animationDelay = Math.random() * 1.5 + "s";
      document.body.appendChild(c);
      setTimeout(() => c.remove(), 7000);
    }
  }

  // ---------- Boot ----------
  $("paul-photo").src = CONFIG.photo;
  $("paul-photo").onerror = function () {
    this.onerror = null;
    this.src = "data:image/svg+xml," + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="#173d2a"/><text x="100" y="95" font-size="70" text-anchor="middle">😈</text><text x="100" y="150" font-size="16" fill="#fff8e7" text-anchor="middle" font-family="sans-serif">add assets/paul.jpg</text></svg>'
    );
  };
  $("finale-video").src = CONFIG.video;

  $("start-btn").addEventListener("click", () => {
    state.started = true;
    save();
    renderQuestion();
    show("quiz");
    setTimeout(() => $("answer").focus(), 300);
  });
  $("answer-form").addEventListener("submit", submit);
  $("hint-btn").addEventListener("click", hint);
  $("action-btn").addEventListener("click", doAction);
  $("giveup-btn").addEventListener("click", giveUp);
  $("restart-btn").addEventListener("click", () => {
    state = { index: 0, wrong: 0, totalWrong: 0, started: false };
    save();
    $("finale-video").pause();
    show("start");
  });

  // Resume where she left off (handy when she's running around asking people)
  load();
  if (state.index >= QUESTIONS.length) { finish(); $("finale-video").pause(); }
  else if (state.started) {
    renderQuestion();
    show("quiz");
    // Came back via a full page reload after the Facebook step
    if (state.pendingAction === state.index) returnedFromAction();
  }
})();
