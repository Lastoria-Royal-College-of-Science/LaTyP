# AGENTS.md

## Scope and architecture

Keep LaTyP a single static package with gameplay, rendering, answer checking, and review in the browser. Use `LaTyP` for the product and `latyp` for the package and Worker. Write user-facing text, documentation, and code comments in English.

Use TypeScript. Keep calculations and parsing independent of React. The UI owns timers, focus, keyboard events, and screen transitions. Preserve existing edits. Do not commit, push, open pull requests, deploy, or change remote settings without explicit authorization.

## Mathematical content

- Check the mathematics and physics of every new or corrected formula independently of KaTeX rendering. Preserve necessary assumptions, domains, and conditions of validity. Follow the question bank's notation and check that the review label describes the formula.
- Keep question IDs unique and stable. Preserve one entry per line and the formatter directive in `src/data/problems.ts`. Check the timing and scoring impact of edits even when two expressions render identically.

## Gameplay invariants

Preserve these rules unless the task explicitly changes them. Treat balance changes as deliberate product decisions.

- Draw 10 distinct questions. Mixed draws from the whole bank. Score each question using its own difficulty.
- Both time limit and base score use the original model LaTeX length excluding whitespace, before rendering or normalization. Round base points and the whole-second time bonus separately. Only correct answers earn points.
- Enter checks the answer. Allow retries while time remains. Esc swaps only within the first five seconds (inclusive) and only if an unused replacement exists. Exclude all initial questions and previous replacements. Reset input and timer without consuming a result slot. Otherwise Esc records a pass.
- On expiry, record `incorrect` after a wrong submission or with nonblank input, otherwise `timeout`. Record each question once even if submission coincides with expiry. Preserve focus across advances and swaps. Keep target, final input, status, and score breakdown consistent between feedback and review.

## LaTeX rendering and answer checking

- Preserve the original model for scoring and review. Accept notation variants without attempting general algebraic equivalence. Preserve command boundaries and grouping. Avoid broadening comparison to accommodate a single example.
- Keep display and comparison macros distinct. Preserve the fallback order in `latexEquals` after rejecting empty input: trimmed equality, canonicalized KaTeX trees, rendered output, then normalized strings.
- Treat player input as untrusted. Keep `trust: false`, isolate macro state per call, retain the incomplete-input preview fallback, and never inject raw input as HTML.
- Pin KaTeX exactly because comparison uses the internal `katex.__parse` API. Verify tree comparison and each fallback separately on upgrades. Rendering alone can hide a broken parser.

## Dependencies and deployment

Use pnpm to update dependencies and the lockfile together. Keep browser runtime dependencies separate from development tools. Preserve unified Vite resolution through the workspace catalog and the existing `workerd` build policy.

Keep the custom-domain base at `/` with `workersDev` and `previewUrls` disabled. Only pushes to `main` deploy the tested `dist/` from the same runner. Keep credentials out of the repository.

## Verification

- Start with the closest test. Add regression cases beside the affected code using `vite-plus/test`. Pair accepted notation variants with similar inputs that must fail.
- For code, dependency, or configuration changes follow `.github/workflows/ci-cd.yml` in order. For deployment changes run `pnpm run deploy --dry-run` after building.
- There is no automated browser runner. Check affected UI flows in a browser using `CONTRIBUTING.md`, including relevant timing boundaries, repeated input, focus, and transitions. For documentation changes check formatting, links, and commands.

## Documentation and maintenance

Use forward slashes. In reader-facing Markdown use relative links with inline-code labels for tracked paths and `<kbd>` for keys. Use plain inline code for generated paths and all paths here.

Update these instructions when project-wide assumptions change. Report changes, checks, limitations, and unverified behavior.
