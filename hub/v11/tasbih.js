(() => {
  const list = [
    ["SubhanAllah", "سُبْحَانَ اللَّهِ", "Glory be to Allah"],
    ["Alhamdulillah", "الْحَمْدُ لِلَّهِ", "All praise belongs to Allah"],
    ["Allahu Akbar", "اللَّهُ أَكْبَرُ", "Allah is the Greatest"],
    ["Astaghfirullah", "أَسْتَغْفِرُ اللَّهَ", "I seek Allah’s forgiveness"],
    [
      "La ilaha illa Allah",
      "لَا إِلَٰهَ إِلَّا اللَّهُ",
      "There is no god worthy of worship except Allah",
    ],
    [
      "SubhanAllahi wa bihamdihi",
      "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
      "Glory and praise be to Allah",
    ],
  ];
  const key = "lumberton.tasbih.11";
  function date(delta = 0) {
    let d = new Date();
    return new Date(
      Date.UTC(d.getFullYear(), d.getMonth(), d.getDate() + delta),
    )
      .toISOString()
      .slice(0, 10);
  }
  window.mountTasbih = (root, ar) => {
    const t = (a, b) => (ar ? b : a),
      $ = (s) => root.querySelector(s);
    let ctx,
      confirming = false,
      failed = false;
    const state = {
      choice: 0,
      auto: false,
      goals: [33, 33, 33, 100, 100, 100],
      counts: Array(7).fill(0),
      days: {},
      total: 0,
      sound: false,
      haptic: false,
      last: Array(7).fill(null),
    };
    try {
      Object.assign(state, JSON.parse(localStorage.getItem(key) || "{}"));
    } catch {}
    const slot = () => (state.auto ? 6 : state.choice);
    const sym = (path) =>
      '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="' +
      path +
      '"/></svg>';
    const button = (action, title, icon = "") =>
      '<button type="button" data-do="' +
      action +
      '">' +
      (icon ? sym(icon) : "") +
      title +
      "</button>";
    root.innerHTML =
      '<div class="t11bar"><h1>' +
      t("Tasbih", "التسبيح") +
      "</h1>" +
      button(
        "focus",
        t("Focus", "تركيز"),
        "M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5",
      ) +
      "</div>" +
      '<div class="t11card"><div class="t11tabs">' +
      button("manual", t("Manual", "يدوي")) +
      button("routine", t("After prayer", "بعد الصلاة")) +
      "</div>" +
      '<div id="t11manual"><select id="t11choice" aria-label="' +
      t("Choose dhikr", "اختر الذكر") +
      '">' +
      list
        .map(
          ([en, arab], i) =>
            '<option value="' + i + '">' + t(en, arab) + "</option>",
        )
        .join("") +
      "</select></div>" +
      '<div id="t11steps" dir="ltr">33 · 33 · 34</div>' +
      '<div class="t11phrase" lang="ar" dir="rtl"></div><div id="t11gloss"></div>' +
      '<button type="button" id="t11dial" data-do="tap"><svg viewBox="0 0 240 240" aria-hidden="true"><circle cx="120" cy="120" r="110" stroke="#ffffff28"/><circle id="t11arc" cx="120" cy="120" r="110" pathLength="100" stroke="#f6d592" stroke-linecap="round" transform="rotate(-90 120 120)"/></svg><strong dir="ltr"></strong><span id="t11of"></span><small></small></button>' +
      '<div id="t11note" role="status"></div><div id="t11goals">' +
      [33, 66, 99, 100, 0].map((n) => button("g" + n, n || "∞")).join("") +
      button("custom", t("Custom", "تخصيص")) +
      "</div>" +
      '<form id="t11form" hidden><input required min="1" max="99999" type="number" inputmode="numeric" aria-label="' +
      t("Goal", "الهدف") +
      '"><button>' +
      t("Set goal", "حفظ") +
      "</button></form>" +
      '<div class="t11controls">' +
      button(
        "undo",
        t("Undo", "تراجع"),
        "M9 5 3 11l6 6M3 11h11a6 6 0 0 1 6 6",
      ) +
      button("reset", t("Reset", "تصفير"), "M3 4v6h6M4 10a8 8 0 1 1 1 8") +
      "</div>" +
      '<div id="t11confirm" hidden>' +
      t(
        "Clear this counter? Statistics will stay.",
        "تصفير هذا العداد مع الاحتفاظ بالإحصائيات؟",
      ) +
      " " +
      button("yes", t("Clear", "تصفير")) +
      button("cancel", t("Cancel", "إلغاء")) +
      "</div>" +
      '<div class="t11options">' +
      button(
        "sound",
        t("Sound", "صوت"),
        "M3 9h4l5-4v14l-5-4H3ZM16 8q4 4 0 8M19 5q7 7 0 14",
      ) +
      ("vibrate" in navigator
        ? button(
            "haptic",
            t("Vibration", "اهتزاز"),
            "M7 4h10v16H7zM3 8v8m18-8v8",
          )
        : "") +
      "</div>" +
      '<a id="t11source" href="https://sunnah.com/muslim:596a" target="_blank" rel="noopener">' +
      t("Sahih Muslim 596a", "صحيح مسلم ٥٩٦") +
      " ↗</a></div>" +
      '<details class="stats41"><summary>'+t('Progress','التقدم')+'</summary><div id="t11stats"></div></details><p id="t11save"></p>';
    function save() {
      try {
        localStorage.setItem(key, JSON.stringify(state));
      } catch {
        failed = true;
      }
    }
    function feedback(done) {
      if (state.haptic) navigator.vibrate?.(done ? [45, 60, 45] : 16);
      if (!state.sound) return;
      try {
        ctx ??= new (window.AudioContext || window.webkitAudioContext)();
        if (ctx.state === "suspended") ctx.resume();
        const osc = ctx.createOscillator(),
          gain = ctx.createGain(),
          time = ctx.currentTime;
        osc.frequency.value = done ? 790 : 510;
        gain.gain.setValueAtTime(0.075, time);
        gain.gain.exponentialRampToValueAtTime(
          0.0001,
          time + (done ? 0.42 : 0.09),
        );
        osc.connect(gain).connect(ctx.destination);
        osc.start();
        osc.stop(time + 0.45);
      } catch {}
    }
    function paint() {
      const auto = state.auto,
        k = slot(),
        n = state.counts[k],
        goal = auto ? 100 : state.goals[k],
        idx = auto ? (n < 33 ? 0 : n < 66 ? 1 : 2) : k;
      const [en, arab, label] = list[idx],
        at = auto ? n - [0, 33, 66][idx] : n,
        target = auto ? [33, 33, 34][idx] : goal,
        done = goal && n >= goal;
      const pressed = (action, b) => {
        $('[data-do="' + action + '"]')?.setAttribute(
          "aria-pressed",
          String(!!b),
        );
      };
      pressed("manual", !auto);
      pressed("routine", auto);
      pressed("sound", state.sound);
      pressed("haptic", state.haptic);
      $("#t11choice").value = k === 6 ? 0 : k;
      $("#t11manual").hidden = $("#t11goals").hidden = auto;
      $("#t11source").hidden = $("#t11steps").hidden = !auto;
      $("#t11steps").textContent =
        t("Step ", "الخطوة ") + (idx + 1) + " / 3  ·  " + n + " / 100";
      $(".t11phrase").textContent = arab;
      $("#t11gloss").textContent = t(auto ? en + " · " + label : label, en);
      $("#t11arc").setAttribute(
        "stroke-dasharray",
        (target ? Math.min(100, (at * 100) / target) : 100) + " 100",
      );
      $("#t11dial strong").textContent = at;
      $("#t11of").textContent = target ? t("of ", "من ") + target : "∞";
      $("#t11dial small").textContent = done
        ? t("Completed", "اكتمل")
        : t("Tap to count", "اضغط للعد");
      $("#t11dial").setAttribute(
        "aria-label",
        t(en, arab) + " " + at + " / " + (target || "∞"),
      );
      $("#t11dial").setAttribute("aria-disabled", String(!!done));
      $("#t11note").textContent = done
        ? t(
            "Goal reached. Reset for a new round.",
            "اكتمل الهدف. صفّر لبدء جولة جديدة.",
          )
        : auto
          ? t("The phrase changes automatically.", "يتغيّر الذكر تلقائيًا.")
          : "";
      for (const v of [33, 66, 99, 100, 0]) pressed("g" + v, goal === v);
      pressed("custom", ![33, 66, 99, 100, 0].includes(goal));
      $("[data-do=undo]").disabled = !n;
      $("#t11confirm").hidden = !confirming;
      const offset = state.days[date()] ? 0 : 1;
      let streak = 0;
      while (state.days[date(-streak - offset)]) streak++;
      $("#t11stats").innerHTML = [
        [state.days[date()] || 0, t("Today", "اليوم")],
        [state.total, t("All time", "المجموع")],
        [streak, t("Day streak", "أيام متتالية")],
      ]
        .map(([n, label]) => "<div><b>" + n + "</b>" + label + "</div>")
        .join("");
      $("#t11save").textContent = failed
        ? t("Storage unavailable", "التخزين غير متاح")
        : t(
            "Saved on this device",
            "محفوظ على هذا الجهاز",
          );
    }
    function act(a) {
      const k = slot(),
        n = state.counts[k],
        g = state.auto ? 100 : state.goals[k],
        today = date();
      confirming = a === "reset";
      $("#t11form").hidden = a !== "custom";
      if (a === "manual" || a === "routine") state.auto = a === "routine";
      if (a === "tap" && (!g || n < g)) {
        state.counts[k]++;
        state.total++;
        state.days[today] = (state.days[today] || 0) + 1;
        let log = (state.last[k] ??= []);
        if (log.at(-1)?.d !== today) log.push({ d: today, n: 0 });
        log.at(-1).n++;
        feedback(n + 1 === g || (state.auto && [33, 66].includes(n + 1)));
      }
      if (a === "undo" && n) {
        const log = state.last[k],
          row = log.at(-1);
        state.days[row.d]--;
        if (!--row.n) log.pop();
        state.total--;
        state.counts[k]--;
      }
      if (a === "yes") {
        state.counts[k] = 0;
        state.last[k] = [];
      }
      if (a === "sound" || a === "haptic") {
        state[a] = !state[a];
        if (state[a]) feedback(false);
      }
      if (/^g\d+$/.test(a)) state.goals[k] = Number(a.slice(1));
      if (a === "custom") $("#t11form input").focus();
      if (a === "focus") {
        const on = root.classList.toggle("t11focus");
        document.body.classList.toggle("t11locked", on);
        $("[data-do=focus]").textContent = on
          ? t("Exit focus", "خروج")
          : t("Focus", "تركيز");
      }
      save();
      paint();
    }
    root.onclick = (e) => {
      const b = e.target.closest("[data-do]");
      if (b) act(b.dataset.do);
    };
    $("#t11choice").onchange = (e) => {
      state.choice = +e.target.value;
      act("cancel");
    };
    $("#t11form").onsubmit = (e) => {
      e.preventDefault();
      state.goals[slot()] = +$("#t11form input").value;
      act("cancel");
    };
    function keys(e) {
      if (e.key === "Escape" && root.classList.contains("t11focus"))
        act("focus");
      if (e.repeat && e.target.id === "t11dial") {
        e.preventDefault();
        return;
      }
      if (
        e.ctrlKey ||
        e.altKey ||
        e.metaKey ||
        ![" ", "Enter"].includes(e.key) ||
        document.querySelector("dialog[open]") ||
        e.target.closest("select,input,button,textarea,a,[contenteditable]")
      )
        return;
      e.preventDefault();
      if (!e.repeat) act("tap");
    }
    document.addEventListener("keydown", keys);
    paint();
    const fresh = setInterval(paint, 60000);
    return () => {
      clearInterval(fresh);
      document.removeEventListener("keydown", keys);
      document.body.classList.remove("t11locked");
      ctx?.close();
      root.onclick = null;
    };
  };
})();
