
* [<span><span class="material-symbols-outlined">rocket</span></span>Get started](#get-started)
* [<span><span class="material-symbols-outlined">school</span></span>Tutorial](tutorial.html)
* [<span><span class="material-symbols-outlined">menu_book</span></span>Docs](docs.html)
* <a href="https://kildom.github.io/qre-web-demo/" target="qre-web-demo"><span><span class="material-symbols-outlined">lightbulb</span></span>Demo</a>
* [<img src="npm.svg">npm](https://www.npmjs.com/package/qre)
* [<img src="github-mark.svg">GitHub](https://github.com/kildom/qre/)

# Quick Regular Expressions

* improve your RegExp.
* organize your RegExp.
* maintain your RegExp.
* review your RegExp.
* explain your RegExp.
* reuse your RegExp.
* improve your RegExp.

## What are Quick Regular Expressions?

### Regular expression syntax redefined

Quick Regular Expressions (QRE) give you a different way to write regular expressions.
The matching logic stays familiar; the syntax is what changes.
QRE lets you lay out a pattern in words and in a structure that makes its intent easier to see.

### Under the hood

QRE uses JavaScript's built-in [`RegExp`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp) object.
At runtime, it translates a Quick Regular Expression into a standard JavaScript regular expression.
You get the familiar JavaScript regex engine, with a more approachable way to write the pattern.

## Why Quick Regular Expressions?

### You can use whitespaces

Give your expression room to breathe.
Use spaces, line breaks, and indentation to make its structure easier to follow.

### You can use comments

Add comments to explain parts of your expression.
That makes the pattern easier to understand when you come back to it later.

### You are using words

Instead of asking readers to remember what each regex-specific symbol means, QRE lets you spell out many operations with descriptive words.
The pattern itself can give readers clues about what it means, even before they have learned regular expression syntax.

### Maintenance is simpler

QRE makes a pattern easier to understand up front, so you can focus on the change instead of first deciphering the pattern.
With a long classic regular expression, people often have to map its brackets, groups, and nested pieces before they can confidently change it.

### Code review is faster and more accurate

When the structure and intent are clear, code review can be faster and more accurate.
Ever tried to review a change to a regular expression longer than 100 characters? You know the feeling.

### You can reuse the expressions

Break a large expression into named pieces, then reuse those pieces wherever you need them.
Like functions in your code, well-named regular expression fragments help keep complexity in check and make intent easier to see.

### A syntax humans can read

A long, cramped regular expression can feel like an esoteric language.
QRE lays out its structure and spells out intent, so you spend less time decoding punctuation and more time working with the pattern.

## Get started

### Install

```bash
npm install qre
```

For a browser-only setup, [download the browser build](https://github.com/kildom/qre/releases/latest/download/qre-browser.zip),
unpack it, and include `qre.min.js` in your page:

```html
<script src="qre.min.js"></script>
```

### Use it in JavaScript

```javascriptwithqre
import qre from "qre";
```

Or, if you are using CommonJS:

```javascriptwithqre
const qre = require("qre");
```

When you load the browser build with a `<script>` tag, `qre` is available globally, so you don't need an import.

### Write your first Quick Regular Expression

```javascriptwithqre
const inputText = "Hello World!!!";

const pattern = qre`@global;
    at-least-1 word-char
`;

const matches = inputText.match(pattern);

console.log(matches);
```

This finds each run of word characters. For this input, it logs `["Hello", "World"]`.

### Learn more

* [Learn the basics in the **tutorial**](tutorial.html)

* Read the full [**documentation**](docs.html)

* <a href="https://kildom.github.io/qre-web-demo/" target="qre-web-demo">Experiment with <b>web demo</b></a>

<!--
Copyright © 2024
-->
