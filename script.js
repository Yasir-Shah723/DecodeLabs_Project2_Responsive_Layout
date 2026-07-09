const body = document.body;
const siteNav = document.getElementById("site-nav");
const navToggle = document.querySelector(".nav-toggle");
const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = document.querySelector(".theme-icon");
const revealItems = document.querySelectorAll("[data-reveal]");
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const accordionItems = document.querySelectorAll(".accordion-item");
const testimonialCards = document.querySelectorAll(".testimonial-card");
const sliderButtons = document.querySelectorAll(".slider-btn");
const backToTop = document.querySelector(".back-to-top");
const year = document.getElementById("year");
const form = document.querySelector(".contact-form");
const formMessage = document.querySelector(".form-message");

const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
const savedTheme = localStorage.getItem("portfolio-theme");

function applyTheme(theme) {
  const resolvedTheme = theme || (prefersDark ? "dark" : "light");
  document.documentElement.setAttribute("data-theme", resolvedTheme);
  themeIcon.textContent = resolvedTheme === "dark" ? "☀️" : "🌙";
}

function toggleMenu(force) {
  const shouldOpen = typeof force === "boolean" ? force : !siteNav.classList.contains("open");
  siteNav.classList.toggle("open", shouldOpen);
  navToggle.setAttribute("aria-expanded", String(shouldOpen));
  body.classList.toggle("menu-open", shouldOpen);
}

function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  revealItems.forEach((item) => observer.observe(item));
}

function initTypingEffect() {
  const target = document.querySelector(".typed-text");
  if (!target) return;

  const phrases = ["beautiful websites", "accessible products", "smooth experiences", "modern interfaces"];
  let index = 0;
  let charIndex = 0;
  let isDeleting = false;

  const type = () => {
    const current = phrases[index];
    target.textContent = current.slice(0, charIndex);

    if (!isDeleting && charIndex < current.length) {
      charIndex += 1;
      setTimeout(type, 85);
    } else if (isDeleting && charIndex > 0) {
      charIndex -= 1;
      setTimeout(type, 60);
    } else {
      isDeleting = !isDeleting;
      if (!isDeleting) {
        index = (index + 1) % phrases.length;
      }
      setTimeout(type, 1200);
    }
  };

  type();
}

function initCounters() {
  const counters = document.querySelectorAll("[data-count]");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const target = entry.target;
        const endValue = Number(target.getAttribute("data-count"));
        const duration = 1200;
        const startTime = performance.now();

        const step = (time) => {
          const progress = Math.min((time - startTime) / duration, 1);
          const current = Math.floor(progress * endValue);
          target.textContent = `${current}${endValue === 100 ? "%" : "+"}`;

          if (progress < 1) {
            requestAnimationFrame(step);
          } else {
            target.textContent = `${endValue}${endValue === 100 ? "%" : "+"}`;
          }
        };

        requestAnimationFrame(step);
        observer.unobserve(target);
      });
    },
    { threshold: 0.6 }
  );

  counters.forEach((counter) => observer.observe(counter));
}

function initFilters() {
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      const filter = button.getAttribute("data-filter");
      projectCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const isVisible = filter === "all" || filter === category;
        card.classList.toggle("is-hidden", !isVisible);
      });
    });
  });
}

function initAccordion() {
  accordionItems.forEach((item) => {
    const trigger = item.querySelector(".accordion-trigger");
    trigger.addEventListener("click", () => {
      const isOpen = item.classList.contains("active");
      accordionItems.forEach((entry) => entry.classList.remove("active"));
      if (!isOpen) {
        item.classList.add("active");
        trigger.setAttribute("aria-expanded", "true");
      } else {
        trigger.setAttribute("aria-expanded", "false");
      }
    });
  });
}

function initSlider() {
  let index = 0;

  function showSlide(nextIndex) {
    testimonialCards.forEach((card, cardIndex) => {
      card.classList.toggle("active", cardIndex === nextIndex);
    });
  }

  function nextSlide() {
    index = (index + 1) % testimonialCards.length;
    showSlide(index);
  }

  sliderButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const direction = button.getAttribute("data-slide");
      index = direction === "next" ? (index + 1) % testimonialCards.length : (index - 1 + testimonialCards.length) % testimonialCards.length;
      showSlide(index);
    });
  });

  setInterval(nextSlide, 6000);
}

function initBackToTop() {
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("show", window.scrollY > 560);
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function initForm() {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const subject = String(data.get("subject") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!name || !email || !subject || !message) {
      formMessage.textContent = "Please fill in all fields before sending your message.";
      return;
    }

    if (!validateEmail(email)) {
      formMessage.textContent = "Please enter a valid email address.";
      return;
    }

    formMessage.textContent = "Thanks for reaching out! Your message has been prepared for sending.";
    form.reset();
  });
}

navToggle?.addEventListener("click", () => toggleMenu());

document.querySelectorAll(".site-nav a").forEach((link) => {
  link.addEventListener("click", () => toggleMenu(false));
});

document.addEventListener("click", (event) => {
  if (!siteNav?.contains(event.target) && !navToggle?.contains(event.target)) {
    toggleMenu(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    toggleMenu(false);
  }
});

themeToggle?.addEventListener("click", () => {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  const nextTheme = currentTheme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  localStorage.setItem("portfolio-theme", nextTheme);
});

applyTheme(savedTheme || (prefersDark ? "dark" : "light"));
year.textContent = new Date().getFullYear();

initReveal();
initTypingEffect();
initCounters();
initFilters();
initAccordion();
initSlider();
initBackToTop();
initForm();
