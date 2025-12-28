/* eslint-disable no-alert */
(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  // Year
  const yearEl = $("[data-year]");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Mobile nav
  const nav = $("#site-nav");
  const menuBtn = $("[data-menu-button]");
  const closeNav = () => {
    if (!nav || !menuBtn) return;
    nav.dataset.open = "false";
    menuBtn.setAttribute("aria-expanded", "false");
  };
  const toggleNav = () => {
    if (!nav || !menuBtn) return;
    const isOpen = nav.dataset.open === "true";
    nav.dataset.open = isOpen ? "false" : "true";
    menuBtn.setAttribute("aria-expanded", isOpen ? "false" : "true");
  };

  if (menuBtn) {
    menuBtn.addEventListener("click", toggleNav);
  }

  if (nav) {
    nav.addEventListener("click", (e) => {
      const a = e.target.closest("a");
      if (!a) return;
      closeNav();
    });
  }

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeNav();
  });

  // Theme toggle (respects system, can override)
  const THEME_KEY = "haven.theme";
  const themeToggle = $("[data-theme-toggle]");

  const applyTheme = (theme) => {
    if (!theme) {
      document.documentElement.removeAttribute("data-theme");
      return;
    }
    document.documentElement.setAttribute("data-theme", theme);
  };

  const storedTheme = localStorage.getItem(THEME_KEY);
  if (storedTheme === "light" || storedTheme === "dark") applyTheme(storedTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      localStorage.setItem(THEME_KEY, next);
    });
  }

  // Modals
  const getModal = (name) => $(`dialog[data-modal="${CSS.escape(name)}"]`);

  $$("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.getAttribute("data-open-modal");
      const modal = name ? getModal(name) : null;
      if (!modal) return;
      if (typeof modal.showModal === "function") modal.showModal();
      else modal.setAttribute("open", "");
    });
  });

  // Join form (demo behavior)
  const joinForm = $("[data-join-form]");
  const joinStatus = $("[data-join-status]");
  if (joinForm) {
    joinForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(joinForm);
      const email = String(fd.get("email") || "").trim();
      if (!email) return;
      if (joinStatus) {
        joinStatus.textContent =
          "Thanks — your invite link would be emailed here in a real app. (This demo doesn’t send email.)";
      }
      joinForm.reset();
    });
  }

  // Journal (local only)
  const JOURNAL_KEY = "haven.journal.v1";
  const journalEl = $("[data-journal]");
  const journalSave = $("[data-journal-save]");
  const journalClear = $("[data-journal-clear]");
  const journalStatus = $("[data-journal-status]");

  const setJournalStatus = (msg) => {
    if (!journalStatus) return;
    journalStatus.textContent = msg;
    if (msg) {
      window.setTimeout(() => {
        if (journalStatus.textContent === msg) journalStatus.textContent = "";
      }, 2500);
    }
  };

  if (journalEl) {
    const initial = localStorage.getItem(JOURNAL_KEY);
    if (typeof initial === "string") journalEl.value = initial;
  }

  if (journalSave && journalEl) {
    journalSave.addEventListener("click", () => {
      localStorage.setItem(JOURNAL_KEY, journalEl.value);
      setJournalStatus("Saved locally on this device.");
    });
  }

  if (journalClear && journalEl) {
    journalClear.addEventListener("click", () => {
      journalEl.value = "";
      localStorage.removeItem(JOURNAL_KEY);
      setJournalStatus("Cleared.");
    });
  }

  // Box breathing timer
  const stageEl = $("[data-breath-stage]");
  const timeEl = $("[data-breath-time]");
  const startBtn = $("[data-breath-start]");
  const stopBtn = $("[data-breath-stop]");

  const stages = [
    { label: "Inhale", seconds: 4 },
    { label: "Hold", seconds: 4 },
    { label: "Exhale", seconds: 4 },
    { label: "Hold", seconds: 4 },
  ];
  const rounds = 4;

  let intervalId = null;
  let startedAt = 0;
  let stageIdx = 0;
  let stageRemaining = stages[0].seconds;
  let stageCount = 0;

  const formatTime = (ms) => {
    const totalSec = Math.max(0, Math.floor(ms / 1000));
    const m = String(Math.floor(totalSec / 60)).padStart(2, "0");
    const s = String(totalSec % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  const setBreathUI = () => {
    if (stageEl) stageEl.textContent = `${stages[stageIdx].label} (${stageRemaining}s)`;
    if (timeEl) timeEl.textContent = formatTime(Date.now() - startedAt);
  };

  const stopBreathing = () => {
    if (intervalId) window.clearInterval(intervalId);
    intervalId = null;
    stageIdx = 0;
    stageRemaining = stages[0].seconds;
    stageCount = 0;
    startedAt = 0;
    if (stageEl) stageEl.textContent = "Ready";
    if (timeEl) timeEl.textContent = "00:00";
  };

  const tick = () => {
    stageRemaining -= 1;
    if (stageRemaining <= 0) {
      stageIdx = (stageIdx + 1) % stages.length;
      stageRemaining = stages[stageIdx].seconds;
      stageCount += 1;
      if (stageCount >= stages.length * rounds) {
        if (stageEl) stageEl.textContent = "Done";
        if (intervalId) window.clearInterval(intervalId);
        intervalId = null;
        return;
      }
    }
    setBreathUI();
  };

  const startBreathing = () => {
    if (intervalId) return;
    startedAt = Date.now();
    stageIdx = 0;
    stageRemaining = stages[0].seconds;
    stageCount = 0;
    setBreathUI();
    intervalId = window.setInterval(tick, 1000);
  };

  if (startBtn) startBtn.addEventListener("click", startBreathing);
  if (stopBtn) stopBtn.addEventListener("click", stopBreathing);

  // Stop timers when dialog closes
  const breathModal = getModal("breathing");
  if (breathModal) {
    breathModal.addEventListener("close", () => stopBreathing());
  }
})();
