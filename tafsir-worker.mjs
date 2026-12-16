// Optional Cloudflare Worker. Set secrets only in the worker environment.
let token,
  expires = 0;
export default {
  async fetch(request, env) {
    const origin = env.SITE_ORIGIN || "https://mohamedo4.github.io";
    const headers = {
      "access-control-allow-origin": origin,
      "content-type": "application/json",
      "cache-control": "no-store",
    };
    const path = new URL(request.url).pathname;
    const match =
      /^\/tafsirs\/(817|16|91|169)\/by_ayah\/([1-9]\d{0,2}):([1-9]\d{0,2})$/.exec(
        path,
      );
    if (
      request.method !== "GET" ||
      request.headers.get("Origin") !== origin ||
      !match ||
      +match[2] > 114 ||
      +match[3] > 286
    )
      return new Response("{}", { status: 403, headers });
    try {
      if (!token || Date.now() > expires) {
        const auth = await fetch(
          "https://oauth2.quran.foundation/oauth2/token",
          {
            method: "POST",
            headers: {
              Authorization: "Basic " + btoa(env.QF_ID + ":" + env.QF_SECRET),
              "Content-Type": "application/x-www-form-urlencoded",
            },
            body: new URLSearchParams({
              grant_type: "client_credentials",
              scope: env.QF_SCOPE,
            }),
          },
        );
        if (!auth.ok) throw Error();
        const data = await auth.json();
        if (!data.access_token || !data.expires_in) throw Error();
        token = data.access_token;
        expires = Date.now() + 1000 * (Number(data.expires_in) - 90);
      }
      const result = await fetch(
        "https://apis.quran.foundation/content/api/v4" + path,
        { headers: { "x-auth-token": token, "x-client-id": env.QF_ID } },
      );
      if (result.status === 401) expires = 0;
      if (!result.ok) throw Error();
      return new Response(JSON.stringify(await result.json()), { headers });
    } catch {
      return new Response("{}", { headers, status: 502 });
    }
  },
};
