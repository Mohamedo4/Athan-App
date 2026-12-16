# Islamic Center of Lumberton · Release 8

## Review and publish

Upload Lumberton-Code-8.zip into the Athan-App Codespace. Run the command below from the repository root. Omit --push if you only want a local review branch.

    python3 "$(find . -maxdepth 3 -iname 'Lumberton-Code-8*.zip' -print -quit)" --push

The installer fetches main, creates a temporary worktree and commits only release files. It preserves the current branch and uncommitted files. It expects the existing Lumberton site, workflow, prayer and hub directories. Never run the ZIP as a shell script.

Run the printed preview command and open port 8000. Keep the port private. This preview uses the bundled calendar. Registration submission, background push and owner reporting are disabled in the preview. The Quran reader needs internet access.

Use the printed comparison URL to review changes. Create a pull request and merge only when ready. In Settings → Pages choose GitHub Actions. Watch Actions → Publish Lumberton website. Check the deployed site on both desktop and mobile. Revert the pull request to roll back.

## Existing site connections

- Keep the existing GitHub Actions variable SCHOOL_FORM_ID. Use only the public ID after /f/ in the center's Formspree address. Verify the destination inbox with fictional test data before inviting families. Tuition is $100 monthly through the existing Givebutter link or cash in person. The site does not reconcile payments.
- Keep ONESIGNAL_APP_ID as a repository variable and ONESIGNAL_REST_API_KEY as a repository secret. Check that the OneSignal site origin is https://mohamedo4.github.io and the worker is /Athan-App/prayer/OneSignalSDKWorker.js. The existing Schedule Daily Prayer Push Notifications workflow handles delivery. Use Reminders to opt in and select Athan, Iqamah or both. On iPhone open the installed Home Screen web app. Test the page alert separately from a scheduled background notification. A powered-down device cannot receive a live alert. The four-takbir recording requires an open page and audio permission. Background sound is controlled by the device.
- The existing tools run in same-site frames backed by center-template.html. Keep the existing hub files and their dependencies. The reader uses the existing surah index, online verse, audio and tafsir sources. Events and parent records retain the original hub backend requirements. The reporting SQL below only covers visit counts.
- The public homepage includes a separate display link. Use center.html?display=1 for a dedicated monitor.

## Owner reporting

1. Use the center's Supabase project. Create your own email and password account in Authentication → Users. Copy its user UUID.
2. Open owner.sql in the Supabase SQL editor. Replace REPLACE_WITH_OWNER_UUID there and run it. Keep your edited copy out of Git. Only that account may call the report function. Re-running with another UUID replaces the owner.
3. Under GitHub Settings → Secrets and variables → Actions → Variables set HUB_URL to your project URL and HUB_KEY to the public sb_publishable_ key. Never use a service role key. Re-run Publish Lumberton website.
4. Open https://mohamedo4.github.io/Athan-App/hub/v8/owner.html and sign in. The login URL is public. The report requires the designated account. Check denial with a different test user. The page signs out the API session immediately after retrieving a report. Close the page after reading.
5. The database counts homepage loads by Lumberton day. It stores no visitor names or IDs in the count table. Reloads and automated requests can inflate totals. The client skips Do Not Track and Global Privacy Control. Hosting providers may retain their own logs. Review the center's privacy notice before enabling counts.

## Schedule and editing

The original Pages workflow copies hub/ and runs prayer/events.py. This also invokes calendar_build.py to generate hub/v8/days.js and center.html. Each build refreshes the previous month, current month and next 12 months using the center's Athan+ widget x8K958Kp. The committed calendar.json contains January 2026 through December 2027. Future months appear when available from the provider. Live dated entries override the saved values. If a monthly request fails the build retains bundled dates. An outage of the daily source uses the bundled week for display where available. The separate push scheduler still requires the live feed.

Monthly Iqamah uses the center's stated offsets from Athan. Fajr adds 20 minutes, other prayers add 15 minutes and Ramadan Isha adds 30 minutes. Verify seasonal changes with the center. The Hijri date on the day card uses the browser's Umm al-Qura calendar and can differ from local announcements. Friday khutbah is shown separately. Use the timetable Print and Download PDF buttons for the selected month.

The React application is a formatted browser bundle in hub/v8/app.js. Search for k7, Nav6, toolPage and monthView. Edit hub/v8/site.css for appearance and calendar.js for print and PDF. The downloadable PDF is a one-page raster image. The on-screen table is accessible text. The full prior site is kept in center-template.html for services and display.
