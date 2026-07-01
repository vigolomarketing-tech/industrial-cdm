const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");
const revealItems = document.querySelectorAll(".reveal");
const counters = document.querySelectorAll(".counter");
const parallaxItems = document.querySelectorAll("[data-parallax]");

const setHeaderState = () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 20);
};

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

navToggle?.addEventListener("click", () => {
  const isOpen = nav?.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
  document.body.classList.toggle("nav-open", Boolean(isOpen));
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
    document.body.classList.remove("nav-open");
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.18, rootMargin: "0px 0px -70px" },
);

revealItems.forEach((item, index) => {
  item.style.setProperty("--delay", `${Math.min(index % 8, 5) * 70}ms`);
  revealObserver.observe(item);
});

const easeOutQuart = (value) => 1 - Math.pow(1 - value, 4);

const animateCounter = (counter) => {
  const target = Number(counter.dataset.target || 0);
  const duration = 1400;
  const start = performance.now();

  const tick = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    counter.textContent = Math.round(target * easeOutQuart(progress)).toLocaleString("es-AR");

    if (progress < 1) {
      requestAnimationFrame(tick);
    }
  };

  requestAnimationFrame(tick);
};

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.6 },
);

counters.forEach((counter) => counterObserver.observe(counter));

let parallaxFrame = null;

const runParallax = () => {
  parallaxFrame = null;
  const viewportHeight = window.innerHeight || 1;

  parallaxItems.forEach((item) => {
    const speed = Number(item.dataset.parallax || 0);
    const rect = item.getBoundingClientRect();
    const center = rect.top + rect.height / 2;
    const offset = (center - viewportHeight / 2) * speed;
    item.style.transform = `translate3d(0, ${offset * -0.12}px, 0) scale(1.06)`;
  });
};

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  window.addEventListener(
    "scroll",
    () => {
      if (parallaxFrame) return;
      parallaxFrame = requestAnimationFrame(runParallax);
    },
    { passive: true },
  );
  runParallax();
}

document.querySelectorAll(".magnetic").forEach((button) => {
  button.addEventListener("pointermove", (event) => {
    const rect = button.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    button.style.transform = `translate(${x * 0.08}px, ${y * 0.14}px)`;
  });

  button.addEventListener("pointerleave", () => {
    button.style.transform = "";
  });
});

const videoModal = document.querySelector("[data-video-modal]");
const videoPlayer = videoModal?.querySelector("[data-video-player]");
const videoTitle = videoModal?.querySelector("[data-video-title]");
const reelCards = document.querySelectorAll(".reel-card");
let lastFocusedCard = null;

const openVideoModal = (card) => {
  if (!videoModal || !videoPlayer) return;

  const source = card.dataset.video;
  if (!source) return;

  lastFocusedCard = card;
  videoPlayer.src = source;
  if (videoTitle) videoTitle.textContent = card.dataset.title || "";

  videoModal.hidden = false;
  document.body.classList.add("nav-open");

  const playAttempt = videoPlayer.play();
  if (playAttempt && typeof playAttempt.catch === "function") {
    playAttempt.catch(() => {});
  }

  videoModal.querySelector(".video-modal__close")?.focus();
};

const closeVideoModal = () => {
  if (!videoModal || videoModal.hidden) return;

  videoPlayer?.pause();
  if (videoPlayer) {
    videoPlayer.removeAttribute("src");
    videoPlayer.load();
  }

  videoModal.hidden = true;
  document.body.classList.remove("nav-open");
  lastFocusedCard?.focus();
};

reelCards.forEach((card) => {
  card.addEventListener("click", () => openVideoModal(card));
});

videoModal?.querySelectorAll("[data-video-close]").forEach((el) => {
  el.addEventListener("click", closeVideoModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeVideoModal();
});
