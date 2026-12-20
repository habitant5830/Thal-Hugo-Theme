# Thal

Thal is a simple, lightweight Hugo theme for personal websites and blogs. It focuses on readability, accessibility, performance, and privacy.

## Features

- Responsive layout
- Light and dark themes
- Three colour palettes
- System theme preference detection
- Reading progress indicator
- Automatic table of contents
- Reading time estimates
- Related posts and series navigation
- Client-side blog search
- RSS feeds
- Categories and tags
- Syntax highlighting and copy code buttons
- Custom 404 page
- Print styles
- Reduced-motion support
- Keyboard accessibility
- IndieWeb microformats
- No analytics or tracking
- No external font or JavaScript dependencies

## Requirements

- Hugo Extended v0.131.0 or later

## Installation

Clone the repository into your Hugo site's themes directory:

```bash
git clone https://github.com/habitant5830/thal-hugo-theme.git themes/thal
```

Set the theme in your Hugo configuration:

```toml
theme = "thal"
```

## Configuration

Thal uses standard Hugo configuration.

```toml
baseURL = "https://example.org/"
languageCode = "en-us"
title = "My Personal Website"
theme = "thal"
enableRobotsTXT = true

[pagination]
  pagerSize = 10

[params]
  description = "A personal website and blog."
  author = "Your Name"

[taxonomies]
  category = "categories"
  tag = "tags"
```

### Colour themes

Visitors can choose between three colour palettes:

- Slate & Blue
- Forest & Sage
- Burgundy & Rose

Each palette supports light and dark modes, including system preference detection.

### Social profiles

Configure social profiles using `params.social.links`:

```toml
[[params.social.links]]
  name = "Mastodon"
  url = "https://mastodon.social/@username"
```

Only profiles with non-empty URLs are displayed.

## Content

Create blog posts inside `content/posts/`.

Example front matter:

```yaml
---
title: "My First Post"
date: 2026-12-20
description: "An introduction to my blog."
tags:
  - personal
categories:
  - Blog
---
Your article content goes here.
```

### Series

Group related articles using the `series` parameter:

```yaml
---
title: "Part One"
series: "My Hugo Series"
---
```

### Images

Use the built-in `figure` shortcode:

```text
{{</* figure src="/images/example.jpg" alt="Description of the image" caption="An optional caption." */>}}
```

### Code blocks

Use standard Markdown fenced code blocks. Syntax highlighting and copy buttons are provided automatically.

## Privacy

Thal does not include analytics, tracking scripts, external fonts, or third-party JavaScript libraries. Search runs locally in the visitor's browser.

## License

Thal is released under the MIT License. See [LICENSE](LICENSE).

## Third-party assets

The favicon uses the [Leafy Green icon](https://lucide.dev/icons/leafy-green) from [Lucide](https://lucide.dev/), licensed under the ISC License. See [THIRD-PARTY-LICENSES.md](THIRD-PARTY-LICENSES.md) for the licence notice.
