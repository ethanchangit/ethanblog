# AGENTS.md

> **ethanchang.io 是 Ethan Chang（张峻源）的个人名片**：只有一页，英文。
> 框架是 Astro 5 + Tailwind CSS v4，纯静态输出，部署到 Cloudflare Pages 项目 `ethanblog`。

## 站点是什么

- 只有首页 `/`：名字、轮换的角色、一句介绍、邮箱、GitHub、X、主题切换。没有文章、项目、标签、搜索、后台（`/dashboard`）、留言或登录。
- 文字全部在 `src/data/profile.ts`。改介绍、链接、角色，只改这一个文件。
- 页面是 `src/pages/index.astro`，样式是 `src/styles/global.css`。
- `public/_worker.js`（Pages 高级模式 Worker）：`cn.` 和 `www.` 301 到 `https://ethanchang.io/`；除首页和静态文件外，所有旧地址（旧文章、`/articles`、`/about`、`/dashboard` 等）301 回首页。新增静态文件时，把路径加进 Worker 的 `FILES`。

## 样式约束

- 极简：纯白画布（夜间 `#191919`，`data-theme="dark"`），靠排版与留白组织，不用装饰性边框、背景色块、圆角卡片、渐变。
- 颜色只来自 `global.css` 的 `@theme` token（surface / ink / primary），页面里不写裸色值。
- 主题默认跟随系统，按钮切换后存进 `localStorage`。
- 动效：入场错落淡入、角色轮换、链接下划线。必须尊重 `prefers-reduced-motion`：开启时直接显示全部内容，角色不轮换。

## 开发与部署

- Node 22+。`npm install`，`npm run dev`（http://localhost:4321）。
- 提交前：`npm run check && npm run build && npm run test`（Playwright 伺服 `dist/`，所以先 build）。
- `.github/workflows/deploy.yml`：PR 只跑 verify；push 到 `main` 在 verify 通过后 `wrangler pages deploy dist --project-name=ethanblog`，再检查线上首页。
- Actions 密钥：`CLOUDFLARE_API_TOKEN`、`CLOUDFLARE_ACCOUNT_ID`。
