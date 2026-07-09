/* Asian Carpet Shop & Services — main.js */
(function () {
  "use strict";

  /* Mobile navigation */
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* Header shadow on scroll */
  var header = document.querySelector(".header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 10);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* Reveal on scroll */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* Quote form -> opens the visitor's email app with a prefilled message */
  var form = document.getElementById("quoteForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;

      var data = new FormData(form);
      var name = (data.get("name") || "").toString().trim();
      var phone = (data.get("phone") || "").toString().trim();
      var email = (data.get("email") || "").toString().trim();
      var service = (data.get("service") || "").toString();
      var message = (data.get("message") || "").toString().trim();

      var subject = "Quote request — " + service + " (" + name + ")";
      var body =
        "Hello Asian Carpet Shop & Services,\n\n" +
        "I would like to request a free quote.\n\n" +
        "Name: " + name + "\n" +
        "Phone: " + (phone || "—") + "\n" +
        "Email: " + email + "\n" +
        "Interested in: " + service + "\n\n" +
        "About the space:\n" + (message || "—") + "\n\n" +
        "Thank you.";

      window.location.href =
        "mailto:asiancarpet@gmail.com" +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

      var hint = document.getElementById("formHint");
      if (hint) {
        hint.textContent =
          "Your email app should now be open with your request — just press send. Or call us at (032) 345-5979.";
      }
    });
  }

  /* Footer year */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
