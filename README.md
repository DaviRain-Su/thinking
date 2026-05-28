# 📖 阅读 Wiki

> "阅读是一座随身携带的避难所。" —— 毛姆

这是我的个人阅读知识库（Starlight 驱动），用来记录读过的书、产生的思考、以及那些触动心灵的文字。

**站点地址**：https://reading.davirain.xyz

---

## 📂 当前内容结构

内容源文件位于 `src/content/docs/`（Starlight 内容集合）：

| 分类 | 路径 | 说明 |
|------|------|------|
| 首页 | `index.md` | 带 Hero + 目录总览 |
| 阅读清单 | `reading-list.md` | 已读 / 在读 / 待读 |
| 书籍笔记 | `books/` | 每本书一篇详细笔记（含 index + template） |
| 主题思考 | `topics/` | 跨书主题框架（**新增 index 概览页**） |
| 精彩摘录 | `quotes/` | 金句摘录 |
| 阅读随笔 | `thoughts/` | 灵感草稿 |

**注意**：仓库根目录下还有旧的 `books/`、`topics/`、`quotes/`、`thoughts/`、 `reading-list.md` 等文件（迁移前遗留）。**请勿再编辑它们**，新内容请放在 `src/content/docs/` 对应目录。

---

## 🛠️ 添加/编辑内容

1. 直接编辑 `src/content/docs/` 下的 Markdown 文件
2. 每个页面建议保留 frontmatter `title`
3. 模板文件（`books/template.md`、`topics/template.md`）已通过 `sidebar: { hidden: true }` 隐藏，避免出现在公开导航中
4. 新增主题后，记得在 `src/content/docs/index.md` 的「快速索引」区域补充入口
5. 运行 `npm run dev` 本地预览，`npm run build` 构建

---

## 🔍 快速索引

### 按主题（已上线）
- [交易阅读框架：道 · 法 · 理 · 术](https://reading.davirain.xyz/topics/%E4%BA%A4%E6%98%93%E9%98%85%E8%AF%BB%E6%A1%86%E6%9E%B6/)
- [一生书单：如果只能读 20 本](https://reading.davirain.xyz/topics/%E4%B8%80%E7%94%9F%E4%B9%A6%E5%8D%95/)

### 按书籍
- 暂无正式笔记，可从模板开始

---

## 🚀 部署

- 使用 Cloudflare Pages（框架预设 Astro）
- 构建命令：`npm run build`
- 输出目录：`dist`
- 详见 [DEPLOY.md](./DEPLOY.md)

---

*根目录旧文件为历史存档，未来可考虑删除或归档。*
