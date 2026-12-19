# Test your devices • Islamic Center of Lumberton

## 1. Install and test this device

Open Deploy-Lumberton-15.txt, copy all the text, paste once in the Athan-App Codespaces terminal and press Enter. The installer checks the version 14 files, commits only the update in a separate worktree and pushes main. Wait for Publish Lumberton website to turn green at https://github.com/Mohamedo4/Athan-App/actions.

Go to https://mohamedo4.github.io/Athan-App/ → Prayer times → Reminders. Press Test alert twice. A numbered confirmation should appear for each press. The computer may group or silence pop-ups. Check Windows notification center with Win + N. Check Settings → System → Notifications, Do not disturb, browser notifications and site permissions if the tests appear only inside the page.

## 2. Register your own devices

On each device including your computer, enable background notifications and allow the browser prompt. On iPhone use iOS 16.4 or higher and open the site from its Home Screen icon after adding it in Safari. On Android use Chrome.

On each device go to Prayer times → Reminders → Test my other devices → Copy this device’s ID. This copies a OneSignal subscription ID for this browser. Save it privately. Never paste it into ONESIGNAL_APP_ID. You only need the IDs for devices you own and want to receive private tests. Signing into the same browser account does not link subscriptions.

## 3. Connect Supabase once

If your version 14 owner dashboard already works, reuse that Supabase project and skip to step 4. Otherwise follow these steps. The announcement function is optional.

1. In https://supabase.com/dashboard create or select your project. In Authentication → Users create your confirmed email/password account and copy its user UUID.
2. In SQL Editor paste https://github.com/Mohamedo4/Athan-App/blob/main/owner.sql (copy the file contents). Replace REPLACE_WITH_OWNER_UUID only in the editor with your own Supabase user UUID and run it. This assigns a single owner. Do not replace an existing owner unless intended.
3. In https://github.com/Mohamedo4/Athan-App/settings/variables/actions add HUB_URL with your project URL like https://YOUR-REF.supabase.co without a trailing slash. Set HUB_KEY to the public sb_publishable_ key. Never put a service role key or OneSignal private key here. Re-run Publish Lumberton website on main. This also connects the existing aggregate visitor counter, so review the center’s privacy notice.

## 4. Configure the private test sender

1. Open Supabase → Edge Functions → Secrets. Add ICL_TEST_DEVICES with your subscription IDs separated by commas, up to six. Use only your own devices. Add ONESIGNAL_APP_ID and ONESIGNAL_REST_API_KEY for the same OneSignal app if missing. These are separate from GitHub secrets. Use the current private key and rotate any exposed key. Keep private keys out of chat and source code.
2. Open https://github.com/Mohamedo4/Athan-App/blob/main/supabase/functions/device-test/index.ts after the update is published. Copy the file contents.
3. In Supabase → Edge Functions → Deploy a new function → Via Editor name it device-test and replace index.ts with the copied code. Deploy with JWT verification enabled. The function checks the caller through the owner-only icl_report function before sending. Never remove the owner check.
4. On the computer reload the site. Open Prayer times → Reminders → Test my other devices. Sign in using your Supabase owner email and password. The ready message confirms configuration without sending a push.
5. Press Test alert. This browser runs the local test and OneSignal receives a request for the other registered IDs. Verify it on the phone. The remote test expires after two minutes. Acceptance does not guarantee delivery. Check the message in OneSignal and the phone’s Focus settings if needed. The site does not send an announcement or play Athan audio during this test.
6. The private test session ends after 15 minutes, reload or sign-out. Other visitors get local tests only. If you reinstall the Home Screen app, clear browser data or resubscribe, copy the new ID and update ICL_TEST_DEVICES. Remove any device you no longer control.

Official references
- https://documentation.onesignal.com/docs/en/web-sdk-reference
- https://documentation.onesignal.com/reference/push-notification
- https://supabase.com/docs/guides/functions/quickstart-dashboard
