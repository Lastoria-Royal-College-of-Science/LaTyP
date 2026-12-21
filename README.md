# LaTyP

A timed LaTeX typing game with math and physics formulas, live previews, and support for equivalent notation.

[Play LaTyP](https://latyp.com/)

## Overview

Choose **High School** for topics such as trigonometry and mechanics, **University** for topics such as linear algebra and quantum mechanics, or **Mixed** to draw from the [full question pool](src/data/problems.ts).

Each round contains 10 randomly selected questions. You have 20 to 60 seconds per question, depending on the length of the target formula. Type the LaTeX source and compare the live preview with the target.

- Press <kbd>Enter</kbd> to check your answer. You can retry until time runs out.
- Press <kbd>Esc</kbd> within the first five seconds to swap in an unused question without counting the current one. After that, or if no replacement remains, <kbd>Esc</kbd> counts as a pass.

Correct answers earn points for the length of the model answer and a bonus for each whole second remaining. Each question keeps its own difficulty multiplier, even in Mixed mode. At the end of the round, review your score, accuracy, and the model LaTeX for each question.

## Answer checking

LaTyP uses KaTeX to render formulas and accepts common variations in LaTeX notation. For example, you can type `\frac12` for `\frac{1}{2}`, `\to` for `\rightarrow`, or `\bm{v}` for `\boldsymbol{v}`.

The [answer checker](src/lib/normalizeLatex.ts) compares parsed expressions, rendered output, and normalized LaTeX. It does not prove algebraic equivalence. Aim to reproduce the displayed form of the formula.

## Local development

Use Node.js 26 or later and the pnpm version specified in [`package.json`](package.json).

```bash
pnpm install
pnpm run dev
```

Before opening a pull request, run the same checks as [CI](.github/workflows/ci-cd.yml).

```bash
pnpm run format:check
pnpm run lint
pnpm run check
pnpm run test
pnpm run build
```
