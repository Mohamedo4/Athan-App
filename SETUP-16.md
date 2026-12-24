# Islamic Center of Lumberton • Release 16
Use one installer. Upload Lumberton-16.zip anywhere inside the Athan-App Codespace, open its terminal and run the following command.

```bash
cd /workspaces/Athan-App && python3 "$(find . -type f -iname 'Lumberton-16*.zip' -print -quit)"
```

Alternatively upload Deploy-Lumberton-16.txt and run it with bash. Both contain identical code and data. The script checks seven original files against the handoff and pushes one commit to main from a temporary worktree. Local changes stay on your current branch. Do not commit the installer or other downloaded files. If branch protection rejects the push, main remains unchanged. Check Publish Lumberton website in Actions and the github-pages deployment. To undo, revert just that commit on an up-to-date main. No database setup is required for reading.

## Homepage
Keep prayer times first. Events use the existing schedule. The notice area stays compact when empty. For static announcements, edit hub/reader16/notices.json on main. Use an array of objects with topic (general, taraweeh or eid), en, ar and expires (YYYY-MM-DD, inclusive in Lumberton). Use confirmed information only, one entry per topic.

Optional owner publishing uses the existing SETUP-15.md owner.sql, owner account and HUB_URL and HUB_KEY configuration. Use only the publishable key for HUB_KEY. Run notice16.sql once in the Supabase SQL Editor after owner.sql. Confirm signed-out visitors can read active notices and that a non-owner cannot publish. In hub/v8/owner.html sign in and review a homepage update. This replaces one topic without sending a phone notification. Blank text in both languages removes the database entry. Database entries take precedence over static entries. Refresh to see changes immediately. This SQL is separate from GitHub deployment. No new credentials are bundled.

## Review before launch
Check offline status after opening Quran online over HTTPS. Reload offline on the same device. Storage can be cleared. Reading position, bookmarks and 30-juz progress are local to the browser. Audio, translation, tafsir, colored tajweed and live data need connectivity. Recitation advances between separate recordings, so gaps are possible. Test pinch and swipes on iPhone and Android. Verify prayer times against the center timetable in both clock formats. Existing WebP images are reused for two large hall photos.

## Text and layout
The numbered Arabic text is the unchanged Tanzil Uthmani download with its notice in hub/reader16/quran.txt. See https://tanzil.net/ and https://tanzil.net/docs/Text_License (CC BY 3.0). Page and juz starts use https://tanzil.net/res/text/metadata/quran-data.xml from Tanzil. Numeric line divisions were aligned to the reference at https://github.com/blueheron786/line-by-line-quran/blob/main/pages.json with a split word at 5:52 kept together. Amiri Quran is bundled under the SIL Open Font License in OFL.txt. This is a typeset reading aid. Glyph spacing and marks can differ from a printed Madinah Mushaf. Have a qualified reviewer check the pages and online tajweed before relying on them for teaching. Reading mode uses Al Quran Cloud for optional Muhammad Asad English and tajweed, EveryAyah for recitation and the existing tafsir tool.
