// ====== INITIAL SETUP ======
let brokenLevel = 0;

const contactBtn = document.getElementById("contactBtn");
const text = document.getElementById("text");
const body = document.body;

// Funny random messages
const messages = [
  "This was not in the plan...",
  "Who broke this?",
  "I swear it worked before 😭",
  "Okay… don't touch anything.",
  "This is fine. Totally fine."
];

// ====== CONTACT BUTTON CLICK ======
contactBtn.addEventListener("click", () => {
  brokenLevel++;

  // LEVEL 1 — Gravity Drop
  if (brokenLevel === 1) {
    text.innerText = "Everything is working perfectly 😊";

    setTimeout(() => {
      contactBtn.style.position = "relative";
      contactBtn.style.top = "200px";
      contactBtn.style.transform = "translateY(120px)";
      contactBtn.style.zIndex = "10";
      text.innerText = "Oops… gravity is strong today 😄";
    }, 800);
  }

  // LEVEL 2 — Suspicion
  else if (brokenLevel === 2) {
    setTimeout(() => {
      text.innerText = "Something feels off...";
    }, 500);
  }

  // LEVEL 3 — Glitch Mode
  else if (brokenLevel === 3) {
    setTimeout(() => {
      body.classList.add("glitch");
      text.innerText = "Okay this is definitely not normal 😳";
    }, 500);
  }
});

// ====== BUTTON ESCAPE ON HOVER ======
contactBtn.addEventListener("mouseenter", () => {
  if (brokenLevel >= 2) {
    const randomX = Math.random() * 200 - 100;
    contactBtn.style.transform = `translateX(${randomX}px)`;
  }
});

// ====== RANDOM CHAOS MOVEMENT ======
setInterval(() => {
  if (brokenLevel >= 3) {
    const randomX = Math.random() * 40 - 20;
    const randomY = Math.random() * 40 - 20;

    body.style.transform = `translate(${randomX}px, ${randomY}px)`;
  }
}, 500);

// ====== RANDOM TEXT REACTIONS ======
setInterval(() => {
  if (brokenLevel >= 2) {
    text.innerText = messages[Math.floor(Math.random() * messages.length)];
  }
}, 3000);

// ====== FIX SITE (MAKES IT WORSE) ======
function fixSite() {
  brokenLevel++;

  text.innerText = "Fixing site: 10%";

  setTimeout(() => {
    text.innerText = "Fixing site: 45%";
  }, 1000);

  setTimeout(() => {
    text.innerText = "Fixing site: 82%";
  }, 2000);

  setTimeout(() => {
    body.style.transform = "scaleX(-1)";
    text.innerText = "Oops... inverted 😄";
  }, 3000);

  setTimeout(() => {
    text.innerText = "Error: Too broken to fix 😂";
  }, 4000);
}

// ====== FINAL RESET / REVEAL ======
setTimeout(() => {
  if (brokenLevel >= 3) {
    body.classList.remove("glitch");
    body.style.transform = "none";

    text.innerText = "This was a perfectly broken portfolio 😄";
  }
}, 12000);