# Islamic Center of Lumberton · Tafsir update

Upload Lumberton-Code-10.zip into the Athan-App Codespace. Run from the project root.

    python3 "$(find . -maxdepth 3 -iname 'Lumberton-Code-10*.zip' -print -quit)" --push --preview

The installer reads main when it contains Version 9. Otherwise it uses the latest numbered lumberton-v9-* review branch. It commits in a separate worktree. Skip --push to keep the review local. The preview starts on the first free port from 8010 to 8030. Open Ports → Open in Browser. Stop with Ctrl+C. Use the printed GitHub comparison URL and inspect the changes before merging. If Version 9 is unmerged, the comparison includes it too. Merging into main triggers the existing GitHub Pages workflow. Check Actions → Publish Lumberton website.

## Review

Open Quran → Al-Fatihah → Tafseer on ayah 2. English uses Tazkirul Quran by Maulana Wahiduddin Khan. Its passage spans 1:2–7. Select العربية for التفسير الميسر. This is a separate work with its own verse boundaries. The rest of the site stays in your original language. The selected tafsir language is remembered locally on that site. Use Surah Tafseer to browse by passage or jump to any verse. Hifz uses the same controls.

The panel displays the source wording as plain text. It adds no generated commentary. English entries over 200 words and Arabic entries over 170 initially display an opening excerpt ending at a sentence boundary after about 115 words where possible. Read full tafsir reveals the rest. Shorter entries stay intact. No words are added to meet a minimum length. Grouped explanations show the source's verse range. Verify the wording via Read on Quran.com. Ask the center's imam to review the selected works before publication.

## Source and maintenance

The GitHub-hosted commentary files are removed from the reader and Hifz. The browser requests Quran.com resource 817 or 16 by ayah. It checks the edition ID, slug and included verse keys before displaying text. This checks attribution and verse alignment, not religious interpretation. A source link remains if a request fails. The site itself stays on GitHub Pages.

Quran Foundation has deprecated its public api.quran.com v4 endpoints. No secret is needed to use this release with the still-available endpoint. For the supported service use https://api-docs.quran.foundation/docs/quickstart/migration/ and the optional tafsir-worker.mjs. This file is outside the published site. It has not been connected to a production account.

1. Create a backend application with Quran Foundation. Use the production content scope granted for tafsir access.
2. Deploy tafsir-worker.mjs as a separate Cloudflare Worker. Configure QF_ID, QF_SECRET and QF_SCOPE in the worker environment. Store the client secret as a worker secret. Never paste credentials into GitHub Pages or the browser. SITE_ORIGIN defaults to https://mohamedo4.github.io (no path). Set appropriate request limits in the provider console.
3. In hub/tafsir/panel.js change the api constant to the worker HTTPS origin without a trailing slash or path. Test from the allowed site origin. Confirm the response still includes verses, resource_id, slug and text. Check 1:2, 2:255 and 67:1 in both languages. Until configured, the optional worker is unused.
