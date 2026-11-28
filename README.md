# Earnings Lens

[Live website](https://yutaozhou.com/earnings-lens/) · [GitHub Pages workflow](https://github.com/Yutao-Zhou/earnings-lens/actions/workflows/pages.yml)

Static US earnings research generated from structured report JSON. OpenClaw collects sources and produces analysis before publication.

## Implementation contract

| Stage | Contract |
| --- | --- |
| Input | Validated, versioned earnings-report JSON |
| Build | Generate a watchlist, company data files, and a complete offline edition |
| Output | `dist/index.html`, `dist/report-data/*.json`, and `dist/offline.html` |
| Browser | Search the watchlist, then load only the selected company's file |

Company files are prebuilt static JSON served from GitHub Pages, with no database, backend or financial-data API. The optional shared anonymous Umami tracker is disabled offline and on local previews, honors opt-out/DNT/GPC, and cannot affect report rendering. After an explicit action, the company-request form opens the configured FormSubmit contact page with request details prefilled, or submits to a configured native endpoint. Requests require editorial review and never modify the watchlist automatically. Original sources open when selected by a reader.

Technical details are documented in [Implementation Notes](docs/implementation.md).

## Quick start

Requires Node.js 24 or newer and npm.

```sh
npm ci
npm run validate
npm test
npm run build
```

Open `dist/offline.html` directly in a browser for the complete archive. To preview the hosted experience and its on-demand loading, run:

```sh
npm run preview
```

The preview listens only on `127.0.0.1:4173`. It is a development tool, not a runtime website dependency.

## Included implementation

- JSON Schema 2020-12 contracts for report data and the watchlist.
- Ajv validation plus financial, evidence-reference, timestamp, and revision checks.
- Real quarterly analysis for NVDA, MSFT, AAPL, AMZN, GOOGL, META, TSLA, SPCX (SpaceX), AMD, INTC, MU, ASML, GM, PLTR and ORCL.
- Complete English and Chinese editions for every production revision. First visits use English; explicit preferences persist locally.
- Auto/light/dark themes. Auto uses the visitor's local time: dark from 19:00 through 06:59.
- Dated, bilingual announcements with release history and persistent per-announcement dismissal.
- Shared anonymous report-open, reading, engagement, completion and source-click analytics, with existing privacy settings.
- Fictional revisions isolated under test fixtures; they are excluded from production builds.
- Company search, fiscal-period selection with the latest analysis, financial tables, evidence inspection, and point-in-time history charts.
- A deterministic build that serves bilingual reports on selection and provides a standalone offline download. Validation runs before any outputs are written.
- Node tests for financial comparisons, missing data, revision ancestry, historical cutoffs, unsafe input, and build behavior.

The active dataset contains verified production reports. External content production submits versioned report JSON and a validated English companion through the same publication contract. Material coverage and information cutoffs appear in each report. Research prompts, orchestration, operating state and plans are maintained privately.

## Valuation snapshots

An optional `data/valuations/<report-id>-v<revision>.json` file binds a bilingual valuation to a single report revision. The original NVIDIA pilot uses fiscal-year revenue made up of reported results and a verified guidance midpoint. Other snapshots forecast the 12 months after period end from trailing or explicitly annualized revenue. Forward P/E uses net margin and modeled shares. Forward EV / revenue includes a bridge from enterprise value to common equity using cash, debt and other claims. The build verifies identities, source references and scenario inputs. The page calculates and displays per-share values from the selected company's data.

Add a new snapshot after reviewing its assumptions against the underlying release. Reports without a snapshot display an unavailable state. A new report or report revision requires its own snapshot.

## GitHub Pages publication

This public repository hosts the website directly through GitHub Actions and GitHub Pages. Pushes to `main` run validation, tests, and the static build, then deploy only `dist/`. The [GitHub Pages project URL](https://yutao-zhou.github.io/earnings-lens/) redirects to the account's existing custom domain at [yutaozhou.com/earnings-lens](https://yutaozhou.com/earnings-lens/). See [GitHub Pages Deployment](docs/deployment.md) for setup and verification.

## Documentation

English is the default documentation language. Optional translations must be clearly labeled, with English retained as the default entry point. Documentation in this repository covers implementation, operation, and maintenance. Product planning and roadmaps are maintained separately.

Reader-facing analysis is available in both English and Chinese, with English as the default.
