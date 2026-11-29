/* ==========================================================
   Portfolio: Nur Legia Erifadina
   Features: scroll reveal + counters, typing role, photo swap,
   card spotlight, scroll progress, pill navigation with scroll spy, contact form, photo galleries
   ========================================================== */
(function () {
  "use strict";

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Counters ---------- */
  // Counts a number up from 0. Reads data-to, data-dec (decimals), data-suf (suffix).
  function animateCounter(el) {
    var target = parseFloat(el.dataset.to);
    var decimals = Number(el.dataset.dec || 0);
    var suffix = el.dataset.suf || "";
    var start = null;
    if (reducedMotion) return;

    function step(now) {
      if (!start) start = now;
      var progress = Math.min((now - start) / 1200, 1);
      el.textContent = (target * progress).toFixed(decimals) + (progress === 1 ? suffix : "");
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ---------- Scroll reveal ---------- */
  // Elements with .rv fade in when scrolled into view (siblings are staggered).
  // After the animation the class is removed so hover effects work normally.
  function initScrollReveal() {
    var items = document.querySelectorAll(".rv");

    items.forEach(function (el) {
      var index = Array.prototype.indexOf.call(el.parentNode.children, el);
      el.style.transitionDelay = Math.min(index, 4) * 90 + "ms";
    });

    function reveal(el) {
      el.classList.add("in");
      el.querySelectorAll(".num").forEach(animateCounter);
      setTimeout(function () {
        el.classList.remove("rv", "in");
        el.style.transitionDelay = "";
      }, 1100);
    }

    if (!("IntersectionObserver" in window)) {
      items.forEach(reveal);
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          reveal(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- Typing role (hero) ---------- */
  function initTypedRole() {
    var el = document.getElementById("typed");
    var roles = ["QA Engineer", "Backend Developer", "REST API Tester"];
    if (!el || reducedMotion) return;

    var roleIndex = 0;
    var charCount = 0;
    var deleting = false;

    (function tick() {
      var role = roles[roleIndex];
      var delay = deleting ? 40 : 85;
      charCount += deleting ? -1 : 1;
      el.textContent = role.slice(0, charCount);

      if (!deleting && charCount === role.length) {
        deleting = true;
        delay = 1500;                       // pause on the full word
      } else if (deleting && charCount === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 300;
      }
      setTimeout(tick, delay);
    })();
  }

  /* ---------- Photo swap (hero) ---------- */
  // The stage's data-i attribute (0 or 1) decides which portrait is visible; CSS animates the change.
  function initPhotoSwap() {
    var stage = document.getElementById("stage");
    var button = document.getElementById("swap");
    if (!stage || !button) return;
    button.addEventListener("click", function () {
      stage.dataset.i = stage.dataset.i === "0" ? "1" : "0";
    });
  }

  /* ---------- Card spotlight ---------- */
  // Passes the pointer position to CSS (--mx, --my) for the glow that follows the cursor.
  function initCardSpotlight() {
    document.addEventListener("pointermove", function (e) {
      var card = e.target.closest && e.target.closest(".card");
      if (!card) return;
      var box = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - box.left + "px");
      card.style.setProperty("--my", e.clientY - box.top + "px");
    });
  }

  /* ---------- Scroll progress bar ---------- */
  function initScrollProgress() {
    var bar = document.getElementById("pg");
    if (!bar) return;
    window.addEventListener("scroll", function () {
      var root = document.documentElement;
      var max = root.scrollHeight - root.clientHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? root.scrollTop / max : 0) + ")";
    }, { passive: true });
  }

  /* ---------- Pill navigation + scroll spy ---------- */
  // .bub is the solid pill on the active link, .hov is the faint pill that follows the pointer.
  function initNavigation() {
    var nav = document.getElementById("nav");
    var bub = document.getElementById("bub");
    var hov = document.getElementById("hov");
    if (!nav || !bub || !hov) return;

    var links = [].slice.call(nav.querySelectorAll("a"));
    var sections = links.map(function (a) {
      return document.getElementById(a.getAttribute("href").slice(1));
    });
    var current = links[0];
    var lockUntil = 0;                      // pause scroll spy while a click scrolls smoothly

    function place(pill, link) {
      pill.style.width = link.offsetWidth + "px";
      pill.style.transform = "translateX(" + link.offsetLeft + "px)";
    }

    function setActive(link) {
      current = link;
      links.forEach(function (a) { a.classList.toggle("on", a === link); });
      place(bub, link);
      if (nav.scrollWidth > nav.clientWidth) {      // small screens: keep the active link centered
        nav.scrollTo({ left: link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2, behavior: "smooth" });
      }
    }

    links.forEach(function (link) {
      link.addEventListener("click", function () {
        lockUntil = Date.now() + 900;
        setActive(link);
      });
      link.addEventListener("mouseenter", function () {
        if (link === current) {
          hov.style.opacity = "0";
        } else {
          place(hov, link);
          hov.style.opacity = "1";
        }
      });
    });
    nav.addEventListener("mouseleave", function () { hov.style.opacity = "0"; });

    function spy() {
      if (Date.now() < lockUntil) return;
      var y = window.scrollY + 140;
      var index = 0;
      sections.forEach(function (section, i) {
        if (section && section.getBoundingClientRect().top + window.scrollY <= y) index = i;
      });
      var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) index = links.length - 1;
      if (links[index] !== current) setActive(links[index]);
    }

    window.addEventListener("scroll", spy, { passive: true });
    window.addEventListener("resize", function () { place(bub, current); });
    window.addEventListener("load", function () { setActive(current); spy(); });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { place(bub, current); });
    }
    setActive(links[0]);
  }

  /* ---------- Contact form ---------- */
  // Static sites cannot send email by themselves, so messages are sent through Web3Forms,
  // which forwards them to the inbox linked to this access key (the key is safe to publish).
  function initContactForm() {
    var ACCESS_KEY = "6c3a588d-99a3-4910-bf81-73fff5352f51";
    var form = document.getElementById("contact-form");
    var status = document.getElementById("form-status");
    if (!form || !status) return;
    var button = form.querySelector('button[type="submit"]');
    status.textContent = "Your message will be sent straight to my inbox.";

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var name = String(data.get("name") || "").trim();
      var email = String(data.get("email") || "").trim();
      var message = String(data.get("message") || "").trim();
      if (!name || !email || !message) {
        status.textContent = "Please fill in your name, email, and message.";
        return;
      }
      button.disabled = true;                // prevents sending the same message twice
      status.textContent = "Sending...";

      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: "Portfolio message from " + name,
          from_name: "Portfolio website",
          name: name,
          email: email,
          message: message
        })
      })
        .then(function (response) {
          return response.json().then(function (result) {
            if (!response.ok || result.success === false) throw new Error(result.message);
          });
        })
        .then(function () {
          form.reset();
          status.textContent = "Thank you! Your message has been sent.";
        })
        .catch(function () {
          // Keep what the visitor typed so nothing is lost
          status.textContent = "Sorry, the message could not be sent. Please email me directly at nlerifadina20@gmail.com.";
        })
        .then(function () {
          button.disabled = false;
        });
    });
  }

  /* ---------- Photo galleries ---------- */
  // Click (or press Enter / arrow keys on) a gallery to show its next photo.
  function initGalleries() {
    document.querySelectorAll(".gal").forEach(function (gallery) {
      var photos = gallery.querySelectorAll("img");
      var dots = gallery.querySelectorAll(".gal-dots i");
      var current = 0;
      if (photos.length < 2) return;

      function show(n) {
        photos[current].classList.remove("on");
        if (dots[current]) dots[current].classList.remove("on");
        current = (n + photos.length) % photos.length;
        photos[current].classList.add("on");
        if (dots[current]) dots[current].classList.add("on");
      }

      gallery.addEventListener("click", function () { show(current + 1); });
      gallery.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " " || e.key === "ArrowRight") { e.preventDefault(); show(current + 1); }
        if (e.key === "ArrowLeft") { e.preventDefault(); show(current - 1); }
      });
    });
  }

  /* ---------- Start ---------- */
  initScrollReveal();
  initTypedRole();
  initPhotoSwap();
  initCardSpotlight();
  initScrollProgress();
  initNavigation();
  initContactForm();
  initGalleries();
})();
