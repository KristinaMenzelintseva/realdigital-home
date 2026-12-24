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

  // Recent work
  const reel = $(".reel");
  const slide = (dir) => reel.scrollBy({ left: dir * Math.max(260, reel.clientWidth * 0.6), behavior });
  $(".wprev").addEventListener("click", () => slide(-1));
  $(".wnext").addEventListener("click", () => slide(1));

  // Client quotes
  const rail = $(".rail"),
    slides = [...rail.children],
    count = $(".count");
  const index = () => Math.round(rail.scrollLeft / rail.clientWidth);
  const show = (i) => rail.scrollTo({ left: ((i + slides.length) % slides.length) * rail.clientWidth, behavior });
  const label = () => {
    count.textContent = `${index() + 1} of ${slides.length}`;
  };
  $(".prev").addEventListener("click", () => show(index() - 1));
  $(".next").addEventListener("click", () => show(index() + 1));
  rail.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      show(index() - 1);
    }
    if (e.key === "ArrowRight") {
      e.preventDefault();
      show(index() + 1);
    }
  });
  rail.addEventListener("scroll", label, { passive: true });
  label();
}
