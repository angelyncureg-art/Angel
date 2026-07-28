# canvases/

Cursor Canvases live here as `.canvas.tsx` files. Each is a self-contained React
component that Cursor's IDE compiles and renders alongside the chat when the
file is placed in the workspace's managed canvases directory
(`~/.cursor/projects/<workspace>/canvases/` on the client).

The copies committed into this repo mirror those canvases so they are visible
in git history / PRs and reproducible on a fresh clone. To render one:

1. Open Cursor with this repo as the workspace.
2. Copy (or symlink) the desired file into
   `~/.cursor/projects/<workspace>/canvases/`.
3. Open the file in the IDE — the canvas panel appears beside chat.

## Contents

- `teams-user-concern-usage.canvas.tsx` — Consolidated visual dashboard of the
  three Teams user-concern usage calculations under `analyses/` (JTAC I-Need,
  Tomer's Team, Resplendent Data). Shows value-vs-paid, cash & subscription
  movement across accounts, plan-migration paths, refund-posture matrix, and
  the systemic `pricing_strategy IS NULL` finding surfaced by the Resplendent
  Data ticket.

  Underlying source markdowns (on their own branches):
  - `analyses/2026-07-24-ashcollins1-user-usage.md`
    (`cursor/user-usage-calculation-ashcollins1-d272`)
  - `analyses/2026-07-27-gelbharttomer-user-usage.md`
    (`cursor/user-usage-calculation-gelbharttomer-f6ad`)
  - `analyses/2026-07-27-resplendent-data-user-usage.md`
    (`cursor/user-usage-calculation-resplendent-febd`)
