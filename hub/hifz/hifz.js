(() => {
  const rules = window.hifzRules,
    voices = [
      ["Alafasy_128kbps", "Mishary Alafasy", "مشاري العفاسي"],
      ["Husary_128kbps", "Al-Husary", "الحصري"],
      ["Minshawy_Murattal_128kbps", "Al-Minshawi", "المنشاوي"],
      ["Abdul_Basit_Murattal_192kbps", "Abdul Basit", "عبد الباسط"],
      ["MaherAlMuaiqly128kbps", "Maher Al-Muaiqly", "ماهر المعيقلي"],
      ["Abdurrahmaan_As-Sudais_192kbps", "Al-Sudais", "السديس"],
      ["Saood_ash-Shuraym_128kbps", "Al-Shuraim", "الشريم"],
    ];
  const cache = new Map();
  function get(url) {
    if (!cache.has(url))
      cache.set(
        url,
        fetch(url, { signal: AbortSignal.timeout(25000) })
          .then((r) => {
            if (!r.ok) throw Error();
            return r.json();
          })
          .catch((e) => {
            cache.delete(url);
            throw e;
          }),
      );
    return cache.get(url);
  }
  const esc = (x) =>
    String(x).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const day = (offset = 0) => {
    const d = new Date();
    return new Date(
      Date.UTC(d.getFullYear(), d.getMonth(), d.getDate() + offset),
    )
      .toISOString()
      .slice(0, 10);
  };
  const key = "icl.hifz.9";
  function tokens(text) {
    let words = [[]],
      stack = [""],
      i = 0;
    while (i < text.length) {
      const c = text[i++];
      if (c === "[") {
        const m = /^([a-z])(?::\d+)?\[/.exec(text.slice(i));
        if (m && rules[m[1]]) {
          stack.push(m[1]);
          i += m[0].length;
        } else stack.push("");
      } else if (c === "]") stack.pop();
      else if (/\s/.test(c)) {
        if (words.at(-1).length) words.push([]);
      } else {
        const code = stack.at(-1),
          w = words.at(-1);
        if (w.length && w.at(-1)[0] === code) w.at(-1)[1] += c;
        else w.push([code, c]);
      }
    }
    return words.filter((w) => w.length);
  }
  window.mountHifz = (root, ar, jump) => {
    let dead = false,
      stream,
      rec,
      clip,
      timeout,
      audio = new Audio(),
      endTime = 0,
      active = false,
      seq = 0,
      repeat = 0,
      loop = 0,
      interval;
    const t = (a, b) => (ar ? b : a),
      $ = (s) => root.querySelector(s),
      all = (s) => [...root.querySelectorAll(s)];
    const btn = (id, en, arab, cl = "") =>
      '<button type="button" data-act="' +
      id +
      '" class="' +
      cl +
      '">' +
      t(en, arab) +
      "</button>";
    const status = (msg) => {
      if ($(".msg9")) $(".msg9").textContent = msg;
    };
    let state = {
      history: {},
      days: {},
      plan: [],
      deadline: "",
      goal: 5,
      pos: 1,
      queue: [1, 2, 3, 4, 5, 6, 7],
      view: "one",
      mask: "off",
      voice: 0,
      speed: 1,
      times: 1,
      loops: 1,
      gap: 0,
      taj: true,
      motivate: true,
      minutes: 15,
    };
    try {
      Object.assign(state, JSON.parse(localStorage.getItem(key) || "{}"));
    } catch {}
    const save = () => {
      try {
        localStorage.setItem(key, JSON.stringify(state));
      } catch {
        status(
          t(
            "Storage unavailable. Keep this tab open.",
            "التخزين غير متاح. أبقِ الصفحة مفتوحة.",
          ),
        );
      }
    };
    function stop() {
      seq++;
      active = false;
      clearTimeout(timeout);
      audio.pause();
      if ($("#play9")) $("#play9").textContent = t("▶ Listen", "▶ استمع");
    }
    function stopMic() {
      if (rec?.state === "recording") rec.stop();
      stream?.getTracks().forEach((x) => x.stop());
      stream = null;
    }
    function exitFocus() {
      root.classList.remove("focus9");
      if ($("[data-act=focus]"))
        $("[data-act=focus]").textContent = t("⛶ Focus", "⛶ تركيز");
      if (document.fullscreenElement === root)
        document.exitFullscreen().catch(() => {});
      document.body.classList.remove("iclFocus");
    }
    function escape(e) {
      if (e.key === "Escape") exitFocus();
    }
    const screen = () => {
      if (!document.fullscreenElement) exitFocus();
    };
    document.addEventListener("fullscreenchange", screen);
    document.addEventListener("keydown", escape);
    const clean = () => {
      dead = true;
      stop();
      exitFocus();
      stopMic();
      clearInterval(interval);
      if (clip) URL.revokeObjectURL(clip);
      document.removeEventListener("keydown", escape);
      document.removeEventListener("fullscreenchange", screen);
      root.onclick = root.onchange = root.oninput = root.onkeydown = null;
    };
    root.textContent = t(
      "Opening Hifz & Revision…",
      "جارٍ فتح الحفظ والمراجعة…",
    );
    async function start() {
      const { names, pages, juz } = await get("hub/hifz/index.json");
      if (dead) return;
      const refs = [null],
        starts = [];
      names.forEach(([en, arab, n], i) => {
        starts.push(refs.length);
        for (let a = 1; a <= n; a++) refs.push([i + 1, a]);
      });
      const locate = (arr, id) => arr.findLastIndex((n) => n <= id) + 1;
      const span = (arr, n) => range(arr[n - 1], (arr[n] || 6237) - 1);
      const name = (n) => names[n - 1][ar ? 1 : 0],
        ref = (id) => refs[id].join(":"),
        label = (id) => name(refs[id][0]) + " · " + ref(id);
      const index = (n, a) => starts[n - 1] + a - 1;
      const select = (id, values, en, arab, val) =>
        "<label>" +
        t(en, arab) +
        '<select id="' +
        id +
        '">' +
        values
          .map(
            ([k, v]) =>
              '<option value="' +
              esc(k) +
              '" ' +
              (String(val) === String(k) ? "selected" : "") +
              ">" +
              esc(v) +
              "</option>",
          )
          .join("") +
        "</select></label>";
      const num = (id, min, max, value, en, arab) =>
        "<label>" +
        t(en, arab) +
        '<input type="number" id="' +
        id +
        '" min="' +
        min +
        '" max="' +
        max +
        '" value="' +
        value +
        '"></label>';
      const val = (id) => $("#" + id).value,
        clamp = (id) => {
          const x = $("#" + id);
          x.value = Math.min(+x.max, Math.max(+x.min, Math.floor(+x.value)));
          return +x.value;
        };
      const checked = (b) => (b ? "checked" : "");
      const switcher = (id, b, en, arab) =>
        '<label class="switch9"><input type="checkbox" id="' +
        id +
        '" ' +
        checked(b) +
        ">" +
        t(en, arab) +
        "</label>";
      const choices = names.map((x, i) => [i + 1, i + 1 + " · " + name(i + 1)]);
      let current = state.pos,
        mode = "surah",
        edition,
        plain = false,
        shown = 0,
        progressive = 0,
        lesson = "g",
        quiz,
        tafReq = 0;
      if (jump && refs[index(...jump)]) {
        current = index(...jump);
        state.queue = span(starts, jump[0]);
        state.pos = current;
        save();
      }
      const rates = [
        t("Forgot", "نسيت"),
        t("Difficult", "صعب"),
        t("Good", "جيد"),
        t("Memorized", "حفظت"),
      ];
      const due = () =>
        Object.keys(state.history)
          .map(Number)
          .filter((i) => state.history[i].due <= day())
          .sort((a, b) =>
            state.history[a].due.localeCompare(state.history[b].due),
          );
      const done = (i) => state.history[i]?.rate === 3;
      const rated = () => Object.keys(state.history).map(Number);
      function render() {
        root.innerHTML =
          '<div id="dash9" class="hide9"></div><div role="status" class="msg9"></div>' +
          '<details class="hide9" id="choose9"><summary>' +
          t("Choose a passage or make a plan", "اختر مقطعًا أو أنشئ خطة") +
          '</summary><div class="row9">' +
          select(
            "kind9",
            [
              ["surah", t("Surah", "سورة")],
              ["range", t("Ayah range", "نطاق آيات")],
              ["juz", t("Juz", "جزء")],
              ["page", t("Page", "صفحة")],
              ["many", t("Several surahs", "عدة سور")],
              ["all", t("Whole Quran", "القرآن كاملًا")],
            ],
            "Selection",
            "الاختيار",
            mode,
          ) +
          '</div><div id="fields9"></div><div class="row9">' +
          btn("use", "Start practice", "ابدأ التدريب", "primary9") +
          '</div><div class="row9"><label>' +
          t("Finish by (optional)", "تاريخ الختم (اختياري)") +
          '<input type="date" id="until9" min="' +
          day() +
          '"></label>' +
          num("goal9", 1, 6236, state.goal, "Daily ayahs", "آيات يوميًا") +
          btn("plan", "Save plan", "حفظ الخطة") +
          '</div><p class="note9">' +
          t(
            "A deadline calculates the daily target for you. A new plan keeps your past reviews.",
            "نحسب الهدف اليومي حسب تاريخ الختم ونحتفظ بمراجعاتك السابقة.",
          ) +
          "</p></details>" +
          '<section id="work9"><div class="bar9"><b id="ref9"></b><div class="row9">' +
          btn("focus", "⛶ Focus", "⛶ تركيز") +
          btn("timer", "Start timer", "ابدأ المؤقت") +
          '<output id="clock9"></output></div></div>' +
          '<div class="row9">' +
          select(
            "view",
            [
              ["one", t("One ayah", "آية")],
              ["few", t("Nearby ayahs", "عدة آيات")],
              ["page", t("Mushaf page", "صفحة المصحف")],
            ],
            "View",
            "العرض",
            state.view,
          ) +
          select(
            "mask",
            [
              ["off", t("Read", "القراءة")],
              ["blur", t("Blur", "تمويه")],
              ["blank", t("Blank words", "فراغات")],
              ["peek", t("Word by word", "كلمة بكلمة")],
              ["finish", t("Complete the ayah", "أكمل الآية")],
              ["gradual", t("Gradual hiding", "إخفاء تدريجي")],
            ],
            "Practice",
            "التدريب",
            state.mask,
          ) +
          "</div>" +
          '<div class="text9" dir="rtl" lang="ar"></div><div class="row9" id="hint9">' +
          btn("word", "Next word", "الكلمة التالية") +
          btn("reveal", "Reveal ayah", "أظهر الآية") +
          btn("again", "Hide again", "أخفِ مجددًا") +
          btn("harder", "Hide more", "أخفِ المزيد") +
          "</div>" +
          '<div class="sound9 row9">' +
          btn("prev", "Previous", "السابق") +
          '<button id="play9" class="primary9" data-act="listen">' +
          t("▶ Listen", "▶ استمع") +
          "</button>" +
          btn("next", "Next", "التالي") +
          "</div>" +
          '<div class="row9">' +
          btn("test", "Random test", "اختبار عشوائي") +
          btn("taf", "Tafsir", "التفسير") +
          btn("record", "● Record", "● سجّل") +
          btn("erase", "Discard", "حذف") +
          '</div><audio id="local9" controls hidden></audio><div id="taf9"></div>' +
          '<p class="note9">' +
          t(
            "Record up to 3 minutes on this device. Leaving practice clears the clip. Rate your recall below.",
            "سجّل حتى ٣ دقائق على جهازك. يُحذف التسجيل عند الخروج. قيّم حفظك بنفسك.",
          ) +
          '</p><div class="row9">' +
          rates
            .map((x, i) => btn("rate" + i, x, x, i === 3 ? "primary9" : ""))
            .join("") +
          '</div><div id="rating9"></div></section>' +
          "<details><summary>" +
          t("Reciter, repeats & preferences", "القارئ والتكرار والإعدادات") +
          '</summary><div class="row9">' +
          select(
            "voice",
            voices.map((v, i) => [i, v[ar ? 2 : 1]]),
            "Reciter",
            "القارئ",
            state.voice,
          ) +
          select(
            "speed",
            [0.5, 0.75, 1, 1.25, 1.5].map((x) => [x, x + "×"]),
            "Speed",
            "السرعة",
            state.speed,
          ) +
          '</div><div class="row9">' +
          num("times", 1, 50, state.times, "Plays per ayah", "مرات الآية") +
          num("loops", 1, 20, state.loops, "Passage rounds", "دورات المقطع") +
          num("gap", 0, 60, state.gap, "Pause (seconds)", "التوقف بالثواني") +
          num(
            "minutes",
            1,
            120,
            state.minutes,
            "Focus minutes",
            "دقائق التركيز",
          ) +
          '</div><div class="row9">' +
          switcher("taj", state.taj, "Tajweed colors", "ألوان التجويد") +
          switcher(
            "motivate",
            state.motivate,
            "Goals, streaks & badges",
            "الأهداف والتتابع والشارات",
          ) +
          "</div></details>" +
          '<details id="less9"><summary>' +
          t("Tajweed • interactive lessons", "التجويد • دروس تفاعلية") +
          '</summary><div class="row9">' +
          select(
            "lesson",
            Object.entries(rules).map(([k, v]) => [k, v[ar ? 1 : 0]]),
            "Rule",
            "القاعدة",
            lesson,
          ) +
          '</div><div id="rule9"></div></details>' +
          '<details class="hide9"><summary>' +
          t("Your progress • optional account", "تقدمك • حساب اختياري") +
          '</summary><div id="cloud9"></div></details><p class="note9">' +
          t(
            "Text and Tajweed • Al Quran Cloud. Audio • EveryAyah. Page view follows the page boundaries with reflowable text.",
            "النص والتجويد من Al Quran Cloud والتلاوة من EveryAyah. يتكيف توزيع السطور مع الشاشة.",
          ) +
          "</p>";
        fields();
        dash();
        paint();
        learn();
        window.hifzAccount($("#cloud9"), state, t, save, () =>
          location.reload(),
        );
      }
      function fields() {
        const [n, a] = refs[current];
        let out = "";
        if (mode === "juz" || mode === "page") {
          const j = mode === "juz";
          out = num(
            "part9",
            1,
            j ? 30 : 604,
            locate(j ? juz : pages, current),
            j ? "Juz" : "Page",
            j ? "الجزء" : "الصفحة",
          );
        } else if (mode !== "all") {
          out =
            "<label>" +
            t("Search by name or number", "ابحث بالاسم أو الرقم") +
            '<input id="search9" type="search"></label>';
          if (mode === "many")
            out +=
              '<div class="plan9">' +
              choices
                .map(
                  ([i, s]) =>
                    '<label data-n="' +
                    i +
                    '"><input type="checkbox" value="' +
                    i +
                    '">' +
                    esc(s) +
                    "</label>",
                )
                .join("") +
              "</div>";
          else
            out +=
              '<div class="row9">' +
              select("surah9", choices, "Surah", "السورة", n) +
              (mode === "range"
                ? num("from9", 1, names[n - 1][2], a, "First ayah", "من آية") +
                  num(
                    "to9",
                    1,
                    names[n - 1][2],
                    names[n - 1][2],
                    "Last ayah",
                    "إلى آية",
                  )
                : "") +
              "</div>";
        }
        $("#fields9").innerHTML = out;
      }
      function selection() {
        if (mode === "all") return range(1, 6236);
        if (mode === "many")
          return all(".plan9 input:checked").flatMap((x) =>
            span(starts, +x.value),
          );
        if (mode === "page" || mode === "juz")
          return span(mode === "juz" ? juz : pages, clamp("part9"));
        let n = +val("surah9");
        if (!n) return [];
        return mode === "range"
          ? range(index(n, clamp("from9")), index(n, clamp("to9")))
          : span(starts, n);
      }
      function dash() {
        const ids = rated(),
          count = ids.filter(done).length,
          complete = starts.filter((_, i) =>
            span(starts, i + 1).every(done),
          ).length;
        const offset = state.days[day()] ? 0 : 1;
        let streak = 0;
        while (state.days[day(-streak - offset)]) streak++;
        const remaining = state.plan.filter((x) => !done(x)),
          today = Object.keys(state.days[day()] || {}).map(Number),
          hit = state.plan.length
            ? today.filter((i) => state.plan.includes(i) && done(i)).length
            : today.length;
        const goal = state.deadline
          ? Math.ceil(
              (remaining.length + hit) /
                Math.max(
                  1,
                  1 +
                    (Date.parse(state.deadline) - Date.parse(day())) / 86400000,
                ),
            )
          : state.goal;
        const stat = (n, en, arab) =>
          '<div class="stat9"><b>' + esc(n) + "</b>" + t(en, arab) + "</div>";
        $("#dash9").innerHTML =
          '<section class="stats9"><div class="bar9"><h2>' +
          t("Hifz & Revision", "الحفظ والمراجعة") +
          "</h2>" +
          btn("choose", "Choose passage", "اختر المقطع") +
          '</div><div class="grid9">' +
          stat(count + " / 6,236", "Memorized", "آيات محفوظة") +
          stat(complete + " / 114", "Surahs", "سور") +
          stat(due().length, "Due today", "للمراجعة") +
          (state.motivate
            ? stat(streak, "Day streak", "أيام متتالية") +
              stat(hit + " / " + goal, "Today", "اليوم")
            : "") +
          '</div><div class="row9">' +
          btn("due", "Review due", "مراجعة اليوم") +
          btn("saved", "Memorized ayahs", "الآيات المحفوظة") +
          (state.plan.length
            ? btn("resume", "Continue plan", "تابع الخطة")
            : "") +
          "</div>" +
          (state.plan.length
            ? "<p>" +
              t("Plan remaining", "المتبقي") +
              " · " +
              remaining.length +
              " / " +
              state.plan.length +
              " " +
              esc(state.deadline) +
              "</p>"
            : "") +
          "</section>";
        if (state.motivate) {
          const totals = range(-6, 0).map(
            (d) => Object.keys(state.days[day(d)] || {}).length,
          );
          $("#dash9").innerHTML +=
            "<details><summary>" +
            t("Last 7 days & achievements", "آخر ٧ أيام والإنجازات") +
            '</summary><div class="chart9">' +
            totals
              .map(
                (v, i) =>
                  "<span>" +
                  v +
                  '<i style="--h:' +
                  Math.max(2, (40 * v) / Math.max(1, ...totals)) +
                  'px"></i>' +
                  new Date(day(i - 6) + "T12:00Z").toLocaleDateString(
                    ar ? "ar" : "en",
                    { weekday: "short", timeZone: "UTC" },
                  ) +
                  "</span>",
              )
              .join("") +
            "</div>" +
            [
              ids.length && t("◆ First review", "◆ أول مراجعة"),
              streak >= 7 && t("◆ Seven days", "◆ سبعة أيام"),
              complete && t("◆ Full surah", "◆ سورة كاملة"),
              count >= 100 && t("◆ 100 ayahs", "◆ مئة آية"),
            ]
              .filter(Boolean)
              .join(" · ") +
            "</details>";
        }
      }
      const color = (k) =>
        (root.closest(".night")
          ? ["#b0bcb8", "#98caff", "#ff9995", "#ffc68c", "#86e2b6", "#e2a2ff"]
          : ["#63736e", "#234fb6", "#b21a32", "#98510d", "#007655", "#883490"])[
          ["hsl", "npmo", "q", "g", "auwdb", "cfi"].findIndex((s) =>
            s.includes(k),
          )
        ];
      function paint() {
        const pg = locate(pages, current),
          q = state.queue,
          idx = q.indexOf(current);
        $("#ref9").textContent =
          label(current) +
          " · " +
          t("Page ", "صفحة ") +
          pg +
          " · " +
          (idx + 1) +
          " / " +
          q.length;
        $("[data-act=prev]").disabled = idx <= 0;
        $("[data-act=next]").disabled = idx === q.length - 1;
        const h = $("#hint9");
        h.hidden = state.mask === "off";
        $("[data-act=harder]").hidden = state.mask !== "gradual";
        $("[data-act=erase]").hidden = !clip;
        const r = state.history[current];
        $("#rating9").textContent = r
          ? rates[r.rate] + " · " + t("Review ", "مراجعة ") + r.due
          : "";
        const box = $(".text9");
        box.classList.toggle("page9", state.view === "page");
        if (!edition) {
          box.textContent = t("Loading Quran…", "جارٍ تحميل القرآن…");
          return;
        }
        const list =
          state.view === "page"
            ? span(pages, pg)
            : state.view === "one"
              ? [current]
              : q.slice(Math.max(0, idx - 1), idx + 2);
        box.innerHTML = list
          .map((id) => {
            const [n, a] = refs[id],
              words = tokens(edition[id - 1].text),
              on = id === current;
            const head =
              a === 1
                ? '<span class="bas9">' +
                  esc(names[n - 1][1]) +
                  (n !== 1 && n !== 9 && !plain
                    ? "<br>" +
                      esc(
                        tokens(edition[0].text)
                          .map((w) => w.map((x) => x[1]).join(""))
                          .join(" "),
                      )
                    : "") +
                  "</span>"
                : "";
            const body = words
              .map((word, i) => {
                const txt = word
                  .map(([k, v]) =>
                    k && state.taj
                      ? '<span data-rule="' +
                        k +
                        '" style="color:' +
                        color(k) +
                        '" title="' +
                        esc(rules[k][ar ? 1 : 0]) +
                        '">' +
                        esc(v) +
                        "</span>"
                      : esc(v),
                  )
                  .join("");
                const visible =
                  state.mask === "off" ||
                  (on &&
                    (i < shown ||
                      (state.mask === "finish" && i === 0) ||
                      (state.mask === "gradual" &&
                        i % 4 >
                          Math.min(
                            3,
                            progressive + (state.history[id]?.rate || 0),
                          ))));
                return visible
                  ? txt
                  : state.mask === "blur"
                    ? '<span class="blur9" aria-hidden="true">' +
                      txt +
                      "</span>"
                    : '<span class="gone9" aria-hidden="true" style="width:' +
                      Math.min(
                        3,
                        word.map((x) => x[1]).join("").length * 0.28,
                      ) +
                      'em"></span>';
              })
              .join(" ");
            return (
              head +
              '<span class="ayah9" tabindex="0" role="button" data-ayah="' +
              id +
              '" aria-current="' +
              on +
              '">' +
              body +
              ' <span class="num9">﴿' +
              a.toLocaleString("ar-EG") +
              "﴾</span></span> "
            );
          })
          .join("");
      }
      function go(id, playing = false) {
        if (!refs[id]) return;
        if (!playing) stop();
        if (stream) stopMic();
        $("#local9").pause();
        if (!state.queue.includes(id))
          state.queue = span(pages, locate(pages, id));
        current = state.pos = id;
        shown = 0;
        progressive = 0;
        tafReq++;
        $("#taf9").replaceChildren();
        save();
        paint();
        if (
          !playing &&
          !root.classList.contains("focus9") &&
          $("#ref9").getBoundingClientRect().top < 0
        )
          $("#work9").scrollIntoView({ block: "start" });
        if (playing) {
          const el = $("[aria-current=true]"),
            r = el.getBoundingClientRect();
          if (r.top < 80 || r.bottom > innerHeight - 150)
            el.scrollIntoView({ block: "center" });
        }
      }
      function begin(list) {
        if (!list.length) {
          status(
            t("No ayahs in this selection.", "لا توجد آيات في هذا الاختيار."),
          );
          $(".msg9").scrollIntoView({ block: "nearest" });
          return;
        }
        state.queue = list;
        $("#choose9").open = false;
        status("");
        go(list[0]);
        $("#work9").scrollIntoView({ block: "start" });
      }
      function rate(n) {
        const old = state.history[current],
          interval =
            n === 3
              ? Math.min(
                  90,
                  old?.rate === 3 && old.due <= day()
                    ? (old.interval || 7) * 2
                    : old?.rate === 3
                      ? old.interval
                      : 7,
                )
              : [0, 1, 3][n];
        state.history[current] = { rate: n, interval, due: day(interval) };
        (state.days[day()] ??= {})[current] = true;
        save();
        dash();
        const next = state.queue[state.queue.indexOf(current) + 1];
        const msg =
          ref(current) +
          " · " +
          rates[n] +
          " · " +
          t("Review ", "مراجعة ") +
          day(interval);
        if (n === 0) {
          shown = 0;
          stop();
          paint();
        } else if (next) go(next);
        else {
          stop();
          paint();
        }
        $("#rating9").textContent = msg;
      }
      function learn() {
        const r = rules[lesson];
        $("#rule9").innerHTML =
          '<h3><i class="rule9" style="background:' +
          color(lesson) +
          '"></i>' +
          r[ar ? 1 : 0] +
          "</h3><p>" +
          r[ar ? 3 : 2] +
          '</p><div class="row9">' +
          btn("example", "Practice an example", "تدرّب على مثال") +
          btn("quiz", "Test my knowledge", "اختبرني") +
          '</div><div id="quiz9"></div><small>' +
          t(
            "Tap a colored passage for its rule. Verify pronunciation with a teacher.",
            "اضغط على النص الملون لشرح الحكم. راجع النطق مع معلم.",
          ) +
          "</small>";
      }
      function play() {
        if (dead) return;
        active = true;
        const [n, a] = refs[current],
          pad = (i) => String(i).padStart(3, "0"),
          ticket = ++seq;
        audio.src =
          "https://everyayah.com/data/" +
          voices[state.voice][0] +
          "/" +
          pad(n) +
          pad(a) +
          ".mp3";
        audio.playbackRate = state.speed;
        $("#play9").textContent =
          t("■ Stop", "■ إيقاف") + " " + (repeat + 1) + "/" + state.times;
        audio.play().catch(() => {
          if (seq === ticket) {
            stop();
            status(
              t(
                "Audio unavailable. Try another reciter.",
                "تعذر تشغيل الصوت. جرّب قارئًا آخر.",
              ),
            );
          }
        });
      }
      audio.onended = () => {
        if (!active) return;
        let id = current;
        if (++repeat >= state.times) {
          repeat = 0;
          id = state.queue[state.queue.indexOf(current) + 1];
          if (!id) {
            if (++loop >= state.loops) return stop();
            id = state.queue[0];
          }
        }
        timeout = setTimeout(() => {
          if (active) {
            go(id, true);
            play();
          }
        }, state.gap * 1000);
      };
      function erase() {
        const a = $("#local9");
        a.pause();
        a.removeAttribute("src");
        a.hidden = true;
        if (clip) URL.revokeObjectURL(clip);
        clip = null;
        $("[data-act=erase]").hidden = true;
      }
      async function record() {
        const b = $("[data-act=record]");
        if (stream) {
          b.disabled = true;
          stopMic();
          return;
        }
        stop();
        erase();
        b.disabled = true;
        try {
          stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          if (dead) {
            stopMic();
            return;
          }
          const chunks = [],
            r = (rec = new MediaRecorder(stream));
          r.ondataavailable = (e) => {
            if (e.data.size) chunks.push(e.data);
          };
          r.onstop = () => {
            if (dead) return;
            clearTimeout(r.limit);
            clip = URL.createObjectURL(new Blob(chunks, { type: r.mimeType }));
            $("#local9").src = clip;
            $("#local9").hidden = false;
            $("[data-act=erase]").hidden = false;
            b.textContent = t("● Record", "● سجّل");
            b.disabled = false;
          };
          r.start();
          b.textContent = t("■ Stop recording", "■ إنهاء التسجيل");
          r.limit = setTimeout(() => {
            if (rec === r) stopMic();
          }, 180000);
        } catch {
          stopMic();
          status(
            t(
              "Microphone unavailable. Allow access on HTTPS.",
              "اسمح باستخدام الميكروفون عبر اتصال آمن.",
            ),
          );
        } finally {
          b.disabled = false;
        }
      }
      async function taf() {
        const box = $("#taf9"),
          ticket = ++tafReq;
        if (box.childNodes.length) {
          box.replaceChildren();
          return;
        }
        const [n, a] = refs[current];
        box.textContent = t("Loading tafsir…", "جارٍ تحميل التفسير…");
        const path =
          (ar ? "ar-tafsir-muyassar" : "en-tafisr-ibn-kathir") +
          "/" +
          n +
          ".json";
        for (const base of [
          "https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@main/tafsir/",
          "https://raw.githubusercontent.com/spa5k/tafsir_api/main/tafsir/",
        ]) {
          try {
            const rows = await get(base + path),
              row = rows.find((x) => +x.ayah === a && +x.surah === n);
            if (dead || ticket !== tafReq) return;
            if (row?.text) {
              box.textContent =
                t("Ibn Kathir · ", "التفسير الميسر · ") + row.text;
              return;
            }
          } catch {}
        }
        if (ticket === tafReq)
          box.textContent = t(
            "Commentary unavailable. Tap twice to retry.",
            "التفسير غير متاح. اضغط مرتين لإعادة المحاولة.",
          );
      }
      function tick() {
        let left = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
        $("#clock9").textContent = endTime
          ? Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0")
          : "";
        if (endTime && !left) {
          endTime = 0;
          stop();
          $("#clock9").textContent = t("Session complete", "انتهت الجلسة");
        }
        $("[data-act=timer]").textContent = endTime
          ? t("Cancel timer", "إلغاء المؤقت")
          : t("Start timer", "ابدأ المؤقت");
      }
      async function load() {
        for (const ed of ["quran-tajweed", "quran-uthmani"]) {
          try {
            const url = "https://api.alquran.cloud/v1/quran/" + ed;
            const chapters = (await get(url)).data.surahs;
            if (
              chapters.length !== 114 ||
              chapters.some(
                (x, i) => x.number !== i + 1 || x.ayahs.length !== names[i][2],
              )
            )
              throw Error();
            const verses = chapters.flatMap((x) => x.ayahs);
            if (
              verses.some(
                (v, i) =>
                  v.number !== i + 1 ||
                  !v.text ||
                  v.numberInSurah !== refs[i + 1][1],
              )
            )
              throw Error();
            if (dead) return;
            edition = verses;
            plain = ed === "quran-uthmani";
            if (plain)
              status(
                t(
                  "Plain text loaded. Tajweed annotations unavailable.",
                  "النص متاح دون تلوين التجويد.",
                ),
              );
            paint();
            return;
          } catch {}
        }
        if (!dead) {
          $(".text9").innerHTML = btn(
            "retry",
            "Reload Quran",
            "إعادة تحميل القرآن",
          );
          status(
            t(
              "Connect to the internet to load Quran text.",
              "اتصل بالإنترنت لتحميل النص.",
            ),
          );
        }
      }
      root.onkeydown = (e) => {
        if (
          e.target.hasAttribute("data-ayah") &&
          ["Enter", " "].includes(e.key)
        ) {
          e.preventDefault();
          e.target.click();
        }
      };
      root.oninput = (e) => {
        if (e.target.id !== "search9") return;
        const norm = (x) =>
            x
              .normalize("NFKD")
              .replace(/[\p{M}\s'’\-ـٱ]/gu, "")
              .toLowerCase(),
          query = norm(e.target.value);
        let first;
        for (const el of all("#surah9 option,.plan9 label")) {
          const i = +(el.dataset.n || el.value),
            match =
              !query ||
              String(i) === query ||
              names[i - 1].slice(0, 2).some((x) => norm(x).includes(query));
          el.hidden = !match;
          if (match && !first) first = i;
        }
        if ($("#surah9")) {
          $("#surah9").value = first || "";
          if (first)
            $("#surah9").dispatchEvent(new Event("change", { bubbles: true }));
        }
      };
      root.onchange = (e) => {
        const x = e.target,
          k = x.id;
        if (k === "kind9") {
          mode = x.value;
          fields();
          return;
        }
        if (k === "surah9" && mode === "range" && x.value) {
          const max = names[+x.value - 1][2];
          $("#from9").max = $("#to9").max = max;
          $("#from9").value = 1;
          $("#to9").value = max;
          return;
        }
        if (k === "lesson") {
          lesson = x.value;
          learn();
          return;
        }
        if (
          ![
            "voice",
            "speed",
            "view",
            "mask",
            "gap",
            "times",
            "loops",
            "minutes",
            "motivate",
            "taj",
          ].includes(k)
        )
          return;
        state[k] =
          x.type === "checkbox"
            ? x.checked
            : x.type === "number"
              ? clamp(k)
              : typeof state[k] === "number"
                ? +x.value
                : x.value;
        stop();
        shown = progressive = 0;
        save();
        paint();
        dash();
      };
      root.onclick = (e) => {
        const a = e.target.closest("[data-act]")?.dataset.act;
        if (!a) {
          if (e.target.dataset.rule && !e.target.closest(".blur9")) {
            lesson = e.target.dataset.rule;
            $("#lesson").value = lesson;
            learn();
            $("#less9").open = true;
            $("#less9").scrollIntoView({ block: "nearest" });
            return;
          }
          const id = +e.target.closest("[data-ayah]")?.dataset.ayah;
          if (id) {
            if (id === current) {
              shown++;
              paint();
            } else go(id);
          }
          return;
        }
        if (a === "choose") {
          $("#choose9").open = true;
          $("#choose9").scrollIntoView({ block: "center" });
        }
        if (a === "use" || a === "plan") {
          const list = selection();
          if (a === "plan" && list.length) {
            if (!$("#until9").reportValidity()) return;
            state.plan = list;
            state.deadline = val("until9");
            state.goal = clamp("goal9");
            dash();
          }
          begin(list);
        }
        if (a === "due") begin(due());
        if (a === "saved") begin(rated().filter(done));
        if (a === "resume") begin(state.plan.filter((x) => !done(x)));
        if (a === "prev" || a === "next")
          go(
            state.queue[state.queue.indexOf(current) + (a === "next" ? 1 : -1)],
          );
        if (a === "listen") {
          if (active) stop();
          else {
            stopMic();
            $("#local9").pause();
            repeat = loop = 0;
            play();
          }
        }
        if (a === "record") record();
        if (a === "erase") erase();
        if (a === "taf") taf();
        if (a === "retry") {
          status("");
          load();
        }
        if (a === "test") {
          const pool = rated().filter(done),
            list = pool.length ? pool : state.queue;
          state.mask = $("#mask").value = "peek";
          const id = list[Math.floor(Math.random() * list.length)];
          if (!state.queue.includes(id)) state.queue = [id];
          go(id);
        }
        if (a.startsWith("rate")) rate(+a.slice(-1));
        if (["word", "reveal", "again", "harder"].includes(a)) {
          shown =
            a === "word"
              ? Math.max(shown, state.mask === "finish" ? 1 : 0) + 1
              : a === "reveal"
                ? Infinity
                : 0;
          if (a === "harder") progressive++;
          paint();
        }
        if (a === "focus") {
          if (root.classList.contains("focus9")) exitFocus();
          else {
            root.classList.add("focus9");
            $("[data-act=focus]").textContent = t("Exit focus", "خروج");
            document.body.classList.add("iclFocus");
            root.requestFullscreen?.().catch(() => {});
            root.scrollTop = 0;
          }
        }
        if (a === "timer") {
          endTime = endTime ? 0 : Date.now() + state.minutes * 60000;
          tick();
        }
        if (a === "example") {
          const id = edition?.find(
            (x) =>
              x.text.includes("[" + lesson + "[") ||
              x.text.includes("[" + lesson + ":"),
          )?.number;
          if (!id) {
            status(t("Tajweed text required.", "يلزم نص التجويد."));
            return;
          }
          state.mask = $("#mask").value = "off";
          state.taj = $("#taj").checked = true;
          begin([id]);
        }
        if (a === "quiz") {
          const keys = Object.keys(rules)
            .sort(() => Math.random() - 0.5)
            .slice(0, 3);
          quiz = keys[Math.floor(Math.random() * 3)];
          $("#quiz9").innerHTML =
            "<p>" +
            rules[quiz][ar ? 3 : 2] +
            "</p>" +
            keys
              .map((k) => btn("answer" + k, rules[k][0], rules[k][1]))
              .join("") +
            '<p role="status"></p>';
        }
        if (a.startsWith("answer"))
          $("#quiz9 [role=status]").textContent =
            a.slice(6) === quiz
              ? t("Correct!", "أحسنت!")
              : t("Try again", "حاول مرة أخرى");
      };
      render();
      interval = setInterval(tick, 1000);
      load();
    }
    start().catch((e) => {
      if (!dead) {
        root.textContent = t(
          "Unable to open Hifz. Reload the page.",
          "تعذّر فتح الحفظ. أعد تحميل الصفحة.",
        );
        console.error(e);
      }
    });
    return clean;
  };
})();
