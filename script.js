const navbar = document.getElementById("navbar");
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 60) {
    navbar.classList.add("scrolled");
    backToTop.classList.add("visible");
  } else {
    navbar.classList.remove("scrolled");
    backToTop.classList.remove("visible");
  }
});

// HAMBURGER MENU
const hamburger = document.getElementById("hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  const spans = hamburger.querySelectorAll("span");
  if (navLinks.classList.contains("open")) {
    spans[0].style.transform = "rotate(45deg) translate(5px, 5px)";
    spans[1].style.opacity = "0";
    spans[2].style.transform = "rotate(-45deg) translate(5px, -5px)";
  } else {
    spans[0].style.transform = "";
    spans[1].style.opacity = "";
    spans[2].style.transform = "";
  }
});

// Close menu ketika link di klik
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    const spans = hamburger.querySelectorAll("span");
    spans[0].style.transform = "";
    spans[1].style.opacity = "";
    spans[2].style.transform = "";
  });
});

// KEMBALI KE ATAS
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// SCROLL REVEAL
const revealElements = document.querySelectorAll(
  ".section, .skill-card, .project-card, .contact-item",
);
revealElements.forEach((el) => el.classList.add("reveal"));

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add("visible");
        }, i * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
);

revealElements.forEach((el) => revealObserver.observe(el));

// ANIMATED COUNTER (Tentang stats)
const counters = document.querySelectorAll(".stat-number");

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        let current = 0;
        const step = Math.ceil(target / 40);
        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          el.textContent = current;
        }, 40);
        counterObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.5 },
);

counters.forEach((c) => counterObserver.observe(c));

// SKILL BAR ANIMATION
const skillFills = document.querySelectorAll(".skill-fill");

const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const width = fill.dataset.width;
        setTimeout(() => {
          fill.style.width = width + "%";
        }, 200);
        skillObserver.unobserve(fill);
      }
    });
  },
  { threshold: 0.3 },
);

skillFills.forEach((f) => skillObserver.observe(f));

// CONTACT FORM
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const btn = contactForm.querySelector(".btn");
  const btnText = btn.querySelector(".btn-text");
  const btnSuccess = btn.querySelector(".btn-success");

  // Simulate sending
  btn.disabled = true;
  btn.style.opacity = "0.7";

  setTimeout(() => {
    btnText.style.display = "none";
    btnSuccess.style.display = "inline";
    btn.style.background = "#4cdf8a";
    btn.style.opacity = "1";

    // Reset after 3 seconds
    setTimeout(() => {
      btnText.style.display = "inline";
      btnSuccess.style.display = "none";
      btn.style.background = "";
      btn.disabled = false;
      contactForm.reset();
    }, 3000);
  }, 1200);
});

// SMOOTH ACTIVE NAV LINK
const sections = document.querySelectorAll("section[id]");
const navLinksList = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinksList.forEach((link) => {
    link.style.color = "";
    if (link.getAttribute("href") === `#${current}`) {
      link.style.color = "var(--accent)";
    }
  });
});

const roles = [
  "Web Developer 🌐",
  "Mahasiswa Aktif 🎓",
  "Problem Solver 💡",
  "Coding Enthusiast ⚡",
];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typeTarget = document.querySelector(".hero-subtitle");
const originalHTML = typeTarget.innerHTML;

// Extract first line text
const firstLine = "Web Developer & Computer Science Student";

function typeEffect() {
  const current = roles[roleIndex];

  if (!isDeleting) {
    charIndex++;
    typeTarget.innerHTML =
      current.slice(0, charIndex) +
      '<span style="border-right:2px solid var(--accent);animation:none">|</span><br/><span class="nim-unit">NIM: 240504054 &nbsp;·&nbsp; Unit 02</span>';
    if (charIndex === current.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1800);
      return;
    }
  } else {
    charIndex--;
    typeTarget.innerHTML =
      current.slice(0, charIndex) +
      '<span style="border-right:2px solid var(--accent);animation:none">|</span><br/><span class="nim-unit">NIM: 240504054 &nbsp;·&nbsp; Unit 02</span>';
    if (charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(typeEffect, isDeleting ? 60 : 90);
}

// Start typing effect after 2s
setTimeout(typeEffect, 2000);
(function () {
  const title = document.querySelector(".hero-title");
  if (!title) return;
  // biar blok kursor berkedip
  const cursor = document.createElement("span");
  cursor.textContent = "█";
  cursor.style.cssText = `
    color: var(--accent);
    animation: pixelBlink 1s steps(1) infinite;
    font-size: 0.7em;
    margin-left: 4px;
    vertical-align: middle;
  `;
  // Inject keyframes kalau belum ada
  if (!document.getElementById("pixel-blink-style")) {
    const s = document.createElement("style");
    s.id = "pixel-blink-style";
    s.textContent = `
      @keyframes pixelBlink {
        0%, 49% { opacity: 1; }
        50%, 100% { opacity: 0; }
      }
    `;
    document.head.appendChild(s);
  }
  title.appendChild(cursor);
})();
