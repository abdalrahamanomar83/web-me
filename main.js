const GITHUB_USERNAME = "abdalrahamanomar83";

const projectImages = {
  growguard: [
    "projects/grow-guard/1.png",
    "projects/grow-guard/2.png",
    "projects/grow-guard/3.png",
    "projects/grow-guard/4.png",
    "projects/grow-guard/5.png",
    "projects/grow-guard/6.png"
  ],
  htr: ["projects/trocr/1.png", "projects/trocr/2.png", "projects/trocr/3.png"],
  dogcat: [
    "projects/dog-cat/1.png",
    "projects/dog-cat/2.png",
    "projects/dog-cat/3.png",
    "projects/dog-cat/4.png",
    "projects/dog-cat/5.png"
  ]
};

function initSkills() {
  const panelsRoot = document.querySelector(".skills-panels");
  const tabs = document.querySelectorAll(".skills-tab");
  const panelTechnical = document.querySelector(".skills-panel--technical");
  const panelSoft = document.querySelector(".skills-panel--soft");
  if (!panelsRoot || !panelTechnical || !panelSoft || !tabs.length) return;

  let relayoutTimer = null;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function clearSkillStagger() {
    panelsRoot.querySelectorAll(".skill-card").forEach((el) => {
      el.style.removeProperty("--skill-stagger");
    });
  }

  function triggerRelayoutAnim() {
    if (reduceMotion.matches) return;

    panelsRoot.classList.remove("skills-panels--relayout");
    clearSkillStagger();
    void panelsRoot.offsetWidth;

    panelsRoot.querySelectorAll('.skills-panel[aria-hidden="false"] .skill-card').forEach((el, i) => {
      el.style.setProperty("--skill-stagger", String(Math.min(i, 18)));
    });
    panelsRoot.classList.add("skills-panels--relayout");

    if (relayoutTimer) clearTimeout(relayoutTimer);
    relayoutTimer = setTimeout(() => {
      panelsRoot.classList.remove("skills-panels--relayout");
      clearSkillStagger();
    }, 560);
  }

  let skipRelayoutOnce = true;

  function setFilter(mode) {
    const m = mode === "technical" || mode === "soft" ? mode : "all";
    const prev = panelsRoot.getAttribute("data-skills-filter") || "all";

    panelsRoot.dataset.skillsFilter = m;

    tabs.forEach((tab) => {
      const active = tab.getAttribute("data-skills-filter") === m;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
    });

    const showTech = m === "all" || m === "technical";
    const showSoft = m === "all" || m === "soft";
    panelTechnical.setAttribute("aria-hidden", showTech ? "false" : "true");
    panelSoft.setAttribute("aria-hidden", showSoft ? "false" : "true");

    if (!skipRelayoutOnce && prev !== m) {
      triggerRelayoutAnim();
    }
    skipRelayoutOnce = false;
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      setFilter(tab.getAttribute("data-skills-filter") || "all");
    });
  });
  setFilter("all");
}

function initLoader() {
  const loader = document.getElementById("loader");
  window.addEventListener("load", () => {
    setTimeout(() => loader.classList.add("hidden"), 650);
  });
}

const THEME_STORAGE_KEY = "portfolio-theme";

function getSystemTheme() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(root, theme) {
  root.setAttribute("data-theme", theme);
}

function initTheme() {
  const themeToggle = document.getElementById("themeToggle");
  const root = document.documentElement;
  const saved = localStorage.getItem(THEME_STORAGE_KEY);

  if (saved === "light" || saved === "dark") {
    applyTheme(root, saved);
  } else {
    applyTheme(root, getSystemTheme());
  }

  const colorSchemeMQ = window.matchMedia("(prefers-color-scheme: dark)");
  colorSchemeMQ.addEventListener("change", () => {
    if (!localStorage.getItem(THEME_STORAGE_KEY)) {
      applyTheme(root, getSystemTheme());
    }
  });

  themeToggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(root, next);
    localStorage.setItem(THEME_STORAGE_KEY, next);
  });
}

