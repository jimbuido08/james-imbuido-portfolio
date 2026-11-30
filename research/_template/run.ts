// One experiment, one entry point.
//
// 1. Load config + fixed seed (seed is part of the run config — log it).
// 2. Load the eval set from this directory (research-local; data/ is gitignored).
// 3. Run each condition from hypothesis.md, holding everything else fixed.
// 4. APPEND { timestamp, seed, config, metrics } to results.json — never overwrite.
// 5. Production boundary: read lib/content/supabase freely; never write hosted
//    tables (jtb_chunks included — experiments use a shadow table or score offline).
//
// tsconfig includes **/*.ts, so this file is type-checked by `npm run build`.
// A stub for a Python experiment instead: delete this file, use run.py + .venv/.

export {};
