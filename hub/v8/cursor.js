(() => {
  const fine = matchMedia(
    "(any-hover: hover) and (any-pointer: fine) and (forced-colors: none)",
  );
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const selector =
    "button:enabled,a[href],summary,select:enabled,input:is([type=range],[type=checkbox],[type=radio],[type=button],[type=submit]):enabled,label:has(input:is([type=checkbox],[type=radio],[type=range]):enabled),.monthPanel tbody tr,[role=button]:not([aria-disabled=true])";
  const ring = document.createElement("span");
  ring.className = "iclHalo";
  ring.setAttribute("aria-hidden", "true");
  let active = null,
    x = 0,
    y = 0,
    frame = 0;
  const clear = () => {
    active?.classList.remove("iclOver");
    active = null;
    ring.remove();
    cancelAnimationFrame(frame);
    frame = 0;
  };
  function eligible() {
    return (
      fine.matches && !reduced.matches && !document.querySelector(".root.still")
    );
  }
  function target(el) {
    if (!el?.closest || el.closest(":disabled,[aria-disabled=true],[inert]"))
      return null;
    return el.closest(selector);
  }
  function show(el) {
    const next = target(el);
    if (!next || !eligible()) {
      if (active) clear();
      return;
    }
    if (active !== next) {
      clear();
      active = next;
      const host = next.closest("dialog[open]") || document.body;
      host.append(ring);
      next.classList.add("iclOver");
      ring.animate([{ transform: "scale(.65)" }, { transform: "scale(1)" }], {
        duration: 195,
        easing: "cubic-bezier(.2,.75,.22,1)",
      });
    }
    ring.style.translate = x + "px " + y + "px";
  }
  function track(e) {
    if (e.pointerType !== "mouse") {
      clear();
      return;
    }
    x = e.clientX;
    y = e.clientY;
    show(e.target);
  }
  function sync() {
    if (!active || frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      if (active) show(document.elementFromPoint(x, y));
    });
  }
  if (!ring.animate || !CSS.supports("translate", "1px 1px")) return;
  for (const name of ["pointerover", "pointermove"])
    document.addEventListener(name, track, { passive: true, capture: true });
  document.addEventListener(
    "pointerout",
    (e) => {
      if (!e.relatedTarget || target(e.relatedTarget) !== active) clear();
    },
    true,
  );
  document.addEventListener(
    "pointerdown",
    (e) => {
      if (e.pointerType !== "mouse") {
        clear();
        return;
      }
      if (e.button !== 0 || !target(e.target) || !eligible()) return;
      const wave = document.createElement("span");
      wave.className = "iclWave";
      wave.setAttribute("aria-hidden", "true");
      wave.style.translate = e.clientX + "px " + e.clientY + "px";
      const host = e.target.closest("dialog[open]") || document.body;
      host.append(wave);
      const anim = wave.animate(
        [
          { transform: "scale(.6)", opacity: 0.8 },
          { transform: "scale(1.85)", opacity: 0 },
        ],
        { duration: 370, easing: "cubic-bezier(.19,.65,.36,1)" },
      );
      anim.onfinish = anim.oncancel = () => wave.remove();
    },
    true,
  );
  document.addEventListener("scroll", sync, { capture: true, passive: true });
  document.addEventListener("click", sync, true);
  document.addEventListener("pointercancel", clear, true);
  window.addEventListener("blur", clear);
  window.addEventListener("resize", clear);
  document.addEventListener("visibilitychange", clear);
  for (const mq of [fine, reduced]) mq.addEventListener("change", clear);
  new MutationObserver(() => {
    if (active && (!active.isConnected || !eligible() || !target(active)))
      clear();
  }).observe(document.body, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ["class", "disabled", "open"],
  });
})();
