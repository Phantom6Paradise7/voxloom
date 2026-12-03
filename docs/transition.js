// Lightweight continuous cross-page transition (respects prefers-reduced-motion)
// and copy buttons for static code cards on inner reference pages.
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

function revealMain() {
  const main = document.querySelector("main");
  if (!main) return;
  main.classList.remove("is-leaving");
  main.classList.add("is-ready");
}

window.addEventListener("pageshow", revealMain);
revealMain();

document.addEventListener("click", (event) => {
  const copyBtn = event.target.closest("[data-copy-target]");
  if (copyBtn) {
    const id = copyBtn.getAttribute("data-copy-target");
    const target = id ? document.getElementById(id) : null;
    if (target) {
      navigator.clipboard?.writeText(target.textContent || "").catch(() => {});
      const prev = copyBtn.textContent;
      copyBtn.textContent = "Copied";
      setTimeout(() => { copyBtn.textContent = prev; }, 1400);
    }
    return;
  }

  if (reduced.matches) return;
  if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target.closest("a[href]");
  if (!link) return;
  if (link.target && link.target !== "_self") return;
  const href = link.getAttribute("href") || "";
  if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;

  let dest;
  try { dest = new URL(link.href, window.location.href); } catch { return; }
  if (dest.origin !== window.location.origin) return;
  if (dest.pathname === window.location.pathname && dest.search === window.location.search) return;

  event.preventDefault();
  const main = document.querySelector("main");
  if (main) main.classList.add("is-leaving");
  setTimeout(() => { window.location.href = dest.href; }, 140);
});
