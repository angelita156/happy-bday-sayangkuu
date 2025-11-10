const playButton = document.getElementById("playButton");
const music = document.getElementById("bg-music");
const nextBtn = document.querySelector(".next");
const slides = document.querySelectorAll(".slide");
let current = 0;

playButton.addEventListener("click", () => {
  music.play();
  playButton.style.display = "none";
});

nextBtn.addEventListener("click", () => {
  slides[current].classList.remove("active");
  current = (current + 1) % slides.length;
  slides[current].classList.add("active");
});

// Efek balon 🎈
function createBalloon() {
  const balloon = document.createElement("div");
  balloon.classList.add("balloon");
  balloon.style.left = Math.random() * 100 + "vw";
  balloon.style.animationDuration = Math.random() * 3 + 5 + "s";
  balloon.style.backgroundColor = `hsl(${Math.random() * 360}, 80%, 70%)`;
  document.body.appendChild(balloon);

  setTimeout(() => balloon.remove(), 8000);
}
setInterval(createBalloon, 1000);
