# Contributing to LaTyP

Follow the [LRCS contribution guidelines](https://github.com/Lastoria-Royal-College-of-Science/.github/blob/main/CONTRIBUTING.md) and the LaTyP instructions below for the question bank, answer checking, and gameplay.

For a question about scoring or answer checking, include the target formula, the exact LaTeX you typed, and what you expected to happen. Use code blocks so backslashes and braces survive Markdown rendering.

## Local development

Use Node.js 26 or later and the pnpm version specified in [`package.json`](package.json). Run these commands from the repository root.

```bash
pnpm install
pnpm run dev
```

The pnpm scripts use Vite+ for development, builds, formatting, linting, and tests. Use `pnpm run test:watch` for feedback while editing.

## Engineering guidelines

Follow the [application structure](README.md#how-the-game-works). Keep the game in a single static package. Keep TypeScript calculations and parsing independent of React. The UI owns timers, focus, keyboard events, and screen transitions.

Use LaTyP for the product and `latyp` for the package and Worker. Write user-facing text, documentation, and code comments in English. Use forward slashes, relative links with inline-code labels for tracked paths, plain inline code for generated paths, and `<kbd>` for keys in reader-facing Markdown.

Reuse existing package scripts and Vitest suites before adding standalone tools. Write new Node.js scripts in TypeScript unless a tool requires another format. Keep build output checks in [`tests/dist.test.ts`](tests/dist.test.ts) and run them after the production build.

## Adding or correcting a formula

Edit the question bank in [`src/data/problems.ts`](src/data/problems.ts). Each entry has a unique ID, a difficulty, a LaTeX string, and an English label for the review screen.

1. Choose `highschool`, `university`, or `mixed`. Mixed mode already includes every question, so add each formula only once. Use `mixed` for questions exclusive to that mode.
2. Give a new question an unused ID. Keep the existing ID when correcting a question. Preserve the formatter directive and one entry per line.
3. Escape backslashes in TypeScript strings. For example, the LaTeX input `\frac{1}{2}` is written as `"\\frac{1}{2}"` in the source.
4. Independently verify the mathematics or physics, including assumptions, domains, and conditions of validity. Follow the bank’s notation and check the English review label.
5. Inspect the preview and check the timing and scoring impact even when two expressions render identically.

Run `pnpm run test`. [`src/data/problems.test.ts`](src/data/problems.test.ts) checks IDs, renders every question with KaTeX, and exercises time limits and replacement selection. A formula can render successfully and still contain a mathematical error.

## Changing answer checking

Preserve the original model for scoring and review. Accept notation variants while preserving command boundaries and grouping. Avoid generalizing a rule to accommodate a single example.

In `latexEquals`, reject empty input, then compare trimmed strings, canonicalized KaTeX trees, rendered output (original then canonicalized), and finally normalized strings. Keep display and comparison macros separate. Treat input as untrusted, retain `trust: false`, isolate macro state per call, preserve the incomplete-input preview fallback, and never inject raw input as HTML.

A useful regression test pairs an accepted variation with a similar expression that must still fail. For a target of `\frac{1}{2}`, for example, accept `\frac12` and reject `\frac13`.

- Add comparison cases to [`src/lib/normalizeLatex.test.ts`](src/lib/normalizeLatex.test.ts).
- Test derivative expansion in [`src/lib/latexPreprocess.test.ts`](src/lib/latexPreprocess.test.ts).
- When changing [`src/lib/katexMacros.ts`](src/lib/katexMacros.ts), check both the live preview and the submitted answer. They use different paths.

Keep the original failing example in the regression test whenever practical.

## Gameplay rules

Treat balance changes as deliberate product decisions. Preserve these rules when refactoring.

- Draw 10 distinct questions. Mixed draws from the entire bank. Use each question’s own multiplier.
- Measure the original model LaTeX without whitespace before rendering or normalization. Use this length for both the time limit and base score. Only correct answers earn points. Round base points and the bonus for whole seconds remaining separately before adding them.
- Allow retries until expiry. A free swap is available through five seconds inclusive. Exclude every initial question and all previous replacements. Reset input and timer without consuming a result slot. If time exceeds the window or no replacement remains, record a pass.
- On expiry, record `incorrect` after any wrong attempt or with nonblank input, otherwise `timeout`. Record each question exactly once, even when submission coincides with expiry. Keep the target, final input, status, and score breakdown consistent from feedback through review.

## Checking gameplay changes

Use [`README.md`](README.md) as the reference for player controls. The automated tests do not drive a browser. Try the relevant steps below when changing [`src/components/GameScreen.tsx`](src/components/GameScreen.tsx) or [`src/lib/score.ts`](src/lib/score.ts).

- Submit an incorrect answer with <kbd>Enter</kbd>, then correct it. Check that the question advances and scores only once.
- Press <kbd>Esc</kbd> during the first five seconds and again on a question after five seconds. Check that a free swap keeps the question number and that a pass advances it.
- Check the five-second boundary and an exhausted replacement pool. Try repeated key presses and check focus, input, and timer after advances and swaps.
- Let time expire with untouched input, with unsubmitted nonblank input, and after a wrong attempt followed by clearing the input. Verify each status against the rules above. Submit at expiry and check for a single result.
- Finish a Mixed round, review the scores using each question's own multiplier, and try again. Check that the new round starts with a fresh score and focused input.

## Checks before submitting

Start with the closest test and add regression cases beside the affected code using `vite-plus/test`. Run the checks in [`.github/workflows/ci-cd.yml`](.github/workflows/ci-cd.yml) in order for code, dependency, and configuration changes.

```bash
pnpm run format:check
pnpm run lint
pnpm run check
pnpm run test
pnpm run build
pnpm run test:dist
```

Use `pnpm run preview` to inspect the production build in `.cloudflare/output/v1/`. For deployment changes, run `pnpm run deploy --dry-run` after building to validate the assets locally without publishing.

For documentation-only changes, run `pnpm run format:check` and verify links and documented commands.

## Dependencies

Use `pnpm add` for browser dependencies and `pnpm add -D` for development tools. Include [`pnpm-lock.yaml`](pnpm-lock.yaml) with dependency changes and explain why each new dependency is needed.

Vite and Vite+ versions live in [`pnpm-workspace.yaml`](pnpm-workspace.yaml). Keep Vite resolution unified through the workspace catalog and preserve the existing `workerd` build policy. KaTeX is pinned exactly because [`src/lib/normalizeLatex.ts`](src/lib/normalizeLatex.ts) uses its internal parser. On upgrades, verify `katex.__parse` tree comparison and each fallback independently. A successful render alone can mask parser failure. Describe the results in the pull request.

## Publication

Pushes and pull requests run the checks and build. Only a push to `main` publishes the tested Cloudflare Build Output from the same runner. Keep the custom-domain base at `/` with `workersDev` and `previewUrls` disabled. After publication, play a round on the public site and check the preview, answer feedback, timing, and review.

## Commit messages

Write commit messages in English and follow [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/).

## Pull requests

Branch from `main`. Describe the player-visible effect and include examples for any rule changes. Include both automated tests and manual gameplay checks in your verification notes.
