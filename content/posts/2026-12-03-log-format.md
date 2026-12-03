---
title: "占位：日志的格式样板"
date: 2026-12-03
slug: log-format
status: draft
summary: 这篇是脚手架，只演示标题、列表、代码块、引用和链接在 /log 里长什么样。写完自己的第一篇就可以删掉。
tags: [占位, 格式]
---

`status: draft` 的文章默认不进构建产物，线上看不到。想本地预览：`LOG_DRAFTS=1 npm run build`，然后 `npm run preview`。

## 小标题

正文按 JetBrains Mono 排版，中文段落行高放得比较开，段与段之间留固定间距。

- 列表项
- 另一项，带一个行内代码 `content/posts/*.md`
- 链接写法：[回到首页](/)

原始 HTML 会被转义成可见文字，所以 `<script>alert(1)</script>` 这种只是想让你看见它，不会执行。想放图片就用 Markdown 的图片语法。

> 引用块是左侧一条细线，文字压暗一档。

```ts
export const ready = true
```

| 字段 | 用途 |
| --- | --- |
| `title` | 目录页与阅读页的标题 |
| `date` | `YYYY-MM-DD`，决定排序 |
| `slug` | URL 段，写拉丁小写短横线 |
| `summary` | 目录页那一行，留空则取正文开头 |
| `tags` | 标签数组 |
| `status` | 写 `draft` 就不发布 |
