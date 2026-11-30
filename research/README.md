# Applied AI research

One directory per experiment, numbered sequentially, copied from `_template/`.

## How to run an experiment

1. `cp -R research/_template research/NNN-short-slug`
2. Fill in `hypothesis.md` — question, falsifiable prediction, method, deciding metric, cost — **before** writing code. (`research/CLAUDE.md` has the full rules.)
3. Implement `run.ts` (type-checked by `npm run build`) or `run.py` (per-experiment `.venv/`, gitignored).
4. Run it. Each run appends `{ timestamp, seed, config, metrics }` to `results.json` — never overwrites.
5. Write `notes.md`: confirmed / refuted / inconclusive, and what's next.

## Index

| # | Experiment | Status | One-line finding |
|---|------------|--------|------------------|
| — | _template | — | Copy me |
