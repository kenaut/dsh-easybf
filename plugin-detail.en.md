# iOS 26 Liquid Glass (dsh-easybf)

An iOS 26-style liquid glass theme for DeepSeek Harness, with a local image wallpaper picker. A client-only plugin: no Host logic, no model tools, no prompt text, no token overhead, and no network requests.

## Features

- A glass material applied through theme tokens that follows Light, Dark, or System appearance.
- Backdrop blur for the frame, sidebar, content column, settings dialog, and menus; a soft gradient canvas when no wallpaper is set.
- **Settings → Liquid Glass**:
  - Local image wallpaper with preview, replace, and remove; browser-decodable images only, up to 25 MB each.
  - Wallpaper blur: 0–80 px, default 32 px.
  - Wallpaper opacity: 0–100%, default 100%.
  - Glass panel opacity: 30%–130%, default 100%.
  - One-click reset to the default effects.
- Wallpaper and effect settings are stored in browser IndexedDB and stay on the local machine.

## Install

```sh
dsh plugin --profile desktop add github:kenaut/dsh-easybf
# or
dsh plugin --profile web add github:kenaut/dsh-easybf
```

Open **Settings → Liquid Glass** after installing. Once an npm release is available, `dsh plugin --profile desktop add dsh-easybf` also works.

Source and full documentation: [GitHub repository](https://github.com/kenaut/dsh-easybf). Chinese README: [README.md](https://github.com/kenaut/dsh-easybf/blob/main/README.md).
