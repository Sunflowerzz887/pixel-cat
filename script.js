const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const cat = document.getElementById("cat");
const question = document.getElementById("question");
const loveMessage = document.getElementById("loveMessage");

/* NO BUTTON RUNS AWAY */
noBtn.addEventListener("mouseenter", () => {
  const x = Math.random() * 160;
  const y = Math.random() * 40;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

/* YES BUTTON */
yesBtn.addEventListener("click", () => {
  question.style.display = "none";
  yesBtn.style.display = "none";
  noBtn.style.display = "none";

  cat.src = "cat_dance.gif";
  loveMessage.classList.remove("hidden");

  startConfetti();
});

/* CONFETTI */
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function startConfetti() {
  const hearts = Array.from({ length: 120 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: 6,
    speed: Math.random() * 2 + 1,
    color: Math.random() > 0.5 ? "#ff8fab" : "#cdb4db"
  }));

  const parallaxBg = document.querySelector(".bg-parallax");

document.addEventListener("mousemove", (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 14;
  const y = (e.clientY / window.innerHeight - 0.5) * 14;

  parallaxBg.style.transform = `translate(${x}px, ${y}px)`;
});


  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    hearts.forEach(h => {
      ctx.fillStyle = h.color;
      ctx.fillRect(h.x, h.y, h.size, h.size);
      h.y += h.speed;
      if (h.y > canvas.height) h.y = 0;
    });

    requestAnimationFrame(draw);
  }

  draw();
}
