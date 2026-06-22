(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const revealElements = document.querySelectorAll(".reveal");
  if (!reducedMotion && revealElements.length) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("in-view"));
  }

  const counters = document.querySelectorAll("[data-counter]");
  if (counters.length) {
    const animateCounter = (element) => {
      const target = Number(element.getAttribute("data-counter")) || 0;
      const suffix = element.getAttribute("data-suffix") || "";
      const duration = 1200;
      const start = performance.now();

      const frame = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        element.textContent = `${Math.floor(eased * target)}${suffix}`;
        if (progress < 1) {
          requestAnimationFrame(frame);
        }
      };

      requestAnimationFrame(frame);
    };

    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );

    counters.forEach((counter) => counterObserver.observe(counter));
  }

  const year = document.getElementById("year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  const repoList = document.getElementById("repo-list");
  if (repoList) {
    const repos = [
      {
        name: "Hive Guard",
        description: "Computer vision intelligence for proactive hive monitoring.",
        url: "https://github.com/Hassan-Butt-09?tab=repositories&q=Hive+Guard&type=&language=&sort=",
      },
      {
        name: "AutoEmotive",
        description: "AI automation architecture for operational efficiency.",
        url: "https://github.com/Hassan-Butt-09?tab=repositories&q=AutoEmotive&type=&language=&sort=",
      },
      {
        name: "Temar HMS",
        description: "Healthcare management system design and implementation.",
        url: "https://github.com/Hassan-Butt-09?tab=repositories&q=Temar+HMS&type=&language=&sort=",
      },
    ];

    const fragment = document.createDocumentFragment();
    repos.forEach((repo) => {
      const card = document.createElement("a");
      card.className = "repo-card glass";
      card.href = repo.url;
      card.target = "_blank";
      card.rel = "noopener noreferrer";
      card.innerHTML = `<h3>${repo.name}</h3><p>${repo.description}</p>`;
      fragment.appendChild(card);
    });
    repoList.appendChild(fragment);
  }

  const resumeButton = document.querySelector('a[download]');
  if (resumeButton) {
    resumeButton.addEventListener("click", (event) => {
      const href = resumeButton.getAttribute("href");
      if (!href) {
        return;
      }
      fetch(href, { method: "HEAD" }).catch(() => {
        event.preventDefault();
        window.location.href = "mailto:muhammadhassanbutt09@gmail.com?subject=Resume%20Request";
      });
    });
  }

  const canvas = document.getElementById("particle-canvas");
  if (!canvas || reducedMotion) {
    return;
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return;
  }

  const particleCount = 48;
  const particles = [];

  const resizeCanvas = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };

  const createParticle = () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.35,
    vy: (Math.random() - 0.5) * 0.35,
    size: Math.random() * 1.8 + 0.5,
    alpha: Math.random() * 0.35 + 0.15,
  });

  const seedParticles = () => {
    particles.length = 0;
    for (let i = 0; i < particleCount; i += 1) {
      particles.push(createParticle());
    }
  };

  const draw = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(125, 211, 252, ${p.alpha})`;
      ctx.fill();
    }

    requestAnimationFrame(draw);
  };

  resizeCanvas();
  seedParticles();
  draw();

  window.addEventListener("resize", () => {
    resizeCanvas();
    seedParticles();
  });
})();
