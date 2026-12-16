(() => {
  "use strict";
  // Optional HTTPS worker with the same response format. No client secret goes here.
  const api = "https://api.quran.com/api/v4";
  const sources = {
    en: {
      id: 817,
      slug: "tazkirul-quran-en",
      title: "Tazkirul Quran · Maulana Wahiduddin Khan",
    },
    ar: { id: 16, slug: "ar-tafsir-muyassar", title: "التفسير الميسر" },
  };
  const storageKey = "icl.commentary.language.v10",
    cache = new Map();
  function el(tag, text, cls) {
    const x = document.createElement(tag);
    if (text != null) x.textContent = text;
    if (cls) x.className = cls;
    return x;
  }
  function link(n, a, lang) {
    const x = el(
      "a",
      lang === "ar" ? "اقرأ على Quran.com ↗" : "Read on Quran.com ↗",
    );
    x.href =
      "https://quran.com/" +
      (lang === "ar" ? "ar/" : "") +
      n +
      ":" +
      a +
      "/tafsirs/" +
      sources[lang].slug;
    x.target = "_blank";
    x.rel = "noopener noreferrer";
    return x;
  }
  function paragraphs(raw) {
    // Never attach markup returned by the provider to the live document.
    const template = el("template");
    template.innerHTML = raw;
    template.content
      .querySelectorAll("script,style,iframe,object")
      .forEach((x) => x.remove());
    template.content.querySelectorAll("br").forEach((x) => x.replaceWith("\n"));
    template.content
      .querySelectorAll("p,li,h1,h2,h3,h4,h5,div")
      .forEach((x) => x.append("\n"));
    return template.content.textContent
      .split(/\n+/)
      .map((x) => x.trim())
      .filter(Boolean);
  }
  async function read(n, a, lang) {
    const s = sources[lang],
      key = n + ":" + a;
    if (cache.has(lang + key)) return cache.get(lang + key);
    const ctrl = new AbortController(),
      timer = setTimeout(() => ctrl.abort(), 12000);
    try {
      const response = await fetch(
        api + "/tafsirs/" + s.id + "/by_ayah/" + key,
        { signal: ctrl.signal, credentials: "omit" },
      );
      if (!response.ok) throw Error();
      const row = (await response.json()).tafsir;
      if (
        +row?.resource_id !== s.id ||
        row.slug !== s.slug ||
        typeof row.text !== "string" ||
        !Object.hasOwn(row.verses || {}, key)
      )
        throw Error();
      const nums = Object.keys(row.verses)
        .map((k) => {
          const [chapter, verse] = k.split(":").map(Number);
          if (
            chapter !== n ||
            !Number.isInteger(verse) ||
            verse < 1 ||
            verse > 286 ||
            k !== n + ":" + verse
          )
            throw Error();
          return verse;
        })
        .sort((x, y) => x - y);
      if (nums.some((x, i) => x !== nums[0] + i)) throw Error();
      const lines = paragraphs(row.text);
      if (!lines.length) throw Error();
      const item = { from: nums[0], to: nums.at(-1), lines };
      nums.forEach((v) => cache.set(lang + n + ":" + v, item));
      while (cache.size > 120) cache.delete(cache.keys().next().value);
      return item;
    } finally {
      clearTimeout(timer);
    }
  }
  function button(label, handler) {
    const b = el("button", label);
    b.type = "button";
    b.onclick = handler;
    return b;
  }
  window.iclTafsir = (host, n, verse, verses) => {
    const root = el("div", null, "iclT10"),
      multi = verse === 0;
    let a = verse || 1,
      version = 0,
      lang = document.documentElement.lang === "ar" ? "ar" : "en";
    try {
      const last = localStorage.getItem(storageKey);
      if (last === "en" || last === "ar") lang = last;
    } catch {}
    host.replaceChildren(root);
    const choose = el("div", null, "langT10"),
      nav = el("div", null, "navT10"),
      body = el("div", null, "bodyT10");
    choose.dir = "ltr";
    choose.setAttribute("role", "group");
    choose.setAttribute("aria-label", "Tafsir language · لغة التفسير");
    for (const [code, title] of [
      ["en", "English"],
      ["ar", "العربية"],
    ]) {
      const b = button(title, () => {
        if (code === lang) return;
        lang = code;
        try {
          localStorage.setItem(storageKey, lang);
        } catch {}
        show();
      });
      b.lang = code;
      choose.append(b);
    }
    body.setAttribute("aria-live", "polite");
    root.append(choose, nav, body);
    const pick = el("select");
    if (multi) {
      pick.onchange = () => {
        a = Number(pick.value);
        show();
      };
      nav.append(pick);
    }
    const t = (en, ar) => (lang === "ar" ? ar : en);
    async function show() {
      const ticket = ++version;
      root.lang = lang;
      root.dir = t("ltr", "rtl");
      for (const b of choose.children)
        b.setAttribute("aria-pressed", String(lang === b.lang));
      if (multi) {
        pick.setAttribute("aria-label", t("Choose ayah", "اختر الآية"));
        pick.replaceChildren(
          ...verses.map(
            (_, i) => new Option(t("Ayah ", "الآية ") + (i + 1), String(i + 1)),
          ),
        );
        pick.value = String(a);
      }
      const credit = el("div", null, "creditT10");
      credit.append(el("strong", sources[lang].title), link(n, a, lang));
      body.replaceChildren(credit);
      if (verses?.[a - 1]?.text) {
        const q = el("p", verses[a - 1].text, "quoteT10");
        q.dir = "rtl";
        q.lang = "ar";
        body.append(q);
      }
      const content = el("div", t("Loading tafsir…", "جارٍ تحميل التفسير…"));
      body.append(content);
      host.scrollTop = 0;
      try {
        const { from, to, lines } = await read(n, a, lang);
        if (ticket !== version || !root.isConnected) return;
        if (multi && to > verses.length) throw Error();
        const heading = el("div", null, "titleT10");
        heading.append(
          t(
            from === to ? "Ayah " : "Passage ",
            from === to ? "الآية " : "الآيات ",
          ),
        );
        const ref = el("bdi", n + ":" + from + (to === from ? "" : "–" + to));
        ref.dir = "ltr";
        heading.append(ref);
        content.replaceChildren(heading);
        const text = el("div", null, "entryT10");
        text.translate = false;
        const count = lines.join(" ").split(/\s+/).length;
        for (const line of lines) text.append(el("p", line));
        content.append(text);
        if (count > (lang === "ar" ? 170 : 200)) {
          // Only control visibility. No paraphrasing or truncation of the underlying commentary.
          const full = text.cloneNode(true);
          full.hidden = true;
          const preview = el("div", null, "entryT10");
          let words = 0;
          for (const line of lines) {
            const parts =
              typeof Intl.Segmenter === "function"
                ? [
                    ...new Intl.Segmenter(lang, {
                      granularity: "sentence",
                    }).segment(line),
                  ].map((x) => x.segment)
                : [line];
            let p = "";
            for (const sentence of parts) {
              p += sentence;
              words += sentence.trim().split(/\s+/).length;
              if (words >= 115) break;
            }
            preview.append(el("p", p));
            if (words >= 115) break;
          }
          if (words < count) {
            preview.translate = false;
            text.replaceWith(preview, full);
            const more = button(
              t("Read full tafsir", "عرض التفسير كاملًا"),
              () => {
                full.hidden = !full.hidden;
                preview.hidden = !full.hidden;
                more.setAttribute("aria-expanded", String(!full.hidden));
                more.textContent = full.hidden
                  ? t("Read full tafsir", "عرض التفسير كاملًا")
                  : t("Show less", "عرض أقل");
              },
            );
            more.setAttribute("aria-expanded", "false");
            content.append(more);
          }
        }
        if (multi) {
          const actions = el("div", null, "stepT10");
          for (const [v, title] of [
            [from - 1, t("Previous passage", "المقطع السابق")],
            [to + 1, t("Next passage", "المقطع التالي")],
          ]) {
            const b = button(title, () => {
              a = v;
              show();
              root.scrollIntoView({ block: "start" });
            });
            b.disabled = v < 1 || v > verses.length;
            actions.append(b);
          }
          content.append(actions);
        }
      } catch {
        if (ticket !== version || !root.isConnected) return;
        content.replaceChildren(
          el(
            "p",
            t(
              "This explanation could not be verified. Open the source above or try again.",
              "تعذّر التحقق من التفسير. افتح المصدر أعلاه أو أعد المحاولة.",
            ),
          ),
          button(t("Retry", "أعد المحاولة"), show),
        );
      }
    }
    show();
  };
})();
