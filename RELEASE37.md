# Lumberton 37

Apply one patch through the existing Center manager. No new secrets, SQL, npm installs or workflow edits are needed. This updates the public site only. The personal iPhone project is separate.

## Verify after deployment

- Check that the public release marker matches main using git center status. Open the installed app online and reload after its service worker updates. Keep existing bookmarks and storage.
- Check the current prayer, the monthly table and notices in both languages. The public feed uses icl_feed21 and the local notices file. Existing saved feed limits remain. The retired icl_notices16 endpoint is no longer requested.
- Try the cards in Tools and Services, reduced motion, browser back, keyboard focus, and a small phone in portrait and landscape. The prayer board and Arabic reading surface stay steady.
- Open Quran while online and wait for the saved text message before trying offline. Test audio and tafsir online. The new worker carries forward the previous saved Mushaf on upgrades. Live changes still require a network connection.
- Retest the public URL in DebugBear using the original profile. Compare the median of three runs. Lab results vary. Check the actual screen and accessibility separately.

## Maintenance

- The previous read29, main30, polish32, polish33, finish36 and public28 styles are consolidated in hub/v8/layout37.css alongside the shared homepage styles formerly in reader36.css. Edit the readable JS and CSS. No inactive owner files were removed.
- build37.py writes pre-minified copies to the temporary Pages output only if the source hash matches. Run python3 build37.py /path/to/esbuild with esbuild 0.28.2 to refresh optimized37 after source changes. For a new release bump cache and worker references together.
- The opening Arabic line uses a small subset of the existing Amiri font. Its license is in hub/v8/assets/opening37-OFL.txt. The full Arabic font remains available.
- Run python3 quality36/check.py and python3 quality36/browser.py chromium from the repository root with Playwright and Chromium installed.
