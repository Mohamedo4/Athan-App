# Center 35

Use the existing version 34 site and Center manager. Run git center review. In the existing Supabase project with backend 22 installed, run all of Setup35.sql as one query. Keep the existing authentication and OneSignal settings. Run git center update and check the Pages workflow. A website rollback leaves the database migration in place.

## Check after deployment

- Open the homepage and TV on separate devices. Verify the published timetable against the printed sheet. The dashboard checks ordering only. The date-specific override must be published before other screens see it. Check scheduled alerts separately in OneSignal. Previously scheduled notifications are not rewritten here.
- In Ask the center try “When is Maghreb?”, “Fajr iqamah tomorrow” and “متى المغرب؟”. Check a question outside this list goes to human help. No external AI service is called.
- Make a private draft, wait for the saved message, sign back in and recover it. There is one recovery slot per owner per form. A newer save replaces the older one. Avoid editing the same draft in two tabs. Uploaded spreadsheets and student forms are excluded.
- Check a published change in a second tab. Broadcast carries empty refresh messages. Existing API permissions control what can be read. If a socket is blocked the site still refreshes periodically. Active editors and open RSVP forms should be reopened after saving to see changes.
- Reopen the home screen after the new service worker has installed and loaded online. Disconnect and check the saved schedule age. Public event fallback lasts at most 24 hours and respects end times. Reconnect to update. Audio, private pages and form submissions require a connection.
- In Overview expand Health & restore. Review prior versions before restoring. History covers changes after installation and shows the latest 40 revisions. The JSON download covers public settings and prayer overrides only. Arrange independent database backups through the project owner. Keep private exports outside the repository.

## Search and domain

Check llms.txt, sitemap.xml and the six bilingual pages under the published project URL. Verify the URL-prefix property in Google Search Console with your own HTML meta tag inside the head of index.html, then submit sitemap.xml. Indexing is up to the search provider.

The current public address remains https://mohamedo4.github.io/Athan-App/. Only after domain ownership, DNS, Pages configuration and HTTPS have been verified, change the public base in build35.py and the metadata in index.html to the final URL including its trailing slash. Review notification origin, redirect URLs, installed apps and any hardcoded host checks before migration. Existing push subscriptions and local preferences are origin-specific.
