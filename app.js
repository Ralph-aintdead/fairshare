(function () {
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const themeLabel = document.getElementById("themeLabel");
  const swatches = document.querySelectorAll("[data-accent-pick]");

  // 1. Live AMOLED Dark / Light + 6 Accent Color Switcher
  const savedTheme = localStorage.getItem("fairshare_theme") || "dark";
  const savedAccent = localStorage.getItem("fairshare_accent") || "cyan";

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    localStorage.setItem("fairshare_theme", theme);
    if (themeIcon && themeLabel) {
      themeIcon.textContent = theme === "dark" ? "☾" : "☀";
      themeLabel.textContent = theme === "dark" ? "AMOLED" : "Light";
    }
  }

  function applyAccent(accent) {
    root.setAttribute("data-accent", accent);
    localStorage.setItem("fairshare_accent", accent);
    swatches.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.accentPick === accent);
    });
  }

  applyTheme(savedTheme);
  applyAccent(savedAccent);

  themeToggle?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  swatches.forEach((btn) => {
    btn.addEventListener("click", () => applyAccent(btn.dataset.accentPick));
  });

  // 2. Interactive 4-Screen Phone Mockup Carousel (clickable + gentle auto-cycle)
  const screenTabs = Array.from(document.querySelectorAll("[data-screen]"));
  const screenPanes = Array.from(document.querySelectorAll("[data-pane]"));
  let currentIndex = 0;
  let userPaused = false;

  function showScreen(index) {
    currentIndex = (index + screenTabs.length) % screenTabs.length;
    const targetName = screenTabs[currentIndex]?.dataset.screen;
    screenTabs.forEach((tab, i) => {
      const isActive = i === currentIndex;
      tab.classList.toggle("active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
    });
    screenPanes.forEach((pane) => {
      pane.classList.toggle("active", pane.dataset.pane === targetName);
    });
  }

  screenTabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => {
      userPaused = true;
      showScreen(idx);
    });
  });

  setInterval(() => {
    if (!userPaused) {
      showScreen(currentIndex + 1);
    }
  }, 4500);

  // 3. Maya QR Ph Support Modal (Exact Marcoslop Signature)
  const mayaModal = document.getElementById("mayaModal");
  const navSupportBtn = document.getElementById("navSupportBtn");
  const footerSupportBtn = document.getElementById("footerSupportBtn");
  const closeMayaModal = document.getElementById("closeMayaModal");
  const copyHandleBtn = document.getElementById("copyHandleBtn");

  function openModal() {
    if (mayaModal) mayaModal.hidden = false;
  }

  function closeModal() {
    if (mayaModal) mayaModal.hidden = true;
  }

  navSupportBtn?.addEventListener("click", openModal);
  footerSupportBtn?.addEventListener("click", openModal);
  closeMayaModal?.addEventListener("click", closeModal);
  mayaModal?.addEventListener("click", (e) => {
    if (e.target === mayaModal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  copyHandleBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("@ralphh20");
      copyHandleBtn.textContent = "Copied!";
      setTimeout(() => {
        copyHandleBtn.textContent = "Copy";
      }, 1800);
    } catch {
      copyHandleBtn.textContent = "@ralphh20";
    }
  });
})();
