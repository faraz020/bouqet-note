# A bouquet & a note

A small, responsive gift page: the original pink lily bouquet and blue butterfly, a personal note, and **Car's Outside by James Arthur**, starting at **2:47**.

## Deploy to Vercel

Import this repository in Vercel. Choose **Other** as the framework preset, leave the build command empty, and use the repository root (`.`) as the output directory. There is no build step, backend, environment variable, or npm dependency. Vercel serves `index.html` directly.

## Preview locally

Run `python -m http.server 8080` in this folder and visit `http://localhost:8080`. Use HTTP rather than opening the file directly so the YouTube player has a valid origin.

## Music

The opening button reveals the note and requests playback from the official YouTube player at 167 seconds. If the official lyric video is unavailable, it tries the label-provided audio version. Some browsers require tapping the player's play button. The player remains visible while playing; closing the music panel pauses it. A direct YouTube link starts at the same point if embedding is unavailable. No song recording is downloaded or redistributed. YouTube playback requires an internet connection and can depend on regional availability. During the local Chrome test, YouTube returned “video unavailable” for both official embeds; the fallback link remains usable. Playback on the eventual Vercel domain has not been verified.

## Bouquet source & credits

The animation is rendered from **Halil Çolak's Lilyum Buketi**, downloaded from:

- Source page: https://halilcolak.vercel.app/kaynak-kodlar/lilyum-buketi
- Original Python file: https://halilcolak.vercel.app/kaynak-kodlar/lilyum-buketi/lily_bouquet.py
- Creator: https://github.com/Halil-Colak

`lily_bouquet.py` is preserved as downloaded. `render_bouquet.py` renders its original geometry, shading, intro, camera movement, and butterfly into `bouquet.mp4` and `bouquet.webp`. The renderer omits the desktop diagnostic HUD; the dedication is accessible HTML beside the animation. After the initial bloom, the web page loops only the 11-second rotation. Motion preferences are respected, with a still bouquet shown for reduced motion; the replay button can still be used explicitly.

To regenerate the bouquet, install Python dependencies (`numpy pygame-ce pillow`), install FFmpeg, and run `python render_bouquet.py`. These tools are needed only to regenerate assets, not to host the site.

Typography: Cormorant Garamond and DM Sans via Google Fonts, with local serif and sans-serif fallbacks.

The original artwork/code belongs to its creator. No license is asserted over the upstream code. This repository does not contain the earlier garden project or personal photographs. The page asks search engines not to index it; the website and repository remain accessible to anyone with their links.
