# iOS 26 液态玻璃（dsh-easybf）

为 DeepSeek Harness Web 界面提供 iOS 26 风格的液态玻璃主题，并允许选择本地图片作为壁纸。纯 Client 插件：Host 半为空，不注册模型工具、不注入提示词、不增加 token 开销，也没有网络请求。

## 功能

- 通过主题令牌叠加玻璃材质，自动适配浅色、深色与跟随系统外观。
- 主框架、侧栏、内容列、设置对话框和菜单带背景模糊；无壁纸时显示柔和渐变画布。
- **设置 → 液态玻璃**：
  - 本地图片壁纸：预览、更换、移除；仅支持浏览器可解码的图片，单张不超过 25 MB。
  - 壁纸模糊度：0–80 px，默认 32 px。
  - 壁纸不透明度：0–100%，默认 100%。
  - 玻璃面板不透明度：30%–130%，默认 100%。
  - 一键恢复默认效果。
- 壁纸与效果参数存放在浏览器 IndexedDB 中，仅保留在本机。

## 安装

```sh
dsh plugin --profile desktop add github:kenaut/dsh-easybf
# 或
dsh plugin --profile web add github:kenaut/dsh-easybf
```

安装后打开 **设置 → 液态玻璃**。npm 发布后也可改用 `dsh plugin --profile desktop add dsh-easybf`。

源码与完整说明见 [GitHub 仓库](https://github.com/kenaut/dsh-easybf)；英文说明见 [README.en.md](https://github.com/kenaut/dsh-easybf/blob/main/README.en.md)。
