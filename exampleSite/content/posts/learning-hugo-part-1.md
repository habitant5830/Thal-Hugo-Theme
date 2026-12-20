---
title: "Learning Hugo: Starting with the Basics"
date: 2026-12-18
description: "An introduction to Hugo, static websites, and building a personal website."
tags:
  - hugo
  - web-development
categories:
  - Development
series: "Learning Hugo"
---

Hugo is a static site generator that turns content and templates into a complete website.

Instead of relying on a database or server-side application, Hugo generates HTML files that can be hosted almost anywhere.

## Why choose a static site?

Static websites have several practical advantages:

- They are generally fast to serve.
- They require fewer server-side components.
- They are easy to host.
- They can be maintained with simple text files.

For a personal website or blog, this can be more than enough.

## Understanding the structure

A typical Hugo project contains directories for content, layouts, assets, and configuration.

```text
my-website/
├── archetypes/
├── assets/
├── content/
│   ├── about.md
│   └── posts/
├── layouts/
├── static/
└── hugo.toml
```

Each directory has a specific purpose. Content holds your articles, layouts define how pages are rendered, and assets contain files that Hugo processes.

## Writing your first post

Create a Markdown file inside `content/posts/`:

```bash
hugo new content posts/my-first-post.md
```

You can then edit the generated file and add your content.

## What's next?

Understanding the basic structure makes it easier to customize a Hugo website.

In the next article, we'll look at themes, templates, and how they bring a website together.
