# Angel

## Cursor Cloud specific instructions

### What this repo is

`Angel` is a **no-build, static-content workspace** used for customer billing/usage
analysis and small shareable tools. There is intentionally **no package manager,
no dependency manifest, no test framework, and no build step** anywhere in the repo.
Work lives in a few shapes:

- **Static single-page web tools** — a self-contained `index.html` (HTML + CSS + JS,
  zero dependencies). Example: the Teams Annual Proration Calculator. Auto-deployed
  via `.github/workflows/pages.yml` on push to `main` when GitHub Pages is enabled.
- **Markdown analyses** — under `analyses/` (billing/usage/refund write-ups).
- **Cursor Canvas artifacts** — `canvases/*.canvas.tsx` that `import { ... } from "cursor/canvas"`.
  These render **inside Cursor's Canvas host**, not as a standalone app; there is no
  local dev server or `npm install` for them, and `cursor/canvas` is not an npm package.

The `main` branch is typically just this `README`/`AGENTS.md`; the actual artifacts
live on feature branches.

### Runtimes (already installed on the VM)

Python 3, Node, npm, and pnpm are all preinstalled. Nothing needs to be installed to
work on this repo, so the startup update script is effectively a no-op.

### Run / preview a static HTML tool

There is no dev server framework — just serve the folder that contains the `index.html`:

```bash
python3 -m http.server 8080   # then open http://localhost:8080
```

If the `index.html` you want lives on another branch and you don't want to switch
branches, you can serve a copy without modifying the repo:

```bash
git show origin/<branch>:index.html > /tmp/preview/index.html
cd /tmp/preview && python3 -m http.server 8080
```

### Lint / test / build

None are configured. There are no linters, no automated tests, and no build pipeline.
Validate static tools by serving `index.html` and exercising it in the browser.
Validate markdown by reading it. `.canvas.tsx` correctness can only be fully verified
inside Cursor's Canvas host.
