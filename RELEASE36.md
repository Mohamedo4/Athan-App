# Lumberton 36

## Website
Use Tools in the phone Mushaf to change spacing and page size. Focus closes the controls. Tap near the middle to hide or restore the bottom bar, press a verse for half a second for study, and tap its number to bookmark. Translation uses Muhammad Asad when available online. Full page keeps the original line breaks. Large and Extra large reflow. Desktop keeps the two-page option. Audio choices in Reminders affect in-page playback with audio enabled. Web push uses the system sound.

Owner review flags changes of at least ten minutes. Verify against the printed sheet before publishing. Undo covers the last prayer change saved in that browser and checks for subsequent edits. The page preview is illustrative. Notifications already sent cannot be undone. Check any previously scheduled alerts in OneSignal after corrections.

## Quality checks
The Pages build checks local files, offline assets, verse and page counts, dated schedule ordering and near-term coverage. See Actions for warnings. The dashboard warns when 14 or fewer consecutive calendar days remain. For interactive tests run the following from a fresh checkout on a development computer. Tests block external calls and never sign in.

    python3 -m venv .venv
    .venv/bin/python -m pip install playwright
    .venv/bin/python -m playwright install --with-deps chromium webkit
    .venv/bin/python quality36/browser.py chromium
    .venv/bin/python quality36/browser.py webkit

Use a real phone as well. Check the first page, a dense page, the last page, phone rotation, night mode, returning from a subtopic, reading an ayah during recitation and recovering a draft. Verify the new website version after deployment. No database migration is required for an existing 35 installation.

## Optional device companions
These are separate source projects. They are not installed by the website. Confirm recording attribution and redistribution rights before distributing binaries. Both read the published calendar and public prayer corrections. Disable duplicate website Athan alerts on a device when using a companion.

### Windows
Use a fresh copy of the repository on the PC with Python 3.11 or newer. Install timezone data with py -m pip install tzdata. Run py companion36/windows.py to test. It plays the four takbirs at the published time. Change each prayer in %LOCALAPPDATA%/Lumberton36/preferences.json to short, full, system or off and restart. To run without a browser, set a Windows Task Scheduler action at sign-in to run python.exe with the absolute, quoted path to windows.py, only while logged on. Select no time limit for the task. The PC needs to be awake and have an active audio device. Disable the task and stop the script to turn it off. It refreshes every 10 minutes and skips missed alerts older than 45 seconds.

### Native iPhone and Android builds
Install Node 22+, FFmpeg, Python and the relevant platform SDK. Work in companion36. Use a bundle ID you control before distribution. The example ID is a placeholder.

    npm install
    npm run build
    npx cap add android
    python3 audio.py
    npm run sync
    npx cap open android

For Android enable notification permissions. Check exact alarm support in the device settings and platform project before relying on timing. The full recording is offered as a channel sound only. Android may shorten or mute it. Use a test device before community distribution.

For iPhone use macOS and Xcode. After npm install and npm run build, run npx cap add ios, python3 audio.py, npm run sync and npx cap open ios. Add takbir.wav to the App target in Xcode and confirm Copy Bundle Resources includes it once. Set signing, install on device, allow notifications and select alerts. The shorter file uses a tempo adjustment without cutting off words. Respect silent mode and Focus. There is no full-length automatic iPhone notification.

Both platforms schedule seven local days after pressing Refresh and schedule. Refresh after timetable changes, timezone changes or revoked permissions and at least weekly. Check notification permissions, sound channel and device state if alerts are late. Replacing a schedule cancels previous local reminders first. If scheduling fails, refresh again and check the confirmation. The companion has no owner login or private API key.
