/* ==========================================================
   Portfolio – script.js
   1. Navigation bar turns solid when you scroll
   2. Portfolio filter buttons
   3. Contact form (opens the visitor's email app)
   4. Skill bars fill when they scroll into view
   5. Typing effect for the roles in the hero section
   6. Particle network animation in the hero background
   ========================================================== */

(function () {
  "use strict";

  // People who prefer less motion get no animations
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  /* ---------- 1. Navigation bar ---------- */
  const nav = document.getElementById("nav");

  function updateNav() {
    nav.classList.toggle("solid", window.scrollY > 40);
  }
  updateNav();
  window.addEventListener("scroll", updateNav, { passive: true });

  /* ---------- 2. Portfolio filter ---------- */
  const filterButtons = document.querySelectorAll(".tab");
  const tiles = document.querySelectorAll(".tile");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.f; // all, web, app or dev

      filterButtons.forEach((other) => {
        other.setAttribute("aria-pressed", other === button);
      });

      tiles.forEach((tile) => {
        const categories = tile.dataset.c.split(" ");
        tile.hidden = filter !== "all" && !categories.includes(filter);
      });
    });
  });

  /* ---------- 3. Contact form ---------- */
  // The page cannot send email by itself, so the button opens
  // the visitor's email app with the message already filled in.
  const EMAIL = "umer.alwl989@gmail.com";

  document.getElementById("send-btn").addEventListener("click", () => {
    const name = document.getElementById("contact-name").value;
    const email = document.getElementById("contact-email").value;
    const subject =
      document.getElementById("contact-subject").value || "Portfolio message";
    const message = document.getElementById("contact-message").value;

    const body = message + "\n\n" + name + (email ? " (" + email + ")" : "");

    window.location.href =
      "mailto:" +
      EMAIL +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);
  });

  /* ---------- 4. Skill bars ---------- */
  // Each bar stores its percentage in data-w (for example data-w="90")
  const skillBars = document.querySelectorAll(".skill-fill");

  function fillBar(bar) {
    bar.style.width = bar.dataset.w + "%";
  }

  if (reduceMotion || !("IntersectionObserver" in window)) {
    skillBars.forEach(fillBar);
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            fillBar(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 },
    );
    skillBars.forEach((bar) => observer.observe(bar));
  }

  /* ---------- 5. Typing effect ---------- */
  // Change the roles shown under my name here
  const roles = [
    "Full-Stack Developer",
    "Next.js Developer",
    "React Developer",
    "Software Engineering Student",
  ];
  const rolesElement = document.getElementById("roles");

  if (!reduceMotion) {
    let roleIndex = 0;
    let charCount = 0;
    let deleting = false;

    function type() {
      const role = roles[roleIndex];
      charCount += deleting ? -1 : 1;
      rolesElement.textContent = role.slice(0, charCount);

      let delay = deleting ? 35 : 80;

      if (!deleting && charCount === role.length) {
        deleting = true; // finished typing, wait, then delete
        delay = 1400;
      } else if (deleting && charCount === 0) {
        deleting = false; // finished deleting, move to the next role
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 350;
      }
      setTimeout(type, delay);
    }
    type();
  }

  /* ---------- 6. Particle background ---------- */
  const canvas = document.getElementById("particles");
  const ctx = canvas.getContext("2d");
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

  const LINK_DISTANCE = 130; // particles closer than this get a line
  const MOUSE_RADIUS = 110; // particles move away from the mouse inside this
  const MAX_PARTICLES = 110;

  let particles = [];
  let width = 0;
  let height = 0;
  const mouse = { x: -999, y: -999 };

  // Create the particles to fit the current screen size
  function setup() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * pixelRatio;
    canvas.height = height * pixelRatio;
    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    const count = Math.min(MAX_PARTICLES, Math.floor((width * height) / 11000));
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5, // speed left/right
        vy: (Math.random() - 0.5) * 0.5, // speed up/down
      });
    }
  }

  // Move one particle: bounce off the edges and avoid the mouse
  function move(p) {
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0 || p.x > width) p.vx *= -1;
    if (p.y < 0 || p.y > height) p.vy *= -1;

    const dx = p.x - mouse.x;
    const dy = p.y - mouse.y;
    const distance = Math.hypot(dx, dy);
    if (distance < MOUSE_RADIUS && distance > 0) {
      p.x += (dx / distance) * 1.6;
      p.y += (dy / distance) * 1.6;
    }
  }

  // Draw every frame
  function draw() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      if (!reduceMotion) move(p);

      // the dot
      ctx.fillStyle = "rgba(95, 208, 165, 0.9)";
      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2);
      ctx.fill();

      // lines to nearby particles (fainter when further away)
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const distance = Math.hypot(p.x - q.x, p.y - q.y);
        if (distance < LINK_DISTANCE) {
          const opacity = 0.28 * (1 - distance / LINK_DISTANCE);
          ctx.strokeStyle = "rgba(95, 208, 165, " + opacity + ")";
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }
    }

    if (!reduceMotion) requestAnimationFrame(draw);
  }

  setup();
  draw();

  window.addEventListener("resize", () => {
    setup();
    if (reduceMotion) draw();
  });

  const hero = canvas.parentNode;
  hero.addEventListener("mousemove", (event) => {
    const box = canvas.getBoundingClientRect();
    mouse.x = event.clientX - box.left;
    mouse.y = event.clientY - box.top;
  });
  hero.addEventListener("mouseleave", () => {
    mouse.x = -999;
    mouse.y = -999;
  });
})();
