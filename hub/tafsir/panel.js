(() => {
  "use strict";
  // Optional HTTPS worker with the same response format. No client secret goes here.
  const api = "https://api.quran.com/api/v4";
  const links11 = {
    1: "1-al-faatiha",
    2: "2-al-baqara",
    3: "3-aal-i-imraan",
    4: "4-an-nisaa",
    5: "5-al-maaida",
    6: "6-al-anaam",
    7: "7-al-araaf",
    8: "8-al-anfaal",
    9: "9-at-tawba",
    10: "10-yunus",
    11: "11-hud",
    12: "12-yusuf",
    13: "13-ar-rad",
    14: "14-ibrahim",
    15: "15-al-hijr",
    16: "16-an-nahl",
    17: "17-al-israa",
    18: "18-al-kahf",
    19: "19-maryam",
    20: "20-taa-haa",
    21: "21-al-anbiyaa",
    22: "22-al-hajj",
    23: "23-al-muminoon",
    24: "24-an-noor",
    25: "25-al-furqaan",
    26: "26-ash-shuaraa",
    27: "27-an-naml",
    28: "28-al-qasas",
    29: "29-al-ankaboot",
    30: "30-ar-room",
    31: "31-luqman",
    32: "32-as-sajda",
    33: "33-al-ahzaab",
    34: "34-saba",
    35: "35-faatir",
    36: "36-yaseen",
    37: "37-as-saaffaat",
    38: "38-saad",
    39: "39-az-zumar",
    40: "40-ghafir",
    41: "41-fussilat",
    42: "42-ash-shura",
    43: "43-az-zukhruf",
    44: "44-ad-dukhaan",
    45: "45-al-jaathiya",
    46: "46-al-ahqaf",
    47: "47-muhammad",
    48: "48-al-fath",
    49: "49-al-hujuraat",
    50: "50-qaaf",
    51: "51-adh-dhaariyat",
    52: "52-at-tur",
    53: "53-an-najm",
    54: "54-al-qamar",
    55: "55-ar-rahmaan",
    56: "56-al-waaqia",
    57: "57-al-hadid",
    58: "58-al-mujaadila",
    59: "59-al-hashr",
    60: "60-al-mumtahana",
    61: "61-as-saff",
    62: "62-al-jumua",
    63: "63-al-munaafiqoon",
    64: "64-at-taghaabun",
    65: "65-at-talaaq",
    66: "66-at-tahrim",
    67: "67-al-mulk",
    68: "68-al-qalam",
    69: "69-al-haaqqa",
    70: "70-al-maaarij",
    71: "71-nooh",
    72: "72-al-jinn",
    73: "73-al-muzzammil",
    74: "74-al-muddaththir",
    75: "75-al-qiyaama",
    76: "76-al-insaan",
    77: "77-al-mursalaat",
    78: "78-an-naba",
    79: "79-an-naaziaat",
    80: "80-abasa",
    81: "81-at-takwir",
    82: "82-al-infitaar",
    83: "83-al-mutaffifin",
    84: "84-al-inshiqaaq",
    85: "85-al-burooj",
    86: "86-at-taariq",
    87: "87-al-alaa",
    88: "88-al-ghaashiya",
    89: "89-al-fajr",
    90: "90-al-balad",
    91: "91-ash-shams",
    92: "92-al-lail",
    93: "93-ad-dhuhaa",
    94: "94-ash-sharh",
    95: "95-at-tin",
    96: "96-al-alaq",
    97: "97-al-qadr",
    98: "98-al-bayyina",
    99: "99-az-zalzala",
    100: "100-al-aadiyaat",
    101: "101-al-qaaria",
    102: "102-at-takaathur",
    103: "103-al-asr",
    104: "104-al-humaza",
    105: "105-al-fil",
    106: "106-quraish",
    107: "107-al-maaun",
    108: "108-al-kawthar",
    109: "109-al-kaafiroon",
    110: "110-an-nasr",
    111: "111-al-masad",
    112: "112-al-ikhlaas",
    113: "113-al-falaq",
    114: "114-an-naas",
  };
  const sources = {
    sad: {
      id: 91,
      slug: "ar-tafseer-al-saddi",
      title: "تيسير الكريم الرحمن · الشيخ عبد الرحمن السعدي",
    },
    kathir: {
      id: 169,
      slug: "en-tafisr-ibn-kathir",
      title: "Tafsir Ibn Kathir · Abridged English edition",
    },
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
  function link(n, a, lang, edition) {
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
      sources[edition].slug;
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
  function external(name, url) {
    const a = el("a", name + " ↗");
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    return a;
  }
  async function meaning(box, n, a) {
    const source = external(
      "QuranEnc · Rowwad Translation Center",
      "https://quranenc.com/en/browse/english_rwwad/" + n + "#" + a,
    );
    box.lang = "en";
    box.dir = "ltr";
    box.translate = false;
    const title = el("strong", "English meaning · " + n + ":" + a);
    box.append(title);
    try {
      const r = await fetch(
        "https://quranenc.com/api/v1/translation/aya/english_rwwad/" +
          n +
          "/" +
          a,
        { signal: AbortSignal.timeout(12000), credentials: "omit" },
      );
      if (!r.ok) throw Error();
      const v = (await r.json()).result;
      if (+v.sura !== n || +v.aya !== a || !v.translation?.trim())
        throw Error();
      box.append(el("p", v.translation));
      if (v.footnotes?.trim()) {
        const more = el("details");
        more.append(el("summary", "Words & notes"), el("p", v.footnotes));
        box.append(more);
      }
    } catch {
      box.append(
        el(
          "p",
          "Translation unavailable here. Read the original at the link below.",
        ),
      );
    }
    box.append(source);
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
    let deep = false;
    const tabs = el("div", null, "tabs11");
    const preferences=el("details",null,"prefs41")
    const label41=el("summary")
    preferences.append(label41,choose,tabs)
    root.append(nav,preferences,body);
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
      label41.textContent=(lang==='ar'?'العربية':'English')+' · '+(deep?t('Detailed','مفصّل'):t('Brief','ميسّر'))
      preferences.open=false;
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
      const edition = deep ? t("kathir", "sad") : lang;
      tabs.replaceChildren();
      for (const [v, title] of [
        [false, t("Brief tafsir", "التفسير الميسّر")],
        [true, t("Detailed tafsir", "التفسير المفصّل")],
      ]) {
        const select = button(title, () => {
          if (deep !== v) {
            deep = v;
            show();
          }
        });
        select.setAttribute("aria-pressed", String(deep === v));
        tabs.append(select);
      }
      const credit = el("div", null, "creditT10");
      credit.append(
        el("strong", sources[edition].title),
        link(n, a, lang, edition),
      );
      body.replaceChildren();
      if (!host.closest(".study25") && verses?.[a - 1]?.text) {
        const q = el("p", verses[a - 1].text, "quoteT10");
        q.dir = "rtl";
        q.lang = "ar";
        body.append(q);
      }
      if (!deep && lang === "en") {
        const box = el("div", null, "short11");
        const translation=el("details",null,"extra40")
        translation.append(el("summary","English meaning"),box)
        translation.ontoggle=()=>{if(translation.open&&!box.childNodes.length)meaning(box,n,a)}
        body.append(translation);
      }
      if (deep) {
        const book = el("div", null, "book11");
        book.append(
          el(
            "strong",
            t("Tafsir as-Sa‘di · English", "تفسير السعدي بالإنجليزية"),
          ),
          el(
            "small",
            t(
              "Translation by Nasiruddin al-Khattab · IIPH. Some verses may only be available in the printed volumes.",
              "ترجمة ناصر الدين الخطاب · قد لا تتوفر بعض الآيات في النسخة الرقمية.",
            ),
          ),
        );
        book.append(
          external(
            t("English · " + n + ":" + a, "الإنجليزية · " + n + ":" + a),
            "https://tafseer.in/tafsir/as-saadi/" + links11[n] + "/" + a + "/",
          ),
          external(
            t("Kalamullah collection", "مكتبة كلام الله"),
            "https://www.kalamullah.com/tafseer-as-sadi.html",
          ),
        );
        if (lang === "en")
          book.append(
            button("اقرأ تفسير السعدي بالعربية", () =>
              choose.children[1].click(),
            ),
          );
        const books=el("details",null,"extra40")
        books.append(el("summary",t("More books","كتب أخرى")),book)
        body.append(books);
      }

      const content = el("div", t("Loading tafsir…", "جارٍ تحميل التفسير…"));
      const sources41=el('details',null,'extra40')
      sources41.append(el('summary',t('Sources','المصادر')),credit)
      const extras=Array.from(body.querySelectorAll(':scope > .extra40'))
      body.append(content,...extras,sources41);
      host.scrollTop = 0;
      const modal = host.closest("dialog");
      if (modal && !modal.matches(".study25")) modal.scrollTop = 0;
      try {
        const { from, to, lines } = await read(n, a, edition);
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
        for(const line of lines){
          if(typeof Intl.Segmenter!=='function'||line.length<340){text.append(el('p',line));continue}
          let paragraph=''
          for(const part of new Intl.Segmenter(lang,{granularity:'sentence'}).segment(line)){
            paragraph+=part.segment
            if(paragraph.length>=265){text.append(el('p',paragraph));paragraph=''}
          }
          if(paragraph)text.append(el('p',paragraph))
        }
        content.append(text);
        if (!deep && count > (lang === "ar" ? 140 : 155)) {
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
              if (words >= 65) break;
            }
            preview.append(el("p", p));
            if (words >= 65) break;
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
              "Unable to verify this tafsir. Try again or open Sources below.",
              "تعذّر التحقق من التفسير. افتح المصادر أدناه أو أعد المحاولة.",
            ),
          ),
          button(t("Retry", "أعد المحاولة"), show),
        );
      }
    }
    show();
  };
})();
