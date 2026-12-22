# BlogContent

中文 | [English](./README.en.md)

[mutsumi.moe](https://mutsumi.moe) 博客的内容仓库，和站点代码仓库 [blog](https://github.com/Hill-1024/blog) 分开维护，只放文章、图片和专题页。

## 目录

```text
.
├── posts/     # 博客文章（单文件 *.md 或 <post-name>/index.md）
├── images/    # 站内图片（albums/ device/ diary/ projects/）
├── spec/      # about.md / friends.md 等专题页
├── data/      # 站点读取的结构化数据
└── avatar.jpg
```

## 文章 Frontmatter

```yaml
---
title: 文章标题
published: 2026-01-01
description: 文章摘要
image: ./cover.png
tags: [标签]
category: 分类
alias: "可选别名"
draft: false
---
```

可选 `pinned: true` 置顶。长文章推荐用 `posts/<name>/index.md` 和图片放一起，未完成的记得标 `draft: true`。
