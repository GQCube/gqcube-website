const header = document.querySelector(".site-header");

function updateHeaderHeight() {
  document.documentElement.style.setProperty("--site-header-height", `${header.getBoundingClientRect().height}px`);
}

updateHeaderHeight();
if (typeof ResizeObserver === "function") new ResizeObserver(updateHeaderHeight).observe(header);

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const artwork = document.querySelector(".product-art");
const motionToggle = artwork?.querySelector(".motion-toggle");

if (artwork && motionToggle) {
  let paused = false;

  function updateMotion() {
    motionToggle.hidden = reducedMotion.matches;
    motionToggle.textContent = paused ? "Resume motion" : "Pause motion";
    artwork.dataset.motion = paused ? "paused" : "playing";
  }

  motionToggle.addEventListener("click", () => {
    paused = !paused;
    updateMotion();
  });
  reducedMotion.addEventListener("change", updateMotion);
  updateMotion();
}

if (!reducedMotion.matches && typeof IntersectionObserver === "function") {
  const sections = [...document.querySelectorAll("[data-reveal]")]
    .filter((section) => section.getBoundingClientRect().top >= window.innerHeight);

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.dataset.revealState = "visible";
        observer.unobserve(entry.target);
      }
    }
  }, { rootMargin: "0px 0px -5% 0px" });

  for (const section of sections) {
    section.dataset.revealState = "pending";
    observer.observe(section);
  }

  document.addEventListener("focusin", (event) => {
    const section = event.target.closest('[data-reveal-state="pending"]');
    if (section) {
      delete section.dataset.revealState;
      observer.unobserve(section);
    }
  });

  reducedMotion.addEventListener("change", (event) => {
    if (event.matches) {
      observer.disconnect();
      for (const section of sections) delete section.dataset.revealState;
    }
  });
}
