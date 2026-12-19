# 发布与上架

本仓库已经具备发布到 DSH 插件市场（awesome-dsh-plugin）所需的文件。市场收录不要求 npm 发布，可以直接通过 GitHub 源安装和上架。下面保留 GitHub 推送、可选的 npm 发布以及市场 PR 的完整步骤，便于后续发版。

## 当前状态

- GitHub 仓库已公开并推送到 `main`，已添加 `dsh-plugin` topic。
- 市场收录 PR 已提交：[awesome-dsh-plugin#24746](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/24746)。
- npm 尚未发布。npm 发布要求账号启用 2FA，或使用带 Bypass 2FA 权限的 granular access token；不发布 npm 不影响市场收录。

## 已准备好的内容

- `package.json`：包名 `dsh-easybf`、版本 `1.0.0`、MIT 许可证、`repository` / `homepage` / `bugs`、`engines.dsh`、`dsh.bundle`、`dsh.client`、发布文件白名单。
- `cordis.patch.yml` 与客户端模块 id 均使用 `dsh-easybf`，可直接被 `dsh plugin add` 安装。
- 中英文 README、中英文插件详情页、CHANGELOG、LICENSE。
- 插件管理器用图标 `icon.svg`，市场卡片用位图图标 `assets/icon-256.png`。
- `npm test` 与 `prepack` 会运行 `scripts/check.mjs`，校验清单、资源、客户端语法与工厂加载。
- 已准备一份可直接复制的市场条目：`market/kenaut__dsh-easybf.yml`。

## 1. 推送仓库并添加 topic

1. 确认 GitHub 仓库 <https://github.com/kenaut/dsh-easybf> 为 public，且 `main` 分支已推送。
2. 为仓库添加 GitHub topic `dsh-plugin`（市场收录要求）。
   ```sh
   gh repo edit kenaut/dsh-easybf --add-topic dsh-plugin
   ```
   没有 `gh` 时可在 GitHub 仓库页面手动添加。
3. 市场收录要求仓库创建满 1 天；刚创建仓库时 CI 会等待这一条。
4. 确保 `assets/icon-256.png` 出现在 `main` 分支，市场条目的图标链接指向它。

## 2. 发布到 npm（可选）

> 市场收录不依赖 npm。npm 要求发布新包时账号启用 2FA，或使用带 Bypass 2FA 权限的 granular access token；如果当前无法配置，可跳过本节，继续使用 GitHub 源安装。

```sh
cd /home/web/repos/dsh-easybf
npm test
npm pack --dry-run
npm login
npm publish
```

- 准备时 `dsh-easybf` 在 npm registry 上未占用（`404`）。如果之后名称不可用，需要同步修改 `package.json`、`client.js` 模块 id、`cordis.patch.yml`、市场条目里的名字，再发布。
- 发布后按产物核对，而不是只看命令输出：
  ```sh
  npm view dsh-easybf version dist.tarball
  ```
  需要等 `dist-tags.latest` 等于本次版本，并且 `dist.tarball` 可下载。新包首次发布可能暂时只出现 `0.0.0-stage` 占位，或 tarball 短时间 `Not found`；必要时稍后再次发布同一版本。
- pnpm / DSH 通常会跳过发布未满 24 小时的新版本。想立刻在 profile 中试用，请写明确版本：
  ```sh
  dsh plugin --profile desktop add dsh-easybf@1.0.0
  # 或
  dsh plugin --profile web add dsh-easybf@1.0.0
  ```
- 发布后 `package.json` 的 `repository` 字段会自动把 npm 包关联到本仓库；市场条目里**不要**手写 `npm:` 字段（会被校验拒绝）。

## 3. 提交插件市场收录

市场内容来自 [awesome-dsh-plugin](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin)。本次投稿已通过 [PR #24746](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/24746) 提交；以下是完整流程，便于后续更新或重新提交：

1. Fork 该仓库。
2. 把本仓库的 `market/kenaut__dsh-easybf.yml` 复制为上游的 `data/plugins/kenaut__dsh-easybf.yml`。
3. 只提交这一个新增文件；不要手工修改自动生成的 README。一个 PR 最多添加 3 条条目。
4. 发起 PR，等待自动检查与维护者审核。合并后站点会自动重建，`dshmarket` 会读取到本条目。

条目分类是 `theme`；该分类下的条目会进入 dshmarket 的 **主题（Themes）** 标签页。条目内容：

```yaml
url: https://github.com/kenaut/dsh-easybf
name: kenaut/dsh-easybf
category: theme
description:
  en: iOS 26-style liquid glass theme for DSH with a local image wallpaper picker and adjustable wallpaper blur, wallpaper opacity, and glass panel opacity.
  zh: 为 DeepSeek Harness 提供 iOS 26 液态玻璃风格主题，支持选择本地图片作为壁纸，并可调节壁纸模糊度、壁纸不透明度和玻璃面板不透明度。
icon: https://raw.githubusercontent.com/kenaut/dsh-easybf/main/assets/icon-256.png
```

## 4. 可选：市场详情截图

当前没有加入截图，以避免使用非真实截图。后续可以用真实界面截图补充：

1. 把 1–8 张真实截图放到 `assets/`。
2. 在仓库根目录添加 `screenshots.json`，例如：
   ```json
   ["assets/screenshot-1.png", "assets/screenshot-2.png"]
   ```
3. 推送后市场会在下一次构建自动收录截图，不需要重新提交市场条目。

## 检查命令

```sh
npm test             # 本地校验清单、本地化、图标、语法与客户端工厂
npm pack --dry-run   # 确认发布 tarball 包含预期文件
```
