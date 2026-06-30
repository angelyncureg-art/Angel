# Teams Annual Proration Calculator

A free, shareable, single-page web calculator for working out **prorated charges and credits** when adding or removing seats on an annual team subscription — or starting a new subscription mid-cycle.

No backend, no sign-in, no tracking. Just open the link, plug in your plan, and share the result.

## Live site

Once GitHub Pages is enabled on this repo (one-time, see below), the calculator is publicly available at:

```
https://<your-github-username>.github.io/<your-repo-name>/
```

For this repo that will be:

> **https://angelyncureg-art.github.io/Angel/**

Anyone with that URL can use it — they don't need a GitHub account.

## Enable the public URL (one-time setup)

Push to `main` already triggers the deploy workflow in `.github/workflows/pages.yml`. You just need to flip Pages on in the repo settings:

1. Go to **Settings → Pages** on this repo.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Re-run the latest `Deploy to GitHub Pages` workflow under the **Actions** tab if it hasn't run yet (or push any commit to `main`).
4. The Pages URL will appear at the top of the Pages settings page and as an output on the workflow run.

That's it — share the URL with anyone.

## Features

- **Three scenarios** in one calculator
  - **Add seats** mid-cycle — exact prorated charge for the new seats through your renewal.
  - **Remove seats** — value of unused time on the seats you're dropping (if your plan refunds it).
  - **New subscription** — prorated first invoice when starting partway through a billing year.
- **Day-count basis options** to match different vendors' billing math: actual days, actual / 365, 30/360 (banker's), or whole months.
- **Multi-currency** with proper locale formatting (USD, EUR, GBP, CAD, AUD, JPY, INR, BRL, MXN, PHP).
- **Shareable links** — the **Share link** button copies a URL containing every input, so you can send a specific calculation to a teammate or attach it to a quote.
- **Plain HTML/CSS/JS** — no build step, no dependencies, no data ever leaves the browser.

## How the math works

Given a per-seat annual price `P`, days remaining in the cycle `R`, and days in the cycle `D`:

- **Per-seat prorated charge** = `P × (R ÷ D)`
- **Total** = per-seat charge × number of seats being changed

The "Change effective on" date is counted as the first prorated day; the renewal date itself is not charged (it starts the next cycle).

This is an estimate — your provider may apply different rounding, taxes, or contract minimums.

## Local preview

It's just a static file. Open it directly, or serve the folder:

```bash
python3 -m http.server 8080
# then visit http://localhost:8080
```

## Project layout

```
.
├── index.html                  # the entire calculator (HTML + CSS + JS)
├── .github/workflows/pages.yml # auto-deploys to GitHub Pages on push to main
└── README.md
```
