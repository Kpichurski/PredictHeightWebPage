(() => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Mobile nav
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      navToggle.classList.toggle("active");
      navMenu.classList.toggle("active");
    });

    // Close menu on link click
    navMenu.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        navToggle.classList.remove("active");
        navMenu.classList.remove("active");
      });
    });
  }

  // Simple hero carousel
  const screenshotEl = document.getElementById("heroScreenshot");
  const dotsEl = document.getElementById("carouselDots");
  if (!screenshotEl || !dotsEl) return;

  const images = ["images/01.png", "images/02.png", "images/03.png", "images/04.png"];
  let idx = 0;

  const dots = images.map((_, i) => {
    const d = document.createElement("div");
    d.className = "dot" + (i === 0 ? " active" : "");
    dotsEl.appendChild(d);
    return d;
  });

  const setActive = (i) => {
    idx = i % images.length;
    screenshotEl.src = images[idx];
    dots.forEach((d, di) => d.classList.toggle("active", di === idx));
  };

  let timer = window.setInterval(() => setActive(idx + 1), 3500);

  // Pause on hover (desktop)
  const frame = screenshotEl.closest(".phone-frame");
  if (frame) {
    frame.addEventListener("mouseenter", () => {
      window.clearInterval(timer);
    });
    frame.addEventListener("mouseleave", () => {
      timer = window.setInterval(() => setActive(idx + 1), 3500);
    });
  }
})();

