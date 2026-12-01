"use strict";

document.documentElement.classList.add("js-enabled");

const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

function setMenuOpen(isOpen) {
  if (!menuButton || !navLinks) return;
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  navLinks.classList.toggle("is-open", isOpen);
}

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMenuOpen(false);
      menuButton.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) setMenuOpen(false);
  });
}

const typingTarget = document.querySelector(".typing-text");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (typingTarget) {
  const phrases = ["web experiences", "intelligent tools", "useful products"];
  let phraseIndex = 0;
  let characterIndex = 0;
  let deleting = false;

  function typeNextCharacter() {
    const phrase = phrases[phraseIndex];

    if (reducedMotion.matches) {
      typingTarget.textContent = phrases[0];
      return;
    }

    characterIndex += deleting ? -1 : 1;
    typingTarget.textContent = phrase.slice(0, characterIndex);

    if (!deleting && characterIndex === phrase.length) {
      deleting = true;
      window.setTimeout(typeNextCharacter, 1450);
      return;
    }

    if (deleting && characterIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }

    window.setTimeout(typeNextCharacter, deleting ? 38 : 72);
  }

  typeNextCharacter();
  reducedMotion.addEventListener("change", () => {
    if (reducedMotion.matches) typingTarget.textContent = phrases[0];
  });
}

const revealTargets = document.querySelectorAll(
  ".section-heading, .about-story, .info-card, .skill-card, .project-card, .timeline-item, .education-card, .resume-card, .contact-callout, .contact-form"
);

if ("IntersectionObserver" in window && !reducedMotion.matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach((target) => {
    target.classList.add("reveal");
    revealObserver.observe(target);
  });
}

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.reportValidity()) return;

    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const subject = String(formData.get("subject") || "").trim();
    formStatus.textContent = `Demo preview only — ${name}, your "${subject}" message has not been sent.`;
  });
}
