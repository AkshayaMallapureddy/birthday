"use strict";

// Personalize the date here as YYYY-MM-DD. Leave blank to show the celebration
// without a countdown.
const BIRTHDAY_DATE = "";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const openSurprise = document.querySelector("#open-surprise");
const gift = document.querySelector(".gift");
const confettiLayer = document.querySelector(".confetti-layer");
const ambientHearts = document.querySelector(".ambient-hearts");
const birthdayContent = document.querySelector(".celebration-content");
const letterButton = document.querySelector("#open-letter");
const letterPaper = document.querySelector("#letter-copy");
const letterText = document.querySelector("#letter-text");
const music = document.querySelector("#background-audio");
const lightbox = document.querySelector("#photo-lightbox");
const lightboxImage = lightbox.querySelector(".lightbox-image");
const lightboxCaption = lightbox.querySelector(".lightbox-caption");
const lightboxClose = lightbox.querySelector(".lightbox-close");

function addAmbientHearts() {
  if (reducedMotion) return;

  const fragment = document.createDocumentFragment();
  for (let index = 0; index < 12; index += 1) {
    const heart = document.createElement("span");
    heart.className = "float-heart";
    heart.textContent = index % 3 === 0 ? "♡" : "♥";
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.setProperty("--heart-size", `${0.65 + Math.random() * 1.1}rem`);
    heart.style.setProperty("--float-duration", `${15 + Math.random() * 14}s`);
    heart.style.setProperty("--float-delay", `${-Math.random() * 25}s`);
    heart.style.setProperty("--heart-drift", `${Math.random() * 5 - 2.5}rem`);
    fragment.append(heart);
  }
  ambientHearts.append(fragment);
}

function launchConfetti() {
  if (reducedMotion) return;

  const colors = ["#ffd1dc", "#ff8eaa", "#f7c976", "#fff4f5", "#dc84a1"];
  const fragment = document.createDocumentFragment();

  for (let index = 0; index < 48; index += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.setProperty("--confetti-left", `${Math.random() * 100}%`);
    piece.style.setProperty("--confetti-width", `${4 + Math.random() * 6}px`);
    piece.style.setProperty("--confetti-height", `${7 + Math.random() * 8}px`);
    piece.style.setProperty("--confetti-color", colors[index % colors.length]);
    piece.style.setProperty("--confetti-duration", `${2.8 + Math.random() * 2.4}s`);
    piece.style.setProperty("--confetti-drift", `${Math.random() * 12 - 6}rem`);
    piece.style.setProperty("--confetti-spin", `${Math.random() * 900 - 450}deg`);
    fragment.append(piece);
  }

  confettiLayer.replaceChildren(fragment);
  window.setTimeout(() => confettiLayer.replaceChildren(), 5600);
}

openSurprise.addEventListener("click", () => {
  gift.classList.add("is-open");
  launchConfetti();
  music.play().catch(() => {});
});

function setupBirthdayCountdown() {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(BIRTHDAY_DATE)) return;

  const [year, month, day] = BIRTHDAY_DATE.split("-").map(Number);
  const target = new Date(year, month - 1, day);
  const validDate =
    target.getFullYear() === year &&
    target.getMonth() === month - 1 &&
    target.getDate() === day;

  if (!validDate || target.getTime() <= Date.now()) return;

  const countdown = document.createElement("div");
  countdown.className = "countdown";
  countdown.setAttribute("aria-label", "Time until the birthday");
  countdown.setAttribute("aria-live", "off");
  countdown.innerHTML = `
    <div class="countdown-unit"><span class="countdown-value" data-count="days">0</span><span class="countdown-label">Days</span></div>
    <div class="countdown-unit"><span class="countdown-value" data-count="hours">00</span><span class="countdown-label">Hours</span></div>
    <div class="countdown-unit"><span class="countdown-value" data-count="minutes">00</span><span class="countdown-label">Minutes</span></div>
    <div class="countdown-unit"><span class="countdown-value" data-count="seconds">00</span><span class="countdown-label">Seconds</span></div>
  `;
  birthdayContent.append(countdown);

  const updateCountdown = () => {
    const remaining = target.getTime() - Date.now();
    if (remaining <= 0) {
      countdown.remove();
      return false;
    }

    const values = {
      days: Math.floor(remaining / 86400000),
      hours: Math.floor((remaining % 86400000) / 3600000),
      minutes: Math.floor((remaining % 3600000) / 60000),
      seconds: Math.floor((remaining % 60000) / 1000),
    };

    Object.entries(values).forEach(([unit, value]) => {
      countdown.querySelector(`[data-count="${unit}"]`).textContent =
        unit === "days" ? String(value) : String(value).padStart(2, "0");
    });
    return true;
  };

  if (updateCountdown()) {
    const intervalId = window.setInterval(() => {
      if (!updateCountdown()) window.clearInterval(intervalId);
    }, 1000);
  }
}

function typeLetter() {
  const paragraphs = [...letterText.querySelectorAll("p")];
  if (reducedMotion) return;

  const originalText = paragraphs.map((paragraph) => paragraph.textContent.trim());
  paragraphs.forEach((paragraph) => {
    paragraph.textContent = "";
  });
  letterText.classList.add("is-typing");

  let paragraphIndex = 0;
  let characterIndex = 0;

  const typeNextCharacter = () => {
    if (paragraphIndex >= paragraphs.length) {
      letterText.classList.remove("is-typing");
      return;
    }

    const paragraph = paragraphs[paragraphIndex];
    paragraph.textContent += originalText[paragraphIndex][characterIndex];
    characterIndex += 1;

    if (characterIndex >= originalText[paragraphIndex].length) {
      paragraphIndex += 1;
      characterIndex = 0;
      window.setTimeout(typeNextCharacter, 260);
      return;
    }

    window.setTimeout(typeNextCharacter, 18);
  };

  typeNextCharacter();
}

letterButton.addEventListener("click", () => {
  if (letterButton.getAttribute("aria-expanded") === "true") return;
  letterButton.setAttribute("aria-expanded", "true");
  letterButton.classList.add("is-open");
  letterButton.querySelector(".envelope-label").textContent = "A little note, from my heart";
  letterPaper.hidden = false;
  typeLetter();
});

function setupGallery() {
  document.querySelectorAll(".photo-card").forEach((card) => {
    const image = card.querySelector("img");
    const caption = card.dataset.caption || card.querySelector(".photo-caption").textContent;

    image.addEventListener("error", () => {
      card.classList.add("is-missing");
      card.dataset.fallback = "Add your photo to the images folder";
      card.disabled = true;
    }, { once: true });

    card.addEventListener("click", () => {
      if (card.disabled || !image.naturalWidth) return;
      lightboxImage.src = image.currentSrc || image.src;
      lightboxImage.alt = image.alt;
      lightboxCaption.textContent = caption;
      if (typeof lightbox.showModal === "function") {
        lightbox.showModal();
      } else {
        lightbox.setAttribute("open", "");
      }
    });
  });
}

function closeLightbox() {
  if (typeof lightbox.close === "function" && lightbox.open) {
    lightbox.close();
  } else {
    lightbox.removeAttribute("open");
  }
}

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});
lightbox.addEventListener("close", () => {
  lightboxImage.removeAttribute("src");
});

function setupScrollReveals() {
  const revealItems = document.querySelectorAll(
    ".story-card, .timeline-item, .photo-card, .letter-content, .final-content",
  );
  revealItems.forEach((item) => item.classList.add("reveal-ready"));

  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => observer.observe(item));
}

addAmbientHearts();
setupBirthdayCountdown();
setupGallery();
setupScrollReveals();
