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

- `mobifilia-t-e53247-resolution.canvas.tsx` — Ticket-level resolution
  dashboard for Plain thread [T-E53247](https://app.plain.com/workspace/w_01JQQ4MXYAYY2KN0TQSHYNXWF1/thread/th_01KYMKNV2SB6VTK7QDK7DRC8PN/)
  (Mobifilia Team, immediate-cancellation & refund). Shows the invoice-vs-refund
  posture, the disputed open invoice, the last-two-cycle usage-vs-invoiced
  ratio, India-card decline pattern, corrections to Sam's escalation summary,
  the recommended action list, and a "28 to 28" UX finding for the
  billing-frontend team. Backing narrative lives at
  `analyses/2026-07-28-mobifilia-t-e53247-cancellation-refund.md`.
