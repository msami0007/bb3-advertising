/* Motion (motion.dev) layer: ports of React Bits SplitText/BlurText, CountUp, Magnet, scroll reveal, plus parallax and a progress bar. */
(() => {
  const M = window.Motion; if (!M) return;
  const { animate, inView, scroll, stagger } = M;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ease = [0.22, 1, 0.36, 1];

  // progress bar (React Bits-style scroll indicator)
  const bar = document.createElement("div"); bar.className = "fx-progress"; document.body.append(bar);
  scroll(animate(bar, { scaleX: [0, 1] }, { ease: "linear" }));
  if (calm) return;

  // BlurText / SplitText: hero headline, word by word
  const h1 = document.querySelector(".hero h1, .bhero h1");
  if (h1 && !h1.dataset.words) {
    h1.dataset.words = "1";
    const words = h1.textContent.trim().split(/\s+/);
    h1.setAttribute("aria-label", h1.textContent.trim());
    h1.innerHTML = words.map((w, k) => `<span class="fx-w" aria-hidden="true"><span style="--i:${k}">${w}</span></span>`).join(" ");
  }


  // FAQ rails: one open at a time, the rest collapse to numbered rails (desktop only)
  document.querySelectorAll(".faq").forEach(deck => {
    const items = [...deck.querySelectorAll(".faq__item")]; if (!items.length) return;
    deck.classList.add("faq--rails");
    items.forEach((it, i) => { it.tabIndex = 0; it.dataset.n = String(i + 1).padStart(2, "0"); it.dataset.open = i === 0 ? "true" : "false"; });
    const open = it => items.forEach(x => { x.dataset.open = x === it ? "true" : "false"; });
    items.forEach(it => { it.addEventListener("click", () => open(it)); it.addEventListener("focus", () => open(it)); it.addEventListener("pointerenter", () => { if (matchMedia("(hover:hover)").matches) open(it); }); });
  });

  // image reveal and gentle parallax on photographs
  document.querySelectorAll(".panel .frame__img, .frame--photo .frame__img").forEach(img => {
    const box = img.closest(".panel, .frame");
    scroll(animate(img, { y: ["-4%", "4%"] }, { ease: "linear" }), { target: box, offset: ["start end", "end start"] });
  });

  // CountUp on result figures (React Bits CountUp)
  document.querySelectorAll(".t-stat").forEach(el => {
    const m = el.textContent.match(/^([^\d]*)([\d,.]+)(.*)$/); if (!m) return;
    const end = parseFloat(m[2].replace(/,/g, "")); if (!isFinite(end)) return;
    const dec = (m[2].split(".")[1] || "").length, comma = m[2].includes(",");
    const fmt = v => (comma ? v.toLocaleString("en-US", { maximumFractionDigits: dec, minimumFractionDigits: dec }) : v.toFixed(dec));
    el.setAttribute("aria-label", el.textContent);
    inView(el, () => { animate(0, end, { duration: 1.6, ease, onUpdate: v => { el.textContent = m[1] + fmt(v) + m[3]; } }); }, { amount: 0.6 });
  });

  // Magnet buttons (React Bits Magnet)
  if (matchMedia("(hover:hover)").matches) document.querySelectorAll(".btn--primary").forEach(b => {
    b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); animate(b, { x: (e.clientX - r.left - r.width / 2) * 0.18, y: (e.clientY - r.top - r.height / 2) * 0.28 }, { type: "spring", stiffness: 260, damping: 18 }); });
    b.addEventListener("pointerleave", () => animate(b, { x: 0, y: 0 }, { type: "spring", stiffness: 260, damping: 18 }));
  });

  // Spotlight on rows (React Bits SpotlightCard)
  document.querySelectorAll(".rows > *").forEach(r => r.addEventListener("pointermove", e => { const b = r.getBoundingClientRect(); r.style.setProperty("--sx", e.clientX - b.left + "px"); r.style.setProperty("--sy", e.clientY - b.top + "px"); }));
})();