function initTyping() {
  const el = document.getElementById("typedText");
  const words = [
    "AI Engineer",
    "Computer Vision Specialist",
    "Machine Learning Developer",
    "Intelligent Systems Builder"
  ];
  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tick() {
    const currentWord = words[wordIndex];
    if (!deleting) {
      charIndex += 1;
      el.textContent = currentWord.slice(0, charIndex);
      if (charIndex === currentWord.length) {
        deleting = true;
        setTimeout(tick, 1400);
        return;
      }
    } else {
      charIndex -= 1;
      el.textContent = currentWord.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
      }
    }
    setTimeout(tick, deleting ? 36 : 72);
  }

  tick();
}

function initNav() {
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");
  const themeToggle = document.getElementById("themeToggle");
  if (!hamburger || !navLinks) return;

  const links = navLinks.querySelectorAll("a");

  function setNavOpen(open) {
    hamburger.classList.toggle("active", open);
    navLinks.classList.toggle("active", open);
    hamburger.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("nav-open", open);
  }

  hamburger.addEventListener("click", () => {
    setNavOpen(!hamburger.classList.contains("active"));
  });

  links.forEach((link) => {
    link.addEventListener("click", () => {
      setNavOpen(false);
    });
  });

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      if (window.matchMedia("(max-width: 768px)").matches) {
        setNavOpen(false);
      }
    });
  }

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
      setNavOpen(false);
    }
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && hamburger.classList.contains("active")) {
      setNavOpen(false);
    }
  });
}

function easeInOutQuad(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const targetId = anchor.getAttribute("href");
      const target = document.querySelector(targetId);
      if (!target) return;
      event.preventDefault();

      const navHeight = document.querySelector(".nav").offsetHeight;
      const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight;

      const startY = window.scrollY;
      const distance = targetPos - startY;
      const duration = Math.min(1250, Math.max(760, Math.abs(distance) * 0.55));
      const startTime = performance.now();

      function step(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = easeInOutQuad(progress);
        window.scrollTo(0, startY + distance * eased);
        if (progress < 1) {
          requestAnimationFrame(step);
        }
      }

      requestAnimationFrame(step);
    });
  });
}

function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

function initMouseGlow() {
  const glow = document.getElementById("mouseGlow");
  window.addEventListener("mousemove", (e) => {
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
  });
}

function initProjectSliders() {
  document.querySelectorAll(".project-card").forEach((card) => {
    const key = card.dataset.project;
    const images = projectImages[key] || [];
    if (!images.length) return;

    const imageEl = card.querySelector(".slide-image");
    const prevBtn = card.querySelector(".slide-btn.prev");
    const nextBtn = card.querySelector(".slide-btn.next");
    let index = 0;

    function render() {
      imageEl.src = images[index];
      card.dataset.slideIndex = String(index);
    }

    prevBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      index = (index - 1 + images.length) % images.length;
      render();
    });

    nextBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      index = (index + 1) % images.length;
      render();
    });

    setInterval(() => {
      index = (index + 1) % images.length;
      render();
    }, 5000);
  });
}

