# Hifz & Revision | الحفظ والمراجعة

## Review in Codespaces

Upload Lumberton-Code-9.zip to the Athan-App repository root or its Athanapp folder. Leave the ZIP closed. Stop the old preview with Ctrl+C. Run the following command in a Bash terminal.

    cd "$(git rev-parse --show-toplevel)" && python3 "$(find . -maxdepth 3 -iname 'Lumberton-Code-9*.zip' -print -quit)" --push --preview

This script uses Version 8 on main if present. Otherwise it uses the most recent numbered lumberton-v8-* branch on origin. It creates a separate worktree, commits the Hifz update, pushes a new lumberton-v9-* review branch and starts port 8000. Omit --push to keep the branch local. It does not change main. Use the printed comparison URL to inspect changes before merging. If Version 8 is still unmerged, the Version 9 comparison includes both releases. Merge just Version 9 in that case.

Open Ports → 8000 → Open in Browser. Keep preview visibility private. If 8000 is occupied, use the printed preview command with port 8001. Press Ctrl+C to stop. Production services are not connected to this preview.

## Practice

- Open Tools → Hifz & Revision. On a phone use Menu → Islamic tools. You can also choose Quran → Memorize beside any ayah.
- Choose passage → Ayah range → Al-Mulk → 1 through 10. Start practice immediately or choose a goal and save a plan. A finish date overrides the daily count. Saving another plan replaces the active plan and keeps each ayah's review history.
- Choose Read, Blur, Blank words, Word by word, Complete the ayah or Gradual hiding. Tap Next word for a hint. Gradual hiding uses your last rating and the Hide more button.
- Change the view between one ayah, nearby ayahs and a continuous page. Page view uses the 604-page index with flowing lines. Choosing a verse outside the current queue switches the queue to that page.
- In Reciter, repeats & preferences, choose one of seven reciters, playback speed, plays per ayah, pause and number of rounds. Listen starts at the current verse. Later rounds start at the beginning of the queue.
- Rate recall after reciting. Forgot is due immediately, Difficult tomorrow, Good in 3 days and Memorized in 7 days. Repeated successful scheduled reviews double the interval up to 90 days. Random test uses memorized ayahs or the current queue when none have been marked.
- Tap a colored segment for an explanation. Lessons include 17 annotation categories, examples and self-tests. Have a qualified teacher review pronunciation. This is an introduction to the color annotations, not a complete Tajweed course.
- Focus hides site navigation, using native fullscreen where supported. The optional timer stops model audio at the end. Microphone access requires a secure browser context and permission. One clip of up to three minutes is held temporarily. It is never included in progress backups. Exit Hifz or use Discard to clear the recording. No voice recognition or automated scoring is active.
- Progress saves to the current browser and site address. A Codespaces preview and the published website have separate storage. On a shared device use separate browser profiles. Clearing site data erases local progress.

## Optional account backup

Guests need no setup. For online backups, run hifz.sql in the Supabase SQL editor for the existing center project. Review Supabase email authentication and confirmation settings. Set the site URL to https://mohamedo4.github.io/Athan-App/ or the actual production URL. Keep HUB_URL and HUB_KEY in the existing GitHub Actions variables. Use only the sb_publishable_ key. Never add a service-role key to this site. Re-run the Pages workflow after changing configuration.

Under Your progress, create an account, confirm your email if prompted, sign in, then explicitly save or restore. This is manual backup and restore. There is no automatic merging between devices. A restore replaces the current browser's progress and reloads the homepage. Passwords and tokens are not written to browser storage by the Hifz module. Test the access policy with two separate test accounts before rollout. Do not give staff privileges to students. This release does not create classes, school records or teacher access.

## Code and data

The ZIP contains an installer and source files for an existing Version 8 repository. Edit hub/hifz/hifz.js for session behavior, rules.js for explanations, style.css for presentation, account.js for optional backup and hifz.sql for database access. The installer connects the feature in index.html, hub/v8/app.js and hub/tools.js. The prayer timetable, existing school form, alerts and donation destinations retain their Version 8 settings.

The local index uses surah counts, page boundaries and juz starts from Al Quran Cloud. Text is fetched from https://api.alquran.cloud/v1/quran/quran-tajweed with quran-uthmani as a fallback. The Arabic text and Tajweed colors require online access. Explanation reference: https://alquran.cloud/tajweed-guide. Audio streams from https://everyayah.com. Tafsir uses the existing spa5k/tafsir_api collections for Ibn Kathir in English and Al-Muyassar in Arabic. Third-party outages can interrupt playback or commentary.
