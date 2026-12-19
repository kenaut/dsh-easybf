# dsh-easybf · iOS 26 液态玻璃主题

[English](README.en.md) | 简体中文

![dsh-easybf 图标](icon.svg)

为 DeepSeek Harness Web 界面提供 **iOS 26 液态玻璃**风格主题，并支持选择本地图片作为壁纸。纯 Client 插件：Host 半为空，不注册模型工具、不注入提示词、不增加 token 开销，也没有网络请求。

## 功能

- 通过 Client `theme.overrideTokens` 叠加玻璃令牌层，自动适配「外观」中的浅色、深色或跟随系统设置。
- 主框架、侧栏、内容列、设置对话框和菜单使用半透明材质与 `backdrop-filter` 模糊；没有壁纸时显示柔和的渐变画布。
- **设置 → 液态玻璃**：
  - **壁纸**：选择、预览、更换、移除本地图片。仅支持浏览器可解码的图片文件，单张不超过 25 MB。
  - **壁纸模糊度**：0–80 px，默认 32 px，控制玻璃面板背后壁纸的模糊程度。
  - **壁纸不透明度**：0–100%，默认 100%；未设置壁纸时该滑块禁用。
  - **玻璃面板不透明度**：30%–130%，默认 100%；调低更通透，调高更厚实。
  - **恢复默认效果**：一键回到 32 px、100%、100%。
- 壁纸与效果参数只保存在当前浏览器的 IndexedDB 中，不会离开本机。

## 安装

需要 DeepSeek Harness 满足 `engines.dsh`：

```text
^0.2.1-rc.1 || ^0.2.2-rc.1 || ^0.3.0-rc.1
```

当前可直接从 GitHub 安装（无需 npm）：

```sh
dsh plugin --profile desktop add github:kenaut/dsh-easybf
# 或
dsh plugin --profile web add github:kenaut/dsh-easybf
```

如果之后发布了 npm 包，也可以改用：

```sh
dsh plugin --profile desktop add dsh-easybf
```

安装后打开 **设置 → 液态玻璃**。

## 使用

1. 打开 **设置 → 液态玻璃**。
2. 在「壁纸」卡片中选择图片（浏览器可解码的 PNG、JPEG、WebP、GIF、AVIF 等）。
3. 在「效果」卡片中拖动滑块：
   - **壁纸模糊度**：玻璃面板、对话框和菜单背后壁纸的模糊程度。
   - **壁纸不透明度**：壁纸图层显隐；未设置壁纸时禁用。
   - **玻璃面板不透明度**：30%–130%，100% 为默认浓度。
4. 点击「恢复默认效果」可重置三项效果。

## 数据与隐私

- 纯 Client 插件：没有 Host 侧逻辑、没有网络请求、没有遥测。
- 壁纸（Blob）与效果参数保存在浏览器 IndexedDB 数据库 `dsh-ios26-liquid-glass` 中，按浏览器来源（origin）隔离。桌面端页面来源为 `dsh-app://app`；清除站点数据会删除已保存的壁纸与参数。
- 选择的图片只用于本机浏览器展示，不会上传到任何服务器。

## 兼容性与已知限制

- 已在 DSH **0.2.1-rc.3** 桌面端验证安装、设置入口注册与主题令牌层生效。
- 外壳模糊效果依赖当前 CSS Module 类名后缀（`_frame`、`_sidebarCol`、`_centerCol` 等）。未来 DSH 若更改这些类名，主题令牌、壁纸和设置页仍然可用，但外壳模糊可能退化。
- 仅支持浏览器能够解码的图片，单张上限 25 MB；不支持的格式会提示无法读取。
- 壁纸保存在浏览器本地，不跨浏览器或设备同步。

## 开发

无构建步骤，直接编辑普通 JavaScript（无 JSX）。

```sh
npm test
npm pack --dry-run
```

## 发布

见 [PUBLISHING.md](PUBLISHING.md)。

## 许可

[MIT](LICENSE) © kenaut
