# Contributing to LaTyP

You can contribute a formula, report an unexpected answer, improve keyboard interaction, or fix a bug. For a question about scoring or answer checking, include the target formula, the exact LaTeX you typed, and what you expected to happen. Use code blocks so backslashes and braces survive Markdown rendering.

## Local development

Use Node.js 26 or later and the pnpm version specified in [`package.json`](package.json). Run these commands from the repository root.

```bash
pnpm install
pnpm run dev
```

LaTyP is a single React and TypeScript application. The pnpm scripts use Vite+ for development, builds, formatting, linting, and tests. Use `pnpm run test:watch` for feedback while editing.

## Adding or correcting a formula

Edit the question bank in [`src/data/problems.ts`](src/data/problems.ts). Each entry has a unique ID, a difficulty, a LaTeX string, and an English label for the review screen.

1. Choose `highschool`, `university`, or `mixed`. Mixed mode already includes every question, so add each formula only once. Use `mixed` for questions exclusive to that mode.
2. Give a new question an unused ID. Keep the existing ID when correcting a question.
3. Escape backslashes in TypeScript strings. For example, the LaTeX input `\frac{1}{2}` is written as `"\\frac{1}{2}"` in the source.
4. Check the model answer in the preview and review the math. The source length excluding whitespace affects both the time limit and the base score.

Run `pnpm run test`. [`src/data/problems.test.ts`](src/data/problems.test.ts) checks IDs, renders every question with KaTeX, and exercises time limits and replacement selection. A formula can render successfully and still contain a mathematical error.

## Changing answer checking

LaTyP accepts common variations in notation. A useful regression test pairs an accepted variation with a similar expression that must still fail. For a target of `\frac{1}{2}`, for example, accept `\frac12` and reject `\frac13`.

- Add comparison cases to [`src/lib/normalizeLatex.test.ts`](src/lib/normalizeLatex.test.ts).
- Test derivative expansion in [`src/lib/latexPreprocess.test.ts`](src/lib/latexPreprocess.test.ts).
- When changing [`src/lib/katexMacros.ts`](src/lib/katexMacros.ts), check both the live preview and the submitted answer. They use different paths.

Import test helpers from `vite-plus/test`. Keep the original failing example in the regression test whenever practical.

## Checking gameplay changes

Use [`README.md`](README.md) as the reference for player controls. The automated tests do not drive a browser. Try the relevant steps below when changing [`src/components/GameScreen.tsx`](src/components/GameScreen.tsx) or [`src/lib/score.ts`](src/lib/score.ts).

- Submit an incorrect answer with <kbd>Enter</kbd>, then correct it. Check that the question advances and scores only once.
- Press <kbd>Esc</kbd> during the first five seconds and again on a question after five seconds. Check that a free swap keeps the question number and that a pass advances it.
- Let the timer expire with an untouched input and again after a wrong attempt. Check the timeout and incorrect counts on the results screen.
- Finish a Mixed round, review the scores using each question's own multiplier, and try again. Check that the new round starts with a fresh score and focused input.

## Checks before submitting

Run the checks in [`.github/workflows/ci-cd.yml`](.github/workflows/ci-cd.yml) in order for code and configuration changes.

```bash
pnpm run format:check
pnpm run lint
pnpm run check
pnpm run test
pnpm run build
```

Use `pnpm run preview` to inspect the production build in `dist/`. For deployment changes, run `pnpm run deploy --dry-run` after building to validate the assets locally without publishing.

For documentation-only changes, check formatting, links, and any commands you document.

## Dependencies

Use `pnpm add` for browser dependencies and `pnpm add -D` for development tools. Include [`pnpm-lock.yaml`](pnpm-lock.yaml) with dependency changes and explain why each new dependency is needed.

Vite and Vite+ versions live in [`pnpm-workspace.yaml`](pnpm-workspace.yaml). KaTeX is pinned because [`src/lib/normalizeLatex.ts`](src/lib/normalizeLatex.ts) uses its internal parser. When proposing an upgrade, describe how you verified parsing, rendering, and answer checking.

## Pull requests

Branch from `main` and keep each pull request focused. Use [Conventional Commits](https://www.conventionalcommits.org/) for commit subjects.

```text
fix: preserve grouping in nested fractions
test: cover free swaps when the question pool is exhausted
```

Open the pull request against `main`. Describe the player-visible effect, include examples for any rule changes, and list the automated and manual checks you ran.

## Security

Report suspected vulnerabilities privately to the maintainers. Keep credentials and sensitive reproduction details out of public issues and pull requests.
