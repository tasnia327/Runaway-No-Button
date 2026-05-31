let spot = "";
let food = "";

/* navigation */
function nextStep(step) {
  document.querySelectorAll(".card").forEach(c => c.classList.add("hidden"));
  document.getElementById("step" + step).classList.remove("hidden");
}

/* selection */
function selectSpot(btn, value) {
  spot = value;
  document.querySelectorAll("#step2 .option").forEach(b => b.classList.remove("selected"));
  btn.classList.add("selected");
}

function selectFood(btn, value) {
  food = value;
  document.querySelectorAll("#step3 .option").forEach(b => b.classList.remove("selected"));
  btn.classList.add("selected");
}

/* final page */
function showFinal() {
  let date = document.getElementById("dateInput").value;

  if (!date) {
    alert("Pick a date 💖");
    return;
  }

  document.querySelectorAll(".card").forEach(c => c.classList.add("hidden"));
  document.getElementById("final").classList.remove("hidden");

  document.getElementById("result").innerHTML =
    `📍 ${spot}<br>🍽️ ${food}<br>📅 ${date}`;

  confetti();
}

/* 💖 hearts */
function startHearts() {
  setInterval(() => {
    let h = document.createElement("div");
    h.classList.add("heart");
    h.innerHTML = "💖";
    h.style.left = Math.random() * 100 + "vw";
    h.style.fontSize = Math.random() * 20 + 10 + "px";

    document.body.appendChild(h);

    setTimeout(() => h.remove(), 5000);
  }, 300);
}

/* 🎉 confetti */
function confetti() {
  for (let i = 0; i < 80; i++) {
    let c = document.createElement("div");
    c.classList.add("confetti");

    c.style.left = Math.random() * 100 + "vw";
    c.style.background =
      ["red", "blue", "yellow", "pink", "green"][Math.floor(Math.random() * 5)];

    document.body.appendChild(c);

    setTimeout(() => c.remove(), 3000);
  }
}

/* 💔 runaway NO button */
document.getElementById("noBtn").addEventListener("mouseover", function () {
  this.style.position = "absolute";
  this.style.top = Math.random() * 80 + "%";
  this.style.left = Math.random() * 80 + "%";
});