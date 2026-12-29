# XiaoHeng 的个人网站

[访问网站](https://xiaoheng999.github.io/) · [订阅 RSS](https://xiaoheng999.github.io/rss.xml)

使用 Astro、TypeScript 和 MDX 构建，GitHub Pages 托管。推送到 main 后，GitHub Actions 自动检查、构建并发布。

## 本地开发

使用 Node.js 24 和 pnpm 10。首次运行先安装依赖。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

## 写一篇文章

在 `src/content/blog/` 下新建 `first-note.md`，也可以使用 `.mdx`。文件名决定网址，建议使用简短的英文单词和连字符。正文从二级标题开始，页面会自动添加文章标题。

```markdown
---
title: "第一次写技术手记"
description: "分享我记录技术问题的方法。"
publishedAt: 2026-12-29
category: "开发工具"
draft: false
---

## 起因

在这里写正文。
```

| 内容 | 目录 | 示例网址 |
| --- | --- | --- |
| 博客 | src/content/blog | /blog/first-note/ |
| 随想 | src/content/thoughts | /thoughts/first-note/ |
| 项目 | src/content/projects | /projects/first-note/ |

三个目录使用相同格式。category 可省略，默认归入“其他”。新增博客分类自动加入侧栏。图片可放在 public/images 下，在正文使用 `![图片说明](/images/example.png)`。

**这是公开仓库。** draft 设为 true 可以从网页、搜索、RSS 和站点地图中隐藏文章，但提交后的源码仍公开。私人草稿请放在本地被 Git 忽略的 drafts/ 目录。日期用于展示和排序，未来日期不会延迟发布。

## 发布

```sh
pnpm check
pnpm build
git add src/content/blog/first-note.md
git commit -m "发布第一篇手记"
git push
```

需要本地检查构建结果时运行 `pnpm preview`。发布进度可在 [Actions](https://github.com/XiaoHeng999/XiaoHeng999.github.io/actions) 查看。
