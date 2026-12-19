window.__ModuleLoader__.load({
  id: 'dsh-easybf',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const NS = 'dsh-easybf';
    const SOURCE = 'dsh-easybf';
    const DB_NAME = 'dsh-ios26-liquid-glass';
    const STORE = 'assets';
    const WALLPAPER_KEY = 'wallpaper';
    const EFFECTS_KEY = 'effects';
    const MAX_BYTES = 25 * 1024 * 1024;
    const WALLPAPER_VAR = '--dsh-ios26-lg-wallpaper';
    const BLUR_VAR = '--dsh-ios26-lg-blur';
    const WALLPAPER_OPACITY_VAR = '--dsh-ios26-lg-wallpaper-opacity';
    const GLASS_VAR = '--dsh-ios26-lg-glass';
    const EFFECT_DEFAULTS = { blur: 32, wallpaperOpacity: 100, glassOpacity: 100 };
    const EFFECT_LIMITS = {
      blur: { min: 0, max: 80, step: 1 },
      wallpaperOpacity: { min: 0, max: 100, step: 1 },
      glassOpacity: { min: 30, max: 130, step: 5 },
    };

    const DICT_ZH = {
      section: '液态玻璃',
      themeTitle: 'iOS 26 液态玻璃',
      themeDesc: '玻璃主题已应用，会随「外观」中的浅色、深色或跟随系统设置自动切换。',
      active: '已启用',
      wallpaperTitle: '壁纸',
      wallpaperDesc: '选择一张本地图片作为界面背景。图片仅保存在当前浏览器的本地存储中。',
      choose: '选择图片…',
      replace: '更换图片…',
      remove: '移除壁纸',
      working: '处理中…',
      previewAlt: '壁纸预览',
      empty: '尚未设置壁纸',
      current: '当前壁纸',
      loading: '正在读取壁纸…',
      hint: '仅支持图片文件，最大 25 MB。',
      errorNotImage: '请选择图片文件。',
      errorTooLarge: '图片过大，请选择 25 MB 以内的图片。',
      errorUnreadable: '无法读取这张图片，请换一张试试。',
      errorSave: '保存壁纸失败，请重试。',
      errorLoad: '读取已保存的壁纸失败。',
      effectsTitle: '效果',
      effectsDesc: '调整玻璃背后的壁纸模糊度、壁纸不透明度与玻璃面板不透明度，修改即时生效。',
      blurLabel: '壁纸模糊度',
      wallpaperOpacityLabel: '壁纸不透明度',
      glassOpacityLabel: '玻璃面板不透明度',
      resetEffects: '恢复默认效果',
      effectsHint: '模糊度控制玻璃面板背后壁纸的模糊程度；玻璃面板不透明度 100% 为默认浓度，调低更通透，调高更厚实。',
    };

    const DICT_EN = {
      section: 'Liquid Glass',
      themeTitle: 'iOS 26 Liquid Glass',
      themeDesc: 'The glass theme is active and follows the Light, Dark, or System choice under Appearance.',
      active: 'Active',
      wallpaperTitle: 'Wallpaper',
      wallpaperDesc: 'Choose a local image as the interface background. The image stays in this browser’s local storage.',
      choose: 'Choose image…',
      replace: 'Replace image…',
      remove: 'Remove wallpaper',
      working: 'Working…',
      previewAlt: 'Wallpaper preview',
      empty: 'No wallpaper set',
      current: 'Current wallpaper',
      loading: 'Loading wallpaper…',
      hint: 'Image files only, up to 25 MB.',
      errorNotImage: 'Please choose an image file.',
      errorTooLarge: 'The image is too large. Choose one under 25 MB.',
      errorUnreadable: 'This image could not be read. Try another one.',
      errorSave: 'Could not save the wallpaper. Please try again.',
      errorLoad: 'Could not load the saved wallpaper.',
      effectsTitle: 'Effects',
      effectsDesc: 'Adjust the wallpaper blur behind the glass, the wallpaper opacity, and the glass panel opacity. Changes apply immediately.',
      blurLabel: 'Wallpaper blur',
      wallpaperOpacityLabel: 'Wallpaper opacity',
      glassOpacityLabel: 'Glass panel opacity',
      resetEffects: 'Reset effects',
      effectsHint: 'Blur controls how strongly the wallpaper behind glass panels is blurred. Glass panel opacity at 100% is the default; lower is more see-through, higher is denser.',
    };

    const GLASS_FACTOR = 'var(' + GLASS_VAR + ', 1)';
    function glassTint(light, dark, lightAlpha, darkAlpha) {
      return {
        light: 'rgb(' + light + ' / calc(' + lightAlpha + ' * ' + GLASS_FACTOR + '))',
        dark: 'rgb(' + dark + ' / calc(' + darkAlpha + ' * ' + GLASS_FACTOR + '))',
      };
    }

    const TOKENS = {
      '--dsh-ios26-lg-veil': {
        light: 'linear-gradient(180deg, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0.08) 100%)',
        dark: 'linear-gradient(180deg, rgba(8,12,22,0.36) 0%, rgba(8,12,22,0.10) 100%)',
      },
      '--dsw-alias-bg-base': glassTint('255 255 255', '18 21 30', 0.42, 0.42),
      '--dsw-alias-bg-layer-1': glassTint('255 255 255', '32 36 50', 0.56, 0.52),
      '--dsw-alias-bg-layer-2': glassTint('255 255 255', '42 46 62', 0.64, 0.56),
      '--dsw-alias-bg-layer-3': glassTint('255 255 255', '54 59 78', 0.74, 0.62),
      '--dsw-alias-bg-overlay': glassTint('255 255 255', '36 40 56', 0.72, 0.68),
      '--dsw-specific-sidebar-fill': glassTint('255 255 255', '18 21 30', 0.34, 0.34),
      '--dsw-menu-surface-fill': glassTint('250 251 253', '46 50 64', 0.66, 0.68),
      '--dsw-specific-menu': glassTint('250 251 253', '46 50 64', 0.66, 0.68),
      '--dsw-specific-bubble': glassTint('232 241 255', '44 56 86', 0.62, 0.56),
      '--dsw-specific-input-major': glassTint('255 255 255', '34 38 52', 0.60, 0.58),
      '--dsw-specific-selector': glassTint('255 255 255', '46 51 69', 0.48, 0.54),
      '--dsw-alias-settings-card-fill': glassTint('255 255 255', '38 42 57', 0.58, 0.54),
      '--dsw-alias-settings-card-stroke': {
        light: 'rgba(255,255,255,0.78)',
        dark: 'rgba(255,255,255,0.18)',
      },
      '--dsw-alias-border-l1': {
        light: 'rgba(255,255,255,0.50)',
        dark: 'rgba(255,255,255,0.10)',
      },
      '--dsw-alias-border-l2': {
        light: 'rgba(255,255,255,0.62)',
        dark: 'rgba(255,255,255,0.16)',
      },
      '--dsw-alias-border-l3': {
        light: 'rgba(255,255,255,0.70)',
        dark: 'rgba(255,255,255,0.20)',
      },
      '--dsw-alias-border-l4': {
        light: 'rgba(255,255,255,0.86)',
        dark: 'rgba(255,255,255,0.26)',
      },
      '--dsw-elevation-stroke-color': {
        light: 'rgba(255,255,255,0.80)',
        dark: 'rgba(255,255,255,0.22)',
      },
      '--dsw-elevation-panel': {
        light: '0 0 0 0.5px rgba(255,255,255,0.62), 0 6px 24px rgba(15,23,42,0.10)',
        dark: '0 0 0 0.5px rgba(255,255,255,0.16), 0 8px 30px rgba(0,0,0,0.45)',
      },
      '--dsw-elevation-prominent': {
        light: '0 0 0 0.5px rgba(255,255,255,0.70), 0 10px 34px rgba(15,23,42,0.14)',
        dark: '0 0 0 0.5px rgba(255,255,255,0.20), 0 14px 44px rgba(0,0,0,0.55)',
      },
      '--dsw-elevation-soft': {
        light: '0 0 0 0.5px rgba(255,255,255,0.55), 0 4px 18px rgba(15,23,42,0.08)',
        dark: '0 0 0 0.5px rgba(255,255,255,0.12), 0 6px 22px rgba(0,0,0,0.40)',
      },
      '--dsw-shadow-lv1': {
        light: '0 1px 2px rgba(15,23,42,0.06)',
        dark: '0 1px 2px rgba(0,0,0,0.35)',
      },
      '--dsw-shadow-lv2': {
        light: '0 4px 16px rgba(15,23,42,0.08)',
        dark: '0 4px 16px rgba(0,0,0,0.40)',
      },
      '--dsw-shadow-lv3': {
        light: '0 12px 40px rgba(15,23,42,0.12)',
        dark: '0 18px 48px rgba(0,0,0,0.50)',
      },
      '--dsw-menu-backdrop-filter': {
        light: 'blur(var(' + BLUR_VAR + ', 32px)) saturate(190%)',
        dark: 'blur(var(' + BLUR_VAR + ', 32px)) saturate(190%)',
      },
      '--dsw-mask-blur': {
        light: 'blur(10px)',
        dark: 'blur(10px)',
      },
      '--dsw-alias-interactive-bg-hover': {
        light: 'rgba(255,255,255,0.42)',
        dark: 'rgba(255,255,255,0.10)',
      },
      '--dsw-alias-interactive-bg-active': {
        light: 'rgba(255,255,255,0.58)',
        dark: 'rgba(255,255,255,0.17)',
      },
      '--dsw-alias-interactive-bg-hover-accent': {
        light: 'rgba(59,130,246,0.16)',
        dark: 'rgba(122,170,255,0.20)',
      },
      '--dsw-alias-markdown-code-block': {
        light: 'rgba(245,246,247,0.55)',
        dark: 'rgba(18,20,28,0.45)',
      },
      '--dsw-alias-bg-document-preview': {
        light: 'rgba(238,241,247,0.58)',
        dark: 'rgba(18,20,28,0.58)',
      },
      '--dsw-alias-menu-group-header-fill': {
        light: 'rgba(248,249,250,0.86)',
        dark: 'rgba(48,49,54,0.88)',
      },
    };

    const STYLE_CSS = `
html {
  background-color: #eef4ff;
  background-image: linear-gradient(135deg, #e8f0ff 0%, #f6ebff 45%, #e2f7ff 100%);
  background-size: cover;
  background-position: center center;
  background-repeat: no-repeat;
  background-attachment: fixed;
}
html:has(body[data-ds-dark-theme]) {
  background-color: #0a0f1c;
  background-image: linear-gradient(135deg, #0b1220 0%, #1b1533 45%, #08202b 100%);
}
html::before {
  content: "";
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background-image: var(${WALLPAPER_VAR}, none);
  background-size: cover;
  background-position: center center;
  background-repeat: no-repeat;
  opacity: var(${WALLPAPER_OPACITY_VAR}, 1);
}
body {
  background-color: transparent !important;
  background-image: var(--dsh-ios26-lg-veil, linear-gradient(rgba(255,255,255,0.25), rgba(255,255,255,0.08))) !important;
  background-size: cover !important;
  background-position: center center !important;
  background-repeat: no-repeat !important;
  background-attachment: fixed !important;
}
[class$="_frame"], [class*="_frame "] {
  background: transparent !important;
}
[class$="_sidebarCol"], [class*="_sidebarCol "],
[class$="_centerCol"], [class*="_centerCol "],
[class$="_rightbarCol"], [class*="_rightbarCol "],
[class$="_bottomRow"], [class*="_bottomRow "] {
  -webkit-backdrop-filter: blur(var(${BLUR_VAR}, 32px)) saturate(180%);
  backdrop-filter: blur(var(${BLUR_VAR}, 32px)) saturate(180%);
}
[role="dialog"][aria-modal="true"] {
  -webkit-backdrop-filter: blur(var(${BLUR_VAR}, 32px)) saturate(180%);
  backdrop-filter: blur(var(${BLUR_VAR}, 32px)) saturate(180%);
}
@media (prefers-reduced-transparency: reduce) {
  [class$="_sidebarCol"], [class*="_sidebarCol "],
  [class$="_centerCol"], [class*="_centerCol "],
  [class$="_rightbarCol"], [class*="_rightbarCol "],
  [class$="_bottomRow"], [class*="_bottomRow "],
  [role="dialog"][aria-modal="true"] {
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }
}
.ios26-lg-page { display: flex; flex-direction: column; gap: 16px; }
.ios26-lg-card {
  display: flex; flex-direction: column; gap: 14px;
  padding: 18px 20px; border-radius: 16px;
  background: var(--dsw-alias-settings-card-fill, var(--dsw-alias-bg-layer-2));
  border: 1px solid var(--dsw-alias-settings-card-stroke, var(--dsw-alias-border-l2));
  box-shadow: var(--dsw-elevation-panel, none);
}
.ios26-lg-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.ios26-lg-titles { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.ios26-lg-title { font-size: 14px; font-weight: 600; line-height: 1.4; color: var(--dsw-alias-label-primary); }
.ios26-lg-desc { font-size: 12px; line-height: 1.55; color: var(--dsw-alias-label-secondary); }
.ios26-lg-badge {
  flex: none; font-size: 11px; line-height: 1; padding: 5px 9px; border-radius: 999px;
  color: var(--dsw-alias-brand-primary);
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
}
.ios26-lg-preview {
  position: relative; width: 100%; aspect-ratio: 16 / 9;
  display: flex; align-items: center; justify-content: center;
  overflow: hidden; border-radius: 12px;
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
}
.ios26-lg-image { width: 100%; height: 100%; object-fit: cover; display: block; }
.ios26-lg-empty { font-size: 12px; color: var(--dsw-alias-label-secondary); }
.ios26-lg-actions { display: flex; gap: 8px; flex-wrap: wrap; }
.ios26-lg-effects { display: flex; flex-direction: column; gap: 14px; }
.ios26-lg-slider { display: flex; flex-direction: column; gap: 6px; }
.ios26-lg-slider-head { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; }
.ios26-lg-slider-label { font-size: 13px; line-height: 1.4; color: var(--dsw-alias-label-primary); }
.ios26-lg-slider-value {
  flex: none; font-size: 12px; color: var(--dsw-alias-label-secondary);
  font-variant-numeric: tabular-nums;
}
.ios26-lg-range { width: 100%; margin: 0; accent-color: var(--dsw-alias-brand-primary); cursor: pointer; }
.ios26-lg-range:disabled { cursor: default; opacity: 0.45; }
.ios26-lg-file {
  position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
  overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0;
}
.ios26-lg-btn {
  appearance: none; -webkit-appearance: none;
  font: inherit; font-size: 13px; line-height: 1.2;
  padding: 8px 14px; border-radius: 10px; cursor: pointer;
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  transition: background 0.15s ease, transform 0.12s ease, opacity 0.15s ease;
}
.ios26-lg-btn:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); }
.ios26-lg-btn:active:not(:disabled) { transform: scale(0.97); }
.ios26-lg-btn:disabled { opacity: 0.5; cursor: default; }
.ios26-lg-btn-primary {
  color: var(--dsw-alias-brand-primary);
  border-color: var(--dsw-alias-brand-primary);
}
.ios26-lg-btn-primary:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover-accent); }
.ios26-lg-meta {
  font-size: 12px; color: var(--dsw-alias-label-secondary);
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.ios26-lg-hint { font-size: 12px; line-height: 1.55; color: var(--dsw-alias-label-secondary); }
.ios26-lg-error { font-size: 12px; line-height: 1.5; color: var(--dsw-alias-state-error-primary); }
`;

    function openDb() {
      return new Promise(function (resolve, reject) {
        const request = indexedDB.open(DB_NAME, 1);
        request.onupgradeneeded = function () {
          const db = request.result;
          if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE);
        };
        request.onsuccess = function () { resolve(request.result); };
        request.onerror = function () { reject(request.error || new Error('indexedDB open failed')); };
      });
    }

    async function readStored(key) {
      const db = await openDb();
      try {
        return await new Promise(function (resolve, reject) {
          const request = db.transaction(STORE, 'readonly').objectStore(STORE).get(key);
          request.onsuccess = function () { resolve(request.result); };
          request.onerror = function () { reject(request.error || new Error('indexedDB read failed')); };
        });
      } finally {
        db.close();
      }
    }

    async function writeStored(value, key) {
      const db = await openDb();
      try {
        return await new Promise(function (resolve, reject) {
          const tx = db.transaction(STORE, 'readwrite');
          tx.objectStore(STORE).put(value, key);
          tx.oncomplete = function () { resolve(); };
          tx.onerror = function () { reject(tx.error || new Error('indexedDB write failed')); };
          tx.onabort = function () { reject(tx.error || new Error('indexedDB write aborted')); };
        });
      } finally {
        db.close();
      }
    }

    async function deleteStored(key) {
      const db = await openDb();
      try {
        return await new Promise(function (resolve, reject) {
          const tx = db.transaction(STORE, 'readwrite');
          tx.objectStore(STORE).delete(key);
          tx.oncomplete = function () { resolve(); };
          tx.onerror = function () { reject(tx.error || new Error('indexedDB delete failed')); };
          tx.onabort = function () { reject(tx.error || new Error('indexedDB delete aborted')); };
        });
      } finally {
        db.close();
      }
    }

    function probeImage(blob) {
      return new Promise(function (resolve, reject) {
        const url = URL.createObjectURL(blob);
        const image = new Image();
        image.onload = function () { URL.revokeObjectURL(url); resolve(); };
        image.onerror = function () { URL.revokeObjectURL(url); reject(new Error('image decode failed')); };
        image.src = url;
      });
    }

    function normalizeEffects(raw) {
      const source = raw && typeof raw === 'object' ? raw : {};
      const out = {};
      for (const key of Object.keys(EFFECT_DEFAULTS)) {
        const limits = EFFECT_LIMITS[key];
        const numeric = Number(source[key]);
        const value = Number.isFinite(numeric) ? numeric : EFFECT_DEFAULTS[key];
        const stepped = Math.round(value / limits.step) * limits.step;
        out[key] = Math.min(limits.max, Math.max(limits.min, stepped));
      }
      return out;
    }

    function createWallpaperStore() {
      let snapshot = {
        url: null,
        name: '',
        loading: true,
        busy: false,
        error: null,
        effects: normalizeEffects(EFFECT_DEFAULTS),
      };
      let alive = true;
      let currentUrl = null;
      let saveTimer = null;
      const listeners = new Set();

      function update(patch) {
        if (!alive) return;
        snapshot = Object.assign({}, snapshot, patch);
        for (const listener of Array.from(listeners)) {
          try { listener(); } catch (error) { console.error('[dsh-easybf] listener failed', error); }
        }
      }

      function applyVar(url) {
        const root = document.documentElement;
        if (!root) return;
        if (url) root.style.setProperty(WALLPAPER_VAR, 'url(' + JSON.stringify(url) + ')');
        else root.style.removeProperty(WALLPAPER_VAR);
      }

      function applyEffects(effects) {
        const root = document.documentElement;
        if (!root) return;
        root.style.setProperty(BLUR_VAR, effects.blur + 'px');
        root.style.setProperty(WALLPAPER_OPACITY_VAR, String(effects.wallpaperOpacity / 100));
        root.style.setProperty(GLASS_VAR, String(effects.glassOpacity / 100));
      }

      function clearEffectVars() {
        const root = document.documentElement;
        if (!root) return;
        root.style.removeProperty(BLUR_VAR);
        root.style.removeProperty(WALLPAPER_OPACITY_VAR);
        root.style.removeProperty(GLASS_VAR);
      }

      function persistEffects(effects) {
        if (saveTimer !== null) clearTimeout(saveTimer);
        saveTimer = setTimeout(function () {
          saveTimer = null;
          if (!alive) return;
          writeStored(effects, EFFECTS_KEY).catch(function () {
            update({ error: 'errorSave' });
          });
        }, 120);
      }

      async function start() {
        let record;
        let savedEffects;
        let loadFailed = false;
        try {
          record = await readStored(WALLPAPER_KEY);
        } catch (error) {
          loadFailed = true;
        }
        try {
          savedEffects = await readStored(EFFECTS_KEY);
        } catch (error) {
          loadFailed = true;
        }
        if (!alive) return;
        const effects = normalizeEffects(savedEffects);
        applyEffects(effects);
        if (record && typeof Blob === 'function' && record.blob instanceof Blob) {
          const url = URL.createObjectURL(record.blob);
          currentUrl = url;
          applyVar(url);
          update({
            url: url,
            name: typeof record.name === 'string' ? record.name : '',
            loading: false,
            error: loadFailed ? 'errorLoad' : null,
            effects: effects,
          });
        } else {
          update({
            loading: false,
            error: loadFailed ? 'errorLoad' : null,
            effects: effects,
          });
        }
      }

      function setEffect(name, value) {
        if (!alive) return;
        if (!EFFECT_LIMITS[name]) return;
        const next = normalizeEffects(Object.assign({}, snapshot.effects, { [name]: value }));
        if (next[name] === snapshot.effects[name]) return;
        applyEffects(next);
        update({ effects: next });
        persistEffects(next);
      }

      function resetEffects() {
        if (!alive) return;
        const next = normalizeEffects(EFFECT_DEFAULTS);
        if (
          next.blur === snapshot.effects.blur
          && next.wallpaperOpacity === snapshot.effects.wallpaperOpacity
          && next.glassOpacity === snapshot.effects.glassOpacity
        ) return;
        applyEffects(next);
        update({ effects: next });
        persistEffects(next);
      }

      async function choose(file) {
        if (!alive || !file) return;
        if (file.type && file.type.indexOf('image/') !== 0) {
          update({ error: 'errorNotImage' });
          return;
        }
        if (file.size > MAX_BYTES) {
          update({ error: 'errorTooLarge' });
          return;
        }
        update({ busy: true, error: null });
        try {
          await probeImage(file);
        } catch (error) {
          update({ busy: false, error: 'errorUnreadable' });
          return;
        }
        if (!alive) return;
        try {
          await writeStored({ blob: file, name: file.name || '', updatedAt: Date.now() }, WALLPAPER_KEY);
        } catch (error) {
          update({ busy: false, error: 'errorSave' });
          return;
        }
        if (!alive) return;
        const url = URL.createObjectURL(file);
        if (currentUrl) URL.revokeObjectURL(currentUrl);
        currentUrl = url;
        applyVar(url);
        update({ url: url, name: file.name || '', busy: false, error: null });
      }

      async function clear() {
        if (!alive) return;
        update({ busy: true, error: null });
        try {
          await deleteStored(WALLPAPER_KEY);
        } catch (error) {
          update({ busy: false, error: 'errorSave' });
          return;
        }
        if (!alive) return;
        if (currentUrl) {
          URL.revokeObjectURL(currentUrl);
          currentUrl = null;
        }
        applyVar(null);
        update({ url: null, name: '', busy: false, error: null });
      }

      function dispose() {
        alive = false;
        if (saveTimer !== null) {
          clearTimeout(saveTimer);
          saveTimer = null;
        }
        if (currentUrl) {
          URL.revokeObjectURL(currentUrl);
          currentUrl = null;
        }
        applyVar(null);
        clearEffectVars();
        listeners.clear();
      }

      applyEffects(snapshot.effects);

      return {
        getSnapshot: function () { return snapshot; },
        subscribe: function (fn) {
          listeners.add(fn);
          return function () { listeners.delete(fn); };
        },
        start: start,
        choose: choose,
        clear: clear,
        setEffect: setEffect,
        resetEffects: resetEffects,
        dispose: dispose,
      };
    }

    function apply(ctx) {
      ctx.effect(function () {
        return ctx.theme.overrideTokens(SOURCE, TOKENS);
      }, 'ios26-liquid-glass: theme tokens');

      ctx.effect(function () {
        const style = document.createElement('style');
        style.dataset.plugin = SOURCE;
        style.textContent = STYLE_CSS;
        document.head.append(style);
        return function () { style.remove(); };
      }, 'ios26-liquid-glass: styles');

      ctx.effect(function () {
        return ctx.locale.register(NS, 'zh', DICT_ZH);
      }, 'ios26-liquid-glass: zh dictionary');

      ctx.effect(function () {
        return ctx.locale.register(NS, 'en', DICT_EN);
      }, 'ios26-liquid-glass: en dictionary');

      const store = createWallpaperStore();
      ctx.effect(function () {
        void store.start();
        return function () { store.dispose(); };
      }, 'ios26-liquid-glass: wallpaper');

      const t = ctx.locale.bind(NS);

      function GlassSettingsPage() {
        const [, setTick] = React.useState(0);
        React.useEffect(function () {
          const offStore = store.subscribe(function () { setTick(function (v) { return v + 1; }); });
          const offLocale = ctx.locale.subscribe(function () { setTick(function (v) { return v + 1; }); });
          return function () {
            offStore();
            offLocale();
          };
        }, []);
        const snap = store.getSnapshot();
        const inputRef = React.useRef(null);

        const pick = function () {
          const input = inputRef.current;
          if (!input) return;
          input.value = '';
          input.click();
        };
        const onFile = function (event) {
          const input = event.currentTarget;
          const file = input.files && input.files[0];
          input.value = '';
          if (file) void store.choose(file);
        };
        const remove = function () { void store.clear(); };
        const slider = function (key, label, value, format, disabled) {
          const limits = EFFECT_LIMITS[key];
          const id = 'ios26-lg-effect-' + key;
          return h('div', { className: 'ios26-lg-slider' },
            h('div', { className: 'ios26-lg-slider-head' },
              h('label', { className: 'ios26-lg-slider-label', htmlFor: id }, label),
              h('span', { className: 'ios26-lg-slider-value' }, format)
            ),
            h('input', {
              id: id,
              type: 'range',
              className: 'ios26-lg-range',
              min: limits.min,
              max: limits.max,
              step: limits.step,
              value: value,
              disabled: disabled,
              onChange: function (event) { store.setEffect(key, Number(event.target.value)); },
            })
          );
        };
        const effectsDefault = snap.effects.blur === EFFECT_DEFAULTS.blur
          && snap.effects.wallpaperOpacity === EFFECT_DEFAULTS.wallpaperOpacity
          && snap.effects.glassOpacity === EFFECT_DEFAULTS.glassOpacity;

        return h('div', { className: 'ios26-lg-page' },
          h('section', { className: 'ios26-lg-card' },
            h('div', { className: 'ios26-lg-head' },
              h('div', { className: 'ios26-lg-titles' },
                h('div', { className: 'ios26-lg-title' }, t('themeTitle')),
                h('div', { className: 'ios26-lg-desc' }, t('themeDesc'))
              ),
              h('span', { className: 'ios26-lg-badge' }, t('active'))
            )
          ),
          h('section', { className: 'ios26-lg-card' },
            h('div', { className: 'ios26-lg-titles' },
              h('div', { className: 'ios26-lg-title' }, t('wallpaperTitle')),
              h('div', { className: 'ios26-lg-desc' }, t('wallpaperDesc'))
            ),
            h('div', { className: 'ios26-lg-preview' },
              snap.loading
                ? h('span', { className: 'ios26-lg-empty' }, t('loading'))
                : snap.url
                  ? h('img', { className: 'ios26-lg-image', src: snap.url, alt: t('previewAlt'), draggable: false })
                  : h('span', { className: 'ios26-lg-empty' }, t('empty'))
            ),
            h('div', { className: 'ios26-lg-actions' },
              h('input', {
                ref: inputRef,
                type: 'file',
                accept: 'image/*',
                className: 'ios26-lg-file',
                onChange: onFile,
                tabIndex: -1,
                'aria-hidden': true,
              }),
              h('button', {
                type: 'button',
                className: 'ios26-lg-btn ios26-lg-btn-primary',
                disabled: snap.busy,
                onClick: pick,
              }, snap.busy ? t('working') : snap.url ? t('replace') : t('choose')),
              h('button', {
                type: 'button',
                className: 'ios26-lg-btn',
                disabled: snap.busy || !snap.url,
                onClick: remove,
              }, t('remove'))
            ),
            (snap.url && snap.name)
              ? h('div', { className: 'ios26-lg-meta' }, t('current') + ': ' + snap.name)
              : null,
            snap.error ? h('div', { className: 'ios26-lg-error', role: 'alert' }, t(snap.error)) : null,
            h('div', { className: 'ios26-lg-hint' }, t('hint'))
          ),
          h('section', { className: 'ios26-lg-card' },
            h('div', { className: 'ios26-lg-titles' },
              h('div', { className: 'ios26-lg-title' }, t('effectsTitle')),
              h('div', { className: 'ios26-lg-desc' }, t('effectsDesc'))
            ),
            h('div', { className: 'ios26-lg-effects' },
              slider('blur', t('blurLabel'), snap.effects.blur, snap.effects.blur + ' px', snap.loading),
              slider(
                'wallpaperOpacity',
                t('wallpaperOpacityLabel'),
                snap.effects.wallpaperOpacity,
                snap.effects.wallpaperOpacity + '%',
                snap.loading || !snap.url
              ),
              slider(
                'glassOpacity',
                t('glassOpacityLabel'),
                snap.effects.glassOpacity,
                snap.effects.glassOpacity + '%',
                snap.loading
              )
            ),
            h('div', { className: 'ios26-lg-actions' },
              h('button', {
                type: 'button',
                className: 'ios26-lg-btn',
                disabled: snap.loading || snap.busy || effectsDefault,
                onClick: function () { store.resetEffects(); },
              }, t('resetEffects'))
            ),
            h('div', { className: 'ios26-lg-hint' }, t('effectsHint'))
          )
        );
      }

      ctx.slots.inject('settings.section', function () {
        return ctx.slots.register({
          name: 'settings.section',
          id: 'dsh-easybf',
          order: 30,
          label: function () { return t('section'); },
        }, GlassSettingsPage);
      });
    }

    return {
      inject: ['slots', 'locale', 'theme'],
      apply: apply,
    };
  },
});
