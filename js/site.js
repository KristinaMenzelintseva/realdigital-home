{
  const $ = (s, r = document) => r.querySelector(s);
  const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const behavior = calm ? "auto" : "smooth";

  // Mobile menu
  const burger = $(".burger"),
    nav = $(".nav");
  const menu = (open) => {
    nav.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open);
  };
  burger.addEventListener("click", () => menu(!nav.classList.contains("open")));
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) menu(false);
  });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) {
      menu(false);
      burger.focus();
    }
  });

  // Hero video: pause button, and no autoplay when the visitor prefers less motion
  const video = $("#hero-video"),
    pause = $(".pause");
  const mark = () => {
    pause.classList.toggle("off", video.paused);
    pause.setAttribute("aria-label", video.paused ? "Play background video" : "Pause background video");
  };
  pause.addEventListener("click", () => {
    video.paused ? video.play() : video.pause();
  });
  video.addEventListener("play", mark);
  video.addEventListener("pause", mark);
  if (calm) {
    video.autoplay = false;
    video.pause();
  }
  mark();

  // Sliders: client quotes and recent work
  document.querySelectorAll(".slider").forEach((box) => {
    const rail = $(".rail", box);
    const dots = [...box.querySelectorAll(".dots i")];
    const step = () => {
      const [a, b] = rail.children;
      const perView = Math.max(1, Math.round(rail.clientWidth / (b.offsetLeft - a.offsetLeft)));
      return (b.offsetLeft - a.offsetLeft) * perView;
    };
    const move = (dir) => {
      const end = rail.scrollWidth - rail.clientWidth;
      const at = rail.scrollLeft;
      const left = dir > 0 && at >= end - 4 ? 0 : dir < 0 && at <= 4 ? end : at + dir * step();
      rail.scrollTo({ left, behavior });
    };
    const mark = () => {
      const now = Math.round(rail.scrollLeft / rail.clientWidth);
      dots.forEach((dot, i) => dot.classList.toggle("on", i === now));
    };
    $(".prev", box).addEventListener("click", () => move(-1));
    $(".next", box).addEventListener("click", () => move(1));
    rail.addEventListener("keydown", (e) => {
      if (e.target !== rail || !["ArrowLeft", "ArrowRight"].includes(e.key)) return;
      e.preventDefault();
      move(e.key === "ArrowRight" ? 1 : -1);
    });
    rail.addEventListener("scroll", mark, { passive: true });
    mark();
  });

  // The red dot makes one lap each time the audit diagram comes into view
  const orbit = $(".orbit");
  new IntersectionObserver(([entry]) => orbit.classList.toggle("run", entry.isIntersecting), {
    threshold: 0.4,
  }).observe(orbit);
}
