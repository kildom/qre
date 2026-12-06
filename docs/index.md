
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

### You can use whitespace

Give your expression room to breathe.
Use spaces, line breaks, and indentation to make its structure easier to follow.

Both patterns match a simple identifier made of ASCII letters, digits, and underscores, optionally followed by `=` and a number.
The QRE version lays out the same parts so you can see their structure.

**Classic RegExp**

```regexp
^[A-Za-z_]\w*(?:\s*=\s*\d+)?$
```

**QRE**

```qre
begin-of-text;
    [A-Za-z_];
    repeat [A-Za-z0-9_];
    optional {
        repeat whitespace;
        "=";
        repeat whitespace;
        at-least-1 digit;
    }
end-of-text;
```

### You can use comments

Add comments to explain parts of your expression.
That makes the pattern easier to understand when you come back to it later.

Both patterns match leading whitespace at the start of the input.
The comments explain what each part of the QRE pattern is for.

**Classic RegExp**

```regexp
^\s*
```

**QRE**

```qre
begin-of-text;       // Start at the beginning of the input
repeat whitespace;   // User input may start with whitespace
```

### You can use words

Instead of asking readers to remember what each regex-specific symbol means, QRE lets you spell out many operations with descriptive words.
The pattern itself can give readers clues about what it means, even before they have learned regular expression syntax.

Both patterns find a simple arithmetic expression, such as `12 + 34`.

**Classic RegExp**

```regexp
\d+\s*(?:\+|-|\*|\/)\s*\d+
```

**QRE**

```qre
at-least-1 digit;
repeat whitespace;
{
    "+" or "-" or "*" or "/";
}
repeat whitespace;
at-least-1 digit;
```

### Maintenance is simpler

QRE makes a pattern easier to understand up front, so you can focus on the change instead of first deciphering the pattern.
With a long classic regular expression, people often have to map its brackets, groups, and nested pieces before they can confidently change it.

**Change request:** Allow a 24-hour time to include optional seconds, like `09:30:15`.

**Before**

**Classic RegExp**

```regexp
^(?:[01]?\d|2[0-3]):[0-5]\d$
```

**QRE**

```qre
begin-of-text;
    {
        optional [01], digit;
    } or {
        "2", [0-3];
    }
    ":";
    [0-5], digit;
end-of-text;
```

**After**

**Classic RegExp**

```regexp
^(?:[01]?\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$
```

**QRE**

```qre
begin-of-text;
    {
        optional [01], digit;
    } or {
        "2", [0-3];
    }
    ":";
    [0-5], digit;
    optional {
        ":";
        [0-5], digit;
    }
end-of-text;
```

<!-- TODO: Animate the before-and-after edits in both patterns. -->

### Code review is faster and more accurate

Reviewing a 100-character regex can feel like reading an ancient inscription.
A younger colleague asks:

> “I need to match 12-hour times with AM/PM and 24-hour times without it. Have I written this pattern correctly?”

**Classic RegExp**

```regexp
^(?:(?:1[0-2]|0?[1-9]):[0-5]\d(?::[0-5]\d)?|(?:2[0-3]|[01]?\d):[0-5]\d(?::[0-5]\d)?)(?:\s*(?:AM|PM))?$
```

**What do you answer?**

* Yes. You can use it in production code.
* No. You need to fix it.
* “How the hell would I know? Who writes such regular expressions?”

<!-- TODO: Make these choices active. After a selection, show the same question with the QRE version. -->

**Same question, now in QRE:**

> “I need to match 12-hour times with AM/PM and 24-hour times without it. Have I written this pattern correctly?”

**QRE**

```qre
begin-of-text;
{
    // 12-hour format
    {
        "1", [0-2];
    } or {
        optional "0", [1-9];
    }
    ":";
    [0-5], digit;
    optional {
        ":";
        [0-5], digit;
    }
} or {
    // 24-hour format
    {
        "2", [0-3];
    } or {
        optional [01], digit;
    }
    ":";
    [0-5], digit;
    optional {
        ":";
        [0-5], digit;
    }
}
optional {
    repeat whitespace;
    "AM" or "PM";
}
end-of-text;
```

**What do you answer now?**

* Yes. You can use it in production code.
* No. It accepts `23:30 PM`, because the optional AM/PM suffix is outside both time formats. Put the suffix inside the 12-hour branch, where it belongs.

<!-- TODO: Make the QRE choices active and show whether the selected answer is correct. -->

### You can reuse patterns

Break a large expression into named pieces, then reuse those pieces wherever you need them.
Like functions in your code, well-named regular expression fragments help keep complexity in check and make intent easier to see.

The separator is a reusable piece: it allows whitespace before and after a comma.
The same separator is used twice to match three integers.

**Classic RegExp**

```regexp
^\d+\s*,\s*\d+\s*,\s*\d+$
```

**QRE**

```javascriptwithqre
import qre from "qre";

const digits = qre`at-least-1 digit`;
const separator = qre`
    repeat whitespace;
    ",";
    repeat whitespace;
`;

const integerTriplet = qre`
    begin-of-text;
    ${digits};
    ${separator};
    ${digits};
    ${separator};
    ${digits};
    end-of-text;
`;
```

### A syntax humans can read

A long, cramped regular expression can feel like an esoteric language.
This pattern matches a signed decimal number, with an optional fractional part and exponent.

**Classic RegExp**

```regexp
^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$
```

**QRE**

```qre
begin-of-text;
optional [+-];
{
    at-least-1 digit;
    optional (".", repeat digit);
} or {
    ".";
    at-least-1 digit;
}
optional {
    [eE];
    optional [+-];
    at-least-1 digit;
}
end-of-text;
```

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
