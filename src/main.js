import "./styles/main.css";

/* Mobile navigation */
const toggle = document.getElementById("navToggle");
const nav = document.getElementById("nav");

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  nav.addEventListener("click", (event) => {
    if (event.target.tagName === "A") {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

/* Header shadow on scroll */
const header = document.querySelector(".header");

if (header) {
  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 10);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* Reveal on scroll */
const revealEls = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
}

/* Quote form -> opens the visitor's email app with a prefilled message */
const form = document.getElementById("quoteForm");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const name = (data.get("name") || "").toString().trim();
    const phone = (data.get("phone") || "").toString().trim();
    const email = (data.get("email") || "").toString().trim();
    const service = (data.get("service") || "").toString();
    const message = (data.get("message") || "").toString().trim();

    const subject = `Quote request — ${service} (${name})`;
    const body =
      "Hello Asian Carpet Shop & Services,\n\n" +
      "I would like to request a free quote.\n\n" +
      `Name: ${name}\n` +
      `Phone: ${phone || "—"}\n` +
      `Email: ${email}\n` +
      `Interested in: ${service}\n\n` +
      "About the space:\n" +
      `${message || "—"}\n\n` +
      "Thank you.";

    window.location.href =
      "mailto:asiancarpet@gmail.com" +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);

    const hint = document.getElementById("formHint");
    if (hint) {
      hint.textContent =
        "Your email app should now be open with your request — just press send. Or call us at (032) 345-5979.";
    }
  });
}

/* Footer year */
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear().toString();
