# Prime Tube Desktop

**Prime Tube** is a free, open-source desktop video and music application for
Windows and Linux, built and maintained by **Prime Monir**.

- Website: https://primemonir.netlify.app
- Telegram: https://t.me/Primemonir
- YouTube: https://youtube.com/@pm-tech01
- Source: https://github.com/primemonir/PrimeTube-Desktop

## About the app

Prime Tube Desktop brings the Prime Tube experience to your computer:

- Watch videos and Shorts in a clean, fast, premium interface
- Music home with charts, moods and genres, playlists and a full player
- Subscriptions, library, history, watch later, likes and downloads
- Search with filters, channel pages, comments and live chat
- Picture-in-picture, background playback, subtitles and quality control
- Light and dark themes with the Prime Tube green identity
- Local media playback and notes
- Sync and extensions under your own control — no account is required

Prime Tube Desktop is the desktop companion of Prime Tube for Android and TV.
The same Prime Monir identity, design language and update system run across
phone, TV and desktop.

## Updates — only from Prime Monir

Prime Tube Desktop updates come **only** from Prime Monir's own servers:

1. **Prime Monir Admin** — `https://primemonir.netlify.app/api/app-updates`
   (announcements, maintenance notices and update offers are controlled there)
2. **Prime Monir GitHub** — `https://github.com/primemonir/PrimeTube-Desktop`
   (release downloads and the `update.json` mirror)

The app never downloads updates from any previous or third-party server.
When a new version is published, the app shows an update popup with a
**Download & Install** button. You can also check manually in
**Settings → About → Check for updates**.

## About the developer

**Prime Monir** (মনিরুজ্জামান মনির) is a technology builder from Bangladesh —
Android internals, custom ROMs and kernels, root tooling, web applications,
AI-assisted software and security-minded engineering.

- Website / portfolio: https://primemonir.netlify.app
- GitHub: https://github.com/primemonir
- Telegram: https://t.me/Primemonir
- YouTube: https://youtube.com/@pm-tech01

Prime Tube (Android, TV and Desktop), MM Tube, Prime Web, Prime Patch and
PM Unlock are all part of the Prime Monir ecosystem, controlled from one
Admin panel.

## Download

Get the latest Windows installer and Linux packages from the releases page:

https://github.com/primemonir/PrimeTube-Desktop/releases

- `PrimeTube-Windows-x64-Setup.exe` — Windows installer
- `PrimeTube-Windows-x64-Portable.zip` — portable Windows build
- `PrimeTube-Linux-x64.AppImage` / `.deb` / `.rpm` — Linux packages

## Build from source

Requirements: Node.js 22+, pnpm, Rust (stable) and the Tauri 2 system
dependencies for your platform.

```bash
pnpm install
pnpm build          # frontend
pnpm tauri build    # desktop packages
```

Official builds are produced by GitHub Actions in this repository
(Windows x64, Linux x64 and AppImage).

## License

Prime Tube Desktop © 2026–2027 **Prime Monir** — branding, logo, theme,
modifications and additions.

Based on **Flow Desktop** by A-EDev / Flow-Tube; upstream credit is retained
in the app, the installer and this repository.

Prime Tube Desktop is free and open-source software distributed under the
**GNU General Public License v3.0 only (GPL-3.0-only)**. You are free to use,
modify and redistribute it under the terms of the license. See
[LICENSE](LICENSE) and [NOTICE](NOTICE) for the full text and attribution.

The Prime Tube name and logo are the branding of Prime Monir; the GPL-3.0
license covers the software code and does not grant rights to use the
Prime Tube name or logo for other products.
