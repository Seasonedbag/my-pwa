Actual — Offline PWA bundle
--------------------------------

What's included:
- index.html (PWA-ready)
- manifest.json
- service-worker.js (caches the listed files)
- /static/js/app.js  <-- the uploaded JS chunk was copied here
- /icons/icon-192.png and /icons/icon-512.png

How to run on a phone:
1) Transfer the build/ folder to a small web server (recommended) or to your PC and run:
   python -m http.server 3000
   Then open http://<your-pc-ip>:3000 on your phone's browser.
2) Open the site in Chrome on Android and choose "Add to Home screen".
3) Once added, the PWA will use the service worker to work offline.

Limitations / Notes:
- I included the uploaded JS file as /static/js/app.js. If the original app requires additional JS chunks, CSS, or media files that weren't provided, parts of the app may fail to run. To fully replicate the original offline build you should include all files from the original build/static/ directory (CSS, other JS chunks, media).
- PWAs generally require HTTPS or localhost for installation in many browsers.

If you want, I can:
- attempt to inline missing CSS into index.html,
- or package additional chunks if you upload them,
- or produce instructions to build a simple Android wrapper APK (WebView) so the app installs as a native app without HTTPS.
