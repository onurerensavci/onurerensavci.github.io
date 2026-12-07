/* P10: cursor buddy turns into the project's emoji over a side-project card */
(() => {
  const map = { chiaro: "💡", telepaith: "🤖", picos: "🎮" };
  const em = document.querySelector("#face b");
  let over = null, focused = null;
  const sync = () => {
    const card = over || focused;
    const g = card ? map[(card.getAttribute("href") || "").split("/").pop().toLowerCase()] || null : null;
    if (g === (window.__sideGlyph || null)) return;
    window.__sideGlyph = g;
    if (em) { em.classList.remove("p10-pop"); void em.offsetWidth; em.classList.add("p10-pop"); }
  };
  document.querySelectorAll(".side-card").forEach(card => {
    card.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") { over = card; sync(); } });
    card.addEventListener("pointerleave", e => { if (over === card) { over = null; sync(); } });
    card.addEventListener("focus", () => { focused = card; sync(); });
    card.addEventListener("blur", () => { if (focused === card) { focused = null; sync(); } });
  });
})();
