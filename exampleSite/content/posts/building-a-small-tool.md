---
title: "Building a Small Tool with JavaScript"
date: 2026-12-19
description: "A small example of writing JavaScript, experimenting, and keeping things simple."
tags:
  - javascript
  - programming
categories:
  - Development
---

Not every useful tool needs a large framework or a complicated setup. Sometimes, a few lines of JavaScript are enough to solve a small problem.

For this example, let's build a simple greeting function.

## A small function

We can start with a function that accepts a name and returns a greeting.

```javascript
function greet(name) {
  return `Hello, ${name}!`;
}

console.log(greet("World"));
```

The output is:

```text
Hello, World!
```

## Adding a little interaction

We can make the example interactive by connecting it to a button on a webpage.

```html
<input id="name" type="text" placeholder="Enter your name" />
<button id="greet-button">Say hello</button>
<p id="output"></p>
```

Then add the JavaScript:

```javascript
const input = document.querySelector("#name");
const button = document.querySelector("#greet-button");
const output = document.querySelector("#output");

button.addEventListener("click", () => {
  const name = input.value.trim();

  output.textContent = name ? `Hello, ${name}!` : "Please enter your name.";
});
```

Notice that `textContent` is used instead of `innerHTML`. It treats the input as text rather than HTML.

## Keeping things simple

Small projects are excellent opportunities to understand the fundamentals before introducing additional dependencies.

A little HTML, CSS, and JavaScript can go a long way.
