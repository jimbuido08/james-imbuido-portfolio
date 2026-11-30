# research/CLAUDE.md

Applied-AI research directory — the deliberate version of the loop this repo already runs informally (threshold calibration, quantization gates, `docs/notes/` writeups). Machine-local like `training/`: experiments run on James's Mac, never in Vercel, never part of the shipped site.

## Structure

- One experiment per directory: `NNN-short-slug` (sequential, never renumbered; a refuted hypothesis is still a result — keep it).
- Start by copying `research/_template/`. Fill `hypothesis.md` **before** writing any code.
- `research/README.md` holds the index; add a line when an experiment starts.

## Rules for every experiment

1. **Hypothesis first.** `hypothesis.md` states the question, a falsifiable prediction, the method, and the single deciding metric. No experiment code exists before this file does.
2. **Fixed seeds everywhere.** Randomness only through seeded generators; the seed is part of the run config and gets logged.
3. **Append-only results.** Every run appends `{ timestamp, seed, config, metrics }` to `results.json`. Never overwrite a prior entry — a rerun is a new entry.
4. **Write up after every run.** `notes.md` interprets the numbers against the prediction: confirmed, refuted, or inconclusive — and what's next.
5. **Budget before spend.** Any experiment that calls a paid API states its estimated cost and cap in `hypothesis.md` and gets James's approval before running.

## Boundary with the site (unbreakable)

- **One-way:** research code may *read* `lib/`, `content/`, `supabase/`, `training/` — but nothing in `app/`, `components/`, or `lib/` ever imports from `research/`. If a finding should change the site, that change is made in the site code through its own normal flow, not by linking research in.
- **Production tables are read-only to research.** `jtb_chunks` is written only by `npm run kb:sync`. Experiments that need embedded chunks use an experiment-scoped shadow table or score offline — never the live retrieval snapshot JTB serves from. Same for every other hosted table: reads fine, writes never.
- **Type-checked:** tsconfig includes `**/*.ts`, so `npm run build` type-checks research TS. Keep scripts compiling (or use Python in a per-experiment `.venv/`, which is not type-checked). If an experiment's TS won't compile, fix it before anything else — the site's CI gate runs on the whole include set.

## Hygiene

- Commit method and small results (markdown, JSON). Gitignored per `.gitignore` here: `data/`, `.venv/`, `__pycache__/`, logs.
- Architecture notes for *shipped features* still go in `docs/notes/`; experiment writeups stay in their `NNN-*/notes.md`.
- `.env` secrets: same rules as the site — never committed, never in Vercel; `.env.local` at repo root is read for local-only credentials (e.g. the service role key).
