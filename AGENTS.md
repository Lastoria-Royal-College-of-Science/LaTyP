# AGENTS.md

## Scope

These instructions apply to the entire LaTyP repository. LaTyP is a timed LaTeX typing game. Keep gameplay, formula rendering, answer checking, and review in the browser. Preserve the static deployment model and the single-package layout.

Use `LaTyP` for the product name and `latyp` for the package and Worker. Keep user-facing text, documentation, and code comments in English. Preserve the user's existing edits. Do not commit, push, open pull requests, deploy, or change remote settings without explicit authorization.

## Repository map

- `src/App.tsx` owns screen transitions, round initialization, and retry behavior.
- `src/components/StartScreen.tsx`, `GameScreen.tsx`, and `ResultScreen.tsx` handle difficulty selection, gameplay, and review. Keep timers, focus, and keyboard events in the UI layer.
- `src/data/problems.ts` holds the question bank, difficulty metadata, pool selection, and time limits. Keep one entry per line and preserve the formatter directive above the array.
- `src/lib/score.ts` defines effective length, score breakdowns, and question results.
- `src/components/LatexRenderer.tsx` renders the preview. `src/lib/katexMacros.ts`, `src/lib/latexPreprocess.ts`, and `src/lib/normalizeLatex.ts` define macros, derivative expansion, and answer comparison.
- `src/index.css` and Tailwind CSS classes in React components control presentation.

## Gameplay invariants

Preserve the following behavior unless the task explicitly changes it.

- Start each round with 10 distinct questions. Mixed draws from the entire bank. Keep question IDs unique and stable across edits.
- The model LaTeX length excluding whitespace determines both the time limit and base score. Round the length multiplied by 1.2 to the nearest second and clamp it to 20–60 seconds.
- Enter checks the answer. An incorrect attempt allows another try while time remains. Esc swaps the question when elapsed time is at most five seconds and an unused replacement exists. Exclude all initially drawn IDs and every previous replacement. A swap resets the timer and input without consuming a result slot. Otherwise Esc records a pass.
- On expiry, record `incorrect` if the player submitted a wrong answer or left nonblank input. Otherwise record `timeout`. Record each question only once, including when a submission coincides with expiry.
- For correct answers, use the individual question's multiplier even in Mixed mode. Round the base (`length × multiplier × 10`) and bonus (`whole seconds left × multiplier × 5`) separately. Other outcomes earn zero points.
- Keep the target, final input, status, and score breakdown consistent across feedback and review. Preserve keyboard focus when advancing or swapping.

## LaTeX and answer checking

- Keep the original model LaTeX available for scoring and review. Apply transformations at rendering or comparison time. Preserve command boundaries and grouping when normalizing.
- `latexEquals` rejects empty input, checks trimmed equality, then tries canonicalized KaTeX trees, rendered output, and normalized strings. Preserve the fallback order and the distinction between comparison macros and display macros. The checker recognizes notation variants and does not establish algebraic equivalence.
- Treat typed LaTeX as untrusted. Keep KaTeX rendering at `trust: false`, isolate macro state per call, and preserve the preview fallback for incomplete input. Never inject raw player input as HTML.
- Keep KaTeX pinned to an exact version. The checker calls the internal `katex.__parse` API. When upgrading, verify the tree comparison path as well as the fallback paths. Passing rendering tests alone cannot establish that the parser still works.

## Tooling and dependencies

Use Node.js 26 or later and the pnpm version in `package.json`. Run `pnpm install` from the root, or `pnpm ci` for a clean lockfile install. Keep pnpm scripts as the entry point to the local Vite+ CLI. Use `pnpm run check` for TypeScript separately from `pnpm run build`.

- Keep React, React DOM, KaTeX, and other browser runtime dependencies in `dependencies`. Put build, test, type, and deployment tools in `devDependencies`. Use pnpm to update `pnpm-lock.yaml` with dependency changes.
- `pnpm-workspace.yaml` centralizes Vite and Vite+ versions for this single package. Keep the `vite` alias to `@voidzero-dev/vite-plus-core`, the `vite@*` catalog override, and the `workerd` build policy intact when updating tools.
- Use TypeScript for new application code. Keep reusable calculations and parsing independent of React. Follow `vite.config.ts` for formatting and linting. Avoid unrelated formatting changes.

## Verification and deployment

Start with the closest relevant test. Add regression cases beside the affected code using `vite-plus/test`. Cover both accepted and rejected inputs for changes to answer checking. For gameplay changes, exercise timing boundaries, repeated input, and transitions as appropriate.

For code, dependency, or configuration changes, follow `.github/workflows/ci-cd.yml` in order:

```bash
pnpm run format:check
pnpm run lint
pnpm run check
pnpm run test
pnpm run build
```

The test suite has no browser runner. For UI changes, check the affected flow in a browser using `pnpm run dev` or `pnpm run preview` after building. For documentation-only changes, check formatting, links, and command accuracy.

Only pushes to `main` deploy the existing `dist/` on the same CI runner. For deployment changes, build and run `pnpm run deploy --dry-run`. Keep the custom-domain base at `/` and `workersDev` and `previewUrls` disabled in `cloudflare.config.ts`. Keep credentials out of the repository.

## Documentation and completion

Use forward slashes in paths. In reader-facing Markdown, link tracked paths with relative links and inline-code labels. Use inline code without links for generated paths and paths in this file. Use `<kbd>` for keyboard keys in reader-facing instructions.

Update these instructions when project-wide assumptions change. Report the changes, checks performed, and any unverified behavior or limitations.
