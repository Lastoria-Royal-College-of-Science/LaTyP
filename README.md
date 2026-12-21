# LaTyP

A timed LaTeX typing game with math and physics formulas, live previews, and support for equivalent notation.

## Overview

Choose **High School** or **University** to practice at one level, or **Mixed** to draw from the full question pool.

Each round has 10 random questions. Type the LaTeX for each formula and compare the live preview with the target. You have 20 to 60 seconds per question, depending on formula length.

- Press <kbd>Enter</kbd> to check your answer. You can retry until time runs out.
- Press <kbd>Esc</kbd> in the first five seconds to swap in an unused question for free. If none remain or the five seconds have passed, the question counts as a pass.

Longer model answers earn more points. Each whole second left adds a bonus. In Mixed mode, each question keeps its own difficulty multiplier. After the round, review your score, accuracy, and model answers.

## Answer checking

Match the formula as displayed. LaTyP accepts common variations such as `\frac12` for `\frac{1}{2}` and `\to` for `\rightarrow`. It does not check algebraic equivalence.

## Local development

Use Node.js 26 or later and the pnpm version specified in [`package.json`](package.json).

```bash
pnpm install
pnpm run dev
```

See [`CONTRIBUTING.md`](CONTRIBUTING.md) for instructions on adding formulas, testing changes, and submitting pull requests.
