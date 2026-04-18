# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Where the actual work lives

This directory is a user's Desktop, not a codebase. The project under active development is **[rehab-site/](./rehab-site/)** — a Next.js 15 marketing site for a private addiction rehabilitation center near Almaty.

Before doing any work on the site, read:

1. **[rehab-site/CLAUDE.md](./rehab-site/CLAUDE.md)** — architecture, commands, non-negotiable constraints (medical/legal).
2. **[prompt-rehab-center-almaty.md](./prompt-rehab-center-almaty.md)** — the source-of-truth spec. It carries constraints that the code alone cannot express: tone of voice, ethical guardrails, Kazakhstani-law compliance, section ordering rationale. Update copy/structure against the spec, not against intuition.

The site directory is self-contained — `cd rehab-site` before running any `npm` commands.

## Files at this level

- `prompt-rehab-center-almaty.md` — the spec (do not treat as code)
- `rehab-site/` — the Next.js app
- Other files (`links.txt`, `Bez názvu/`, `Новая папка/`) — unrelated scratch content; ignore unless asked.
