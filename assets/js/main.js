/* Progressive locale date formatting & 3-state color-scheme selector.
   Dates fall back to static ISO strings (YYYY-MM-DD / YYYY-MM) without JS.
   Color scheme defaults to Auto (meta content="light dark") and cycles:
   auto -> light -> dark -> auto. */

(() => {
  /* 1. Locale-aware date & month formatting */
  if (typeof Intl !== "undefined" && typeof Intl.DateTimeFormat === "function") {
    const pageLang = document.documentElement.lang || undefined;

    const dateFmt = new Intl.DateTimeFormat(undefined, {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });

    const monthFmt = new Intl.DateTimeFormat(pageLang, {
      year: "numeric",
      month: "long",
    });

    document.querySelectorAll('time[data-format="date"]').forEach((el) => {
      const iso = el.getAttribute("datetime");
      if (!iso) return;
      const [y, m, d] = iso.split("-").map(Number);
      if (!y || !m || !d) return;
      el.textContent = dateFmt.format(new Date(y, m - 1, d));
    });

    document.querySelectorAll('[data-format="month"]').forEach((el) => {
      const ym = el.getAttribute("data-month");
      if (!ym) return;
      const [y, m] = ym.split("-").map(Number);
      if (!y || !m) return;
      el.textContent = monthFmt.format(new Date(y, m - 1, 1));
    });
  }

  /* 2. Three-state Auto -> Light -> Dark -> Auto toggle */
  const STORAGE_KEY = "color-scheme";
  const meta = document.querySelector('meta[name="color-scheme"]');
  const toggleBtn = document.querySelector("[data-theme-toggle]");

  if (!meta || !toggleBtn) return;

  const readStored = () => {
    try {
      const v = localStorage.getItem(STORAGE_KEY);
      return v === "light" || v === "dark" ? v : "auto";
    } catch {
      return "auto";
    }
  };

  const applyMode = (mode) => {
    meta.setAttribute("content", mode === "light" || mode === "dark" ? mode : "light dark");
  };

  toggleBtn.addEventListener("click", () => {
    const active = meta.getAttribute("content");
    const current = active === "light" ? "light" : active === "dark" ? "dark" : "auto";
    const next = current === "auto" ? "light" : current === "light" ? "dark" : "auto";

    if (next === "auto") {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {}
    } else {
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {}
    }
    applyMode(next);
  });

  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEY || e.key === null) {
      applyMode(readStored());
    }
  });
})();
