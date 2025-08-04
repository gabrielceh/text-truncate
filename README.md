# `<text-truncate>`

A lightweight and reusable **Web Component** for truncating text to a specific number of lines using CSS multi-line clamping (`-webkit-line-clamp`). It provides clean encapsulation via Shadow DOM and is ideal for displaying long text content in limited space.

---

## 🚀 Features

- Truncates text based on the number of visible lines.
- Encapsulated styles using Shadow DOM.
- No external dependencies.
- Easy to use and customize via attributes.

---

## Installation

```bash
  npm i web-component-text-truncate
```

---

## Usage

```html
<text-truncate lines="2">
  This is a long paragraph that will be truncated after two lines. The rest of the content will be hidden with an ellipsis if it overflows.
</text-truncate>
```

Note: The lines attribute is optional. If omitted or invalid, it defaults to 1.

---

## Attributes

| Attribute | Type   | Description                                      | Default |
| --------- | ------ | ------------------------------------------------ | ------- |
| `lines`   | Number | Number of visible lines before truncation occurs | `1`     |

---

## Browser Support

This component relies on the -webkit-line-clamp property, which is supported in most modern browsers (Chrome, Edge, Safari). Firefox currently does not support this natively.
