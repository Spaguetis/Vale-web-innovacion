const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");
const progressBar = document.querySelector("#progress-bar");
const motionButton = document.querySelector(".motion-toggle");
const motionLabel = document.querySelector(".motion-label");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

motionButton.hidden = reducedMotion.matches;
motionButton.addEventListener("click", () => {
  const paused = motionButton.getAttribute("aria-pressed") !== "true";
  motionButton.setAttribute("aria-pressed", String(paused));
  motionLabel.textContent = paused ? "Activar efectos" : "Pausar efectos";
  document.body.classList.toggle("motion-paused", paused);
  if (paused) document.querySelector(".confetti").replaceChildren();
});
reducedMotion.addEventListener("change", () => {
  motionButton.hidden = reducedMotion.matches;
});

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  navigation.classList.toggle("open", !isOpen);
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuButton.setAttribute("aria-expanded", "false");
    navigation.classList.remove("open");
  }
});

document.querySelectorAll(".demo-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".demo-button").forEach((item) => {
      const selected = item === button;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
      document.getElementById(item.dataset.view).hidden = !selected;
    });
  });
});

const directions = {
  alegria: "(Sonríe y corre hacia Tomás con entusiasmo).",
  nervios: "(Aprieta las manos y se acerca a Tomás con voz temblorosa).",
  sorpresa: "(Abre los ojos y se queda inmóvil al ver a Tomás)."
};
const direction = document.querySelector("#emotion-direction");
document.querySelectorAll(".emotion-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".emotion-button").forEach((item) => {
      const selected = item === button;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    direction.textContent = directions[button.dataset.emotion];
  });
});

const applauseButton = document.querySelector(".applause-button");
const applauseMessage = document.querySelector(".applause-message");
const confetti = document.querySelector(".confetti");
applauseButton.addEventListener("click", () => {
  applauseMessage.textContent = "¡Un aplauso por cada nueva historia! ✦";
  confetti.replaceChildren();
  if (reducedMotion.matches || document.body.classList.contains("motion-paused")) return;
  for (let i = 0; i < 18; i += 1) {
    const piece = document.createElement("span");
    piece.style.setProperty("--x", `${(i % 9 - 4) * 28}px`);
    piece.style.setProperty("--y", `${-90 - (i % 4) * 35}px`);
    piece.style.setProperty("--turn", `${(i % 2 ? 1 : -1) * (120 + i * 19)}deg`);
    piece.style.setProperty("--delay", `${(i % 4) * 35}ms`);
    confetti.appendChild(piece);
  }
});

if ("IntersectionObserver" in window) {
  const revealItems = document.querySelectorAll(
    ".section-top, .split-heading, .proposal-intro, .diagnosis-card, .insight, .transformation, .demo-header, .demo, .director, .timeline article, .strategy-grid article, .evaluation-layout > div, .future-grid article, .impact, .school-layout > div"
  );
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  revealItems.forEach((item) => {
    item.classList.add("reveal");
    revealObserver.observe(item);
  });
}

const hero = document.querySelector(".hero");
hero.addEventListener("pointermove", (event) => {
  if (event.pointerType === "touch" || reducedMotion.matches || document.body.classList.contains("motion-paused")) return;
  const bounds = hero.getBoundingClientRect();
  hero.style.setProperty("--spot-x", `${((event.clientX - bounds.left) / bounds.width) * 100}%`);
  hero.style.setProperty("--spot-y", `${((event.clientY - bounds.top) / bounds.height) * 100}%`);
});

function updateProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
}

window.addEventListener("scroll", updateProgress, { passive: true });
window.addEventListener("resize", updateProgress);
updateProgress();
