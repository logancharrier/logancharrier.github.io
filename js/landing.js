for (const toggle of document.querySelectorAll("nav button[aria-controls]")) {
  const links = document.getElementById(toggle.getAttribute("aria-controls"));
  const menu = toggle.parentElement;

  function setExpanded(expanded) {
    toggle.setAttribute("aria-expanded", String(expanded));
    links.hidden = !expanded;
  }

  toggle.addEventListener("click", () => setExpanded(links.hidden));

  document.addEventListener("click", (event) => {
    if (!links.hidden && !menu.contains(event.target)) {
      setExpanded(false);
    }
  });

  menu.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !links.hidden) {
      setExpanded(false);
      toggle.focus();
    }
  });
}

if (document.body.classList.contains("landing-scroll-background")) {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function updateBackground() {
    if (motion.matches) {
      document.body.style.removeProperty("background-color");
      return;
    }

    const scrollRoot = document.scrollingElement;
    const scrollRange = scrollRoot.scrollHeight - scrollRoot.clientHeight;
    const progress =
      scrollRange > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollRange)) : 0;
    const channels = [246, 240, 230].map((start) =>
      Math.round(start + (255 - start) * progress)
    );
    document.body.style.backgroundColor = `rgb(${channels.join(", ")})`;
  }

  window.addEventListener("scroll", updateBackground, { passive: true });
  motion.addEventListener("change", updateBackground);
  updateBackground();
}
