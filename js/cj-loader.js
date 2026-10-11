(() => {
  "use strict";
  if (window.__nocturneCJLoading) return;
  window.__nocturneCJLoading = true;
  const account = document.createElement("script");
  account.src = "https://cjajlk.github.io/cjajlkGames-V2-test/core/cjAccount.js";
  // Initialize the same universal account before starting the shared engine.
  account.dataset.universal = "true";
  account.async = true;
  function loadEngine() {
    const engine = document.createElement("script");
    engine.src = "https://cjajlk.github.io/cjajlkGames-V2-test/core/cjEngine.js";
    engine.async = true;
    document.head.appendChild(engine);
  }
  account.onload = async () => {
    const ready = await window.CJajlkAccount?.ready;
    if (ready && !ready.ok) return;
    window.dispatchEvent(new Event("nocturne:cj-account-ready"));
    loadEngine();
  };
  account.onerror = loadEngine;
  document.head.appendChild(account);
})();
