# Islamic Center of Lumberton • Notifications

## Website and prayer schedule

The installer updates main. Wait for Publish Lumberton website in GitHub Actions. Keep ONESIGNAL_APP_ID in GitHub repository variables and ONESIGNAL_REST_API_KEY in GitHub repository secrets. Replace any previously exposed API key in OneSignal and update the secret. Never commit private keys.

1. Open https://mohamedo4.github.io/Athan-App/ on the phone. On iOS 16.4 or later add the site to the Home Screen from Safari and launch the icon. On Android use Chrome.
2. Choose Prayer times → Reminders. Review the nine switches and individual prayers. Tap Enable background notifications and allow the prompt. Page alerts only work while the site is open. The Test alert button tests local notifications only.
3. Existing subscribers should reopen the site on each device. Old prayer preferences are read from local storage. Opening the updated site enrolls subscribed devices in the checked categories. The default new settings are Athan, Iqamah, Friday, masjid, Ramadan/Eid and emergency. The early, daily and school options start off. Give changes time to sync. Old scheduled messages can remain in the queue for 36 hours.
4. In OneSignal check Audience → Subscriptions. On your own test user look for iclPrayer and iclNews. Fresh defaults with all five prayers selected give 127 and 51. If missing, check tag limits and subscription status. Test with just your own test subscription via OneSignal before announcing availability. Do not broadcast a test to the congregation.
5. Run Schedule Daily Prayer Push Notifications once on main after subscribing. This queues real alerts to eligible users. Inspect the Run Scheduler log. It uses prayer/events.py and queues the next 36 hours twice daily. If the feed is down, check the failed run and retry once the feed returns. Scheduling depends on OneSignal quotas, connectivity and device settings. Delivery is never guaranteed.
6. Early means 10 minutes before each selected Athan. Friday is 12:30 PM for the 1 PM khutbah. The daily reflections rotate at 8 AM. All times follow America/New_York. These times can be changed in schedule_prayers.py and the matching labels in index.html. The other four categories are sent manually through the owner page. Sending to everyone directly in OneSignal bypasses the category filters.

## Owner dashboard • one-time setup

This part needs a Supabase project you control. Existing owner reporting can be reused. Never send your passwords or keys in chat.

1. Open https://supabase.com/dashboard. Create a project if needed. In Authentication → Users create your own email/password user, confirm it and copy its user UUID. Use a unique password. If already set up, keep your existing owner.
2. In SQL Editor paste the contents of owner.sql from the repository root. Replace REPLACE_WITH_OWNER_UUID in the editor with your own Supabase user UUID, then run it. This designates ONE owner. Do not run with someone else's UUID. If you already installed owner.sql you can skip this. The icl_report function is the ownership check for both the report and the sender. Keep the permission checks intact.
3. In Supabase Edge Functions → Secrets add ONESIGNAL_APP_ID (public ID) and ONESIGNAL_REST_API_KEY (private App API key for this same OneSignal app). GitHub secrets are separate. Keep the private key out of source code. Use only a trusted project where only authorized admins can manage functions.
4. In Supabase Edge Functions → Deploy a new function → Via Editor, name it announce. Replace index.ts completely with supabase/functions/announce/index.ts from the updated repository. Deploy with JWT verification enabled. The function checks the signed-in caller through the owner-only database function before sending. If you see a 401 check your session and project settings. Never remove the owner check.
5. In GitHub → Settings → Secrets and variables → Actions → Variables set HUB_URL to https://YOUR-PROJECT-REF.supabase.co and HUB_KEY to the project's public sb_publishable_ key. Never enter a secret or service-role key here. This also enables existing aggregate page view reporting and any existing features using hub/config.json. Review the center privacy notice before enabling.
6. Run Publish Lumberton website again on main. Sign in at https://mohamedo4.github.io/Athan-App/hub/v8/owner.html . Anyone with the address can see the sign-in form. Only the designated owner can load reports and send through the function. Check with a non-owner account before launch. Sign out when finished. The page signs out after 15 minutes.
7. Choose a category, write the title and message in the language you want delivered, review the audience and confirm. Messages are sent immediately. The four groups are Masjid, School, Ramadan/Eid and Emergency. Only subscribed devices with matching preferences are targeted. Verify acceptance in OneSignal Messages. Never rely on push alone in an emergency.

## Audio

With the website visible, enable Athan audio by tapping the control and let the sample play. On a locked screen the OS chooses the web alert sound. Opening an Athan push takes you to the Play Athan button. A tap is needed for playback. Preview the player at https://mohamedo4.github.io/Athan-App/?listen=1 after publishing.

The optional Lumberton-Takbirs.wav is a 28.3-second mono PCM adaptation for a future native app. It is not activated by this website. For iOS bundle it in the signed app and specify ios_sound. For Android package it as a lowercase raw resource and use a dedicated notification channel with sound. Native push setup and user permission are required. Silent mode and system settings apply. Only use the sound for Athan.
Recording by ejaz215, https://commons.wikimedia.org/wiki/File:33937_ejaz215_call-to-prayer-from-the-prophet-s-mo.ogg under CC BY 3.0 https://creativecommons.org/licenses/by/3.0/ . Excerpt, pitch, EQ and tempo adjusted.
