# Slimy Alien Splat

A 60-second game for kids. Green slimy aliens pop up in space. Tap them before they slip away.

The whole game is in `index.html`. It does not need an install, a build step, or the internet while you play. Nothing in the game collects personal information, shows ads, or links anywhere else.

## Play on a computer

```bash
python3 -m http.server 41873
```

Open [http://127.0.0.1:41873](http://127.0.0.1:41873).

Double-clicking `index.html` also works. Adding the game to an iPad home screen needs a real web address (below), because Safari treats a folder file differently from a website.

The public address, once GitHub Pages is turned on, is [https://iron-mf.github.io/alien-splat/](https://iron-mf.github.io/alien-splat/).

## Play on an iPad

Hold the iPad sideways (landscape).

1. On the iPad, open [https://iron-mf.github.io/alien-splat/](https://iron-mf.github.io/alien-splat/) in **Safari**.
2. Tap the Share button, then **Add to Home Screen**.
3. Open **Alien Splat** from the home screen. It fills the screen like an app.
4. Tap **Start**. Tap the aliens. You have 60 seconds.

If the iPad is upright, the game asks you to turn it sideways.

The best score and the mute choice stay on the device, in the browser's own storage. No account, no name, no chat.

## Put it on the internet

These are ordinary files. Any host that serves a folder over HTTPS will work. A grown-up needs a free account at the host. There is no public address until that is done.

**Netlify (simple drag and drop)**

1. Create a free account at [https://www.netlify.com](https://www.netlify.com).
2. Open [https://app.netlify.com/drop](https://app.netlify.com/drop).
3. Drag this folder onto the page (`index.html`, `sw.js`, `manifest.webmanifest`, and the three icon PNGs).
4. Netlify gives you a public URL ending in `.netlify.app`.
5. Open that URL in Safari on the iPad.

**GitHub Pages**

The files live in [https://github.com/IRON-MF/alien-splat](https://github.com/IRON-MF/alien-splat). A workflow deploys the site when `main` changes. The same workflow can also be started by hand from the Actions tab. Paths are relative, so the game works under `/alien-splat/` and not only at the root of a website.

One setting has to be GitHub Actions, not a branch. In the repository: **Settings → Pages → Build and deployment → Source → GitHub Actions**. After that, the site is [https://iron-mf.github.io/alien-splat/](https://iron-mf.github.io/alien-splat/).

**Same Wi-Fi only, no account**

On a computer that is on the same network as the iPad:

```bash
python3 -m http.server 41873 --bind 0.0.0.0
```

On the iPad, open `http://THE-COMPUTER-IP:41873`. This only works while that computer stays on. A home-screen icon is more reliable from an HTTPS host above.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The game: pictures, rules, and sounds |
| `manifest.webmanifest` | Tells the iPad the name, colors, and full-screen mode |
| `sw.js` | Keeps a copy of the files so the home-screen icon works offline |
| `icon-180.png` | The alien Apple uses for the home screen |
| `icon-192.png` | A smaller icon for the manifest |
| `icon-512.png` | A bigger icon for the manifest |

The code comments in `index.html` are written so a curious kid can read what each part does.
