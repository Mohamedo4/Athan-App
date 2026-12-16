window.hifzAccount = async (box, state, t, save, reload) => {
  const msg = document.createElement("p");
  msg.setAttribute("role", "status");
  box.append(msg);
  msg.textContent = t(
    "Your progress saves on this browser. No account required.",
    "يُحفظ تقدمك في هذا المتصفح دون حساب.",
  );
  try {
    const cfg = await (await fetch("hub/config.json")).json();
    if (
      !/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(cfg.url) ||
      !/^sb_publishable_/.test(cfg.key)
    )
      return;
    const button = (name, fn) => {
      const b = document.createElement("button");
      b.textContent = name;
      b.onclick = async () => {
        b.disabled = true;
        try {
          await fn();
        } catch {
          msg.textContent = t(
            "Could not complete this request. Check the account and backup setup.",
            "تعذّر إتمام الطلب. تحقق من إعداد الحساب والنسخ الاحتياطي.",
          );
        } finally {
          b.disabled = false;
        }
      };
      box.append(b);
    };
    let token = "",
      uid = "";
    async function api(path, body) {
      const r = await fetch(cfg.url + path, {
        method: body ? "POST" : "GET",
        headers: {
          apikey: cfg.key,
          "Content-Type": "application/json",
          Prefer: "resolution=merge-duplicates,return=minimal",
          ...(token ? { Authorization: "Bearer " + token } : {}),
        },
        body: body ? JSON.stringify(body) : undefined,
        cache: "no-store",
      });
      if (!r.ok) throw Error();
      const s = await r.text();
      return s ? JSON.parse(s) : null;
    }
    const email = document.createElement("input"),
      pass = document.createElement("input");
    email.type = "email";
    email.placeholder = t("Email", "البريد الإلكتروني");
    pass.type = "password";
    pass.placeholder = t("Password", "كلمة المرور");
    pass.autocomplete = "current-password";
    function login() {
      box.replaceChildren(msg, email, pass);
      button(t("Sign in", "دخول"), async () => {
        const credentials = { email: email.value.trim(), password: pass.value };
        pass.value = "";
        const result = await api(
          "/auth/v1/token?grant_type=password",
          credentials,
        );
        token = result.access_token;
        uid = result.user.id;
        msg.textContent = t(
          "Backup includes plans and progress only. Local progress remains on this device after sign-out.",
          "تُحفظ الخطة والتقدم فقط. تبقى البيانات المحلية بعد الخروج.",
        );
        box.replaceChildren(msg);
        button(t("Save backup", "حفظ نسخة"), async () => {
          if (
            !confirm(
              t(
                "Replace your online backup with this device’s plan and progress?",
                "استبدال النسخة السحابية بتقدم هذا الجهاز؟",
              ),
            )
          )
            return;
          const { history, days, goal, plan, deadline, pos, queue } = state;
          await api("/rest/v1/hifz_progress?on_conflict=user_id", {
            user_id: uid,
            progress: { history, days, goal, plan, deadline, pos, queue },
          });
          msg.textContent = t("Backup saved.", "تم الحفظ.");
        });
        button(t("Restore backup", "استعادة النسخة"), async () => {
          const [row] = await api(
            "/rest/v1/hifz_progress?select=progress&user_id=eq." +
              encodeURIComponent(uid),
          );
          if (!row) {
            msg.textContent = t("No backup yet.", "لا توجد نسخة.");
            return;
          }
          const { history, days, goal, plan, deadline, pos, queue } =
            row.progress;
          const valid = (x) => Number.isInteger(x) && x > 0 && x <= 6236;
          if (
            !valid(pos) ||
            !valid(goal) ||
            !Array.isArray(queue) ||
            !queue.includes(pos) ||
            !queue.every(valid) ||
            !Array.isArray(plan) ||
            !plan.every(valid) ||
            typeof deadline !== "string" ||
            (deadline && !/^\d{4}-\d\d-\d\d$/.test(deadline)) ||
            !Object.keys(history).every(
              (x) =>
                valid(+x) &&
                [0, 1, 2, 3].includes(history[x].rate) &&
                typeof history[x].due === "string",
            ) ||
            !Object.keys(days).every(
              (x) => /^\d{4}-\d\d-\d\d$/.test(x) && days[x],
            )
          )
            throw Error();
          if (
            !confirm(
              t(
                "Replace local progress and reload the site?",
                "استبدال تقدم الجهاز وإعادة التحميل؟",
              ),
            )
          )
            return;
          Object.assign(state, {
            history,
            days,
            goal,
            plan,
            deadline,
            pos,
            queue,
          });
          save();
          reload();
        });
        button(t("Sign out", "خروج"), async () => {
          try {
            await api("/auth/v1/logout?scope=local", {});
          } finally {
            token = uid = "";
            msg.textContent = t("Signed out.", "تم الخروج.");
            login();
          }
        });
      });
      button(t("Create account", "إنشاء حساب"), async () => {
        const body = { email: email.value.trim(), password: pass.value };
        pass.value = "";
        await api("/auth/v1/signup", body);
        msg.textContent = t(
          "Check your email for confirmation, then sign in.",
          "تحقق من بريدك ثم سجّل الدخول.",
        );
      });
    }
    login();
  } catch {}
};
