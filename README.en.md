# dsh-easybf · iOS 26 Liquid Glass

English | [简体中文](README.md)

![dsh-easybf icon](icon.svg)

An iOS 26-style **Liquid Glass** theme for DeepSeek Harness with a local image wallpaper picker. A client-only plugin: it registers no model tools, injects no prompt text, adds no token overhead, and makes no network requests.

## Features

- A glass token layer applied through the Client `theme.overrideTokens` API that follows the Light, Dark, or System appearance automatically.
- Translucent frame, sidebar, content column, settings dialog, and menus with `backdrop-filter` blur; a soft gradient canvas is used when no wallpaper is set.
- **Settings → Liquid Glass**:
  - **Wallpaper**: choose, preview, replace, or remove a local image. Image files only, up to 25 MB.
  - **Wallpaper blur**: 0–80 px (default 32 px), controlling how strongly the wallpaper behind glass panels is blurred.
  - **Wallpaper opacity**: 0–100% (default 100%); disabled until a wallpaper is set.
  - **Glass panel opacity**: 30%–130% (default 100%); lower is more see-through, higher is denser.
  - **Reset effects**: restore 32 px, 100%, and 100% in one click.
- Wallpaper and effect settings stay in the browser's IndexedDB and never leave the machine.

## Install

Requires a DeepSeek Harness version matching `engines.dsh`:

```text
^0.2.1-rc.1 || ^0.2.2-rc.1 || ^0.3.0-rc.1
```

Install directly from GitHub (no npm publication required):

```sh
dsh plugin --profile desktop add github:kenaut/dsh-easybf
# or
dsh plugin --profile web add github:kenaut/dsh-easybf
```

After an npm release becomes available, the shorter form also works:

```sh
dsh plugin --profile desktop add dsh-easybf
```

Open **Settings → Liquid Glass** after installing.

## Usage

1. Open **Settings → Liquid Glass**.
2. Choose an image in the **Wallpaper** card (PNG, JPEG, WebP, GIF, AVIF, or another browser-decodable image).
3. Adjust the sliders in the **Effects** card:
   - **Wallpaper blur**: blur of the wallpaper behind the glass panels, dialogs, and menus.
   - **Wallpaper opacity**: visibility of the wallpaper layer; disabled when no wallpaper is set.
   - **Glass panel opacity**: 30%–130%, with 100% as the default density.
4. Click **Reset effects** to return all three controls to their defaults.

## Data and privacy

- Client-only plugin: no Host logic, no network requests, no telemetry.
- The wallpaper (Blob) and effect settings are stored in the browser IndexedDB database `dsh-ios26-liquid-glass`, isolated per browser origin. The desktop page origin is `dsh-app://app`; clearing site data removes stored wallpaper and settings.
- A chosen image is only displayed locally in your browser and is never uploaded.

## Compatibility and known limits

- Verified on DSH **0.2.1-rc.3** for installation, settings entry registration, and the theme token layer.
- Shell blur selectors depend on current CSS Module class suffixes (`_frame`, `_sidebarCol`, `_centerCol`, etc.). If a future DSH renames them, tokens, wallpaper, and the settings page keep working, but shell blur may degrade.
- Only browser-decodable images are accepted, up to 25 MB each. Unsupported files are rejected with an error.
- Wallpaper stays in local browser storage and is not synced across browsers or devices.

## Development

No build step; edit plain JavaScript (no JSX).

```sh
npm test
npm pack --dry-run
```

## Publishing

See [PUBLISHING.md](PUBLISHING.md).

## License

[MIT](LICENSE) © kenaut
