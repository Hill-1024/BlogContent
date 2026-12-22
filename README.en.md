# BlogContent

[中文](./README.md) | English

Content repository for [mutsumi.moe](https://mutsumi.moe), kept separate from the site code in [blog](https://github.com/Hill-1024/blog). Stores posts, images, and special pages only.

## Structure

```text
.
├── posts/     # Blog posts (single *.md or <post-name>/index.md)
├── images/    # Site images (albums/ device/ diary/ projects/)
├── spec/      # Special pages such as about.md and friends.md
├── data/      # Structured data consumed by the site
└── avatar.jpg
```

## Post Frontmatter

```yaml
---
title: Post title
published: 2026-01-01
description: Post summary
image: ./cover.png
tags: [Tag]
category: Category
alias: "optional-alias"
draft: false
---
```

Use `pinned: true` to pin a post, `draft: true` for unfinished drafts, and `posts/<name>/index.md` for posts with local images.
