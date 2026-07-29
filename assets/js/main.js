/* Nocos Consulting — interactions */
(function () {
  "use strict";

  // Mobile nav toggle
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("nav-menu");

  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    // Close menu after clicking a link (mobile)
    menu.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Current year in footer
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Reveal-on-scroll animation
  var revealTargets = document.querySelectorAll(
    ".service-card, .process-step, .testimonial-card, .testimonial-feature, .faq details, .contact-copy, .contact-form-card, .section-head, .value-card"
  );

  if ("IntersectionObserver" in window && revealTargets.length) {
    revealTargets.forEach(function (el) {
      el.classList.add("reveal");
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealTargets.forEach(function (el) {
      observer.observe(el);
    });
  }

  // Portfolio overlays (service card -> <dialog>)
  var serviceCards = document.querySelectorAll("[data-modal]");
  serviceCards.forEach(function (card) {
    card.addEventListener("click", function () {
      var dialog = document.getElementById(card.getAttribute("data-modal"));
      if (dialog && typeof dialog.showModal === "function") {
        dialog.showModal();
      }
    });
  });

  var modals = document.querySelectorAll(".portfolio-modal");
  modals.forEach(function (dialog) {
    var closeBtn = dialog.querySelector(".modal-close");
    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        dialog.close();
      });
    }

    // Click on backdrop closes the dialog
    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) {
        dialog.close();
      }
    });

    // Same-page links inside a modal (e.g. "Ask about our work") should
    // close the dialog first so the anchor jump isn't hidden behind it.
    dialog.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener("click", function () {
        dialog.close();
      });
    });
  });
})();
