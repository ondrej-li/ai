/* Progressive locale date formatting & two-state color-scheme toggle.
   Dates fall back to static ISO strings (YYYY-MM-DD / YYYY-MM) without JS.
   Color scheme defaults to system preference (meta content="light dark"). */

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

  /* 2. Two-state light/dark toggle synced with <meta name="color-scheme"> */
  const STORAGE_KEY = "color-scheme";
  const meta = document.querySelector('meta[name="color-scheme"]');
  const toggleBtn = document.querySelector("[data-theme-toggle]");
  const darkMql = window.matchMedia("(prefers-color-scheme: dark)");

  if (!meta || !toggleBtn) return;

  const readStored = () => {
    try {
      const v = localStorage.getItem(STORAGE_KEY);
      return v === "light" || v === "dark" ? v : null;
    } catch {
      return null;
    }
  };

  const applyMeta = (scheme) => {
    meta.setAttribute("content", scheme === "light" || scheme === "dark" ? scheme : "light dark");
  };

  toggleBtn.addEventListener("click", () => {
    const osScheme = darkMql.matches ? "dark" : "light";
    const activeMeta = meta.getAttribute("content");
    const current = activeMeta === "light" || activeMeta === "dark" ? activeMeta : osScheme;
    const target = current === "dark" ? "light" : "dark";

    if (target === osScheme) {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {}
      applyMeta(null);
    } else {
      try {
        localStorage.setItem(STORAGE_KEY, target);
      } catch {}
      applyMeta(target);
    }
  });

  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEY || e.key === null) {
      applyMeta(readStored());
    }
  });
})();
