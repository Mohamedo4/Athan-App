# Islamic Center of Lumberton · Update 11

Run one installer only. Copy the entire Deploy-Lumberton-11.txt into a Codespaces Bash terminal or upload Lumberton-11.zip and run python3 Lumberton-11.zip in the repository root.

The script checks the repository, works in an isolated checkout, validates JavaScript and pushes a normal commit to main. It uses the existing Version 9 or 10 on main. If neither is on main it uses the latest numbered Version 9 branch and merges main before pushing. It stops on conflicts or branch protection. The existing Publish Lumberton website workflow handles GitHub Pages. Check Actions for the result. No local preview runs.

## Changes

- Embedded screens are hidden until the requested section has been set up. Full-screen masjid display mode is unaffected.
- Tools → Tasbeeh has a separate locally saved manual counter for each phrase and an automatic 33/33/34 routine after prayer. Undo corrects totals. Reset clears the current round while keeping statistics. Days use the device calendar. Sound is optional and vibration is offered where supported. This is an independent design inspired by https://mytasbih.com/. The routine cites https://sunnah.com/muslim:596a.
- The reader and Hifz share the same tafsir panel. English shows the Rowwad Translation Center translation from QuranEnc and optional notes, followed by commentary from Tazkirul Quran. Arabic displays the original ayah with Al-Muyassar. Longer passages can be expanded without rewriting the author's words.
- The books tab presents the Arabic text of as-Sa‘di or the English abridged Ibn Kathir from Quran.com. As-Sa‘di in English opens separately on Tafseer.in at the selected verse. It is a digitized translation with incomplete coverage, not an automatic translation. The Kalamullah collection is an additional external link provided by the center. Confirm that it opens on your network. Verify book excerpts with a teacher and the printed edition.
- The browser uses Quran.com v4. The optional worker in tafsir-worker.mjs also supports resources 91 and 169. If you previously deployed a separate worker, update that deployment and keep credentials there. The default direct endpoint is deprecated. See https://api-docs.quran.foundation/docs/quickstart/migration/ for the supported backend.
