---
title: "Learning Hugo: Themes and Customization"
date: 2026-12-17
description: "Exploring Hugo themes, templates, and ways to customize a website."
tags:
  - hugo
  - web-development
categories:
  - Development
series: "Learning Hugo"
---

In the previous article, we explored Hugo's project structure and created a first post. Now let's look at how themes and templates shape the final website.

## Understanding themes

A Hugo theme provides reusable layouts, stylesheets, scripts, and other resources.

Instead of building every page from scratch, you can start with a theme and customize it to suit your needs.

## Templates and layouts

Hugo uses Go templates to generate pages.

For example, a simple template can display a page title:

```go-html-template
<h1>{{ .Title }}</h1>
```

Hugo replaces `.Title` with the title from the current page's front matter.

Templates can also use conditionals and loops:

```go-html-template
{{ range .Pages }}
  <h2>{{ .Title }}</h2>
{{ end }}
```

These building blocks make it possible to create flexible layouts without introducing a JavaScript framework.

## Customizing the appearance

CSS controls the visual presentation of your website.

You can define reusable colour variables:

```css
:root {
  --background: #ffffff;
  --text: #252b33;
  --accent: #356ac3;
}

body {
  background: var(--background);
  color: var(--text);
}
```

This makes it easier to maintain consistent colours throughout a theme.

## A website that grows with you

The most useful websites are often the ones you can maintain comfortably.

Start with the essentials, understand how everything works, and add features only when they serve a purpose.

That is one of the advantages of building with Hugo.
