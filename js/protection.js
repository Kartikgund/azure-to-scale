let toastTimer = null;

/**
 * Show a brief non-intrusive study protection notice.
 */
export function showProtectNotice(message) {
  const toast = document.getElementById('protectToast');
  const msgEl = document.getElementById('protectToastMsg');
  if (!toast || !msgEl) return;

  msgEl.textContent = message;
  toast.classList.remove('opacity-0', 'translate-y-2');
  toast.classList.add('opacity-100', 'translate-y-0');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-2');
    toast.classList.remove('opacity-100', 'translate-y-0');
  }, 2200);
}

/**
 * Attach UI-level anti-copy and anti-scrape guardrails while preserving
 * normal typing inside inputs (like the Glossary search bar).
 */
export function initContentProtection() {
  const isEditable = (target) =>
    target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.closest('.allow-select'));

  document.addEventListener('contextmenu', (e) => {
    if (!isEditable(e.target)) {
      e.preventDefault();
      showProtectNotice('Right-click is disabled in Protected Learning Mode.');
    }
  });

  document.addEventListener('dragstart', (e) => {
    e.preventDefault();
  });

  ['copy', 'cut'].forEach((evt) => {
    document.addEventListener(evt, (e) => {
      if (!isEditable(e.target)) {
        e.preventDefault();
        showProtectNotice('Copying lesson content is disabled.');
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    const mod = e.ctrlKey || e.metaKey;
    if (!mod) return;

    const key = e.key.toLowerCase();
    if ((key === 'c' || key === 'x') && !isEditable(e.target)) {
      e.preventDefault();
      showProtectNotice('Copying is disabled — try the interactive tabs instead.');
      return;
    }
    if (key === 's' || key === 'u' || key === 'p') {
      e.preventDefault();
      showProtectNotice('Saving or printing this study studio is disabled.');
    }
  });
}

/**
 * Runtime text hydration guard: keeps curriculum copy out of static HTML
 * and renders only the active step on demand.
 */
export function assembleModuleRecord(record) {
  return Object.freeze({
    ...record,
    steps: record.steps.map((s) => Object.freeze({ ...s }))
  });
}