function initProjectLightbox() {
  const modal = document.getElementById("projectModal");
  const backdrop = document.getElementById("projectModalBackdrop");
  const closeBtn = document.getElementById("projectModalClose");
  const prevBtn = document.getElementById("projectModalPrev");
  const nextBtn = document.getElementById("projectModalNext");
  const imgEl = document.getElementById("projectModalImg");
  const counter = document.getElementById("projectModalCounter");
  const stage = document.getElementById("projectModalStage");

  const state = { images: [], index: 0, lastFocus: null, loadToken: 0 };

  function updateCounter() {
    const total = state.images.length;
    counter.textContent = total ? `${state.index + 1} / ${total}` : "";
  }

  function showModalImage(nextIndex) {
    const total = state.images.length;
    if (!total) return;
    const idx = ((nextIndex % total) + total) % total;
    state.index = idx;

    const src = state.images[idx];
    imgEl.classList.add("is-switching");

    const token = ++state.loadToken;
    const loader = new Image();
    loader.onload = () => {
      if (token !== state.loadToken) return;
      imgEl.src = src;
      imgEl.alt = `Project screenshot ${idx + 1} of ${total}`;
      imgEl.classList.remove("is-switching");
      updateCounter();
    };
    loader.onerror = () => {
      if (token !== state.loadToken) return;
      imgEl.src = src;
      imgEl.alt = "Image preview";
      imgEl.classList.remove("is-switching");
      updateCounter();
    };
    loader.src = src;
  }

  function openModal(imageList, startIndex) {
    state.images = imageList.slice();
    if (!state.images.length) return;

    state.lastFocus = document.activeElement;
    const start = Math.min(Math.max(0, startIndex), state.images.length - 1);
    state.index = start;

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    showModalImage(start);
  }

  function closeModal() {
    state.loadToken += 1;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    imgEl.removeAttribute("src");
    state.images = [];

    if (state.lastFocus && typeof state.lastFocus.focus === "function") {
      state.lastFocus.focus();
    }
  }

  function step(delta) {
    showModalImage(state.index + delta);
  }

  document.querySelectorAll(".project-preview-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const card = btn.closest(".project-card");
      if (!card) return;
      const key = card.dataset.project;
      const list = projectImages[key];
      const start = parseInt(card.dataset.slideIndex, 10) || 0;
      if (list && list.length) openModal(list, start);
    });
  });

  backdrop.addEventListener("click", closeModal);
  closeBtn.addEventListener("click", closeModal);
  prevBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    step(-1);
  });
  nextBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    step(1);
  });

  window.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("is-open")) return;
    if (e.key === "Escape") {
      e.preventDefault();
      closeModal();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    }
  });

  let touchStartX = 0;
  stage.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true }
  );
  stage.addEventListener(
    "touchend",
    (e) => {
      const endX = e.changedTouches[0].screenX;
      const dx = endX - touchStartX;
      if (Math.abs(dx) < 56) return;
      if (dx < 0) step(1);
      else step(-1);
    },
    { passive: true }
  );
}

async function initGitHub() {
  const nameEl = document.getElementById("githubName");
  const bioEl = document.getElementById("githubBio");
  const avatarEl = document.getElementById("githubAvatar");
  const statsEl = document.getElementById("githubStats");
  const repoList = document.getElementById("repoList");

  try {
    const [profileRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`),
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=4`)
    ]);
    const profile = await profileRes.json();
    const repos = await reposRes.json();

    avatarEl.src = profile.avatar_url;
    nameEl.textContent = profile.name || profile.login;
    bioEl.textContent = profile.bio || "AI Engineer focused on applied ML solutions.";

    statsEl.innerHTML = `
      <div class="stat"><strong>${profile.public_repos ?? 0}</strong><br>Repos</div>
      <div class="stat"><strong>${profile.followers ?? 0}</strong><br>Followers</div>
      <div class="stat"><strong>${profile.following ?? 0}</strong><br>Following</div>
    `;

    repoList.innerHTML = repos
      .map(
        (repo) => `
          <article class="repo-item">
            <a href="${repo.html_url}" target="_blank" rel="noreferrer">${repo.name}</a>
            <p>${repo.description || "No description available."}</p>
          </article>
        `
      )
      .join("");
  } catch (error) {
    nameEl.textContent = "GitHub data unavailable";
    bioEl.textContent = "Please check your connection and refresh.";
    statsEl.innerHTML = "";
    repoList.innerHTML = "";
  }
}

initLoader();
initTheme();
initTyping();
initNav();
initSmoothScroll();
initSkills();
initScrollReveal();
initMouseGlow();
initProjectSliders();
initProjectLightbox();
initGitHub();
