# Changelog

All notable changes to Remote File Manager are documented here.

## 1.1.8

### Changed

- Dependency updates with security fixes of `rustls` and the root certificates. `rfm update`
  downloads with TLS by `aws-lc-rs`, which has post-quantum key exchange.

## 1.1.7

### Added

- A binary for Android on arm64, so rfm runs in Termux. The install script and `rfm update` pick
  it. The arm64 Linux binary did not start there (`Could not find a PHDR: broken executable?`).

## 1.1.6

### Changed

- The user interface is built with imp 0.1.20.

## 1.1.5

### Changed

- The user interface is built with imp 0.1.18. The delete and warning icons are Lucide's renamed
  trash and triangle icons.

## 1.1.4

### Fixed

- The user interface fits phone screens again: the top bar no longer overflows
  the page (the logo shows its mark only and the branch chip its change count),
  so the page is no longer wider than the screen and dialogs stay centered.
- Long file paths in page titles wrap instead of running off the screen.

## 1.1.3

### Changed

- The user interface is built with imp 0.1.6.

## 1.1.2

### Changed

- `rfm` keeps everything in `~/.rfm`: the saved port in `~/.rfm/settings.json`
  instead of `~/.config/rfm`, and the update check instead of `~/.cache/rfm`.

## 1.1.1

### Changed

- The install script installs `rfm` to `~/.rfm/bin`, with no `sudo` needed,
  and asks to add that folder to `PATH` in your shell's startup file.
- The arm64 Linux binary is a static-pie executable, so it also runs in Termux
  on Android.

## 1.1.0

### Changed

- Breaking change: the default port is 4000 instead of 8000. `rfm -p 8000`
  keeps the old port, and a port saved in `~/.config/rfm/settings.json` still
  wins.
- Breaking change: `rfm` listens on 127.0.0.1 only, instead of every network
  interface. Other machines reach it through SSH port forwarding
  (`ssh -L 4000:localhost:4000 user@server`).

## 1.0.0

### Changed

- Breaking change: `rfm` is rewritten in Rust and distributed only as a
  standalone binary for Linux and macOS (x64 and arm64). The Deno/JSR package
  (`jsr:@sobanieca/remote-file-manager`) is no longer published. Install with
  `curl -fsSL adam.sobaniec.com/remote-file-manager/install.sh | bash` and
  remove the Deno version with `deno uninstall -g rfm`.
- `rfm update` downloads the latest release and replaces the binary (the
  `--deno` option is removed). `rfm` checks for a new version once a day and
  prints a notice when one is available (`RFM_NO_UPDATE_CHECK=1` disables it).
- The custom port is remembered in `~/.config/rfm/settings.json` instead of
  Deno's local storage. A port saved by the Deno version is not carried over.
- Folder and bulk downloads are streamed while the ZIP archive is built instead
  of being assembled in memory first, and keep the file permissions and
  modification times. Files are downloaded without loading them into memory.

### Added

- `rfm --version` and `rfm --help`.
- Static files support byte range requests, so videos and audio can be seeked
  in every browser.

### Fixed

- Downloading the served root folder as a ZIP archive cut the first characters
  off every path in the archive and named it `..zip`. It is now named after the
  served directory.
- Bulk downloads were named after the first selected entry even when that entry
  could not be added to the archive.
- A symbolic link to a folder was reported as a text file (`isText`) in the
  listing.

## 0.10.2

### Fixed

- `rfm` no longer asks for permission to read the `RFM_DEV_UI_ORIGIN`
  environment variable on startup. The variable only enabled CORS for a separate
  UI dev server, which is gone: the UI is always served built by `rfm` itself.
- "Open raw" is offered only for files the browser shows on its own (HTML, SVG,
  PDF, common images, MP4/WebM video and MP3/AAC/Opus audio). For Markdown,
  source code and other files it only downloaded the file or showed plain text.

## 0.10.1

### Fixed

- On a phone, or in a narrow pane, the list view shows one compact row per entry
  again (checkbox, name, size and actions) instead of a tall card per file. The
  grid view is unchanged.

## 0.10.0

### Changed

- The user interface is now a single page application built with imp in `ui/`,
  served at `/file-explorer`. Navigating between files, the viewer, the editor
  and the git pages no longer reloads the page, and the app routes in the URL
  fragment (`/file-explorer#/view?path=README.md`). Old
  `/file-explorer?path=...` links are redirected.
- The server no longer renders HTML. It serves a JSON API under `/api`, and the
  built app is embedded in the package as `src/ui-assets.js`.
- Markdown files open in the file viewer, with a Rendered and a Source tab. HTML
  files get the same two tabs.
- The theme follows the system preference and can be set to light, dark or
  system from the app bar.

### Added

- Markdown tables render as tables.
- The upload dialog accepts dropped files.
- Renaming or deleting a file from the file viewer now works and returns to the
  renamed file or its folder.

### Removed

- The line wrapping toggle of the code viewer and the editor.
- The server side Prism and GFM dependencies.

## 0.9.1

### Changed

- The file search shortcut is now `Ctrl`/`Cmd` + `P`. `Ctrl`/`Cmd` + `K` no
  longer opens it.

### Fixed

- Landing page: the SSH tunnel label in the hero diagram overlapped the server
  box and hid the connector line on desktop layouts.

## 0.9.0

### Added

- Fuzzy file search across the whole served directory. Open it with the **Search
  files** button in the app bar or `Ctrl`/`Cmd` + `P`. `Enter` opens a file or
  folder, `Shift` + `Enter` reveals it in the explorer. The index skips `.git`,
  refreshes in the background and is invalidated by every file operation.
- Git worktree support. The status page lists every worktree of the repository
  with its branch and HEAD, and the branch chip in the app bar becomes a
  worktree switcher when there is more than one. Switching serves the selected
  worktree, keeping the same sub directory and the folder you were viewing when
  it exists there.
- Deleted directories are listed in the explorer next to deleted files, and both
  open the git diff of what was removed.
- Folder history from the entry menu.

### Fixed

- Absolute paths such as `/etc/passwd` were accepted by every endpoint and could
  read files outside the served directory.
- A repository whose branch has no commits yet was shown as `detached`.
- Commit and compare diffs linked files by their repository path, which was
  wrong when serving a sub directory of the repository. Links now target the
  served path and are dropped for files outside it.
- Merge commits showed an empty diff. They are now shown against their first
  parent.
- An untracked folder was badged as modified instead of added, and a folder
  containing only deleted files was not visible at all.
- A file that was staged as new and then modified again had no diff action.
- Raw links, image and media previews broke for names containing `#`, `?` or
  `%`.
- Renaming, creating, uploading or pasting in split view left the other pane
  stale when it showed the same folder.
- Opening a file path with the explorer now redirects to the viewer instead of
  failing.
- The change counter on the status page and in the app bar now agree; a file
  with both staged and unstaged changes counts once.

## 0.8.0

- Inline previews for HTML, markdown, video, audio and PDF files, copy all
  button and video playback.
- Git status scoped to the served directory.
- Extended file explorer with dual panes, sorting, filtering, grid view and bulk
  actions.
- Git status, commit history, diffs and commit comparison.
- Landing page and GitHub Pages workflow.
