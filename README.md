# Embossed UI Calculator

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/embossed-ui-calculator/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A runnable reconstruction of the uploaded 15.1-second tutorial video titled **Embossed UI Calculator**.

## What the video shows

- Dark outer page with a blue glowing title: `Embossed UI Calculator`.
- Pale blue-grey neumorphic calculator body.
- Inset display field at the top.
- Four-column keypad with:
  - Clear (`C`), backspace, percent, divide
  - Digits 7–9 and multiply
  - Digits 4–6 and subtract
  - Digits 1–3 and add
  - Sign toggle, zero, decimal and equals
- Raised soft-shadow buttons, blue utility/operator labels and a blue equals button.
- The video demonstrates entering `1515`, choosing subtraction, entering `1500`, and calculating `15`.

## HTML structure

```html
<section class="calculator">
  <div class="display-wrap">
    <input id="display" class="display" readonly>
  </div>
  <div class="keys" id="keys">
    <!-- 4-column calculator button grid -->
  </div>
</section>
```

## CSS technique

The design uses a single light blue-grey surface with raised outer shadows for the calculator and buttons, and inset shadows for the display:

```css
.calculator {
  background: #dce4ef;
  border-radius: 22px;
  box-shadow: 12px 12px 25px #aeb9c8,
             -12px -12px 25px #ffffff;
}

.display-wrap {
  box-shadow: inset 5px 5px 9px #b9c4d2,
              inset -5px -5px 9px #f8fbff;
}

.key {
  box-shadow: 5px 5px 9px #b9c4d2,
             -5px -5px 9px #f8fbff;
}
```

## Features implemented

- Addition, subtraction, multiplication and division.
- Decimal values and percentage.
- Positive/negative toggle.
- Clear all and backspace.
- Chained operations.
- Division-by-zero error display.
- Mouse, touch and keyboard input.
- Neumorphic button press feedback.
- Responsive layout.
- No external libraries or build step.

## Run locally

```bash
python -m http.server 8000
```

Open http://localhost:8000

## Project structure

```text
embossed-ui-calculator/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Accuracy note

The video clearly shows the calculator UI and a subtraction example (`1515 - 1500 = 15`). The complete source code panels are very small, so the HTML, styling and calculator logic here are a functional reconstruction based on the visible design and behavior, not a verbatim copy of the creator's full source.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
