# Math Typing — Math Typing Game

A feature-rich web typing game for physics and mathematics formulas written in LaTeX.
The game randomly selects questions from a large formula pool and uses flexible answer checking that accepts equivalent notation when the meaning matches.

## Features

- **Three difficulty levels** — High school / University / Mixed (100+ total questions)
  - High school: calculus, vectors, trigonometric functions, and mechanics
  - University: linear algebra, analysis, electromagnetism, quantum mechanics, and mathematical physics (Fourier transforms, Laurent series, special functions)
  - Mixed: all topics mixed with applied physics (partition functions, Berry phase and curvature, Schwarzschild metric, transfer matrices, Fermi-Dirac/Bose-Einstein distributions, first-order perturbation, and more)
- **KaTeX rendering** — supports `physics` (`\dd`, `\grad`, `\rot`, ...), `bm` (`\bm`), and `braket` (`\bra`, `\ket`, `\braket`) macros
- **Flexible answer checking** — compares KaTeX rendering results instead of requiring exact string matches, accepting notation differences such as:
  - Spaces or no spaces (`\int x dx` ⇔ `\int xdx`)
  - Optional braces (`\frac12` ⇔ `\frac{1}{2}`)
  - Command synonyms (`\to` ⇔ `\rightarrow`)
  - Equivalent macro expansions (`\bm{v}` ⇔ `\boldsymbol{v}`)
  - Roman type for differentials (`\mathrm{d}x` ⇔ `dx` ⇔ `\dd x`)
- **Game system** — time limits based on formula length (20-60 seconds), Pass function, and real-time previews for both the target and your input
- **Scoring** — base points (character count × difficulty multiplier) plus a time bonus based on the remaining time
- **Results and review** — check your score, accuracy, result breakdown, and the model LaTeX for every question that appeared

## Tech Stack

- React 19 + TypeScript + Vite+
- Tailwind CSS v4
- KaTeX (formula rendering)
- Vitest (unit tests)

## Development

Requires Node.js 26 or later and pnpm 12.30.1.

```bash
pnpm install
pnpm run dev           # Start the development server
pnpm run format        # Format files with Oxfmt
pnpm run format:check  # Check formatting without writing files
pnpm run lint          # Run Oxlint
pnpm run check         # Check TypeScript types
pnpm run test          # Run all tests once
pnpm run test:watch    # Rerun tests as files change
pnpm run build         # Build for production
pnpm run preview       # Serve the production build locally
```

## Deployment

The [CI/CD workflow](.github/workflows/ci-cd.yml) checks formatting, lint, types, tests, and the production build on pushes and pull requests. Only pushes to `main` deploy the same [`dist/`](dist/) directory to Cloudflare Workers Static Assets on the same runner. GitHub Pages retains its last deployment during migration.

Create the `latyp` Worker and manage its custom domain in the Cloudflare dashboard. Keep the Vite base at `/`. The [Worker configuration](cloudflare.config.ts) disables the default `workers.dev` route and version preview URLs.

Set `CLOUDFLARE_ACCOUNT_ID` and `DEPLOYMENT_URL` as variables in the `cloudflare` GitHub environment. Store `CLOUDFLARE_API_TOKEN` as an environment secret and scope it to the `latyp` Worker.

To validate a production build locally without uploading it, run:

```bash
pnpm run build
pnpm run deploy --dry-run
```

The CLI writes local output to [`.cloudflare/`](.cloudflare/). Running `pnpm run deploy` without `--dry-run` publishes the existing build without rebuilding it.

## License

MIT License
