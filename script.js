const startBtn =
document.getElementById("startBtn");

const hero =
document.getElementById("hero");

const mainContent =
document.getElementById("mainContent");

const music =
document.getElementById("bgMusic");

const lastBtn =
document.getElementById("lastBtn");

const lastMessage =
document.getElementById("lastMessage");

const secretBtn =
document.getElementById("secretBtn");

const secretMessage =
document.getElementById("secretMessage");

const giftBox =
document.getElementById("giftBox");

const photoReveal =
document.getElementById("photoReveal");

const typingText =
document.getElementById("typingText");

// =====================
// typing effect
// =====================

const lines = [
  "before we celebrate your day...",
  "there’s something this sleepy boy wants to say first 😔🤍"
];

typingText.innerHTML = "";

let lineIndex = 0;
let charIndex = 0;

function typeText(){

  if(lineIndex < lines.length){

    if(charIndex <
    lines[lineIndex].length){

      typingText.innerHTML +=
      lines[lineIndex]
      .charAt(charIndex);

      charIndex++;

      setTimeout(typeText,35);

    } else {

      if(lineIndex <
      lines.length - 1){

        typingText.innerHTML +=
        "<br>";

      }

      lineIndex++;
      charIndex = 0;

      setTimeout(typeText,450);

    }

  }

}

window.onload = () => {
  typeText();
};

// =====================
// start website
// =====================

startBtn.addEventListener(
"click", () => {

  music.play();

  hero.style.transition =
  "0.9s ease";

  hero.style.opacity = "0";

  setTimeout(() => {

    hero.style.display =
    "none";

    mainContent.classList
    .remove("hidden");

    window.scrollTo({
      top:0,
      behavior:"smooth"
    });

  },900);

});

// =====================
// last message
// =====================

lastBtn.addEventListener(
"click", () => {

  lastMessage.classList
  .add("show");

  setTimeout(() => {

    lastMessage
    .scrollIntoView({
      behavior:"smooth",
      block:"center"
    });

  },200);

});

// =====================
// secret button
// =====================

secretBtn.addEventListener(
"click", () => {

  secretMessage.classList
  .toggle("show");

  setTimeout(() => {

    secretMessage
    .scrollIntoView({
      behavior:"smooth",
      block:"center"
    });

  },100);

});

// =====================
// birthday confetti
// =====================

let confettiPlayed =
false;

function createConfetti(){

  if(confettiPlayed) return;

  confettiPlayed = true;

  const emojis =
  ["🎉","🤍","✨","🎂"];

  for(let i=0; i<70; i++){

    const confetti =
    document.createElement("div");

    confetti.innerHTML =
    emojis[
      Math.floor(
        Math.random() *
        emojis.length
      )
    ];

    confetti.style.position =
    "fixed";

    confetti.style.left =
    Math.random()*100 +
    "vw";

    confetti.style.top =
    "-20px";

    confetti.style.fontSize =
    Math.random()*18 +
    14 + "px";

    confetti.style.pointerEvents =
    "none";

    confetti.style.zIndex =
    "999";

    document.body
    .appendChild(confetti);

    let position = -20;

    let rotate =
    Math.random()*360;

    const speed =
    Math.random()*4 + 2;

    const drift =
    Math.random()*2 - 1;

    const animation =
    setInterval(() => {

      position += speed;
      rotate += 4;

      confetti.style.top =
      position + "px";

      confetti.style.transform =
      `translateX(
      ${drift * position}px)
      rotate(${rotate}deg)`;

      if(position >
      window.innerHeight + 50){

        clearInterval(animation);

        confetti.remove();

      }

    },16);

  }

}

// trigger birthday confetti
window.addEventListener(
"scroll", () => {

  const birthdayPage =
  document.querySelector(
    ".birthday-page"
  );

  if(!birthdayPage) return;

  const position =
  birthdayPage
  .getBoundingClientRect()
  .top;

  if(position <
  window.innerHeight - 200){

    createConfetti();

  }

});

// =====================
// gift explosion
// =====================

let giftOpened = false;

giftBox.addEventListener(
"click", () => {

  if(giftOpened) return;

  giftOpened = true;

  const emojis =
  ["💥","✨","🤍","🎉","🎁"];

  for(let i=0; i<40; i++){

    const particle =
    document.createElement("div");

    particle.classList
    .add("explosion");

    particle.innerHTML =
    emojis[
      Math.floor(
        Math.random() *
        emojis.length
      )
    ];

    particle.style.left =
    "50%";

    particle.style.top =
    "50%";

    particle.style.setProperty(
      "--x",
      (Math.random()*2-1)
    );

    particle.style.setProperty(
      "--y",
      (Math.random()*2-1)
    );

    document.body
    .appendChild(particle);

    setTimeout(() => {
      particle.remove();
    },1000);

  }

  giftBox.innerHTML = "💖";

  setTimeout(() => {

    photoReveal.classList
    .add("show");

    photoReveal
    .scrollIntoView({
      behavior:"smooth",
      block:"center"
    });

  },700);

});