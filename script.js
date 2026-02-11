// ================= YES BUTTON =================
const yesBtn = document.getElementById("yes");

if (yesBtn) {
  yesBtn.onclick = () => {
    window.location.href = "happy.html";
  };
}

// ================= NO BUTTON MOVE + CRAZY TEXT =================
const noBtn = document.getElementById("no");

const crazyMessages = [
  "Are you serious? 😳",
  "Think again madam 😌",
  "Wrong button 😂",
  "Nice try 😎",
  "You can’t escape 😜",
  "Press YES darling 💖",
  "Still no? 😭",
  "I’ll keep moving 😏",
  "Not allowed 🚫",
  "Say YES 😘"
];

let msgIndex = 0;

if (noBtn) {
  noBtn.addEventListener("mouseover", () => {

    const card = document.querySelector(".card");

    const maxX = card.clientWidth - noBtn.offsetWidth - 20;
    const maxY = 80;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";

    // Change text
    noBtn.innerText = crazyMessages[msgIndex];

    msgIndex++;
    if (msgIndex >= crazyMessages.length) {
      msgIndex = 0;
    }
  });
}

// ================= MOMENTS PAGE =================
const momentImage = document.getElementById("momentImage");
const nextMoment = document.getElementById("nextMoment");
const finalNext = document.getElementById("finalNext");

if (momentImage && nextMoment) {

  const images = [
    "asserts/1.jpg","asserts/2.jpg","asserts/3.jpg",
    "asserts/4.jpg","asserts/5.jpg","asserts/6.jpg",
    "asserts/7.jpg","asserts/8.jpg","asserts/9.jpg",
    "asserts/10 (2).jpg","asserts/11.JPG",
    "asserts/12.png","asserts/13.jpg","asserts/14.jpg",
    "asserts/15.jpg","asserts/16.jpg",
    "asserts/17.jpg","asserts/18.png",
    "asserts/todayimg.jpeg"
  ];

  let index = 0;

  nextMoment.onclick = () => {
    index++;

    if (index < images.length) {
      momentImage.src = images[index];
    } else {
      nextMoment.style.display = "none";
      finalNext.style.display = "inline-block";
    }
  };
}

// ================= SECRET PAGE =================
const checkLove = document.getElementById("checkLove");

if (checkLove) {
  checkLove.onclick = () => {
    const value = document.getElementById("loveInput").value.toLowerCase();
    const error = document.getElementById("errorMsg");

    if (value === "i love you srinu") {
      window.location.href = "letter.html";
    } else {
      error.innerText = "Nope! Type it properly baby😘 add Srinu 😎";
    }
  };
}

// ================= LETTER PAGE =================
const letterText = document.getElementById("letterText");

if (letterText) {

  const lines = [
    "My lovely Ammu,",
    "You are my happiness and my peace and my forever.",
    "You make my life brighter.",
    "Every moment with you feels magical.",
    "I promise to love you today, tomorrow, and for the rest of my life. 💖",
    "I promise to choose you every day.",
    "Forever yours,",
    "Srinu ❤️"
  ];

  let lineIndex = 0;

  function showLine() {
    if (lineIndex < lines.length) {
      letterText.innerHTML += lines[lineIndex] + "<br><br>";
      lineIndex++;
      setTimeout(showLine, 1500);
    }
  }

  showLine();
}
