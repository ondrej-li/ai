/* Progressive locale formatting for dates and monthly group headers.
   Falls back to static ISO strings (YYYY-MM-DD / YYYY-MM) without JS. */

(() => {
  if (typeof Intl === "undefined" || typeof Intl.DateTimeFormat !== "function") {
    return;
  }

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
})();
