// -----------------------------
// Hamburger / Drawer
// -----------------------------
const hamb = document.querySelector(".hamb");
const drawer = document.getElementById("drawer");
hamb.addEventListener("click", () => {
  hamb.classList.toggle("active");
  const open = hamb.classList.contains("active");
  drawer.classList.toggle("open", open);
  drawer.hidden = false;
  hamb.setAttribute("aria-expanded", String(open));
});

// クローズ（簡易）: ドロワー内リンククリック
drawer.addEventListener("click", (e) => {
  if (e.target.tagName.toLowerCase() === "a") {
    hamb.classList.remove("active");
    drawer.classList.remove("open");
    hamb.setAttribute("aria-expanded", "false");
  }
});

// -----------------------------
// Hero: パーティクル & パララックス
// -----------------------------
const prefersReduced = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;
const particles = document.getElementById("particles");

function spawnParticles() {
  if (prefersReduced) return;
  const total = window.innerWidth <= 600 ? 18 : 36; // モバイルは軽量化
  for (let i = 0; i < total; i++) {
    const s = document.createElement("span");
    s.className = "sparkle";
    const size = 2 + Math.random() * 3; // 2-5px
    s.style.width = s.style.height = size + "px";
    s.style.left = Math.random() * 100 + "vw";
    s.style.bottom = -10 + Math.random() * 120 + "px";
    const dur = 10 + Math.random() * 16;
    s.style.animationDuration = dur + "s";
    s.style.animationDelay = -Math.random() * dur + "s";
    particles.appendChild(s);
  }
}
spawnParticles();

// パララックス（背景グロー）
const parallaxNodes = document.querySelectorAll("[data-parallax]");
const hero = document.querySelector(".hero");
hero.addEventListener("pointermove", (e) => {
  if (prefersReduced) return;
  const rect = hero.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5〜0.5
  const y = (e.clientY - rect.top) / rect.height - 0.5;
  parallaxNodes.forEach((el) => {
    const depth = parseFloat(el.dataset.parallax || 10);
    el.style.transform = `translate(${x * depth}px, ${y * depth}px)`;
  });
});

// -----------------------------
// Hero: 端末カード ほんのりチルト
// -----------------------------
const tilt = document.getElementById("tilt");
const card = tilt;
function setTilt(e) {
  if (prefersReduced) return;
  const rect = card.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width - 0.5;
  const y = (e.clientY - rect.top) / rect.height - 0.5;
  const max = 10; // deg
  card.style.transform = `rotateY(${x * max}deg) rotateX(${-y * max}deg)`;
}
function resetTilt() {
  card.style.transform = "rotateY(0) rotateX(0)";
}
tilt.addEventListener("pointermove", setTilt);
tilt.addEventListener("pointerleave", resetTilt);

// -----------------------------
// スクロール表示アニメ（フェードアップ）
// -----------------------------
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.animate(
          [
            { opacity: 0, transform: "translateY(12px)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
          { duration: 500, easing: "ease-out", fill: "forwards" }
        );
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08 }
);

document
  .querySelectorAll(".card, table, .illus, .cta-bar")
  .forEach((n) => io.observe(n));
