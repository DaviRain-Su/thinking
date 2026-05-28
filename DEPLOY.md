# Cloudflare Pages 部署

这个站点使用 Astro Starlight 构建，适合部署到 Cloudflare Pages。

## Cloudflare Pages 设置

在 Cloudflare Dashboard 新建 Pages 项目并连接此仓库：

| 设置项 | 值 |
| --- | --- |
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | `/` |
| Node.js version | `22.12.0` 或更高 |

## 本地验证

```bash
npm install
./node_modules/.bin/astro build
./node_modules/.bin/astro preview
```

## Wrangler 手动部署

如果已经登录 Cloudflare，也可以手动部署：

```bash
npx wrangler whoami
npm run build
npx wrangler pages deploy dist --project-name reading-wiki
```

首次部署时可以把 `reading-wiki` 换成你想要的 Pages 项目名。

## 当前部署

- Pages 项目：`reading-wiki`
- Pages 地址：<https://reading-wiki.pages.dev/>
- 自定义域名：<https://reading.davirain.xyz/>（需要 DNS CNAME 生效）

自定义域名需要在 `davirain.xyz` 的 DNS 中添加：

| Type | Name | Target | Proxy |
| --- | --- | --- | --- |
| CNAME | `reading` | `reading-wiki.pages.dev` | Proxied |
