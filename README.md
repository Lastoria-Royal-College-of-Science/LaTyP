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

## How the game works

LaTyP is a single static React and TypeScript application. Gameplay, rendering, answer checking, and review all run in the browser.

- The [question bank](src/data/problems.ts) supplies each target, model answer, difficulty, and review label. The model’s LaTeX length excluding whitespace determines the time limit and contributes to the [score](src/lib/score.ts).
- The [game screen](src/components/GameScreen.tsx) manages the timer, keyboard input, preview, and feedback. The [answer checker](src/lib/normalizeLatex.ts) compares the submitted notation with the model independently of the preview.
- [`src/App.tsx`](src/App.tsx) manages transitions between screens. The review shows the model answers and results recorded during the round.

See [`CONTRIBUTING.md`](CONTRIBUTING.md) for [local development](CONTRIBUTING.md#local-development), [question editing](CONTRIBUTING.md#adding-or-correcting-a-formula), [gameplay rules](CONTRIBUTING.md#gameplay-rules), [checks](CONTRIBUTING.md#checks-before-submitting), and [publication](CONTRIBUTING.md#publication).
