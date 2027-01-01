Prime Tube, portable copy for Windows
================================

Run Prime Tube.exe. Prime Tube keeps everything it writes in this folder:

  data\        your library, history, settings and the web view's cache
  Downloads\   downloads, until you pick another folder in Settings

Move the folder, keep it on a USB drive or delete it when you're done. Keys for
Sync and Last.fm stay in this computer's Credential Manager, named after this
copy, so the folder carries none. On another computer, Sync asks you to link
this device again.

Before deleting the folder, open Settings > About > Remove Prime Tube's traces from
this PC to remove those keys and Prime Tube's notification entry.

Updates: a portable copy doesn't update itself. Unzip the new version over
this folder; data\ and Downloads\ stay.

Prime Tube needs the Microsoft Edge WebView2 Runtime, which Windows 10 and 11
usually have. Links from the browser extension and primetube:// links open the
installed Prime Tube, not a portable copy.

Keep the empty file named "portable" next to Prime Tube.exe: without it, Prime Tube uses
the same folders as the installed app.
