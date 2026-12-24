# Islamic Center of Lumberton · Owner dashboard 22

This update targets Mohamedo4/Athan-App version 21. Keep your existing Supabase project, owner account and OneSignal app. These steps publish to main. Allow time to test before a service. No message is sent by installing the code.

## 1. Prepare Supabase

Back up your existing project first. Open SQL Editor in the project that already handles the owner login. Paste the full Lumberton-Backend-22.sql in a new query and run it. The transaction includes the version 21 post setup, keeps the original owner and existing records, and creates private tables with restricted access. If it cannot find an owner, stop and verify the project. Do not rerun owner.sql or replace your owner ID.

## 2. Enable the new sender

In the same project's Edge Functions, create a function via the editor named announce22. Replace index.ts with the full contents of announce22.ts or the ZIP's supabase/functions/announce22/index.ts. Deploy. Keep the existing announce function. Use the same authentication configuration as the working owner sender. The new function checks the signed-in owner's permission through icl_report before contacting OneSignal.

In Edge Functions → Secrets, check ONESIGNAL_APP_ID (public app UUID) and ONESIGNAL_REST_API_KEY (private app key). If you ever pasted the private key into a public variable or screenshot, replace it, update the secret in both Supabase and GitHub Actions, then revoke the old key. Never put it in the ZIP, GitHub variables or a message. Existing GitHub repository variables HUB_URL, HUB_KEY (publishable), SCHOOL_FORM_ID and ONESIGNAL_APP_ID stay in place.

## 3. Publish from Codespaces

Upload Lumberton-22.zip at the top of Athan-App. Leave it zipped. In the terminal run

    cd "$(git rev-parse --show-toplevel)" && python3 Lumberton-22.zip

The installer fetches main, checks the affected files, builds a commit in a temporary worktree and pushes to main. It leaves the current branch and uncommitted files alone. Save the printed commit ID. If the version check fails, do not force a push. If a protected branch rejects the push, use the printed commit ID to create a branch in this Codespace and open a pull request.

If ZIP download fails, upload Deploy-Lumberton-22.txt instead and run bash Deploy-Lumberton-22.txt in that folder. Only use one installer. Both contain the same files.

Check GitHub Actions → Publish Lumberton website. Once green, reload https://mohamedo4.github.io/Athan-App/hub/v8/owner.html and sign in. A public login screen is expected. On narrow screens swipe the navigation horizontally.

## 4. Check before inviting submissions

- Open Security and look for your dashboard session. Changes and dashboard openings are logged. For failed login attempts see Supabase Auth logs. The page signs out after 15 minutes.
- Save a draft post with a unique test title. Open the public homepage in a private window. The draft must stay private. The dashboard tracks aggregate opens and screen sizes, not visitor identities. Repeat views count. Counts can be affected by blockers, bots and opt-outs.
- Under Website settings, enable the contact form if wanted. For school requests choose Private dashboard and save only when ready. Until then Formspree remains the configured destination. Earlier submissions stay in Formspree. If the site cannot verify the setting it pauses registration. Use a fictional test and your own email before handling student information. Verify in School, then delete the test. Only the owner should have access. Collect the minimum required and remove records when no longer needed.
- Enrollment is manual. Add a record for each child. Record attendance by date and payment status by month. Tuition is a ledger. It does not charge families or reconcile donations. Never enter card information. Deleting a student deletes related attendance and ledger entries.
- Publish an event to Homepage or Both and set a seat limit in Events & RSVPs. Set zero to close. Public submissions are unverified. The database checks capacity, duplicate emails per event and a basic email submission limit. Review submissions and add bot protection before wide promotion. Delete a reservation to release its seat.
- Only use photos cleared for public display. Three homepage slots and three shared post slots are public even when attached to a draft. Replacing a slot updates every use on reload. Homepage messages support **bold** and _italics_. TV posts show titles. Remote TV settings refresh about once a minute on connected screens.
- Check the selected day's prayer times against the center's timetable. Blank fields restore defaults. Only iqamah and Friday khutbah have date overrides. General information may still describe regular hours. Change times more than 36 hours ahead. Check queued alerts in OneSignal separately, especially after schedule changes or connection issues. The scheduler uses the base timetable when overrides are unavailable. Website schedule changes do not cancel earlier messages.
- Push notifications are separate from homepage publishing. Leave the date blank for immediate delivery. Scheduling uses Eastern time, up to 28 days. Use OneSignal for cancellations and for a private test audience. The dashboard sends to the selected category. Never send a public test. Delivery reports show provider counts, not proof of receipt. If a result is unclear, check OneSignal before retrying. The push-enabled estimate counts participating browsers seen that day.

## Rollback

If needed, revert the printed install commit on main through GitHub or a clean worktree and redeploy. Leave the database intact so private records are preserved. Cancel pending messages separately in OneSignal. A code rollback does not undo sent messages or delete private data.
