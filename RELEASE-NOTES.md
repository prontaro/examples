# v1 candidate — 2026-12-04

All projects use exact package versions and lockfiles. The npm registry reported these versions on 2026-12-04: Next.js 16.5.0, React/React DOM 19.3.1, undici 8.14.1, TypeScript 7.0.2, `@types/react` 19.3.3, `@types/node` 26.6.11 and Wrangler 4.171.0. Supabase uses built-in Deno APIs and has no npm dependency. `npm audit --omit=dev --audit-level=low` and `npm audit --audit-level=high` found 0 vulnerabilities in the three exact lockfiles.

CI pins Deno v2.9.8 (release asset SHA256 `e890975bc2549807bbcc0b584ffafda72cc7c93349dd99c80483dd784f6c4609`) and actionlint v1.7.12 (Linux asset SHA256 `8aca8db96f1b94770f1b0d72b6dddcb1ebb8123cb3712530b08cc387b349a3d8`). CI Actions are pinned to commit SHAs in `.github/workflows/ci.yml`. The local `govulncheck` scan of actionlint v1.7.12 reported standard-library vulnerabilities in its Go build; actionlint only parses this repository's trusted workflow YAML. No application runtime includes actionlint.
