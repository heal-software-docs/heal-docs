# HEAL Documentation

The Markdown source of **[docs.healsoftware.ai](https://docs.healsoftware.ai)**, the documentation for HEAL, the AI-based observability and AIOps platform. Pages are built with [MkDocs](https://www.mkdocs.org/) and [Material for MkDocs](https://squidfunk.github.io/mkdocs-material/), and published as a static site on Amazon S3 and CloudFront.

[![Docs checks](https://github.com/heal-software-docs/heal-docs/actions/workflows/docs.yml/badge.svg)](https://github.com/heal-software-docs/heal-docs/actions/workflows/docs.yml)

## How it works

```mermaid
flowchart LR
  portal["HEAL Docs portal<br/>(writers edit here)"] -->|export| repo["Markdown<br/>(this repository)"]
  repo -->|MkDocs build| site["Static site"]
  site -->|S3 + CloudFront| live["docs.healsoftware.ai"]
  live -->|Edit this doc| pr["Pull request"]
  live -->|Was this doc helpful? No| issue["Docs feedback issue"]
  pr -->|reviewed, applied in the portal| portal
  issue -->|triaged| portal
```

- The documentation team writes in the HEAL Docs portal. Each site update exports the portal to Markdown and syncs it here, so this repository matches the live site.
- Every page has **Edit this doc**, which opens the page's file here in GitHub's editor. Your change becomes a pull request.
- **Was this doc helpful? → No** opens a docs feedback issue with the page filled in.
- Every pull request is checked: each HEAL version is built with `mkdocs build --strict`, so a link to a page or section that doesn't exist fails the check, and [Vale](https://vale.sh) reviews the wording of the changed lines.
- Each page is also published as Markdown for AI assistants (**Copy for LLM** and **View as Markdown** on every page), with an index at [docs.healsoftware.ai/llms.txt](https://docs.healsoftware.ai/llms.txt).

## Repository layout

| Path | What it holds |
| --- | --- |
| `v2.4.2/`, `v2.4.1/`, `v2.3.4/` | One MkDocs project per HEAL version: `mkdocs.yml`, `docs/` (the pages), `overrides/` (theme templates) |
| `<version>/docs/<page>.md` | A page. A section's landing page is `<version>/docs/<section>/index.md`. |
| `<version>/docs/assets/heal/` | The site's styles, scripts, and fonts |
| `.github/workflows/docs.yml` | The checks that run on pull requests |
| `.github/ISSUE_TEMPLATE/doc-feedback.yml` | The form behind "Was this doc helpful?" |
| `.vale.ini`, `.github/styles/` | Writing-style rules and the HEAL vocabulary |

Screenshots aren't stored in this repository: pages show them from docs.healsoftware.ai.

## Preview a version locally

```bash
pip install -r requirements.txt
mkdocs serve -f v2.4.2/mkdocs.yml
```

Then open <http://127.0.0.1:8000/>. Screenshots load from docs.healsoftware.ai.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Everything here is public: please leave passwords, keys, IP addresses, and customer names out of issues and pull requests.

## Maintainer

Written and maintained by **Samir Senapati** ([@heal-software-docs](https://github.com/heal-software-docs)).

## License

© 2026 HEAL Documentation. All rights reserved. The Inter and Atkinson Hyperlegible fonts in `assets/heal/fonts/` are under the SIL Open Font License (the licence texts are beside them).
