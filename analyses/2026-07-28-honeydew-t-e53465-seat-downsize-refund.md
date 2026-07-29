# T-E53465 — Honeydew Dev Team annual seat-downsize refund request

**Prepared:** 2026-07-28 (UTC) &nbsp;|&nbsp; **Analyst:** Cursor cloud agent for Angel Cureg
**Plain ticket:** [T-E53465](https://app.plain.com/workspace/w_01JQQ4MXYAYY2KN0TQSHYNXWF1/thread/th_01KYMVS5XWJM94PAVFZ5XSG7MW/) — "Team billing question"
**Customer:** Jerry Westberg — `jerry@honeydewcare.com` (Head of Engineering, Honeydew)
**Data source:** Databricks (`stripe.stripe.*`, `main.maindbpublic.*`, `main.dbt.*`) &nbsp;|&nbsp; **Data freshness:** Stripe mirror `batch_timestamp = 2026-07-28 18:00 UTC` (post-renewal, post-downgrade); usage table `int_daily_usage_revenue_by_user_combined` refreshed `2026-07-28 12:43 UTC` (pre-renewal), so cycle-2 usage is not yet reflected.

---

## TL;DR

- **Ask:** Annual `Cursor Teams` subscription auto-renewed at **12 seats** on 2026-07-28 15:03 UTC for **$5,005.44 total** ($4,608 subtotal + $397.44 NY sales tax). Customer immediately removed 4 dormant users to drop the roster to 8 and is asking for a refund of the 4 unused seat-years.
- **Recommend: issue a partial refund of $1,668.12 against charge `ch_3TyDVOB4TZWxSIGU0gEH3FN3` and void the un-invoiced proration items Stripe has already generated.** The customer has done the right thing procedurally — Stripe already generated *pending* proration credits totalling **-$1,535.67 (subtotal)** across four `invoice_items`, but they're `invoice_id = NULL` and will only settle against the **next annual invoice (2027-07-28)**. Converting that credit to an immediate refund is the correct disposition for a customer who does not want to prepay for a year of unused capacity.
- **Removed users are demonstrably dormant** (§1.5): all 4 (`nailson`, `matias`, `vicente`, `dave.hall @honeydewcare.com`) were ≥ 85 days inactive at renewal time and together contributed only $0.20 of measured usage value across the **90 days pre-renewal** (0.012 % of team activity in that window). The current 8-user roster produced the other **99.988 %**.
- **Lifetime cash flow** (§3.5): $10,487.74 billed over 23 invoices, $0.67 prior refund, net **$10,487.07 to Cursor**. Year 1 mix: $3,918.24 seat + $1,564.06 token-overage + Y2 renewal $5,005.44. Charge success rate 23/23 first-attempt on the US MC \*0113.
- **Refund eligibility scores 8/8** on the formal framework (§7.5) — the cleanest of the five renewal-dispute tickets Angel has processed this month.
- **Sam's escalation summary is accurate for this ticket** (§5). No factual corrections needed.
- **Not a systemic bug** — proration credits queueing for a full year is standard Stripe behaviour when the subscription is annual and `proration_behavior='create_prorations'` is used. But the customer-facing surface (dashboard "removed 4 seats" with no mention that the credit is a year away) is a legitimate self-serve UX gap for Teams annual — see §6.

---

## 1. Identity & team

| Attribute | Value | Source |
|---|---|---|
| Ticket ref | **T-E53465** | Plain (thread `th_01KYMVS5XWJM94PAVFZ5XSG7MW`) |
| Plain customer | `c_01KYMVS5VB2BM6M7XZFC45WKK1` | Plain |
| Reporter | Jerry Westberg — Head of Engineering, Honeydew | Ticket signature (`jerry@honeydewcare.com`, 801-696-4583) |
| Reporter's user_id | **206593299** | `main.maindbpublic.user` (created 2025-05-21) |
| Reporter's team role | **owner** on team `14596913` since 2026-02-02 | `main.maindbpublic.userteam` |
| Reporter's personal sub | `subscription_status = 'canceled'` | `main.maindbpublic.user` |
| Team name | **Honeydew Dev Team** | `main.maindbpublic.team.name` |
| Team id | **14596913** | `main.maindbpublic.team.id` |
| Organization id | `org_01K18RRVGT12Q0RVWCPDFPQD9Q` | `main.maindbpublic.team.organization_id` |
| Membership type | `SELF_SERVE` | `main.maindbpublic.team.membership_type` |
| Pricing strategy | **`tokens`** (`token_pricing_start_date` = 2026-07-28 15:03:29) | `main.maindbpublic.team.pricing_strategy` |
| Team seats (current) | **8** | `main.maindbpublic.team.seats` |
| membershipStart / membershipExpiration | 2026-07-28 15:03:29 / 2027-07-28 15:03:29 (annual, second cycle) | `main.maindbpublic.team` |
| Team created | 2025-07-28 15:03:29 UTC — ~1 year tenured | `main.maindbpublic.team.created_at` |
| Account closure status | `active` | `main.maindbpublic.team.account_closure_status` |
| Stripe customer (team) | **`cus_SlPLBeQiueeDEL`** — "Jerry Westberg", `US / NY / Roslyn / 56 Mineola Avenue / 11576` | `stripe.stripe.customers` |
| Stripe customer balance | **$0.00** (no pre-existing account balance) | `stripe.stripe.customers.balance` |
| Active subscription | **`sub_1RpsaLB4TZWxSIGUg1wOPVnd`** — Cursor Teams, **annual**, `price_1NledqB4TZWxSIGUl3yWPjhE` at $384.00/seat/year | `stripe.stripe.subscriptions` |
| Default payment method | Mastercard ending in `0113`, US-issued, credit | `stripe.stripe.payment_method_details` (via `pm_1RpsaJB4TZWxSIGUKqHyl4vO`) |

**Team roster today (8 members, `main.maindbpublic.userteam` × `main.maindbpublic.user`):**

| user_id | Email | Role | Joined | Year-1 usage days | Year-1 inference $ |
|---|---|---|---|---:|---:|
| 255483081 | alan@honeydewcare.com | owner | 2025-07-28 16:07 | 158 | **$569.83** |
| 288401105 | agustin@honeydewcare.com | member | 2025-08-27 12:47 | 118 | $167.24 |
| 292242705 | santiago@honeydewcare.com | member | 2025-09-12 15:13 | 3 | $0.48 |
| 314087317 | justin@honeydewcare.com | owner | 2026-01-06 18:00 | 44 | $184.43 |
| **206593299** | **jerry@honeydewcare.com** | **owner (reporter)** | 2026-02-02 17:36 | 3 | $0.16 |
| 320988930 | juan.moyano@honeydewcare.com | member | 2026-02-06 18:47 | 28 | $15.96 |
| 340601800 | bryan@honeydewcare.com | member | 2026-03-06 20:01 | 12 | $5.60 |
| 292132536 | cristian@honeydewcare.com | member | 2026-03-23 17:34 | 21 | **$1,037.17** |

**Users active during Year 1 but not in current roster (churned, likely the four seats Jerry removed today):**

| user_id | Email | Year-1 usage days | Year-1 inference $ | Last active |
|---|---|---:|---:|---|
| 247662680 | nailson@honeydewcare.com | 29 | $26.64 | 2026-02-20 (158 days pre-renewal) |
| 264951479 | vicente@honeydewcare.com | 88 | $34.12 | 2026-04-15 (104 days pre-renewal) |
| 264990078 | matias@honeydewcare.com | 25 | $44.20 | 2026-02-15 (163 days pre-renewal) |
| 295607841 | dave.hall@honeydewcare.com | 67 | $81.64 | 2026-05-04 (85 days pre-renewal) |

All four were **≥ 85 days dormant at renewal time**. The customer's diagnosis — "4 of those seats were not being utilized by the assigned users" — is correct.

---

## 1.5 Removed users: per-user usage calculation

The four seats Jerry removed today mapped 1:1 to the four users active in Year 1 but absent from the current `userteam` roster. Below is a per-user breakdown of what each contributed against a full $384/year seat cost.

### 1.5.1 Cohort-level roll-up (Year 1: 2025-07-28 → 2026-07-28)

Source: `main.dbt.int_daily_usage_revenue_by_user_combined`, aggregated by whether the `user_id` is in the current `userteam.teamId = 14596913` roster.

| Cohort | Users | Active days (sum) | Inference $ | Tokens (M) | Events | % of Y1 value | Value / seat |
|---|---:|---:|---:|---:|---:|---:|---:|
| **Current roster** | 8 | 385 | **$1,980.87** | 5,875 | 8,547 | **91.4 %** | $247.61 |
| **Removed 2026-07-28** | 4 | 209 | **$186.60** | 1,392 | 3,986 | **8.6 %** | $46.65 |
| **Team total (Y1)** | 12 | 594 | $2,167.47 | 7,267 | 12,533 | 100 % | $180.62 |

**Reading:** each current-roster seat delivered **$247.61 of measured usage value in Year 1** vs $384 paid — a healthy 65 % delivery ratio. Each removed seat delivered **$46.65** — a 12 % delivery ratio. On a strict "value-per-seat" basis, the four removed seats subsidized the eight kept seats.

### 1.5.2 Per-removed-user detail

Source: `int_daily_usage_revenue_by_user_combined` filtered on `team_id = 14596913` and the four affected `user_id`s, joined against `main.maindbpublic.user` for identity.

| user_id | Email | Tenure (first → last) | Active days | Y1 inference $ | Tokens (M) | Events | Days dormant @ renewal |
|---|---|---|---:|---:|---:|---:|---:|
| 247662680 | nailson@honeydewcare.com | 2025-09-12 → 2026-02-20 | 29 | **$26.64** | 208 | 686 | **158** |
| 264990078 | matias@honeydewcare.com | 2025-10-31 → 2026-02-15 | 25 | **$44.20** | 488 | 886 | **163** |
| 264951479 | vicente@honeydewcare.com | 2025-09-01 → 2026-04-15 | 88 | **$34.12** | 153 | 996 | **104** |
| 295607841 | dave.hall@honeydewcare.com | 2025-09-29 → 2026-05-04 | 67 | **$81.64** | 543 | 1,418 | **85** |
| | **Total** | | **209** | **$186.60** | **1,392** | **3,986** | |

### 1.5.3 Model & feature composition (removed users)

Source: same table split by `standardized_model` / `product_feature`.

- **nailson** — 96 % of his spend was `cursor-big` (`toolCallComposer`) at $26.16; trace of `gpt-4-1` cmdK, `4-5-haiku` bugBot. All `included` quota; no `on_demand` overage.
- **matias** — heaviest of the four in inference dollars per active day ($1.77/day). Split roughly 60/40 between `4-5-opus-thinking` ($24.24) and `cursor-big` ($18.84), with $9.60 in `on_demand` credits (i.e., team quota was exhausted for him and he still kept going). Meaningful engagement, ended abruptly Feb 2026.
- **vicente** — the widest model mix: `cursor-big` ($15.84 incl + $15.28 pre-model-mapping), `gpt-5.2-codex` ($1.08), `gpt-5.3-codex` ($0.60), `composer-2` ($0.36), plus small usage of `gpt-5.1-codex-max`, `gpt-5.2`, `gpt-5`, `gpt-4-1`, `gemini-2-5-flash`. Steady low-intensity user; tapered rather than dropped.
- **dave.hall** — the heaviest of the four ($81.64) and closest to renewal by last-active date. `4-5-opus-thinking` ($33+; $5.84 in `on_demand`), `cursor-big` ($10.92), `4-5-sonnet-thinking`, `composer-2`, `gpt-5.2` ($1.88), some `4-6-sonnet-thinking`. Real developer engagement that stopped in early May.

### 1.5.4 The critical window: final 3 months of Year 1

The strongest single fact for the refund argument is that **none of the four removed users generated meaningful usage in the three months before renewal**.

Source: same table, bucketed into the three trailing monthly billing windows (28th-anchored to match the sub cycle).

| Cycle window | Removed-user activity | Removed-user inference $ | Current-roster activity | Current-roster inference $ |
|---|---|---:|---|---:|
| **Apr 28 – May 28, 2026** | 1 user (dave.hall) — 1 active day | **$0.20** | 6 users — 55 active days | **$1,369.77** |
| **May 28 – Jun 28, 2026** | 0 users | **$0.00** | 5 users — 50 active days | **$214.58** |
| **Jun 28 – Jul 28, 2026** | 0 users | **$0.00** | 4 users — 56 active days | **$151.70** |
| **90-day pre-renewal total** | | **$0.20** | | **$1,736.05** |

Removed-cohort share of usage in the 90 days preceding renewal: **$0.20 / $1,736.25 ≈ 0.012 %**. Any argument that the customer "should have known" they were paying for dead weight would apply — because in real terms they were: **99.988 % of the value was flowing through the eight users who kept their seats**.

---

## 2. Subscription timeline & the disputed renewal

`stripe.stripe.subscriptions` row for `sub_1RpsaLB4TZWxSIGUg1wOPVnd` (`batch_timestamp = 2026-07-28 18:00 UTC`):

| Field | Value |
|---|---|
| `id` | `sub_1RpsaLB4TZWxSIGUg1wOPVnd` |
| `status` | `active` |
| `created` / `start_date` / `billing_cycle_anchor` | **2025-07-28 15:03:29 UTC** (12-month tenure) |
| `current_period_start` | **2026-07-28 15:03:29 UTC** ← today, cycle 2 begins |
| `current_period_end` | 2027-07-28 15:03:29 UTC |
| `cancel_at_period_end` | `false` |
| `canceled_at` / `ended_at` / `cancel_at` | NULL (no cancel scheduled) |
| Recurring interval | `year` |
| Latest invoice | **`in_1TyCYCB4TZWxSIGU0DfWkMCb`** ← the $5,005.44 renewal (§3) |
| Subscription items | `si_SlPPzgdPgotPuh` × **quantity = 8** at $384.00/year · `si_SlQ2lvXOnzUPH8` × qty 0 (Fast Premium Requests bundled) |

The **subscription is already at 8 seats** in Stripe's mirror as of the 18:00 UTC batch — i.e. the customer's dashboard action fully propagated to Stripe. But the renewal invoice already fired at 12 seats about 1h37m earlier; the seat downgrades that followed are queued as *pending* proration items (see §4).

**Second-year renewal timeline (all UTC):**

| # | Event | Timestamp | Δ from renewal |
|---|---|---|---|
| 1 | Cycle rolled over — `current_period_start` moves to Y2 | **2026-07-28 15:03:29** | 0 |
| 2 | Renewal invoice `NF8WHI33-0023` created — 12 × Cursor Teams (`in_1TyCYCB4TZWxSIGU0DfWkMCb`) | 2026-07-28 15:04:12 | +43 s |
| 3 | Invoice `effective_at` — Stripe finalizes & collects | 2026-07-28 16:05:19 | +1 h 1 m 50 s |
| 4 | **Card captured** — `ch_3TyDVOB4TZWxSIGU0gEH3FN3` succeeds ($5,005.44, MC \*0113) | **2026-07-28 16:05:25** | +1 h 1 m 56 s |
| 5 | Dashboard action → seat 12 → 11 (proration item pair created, `invoice_id = NULL`) | 2026-07-28 16:40:28 | +1 h 36 m 59 s |
| 6 | Dashboard action → seat 11 → 10 | 2026-07-28 16:40:55 | +1 h 37 m 26 s |
| 7 | Dashboard action → seat 10 → 9 | 2026-07-28 17:13:41 | +2 h 10 m 12 s |
| 8 | Dashboard action → seat 9 → 8 | 2026-07-28 17:13:53 | +2 h 10 m 24 s |
| 9 | Customer emails "Team billing question" asking for refund for the four removed seats | **2026-07-28 17:18:56** | +2 h 15 m 27 s |
| 10 | Sam triages → escalates to billing team; ticket assigned to Angel | 2026-07-28 17:19 – 17:22 | +2 h 16 m |

**The seat removals took ~34 minutes** total (16:40 – 17:14 UTC) — batched clicks in the admin panel, spaced in two clusters of two (16:40:28 & 16:40:55, then 17:13:41 & 17:13:53). Customer emailed **5 minutes after** the last removal.

---

## 3. What was charged — the $5,005.44 renewal invoice

`stripe.stripe.invoices` row for the 2026-07-28 renewal:

| Field | Value |
|---|---|
| `id` | **`in_1TyCYCB4TZWxSIGU0DfWkMCb`** |
| `number` | **`NF8WHI33-0023`** (matches customer's citation) |
| `subscription_id` | `sub_1RpsaLB4TZWxSIGUg1wOPVnd` |
| `billing_reason` | `subscription_cycle` |
| `subtotal` / `tax` / `total` | **$4,608.00 / $397.44 / $5,005.44** |
| Tax rate | **8.625%** — NY sales tax (Nassau County total: 4% state + 4.625% county+MCTD) — matches Roslyn, NY 11576 |
| `status` / `paid` / `amount_paid` | **`paid`** / **true** / **$5,005.44** |
| `charge_id` | **`ch_3TyDVOB4TZWxSIGU0gEH3FN3`** — succeeded, captured 2026-07-28 16:05:25 UTC, `amount_refunded = $0.00` |
| Card | Mastercard \*0113, US-issued, credit; `outcome_type = authorized`, no failure |
| `period_start` – `period_end` | 2025-07-28 15:03:29 – 2026-07-28 15:03:29 (Stripe's period fields on annual `subscription_cycle` invoices reflect the **anchor** dates; the actual coverage is 2026-07-28 → 2027-07-28 as confirmed by the line-item period) |
| Line item | `il_1TyCYCB4TZWxSIGU4DQBPTbF`: **12 × Cursor Teams (at $384.00 / year)** = $4,608.00, `period_start = 2026-07-28 15:03:29`, `period_end = 2027-07-28 15:03:29`, `proration = false` |
| Bundled line item | `il_1TyCYCB4TZWxSIGUmESZqLPH`: 0 × Fast Premium Requests Per Seat (at $192.00 / year) = $0.00 |

**Cash is fully in Cursor's Stripe account.** Unlike Mobifilia (T-E53247), this is *not* a "void the open invoice" scenario — it's a "refund an already-captured charge" scenario.

---

## 3.5 Cash & subscription movement — combined Year-1 timeline

Every material subscription / charge / seat event since the customer signed up 2025-07-28. Amounts are Stripe invoice totals in USD (all `paid`, all captured on Mastercard \*0113). Source: `stripe.stripe.invoices` × `stripe.stripe.charges` × derived seat-progression from `invoice_line_items`.

### 3.5.1 Event stream

| # | Time (UTC) | Event | Seats after | Invoice | Total (USD) | Cumulative cash in |
|---:|---|---|---:|---|---:|---:|
| 1 | 2025-07-28 15:03:29 | `subscription_create` — 1 × Cursor Business @ $384/yr | **1** | NF8WHI33-0001 | 417.12 | 417.12 |
| 2 | 2025-07-28 15:42:28 | Seat +1 (2), full-year proration | **2** | NF8WHI33-0002 | 417.09 | 834.21 |
| 3 | 2025-07-28 15:42:38 | Seat +1 (3) | **3** | NF8WHI33-0003 | 417.09 | 1,251.30 |
| 4 | 2025-07-28 15:43:05 | Seat +1 (4) | **4** | NF8WHI33-0004 | 417.09 | 1,668.39 |
| 5 | 2025-07-28 15:56:05 | Seat +1 (5) | **5** | NF8WHI33-0005 | 417.08 | 2,085.47 |
| 6 | 2025-08-25 19:36:21 | Seat +1 (6) — mid-cycle proration | **6** | NF8WHI33-0006 | 384.90 | 2,470.37 |
| 7 | 2025-09-12 13:35:33 | Seat +1 (7) | **7** | NF8WHI33-0007 | 364.62 | 2,834.99 |
| 8 | 2025-09-29 03:23:11 | Seat +1 (8) | **8** | NF8WHI33-0008 | 345.68 | 3,180.67 |
| 9 | 2025-12-30 14:45:58 | Token overage — cycle Nov 28, 2025 | 8 | NF8WHI33-0009 | 8.91 | 3,189.58 |
| 10 | 2026-01-06 18:00:41 | Seat +1 (9) | **9** | NF8WHI33-0010 | 231.85 | 3,421.43 |
| 11 | 2026-01-30 14:40:34 | Token overage — cycle Dec 28, 2025 | 9 | NF8WHI33-0011 | 11.60 | 3,433.03 |
| 12 | 2026-02-07 15:04:23 | Seat +1 (10) via auto pending item | **10** | NF8WHI33-0012 | 196.38 | 3,629.41 |
| 13 | 2026-03-07 15:03:49 | Seat +1 (11) via auto pending item | **11** | NF8WHI33-0013 | 164.33 | 3,793.74 |
| 14 | 2026-03-24 15:04:13 | Seat +1 (12) via auto pending item | **12** | NF8WHI33-0014 | 145.01 | 3,938.75 |
| 15 | 2026-03-30 13:51:33 | Token overage — cycle Feb 28, 2026 | 12 | NF8WHI33-0015 | 5.69 | 3,944.44 |
| 16 | 2026-04-30 13:46:10 | Token overage — cycle Mar 28, 2026 | 12 | NF8WHI33-0016 | 22.41 | 3,966.85 |
| 17 | 2026-05-02 00:57:32 | Token overage — cycle Apr 28, 2026 | 12 | NF8WHI33-0017 | 261.57 | 4,228.42 |
| 18 | 2026-05-05 18:32:26 | Token overage — cycle Apr 28, 2026 | 12 | NF8WHI33-0018 | 286.39 | 4,514.81 |
| 19 | 2026-05-06 14:22:58 | Token overage — cycle Apr 28, 2026 | 12 | NF8WHI33-0019 | 304.71 | 4,819.52 |
| 20 | 2026-05-07 23:20:49 | Token overage — cycle Apr 28, 2026 | 12 | NF8WHI33-0020 | 328.22 | 5,147.74 |
| 21 | 2026-05-30 13:30:02 | Token overage — cycle Apr 28, 2026 | 12 | NF8WHI33-0021 | 152.54 | 5,300.28 |
| 22 | 2026-06-30 12:27:43 | Token overage — cycle May 28, 2026 | 12 | NF8WHI33-0022 | 182.02 | 5,482.30 |
| 22b | 2026-07-14 23:09:43 | Refund — $0.67 against `re_3To0lTB4TZWxSIGU0BnMkFY8` on ch of #0022 | 12 | (partial) | **−0.67** | 5,481.63 |
| **23** | **2026-07-28 15:04:12** | **Annual renewal — 12 × $384/yr — the disputed cycle** | **12** | **NF8WHI33-0023** | **5,005.44** | **10,487.07** |
| 24 | 2026-07-28 16:40:28 | Dashboard seat 12 → 11 (proration item, unattached) | **11** | *ii_1TyE3M…* pair | (−383.93 pending) | 10,487.07 |
| 25 | 2026-07-28 16:40:55 | Dashboard seat 11 → 10 (proration item, unattached) | **10** | *ii_1TyE3n…* pair | (−383.93 pending) | 10,487.07 |
| 26 | 2026-07-28 17:13:41 | Dashboard seat 10 → 9 (proration item, unattached) | **9** | *ii_1TyEZV…* pair | (−383.91 pending) | 10,487.07 |
| 27 | 2026-07-28 17:13:53 | Dashboard seat 9 → 8 (proration item, unattached) | **8** | *ii_1TyEZh…* pair | (−383.90 pending) | 10,487.07 |
| 28 | 2026-07-28 17:18:56 | **Customer emails asking for refund of the 4 seats** | 8 | — | — | 10,487.07 |

### 3.5.2 Cash summary

Split of the 23 invoices by shape:

| Bucket | # invoices | Subtotal | Tax | **Total (USD)** |
|---|---:|---:|---:|---:|
| Y1 seat purchases (`subscription_create` + 11 seat-add prorations) | 12 | $3,607.12 | $311.12 | **$3,918.24** |
| Y1 token / usage overage (`manual`, "Cursor Usage for cycle …") | 10 | $1,439.88 | $124.18 | **$1,564.06** |
| Y2 annual renewal (`subscription_cycle`, 12 seats) | 1 | $4,608.00 | $397.44 | **$5,005.44** |
| **Lifetime billed** | **23** | **$9,655.00** | **$832.74** | **$10,487.74** |
| Prior refund (2026-07-14, unrelated to this ticket) | | | | **−$0.67** |
| **Lifetime net cash to Cursor** | | | | **$10,487.07** |

- **Pending credits (queued for 2027-07-28):** −$1,535.67 subtotal / −$1,668.12 with NY tax (see §4). Not yet applied.
- **Charge success rate:** 23 / 23 first-attempt successes on the US-issued Mastercard \*0113 — zero decline history over the year (contrast with the India-card retry loop seen on T-E53247 / Mobifilia).

### 3.5.3 Value delivered vs cash paid — cycle-level

Left column: what Cursor billed for each cycle window (from the "Cursor Usage for cycle starting X" description on each `manual` overage invoice). Right column: measured token value delivered in the same window, from `int_daily_usage_revenue_by_user_combined`. Note that Cursor bills usage ~1–2 months in arrears — the cycle label on the invoice, not `invoice.date`, is the right join key.

| Cycle window | Overage invoices (# — total) | Overage $ billed (tax-incl) | Measured usage $ | Δ (billed − delivered) |
|---|---|---:|---:|---:|
| Jul 28 – Aug 28, 2025 | — | $0 | $0 | 0 |
| Aug 28 – Sep 28, 2025 | — | $0 | $9.16 | −$9.16 |
| Sep 28 – Oct 28, 2025 | — | $0 | $18.32 | −$18.32 |
| Oct 28 – Nov 28, 2025 | — | $0 | $15.60 | −$15.60 |
| Nov 28 – Dec 28, 2025 | 0009 × 1 | $8.91 | $57.60 | −$48.69 |
| Dec 28, 2025 – Jan 28, 2026 | 0011 × 1 | $11.60 | $76.28 | −$64.68 |
| Jan 28 – Feb 28, 2026 | — (waived / rolled) | $0 | $79.80 | −$79.80 |
| Feb 28 – Mar 28, 2026 | 0015 × 1 | $5.69 | $79.70 | −$74.01 |
| Mar 28 – Apr 28, 2026 | 0016 × 1 | $22.41 | $94.76 | −$72.35 |
| **Apr 28 – May 28, 2026 (peak)** | 0017–0021 × 5 | **$1,333.43** | **$1,369.97** | −$36.54 |
| May 28 – Jun 28, 2026 | 0022 × 1 | $182.02 | $214.58 | −$32.56 |
| **Jun 28 – Jul 28, 2026 (final CY1)** | 0 — usage bill scheduled ~Jul 30 was superseded by the annual renewal + tokens-pricing switchover on 2026-07-28 | **$0** | **$151.70** | **−$151.70** |
| **CY1 seat purchases (subscription-create + 11 seat-add prorations)** | 0001–0008, 0010, 0012–0014 × 12 | $3,918.24 | (seat quota, not measured) | — |
| **Year 1 total (all 22 CY1 invoices)** | 22 | **$5,482.30** paid = $1,564.06 overage + $3,918.24 seat | **$2,167.47** measured overage value | +$3,314.83 |

**Reading:** every single Year-1 monthly cycle shows measured token value **exceeding** the overage the customer was billed for it (Δ column is negative on 10 of 12 rows — the outliers are the two zero-usage months at the very start of the year). Even in the peak cycle (Apr 28 – May 28, 2026), overage of $1,333.43 tracked $1,369.97 of measured value. Under the *old* request-based / hybrid pricing model that Honeydew was on until 2026-07-28, Cursor systematically **under-billed** overage on this account by roughly **$600** on the year ($2,167.47 measured token value vs $1,564.06 in overage bills). The switchover to `pricing_strategy = 'tokens'` at renewal (see §1) closes that gap. Overall Year-1 economics for Cursor: **$5,482.30 revenue − $2,167.47 direct token cost = $3,314.83 gross contribution** on this account, or ~60 % gross-margin equivalent — plus a full year of seat quota (12 × $384 = $4,608 of committed capacity) delivered against 12 active user seats.

For the Year 2 renewal specifically (the invoice actually disputed):

- **Billed 2026-07-28:** $5,005.44 for 12 seats × 1 year of Cursor Teams.
- **Committed capacity now used:** 8 seats (roster count post-downgrade).
- **Committed capacity unused, pre-refund:** 4 seats × $384 = **$1,536 of pre-paid but unattached headroom** (matches the customer's ask to the dollar).
- **Committed capacity unused, post-refund (recommended):** 0 seats (the credit converts the unused 4 seats back to cash).

---

## 4. What happened when the seats came off — pending proration credits

Stripe's `subscriptions.update({ quantity: n, proration_behavior: 'create_prorations' })` on an annual sub does *not* immediately invoice the credit; it appends `invoice_item` rows that will be **applied to the next scheduled invoice** — for an annual sub in cycle-day-0, that's a full year away.

The four seat-downgrade clicks generated **eight `stripe.invoice_items` rows** with `invoice_id = NULL` (unattached, pending):

| Time (UTC) | Downgrade | Line description | Amount (subtotal USD) |
|---|---|---|---:|
| 16:40:28 | 12 → 11 | "Unused time on 12 × Cursor Teams after 28 Jul 2026" | **−4,607.15** |
| 16:40:28 | 12 → 11 | "Remaining time on 11 × Cursor Teams after 28 Jul 2026" | +4,223.22 |
| 16:40:55 | 11 → 10 | "Unused time on 11 × Cursor Teams after 28 Jul 2026" | **−4,223.22** |
| 16:40:55 | 11 → 10 | "Remaining time on 10 × Cursor Teams after 28 Jul 2026" | +3,839.29 |
| 17:13:41 | 10 → 9 | "Unused time on 10 × Cursor Teams after 28 Jul 2026" | **−3,839.05** |
| 17:13:41 | 10 → 9 | "Remaining time on 9 × Cursor Teams after 28 Jul 2026" | +3,455.14 |
| 17:13:53 | 9 → 8 | "Unused time on 9 × Cursor Teams after 28 Jul 2026" | **−3,455.14** |
| 17:13:53 | 9 → 8 | "Remaining time on 8 × Cursor Teams after 28 Jul 2026" | +3,071.24 |
| | | **Net (all 8 items):** | **−1,535.67** |

Or, per removal (paired as unused vs. remaining):

| Removal | Item ids | Net subtotal credit |
|---|---|---:|
| Seat 12→11 | `ii_1TyE3MB4TZWxSIGULlM0cZHA` / `ii_1TyE3MB4TZWxSIGUmKC7iA0i` | −$383.93 |
| Seat 11→10 | `ii_1TyE3nB4TZWxSIGU9g0vflWE` / `ii_1TyE3nB4TZWxSIGUWqLfx7XR` | −$383.93 |
| Seat 10→9 | `ii_1TyEZVB4TZWxSIGU9pBQv7KV` / `ii_1TyEZVB4TZWxSIGU2f9SsDtI` | −$383.91 |
| Seat 9→8 | `ii_1TyEZhB4TZWxSIGUFIuQHT1u` / `ii_1TyEZhB4TZWxSIGUXTdWyme2` | −$383.90 |
| **Total** | | **−$1,535.67** |

**Reconciliation** (why the credit is $1,535.67 vs. the "clean" $1,536.00 for 4 × $384):

- Time elapsed at 16:40:28 UTC = 16:40:28 − 15:03:29 = **5,819 s**
- Fraction of one year (31,536,000 s) = **1.845 × 10⁻⁴**
- Per-seat used amount = $384 × 1.845 × 10⁻⁴ ≈ $0.071
- Per-seat credited amount = $384 − $0.07 ≈ **$383.93** (matches to the cent)
- Four seats × $383.925 ≈ **$1,535.67** ← observed
- The 33-cent shortfall vs. $1,536 is the ~2 hours the customer "consumed" 12 seats before removing them; it is not a refund policy question, it's just Stripe proration math.

**No `credit_note`, no `customer_balance_transaction`, and no automatic refund has been triggered.** The current customer.balance = $0.00; if left alone, these `invoice_items` sit dormant until the 2027-07-28 renewal fires and offsets the invoice-for-8-seats by $1,535.67 (net Year-3 renewal charge would be `8 × $384 − $1,535.67 = $1,536.33` subtotal). That is not what the customer is asking for.

---

## 5. Cross-check of Sam's escalation summary

Sam's note pasted into the Plain thread reads:

> Jerry Westberg (jerry@honeydewcare.com), Admin on "Honeydew Dev Team" (self-serve, annual Teams plan), is requesting a refund for 4 seats that were removed from the team.
>
> - Team previously had 12 seats; reduced to 8 seats (seats were removed today, 2026-07-28)
> - Referenced invoice: #NF8WHI33-0023 (for the 12-seat billing)
> - Subscription ID: sub_1RpsaLB4TZWxSIGUg1wOPVnd (annual, 8 seats Cursor Teams at $384/seat/year)
> - Most recent payment (2026-07-28): $5,005.44 labeled "Subscription update"
> - Team Stripe customer: cus_SlPLBeQiueeDEL
> - team customer has_recent_subscription_refunds: True (a $0.67 refund was issued in June 2026)
> - Payment method on file: no default set; Credit Card (Mastercard) on file

Every claim is verifiable against the ground truth pulled from Databricks:

| Sam's claim | Ground truth | Verdict |
|---|---|---|
| "Annual Teams plan" | `sub_1RpsaLB4TZWxSIGUg1wOPVnd.price = $384/year`, `plan_interval = year` | ✅ correct |
| "12 → 8 seats today" | `subscription_items.quantity = 8` in the 2026-07-28 18:00 batch; renewal invoice line = 12 × Cursor Teams | ✅ correct |
| "Invoice #NF8WHI33-0023" | `stripe.stripe.invoices.number = 'NF8WHI33-0023'`, `id = in_1TyCYCB4TZWxSIGU0DfWkMCb` | ✅ correct |
| "$5,005.44 labeled 'Subscription update'" | `invoices.total = $5,005.44`, `billing_reason = 'subscription_cycle'`. "Subscription update" is likely the dashboard's payment-history label; Stripe's `billing_reason` is `subscription_cycle` | ✅ correct amount; label mismatch is cosmetic |
| "Prior $0.67 refund in June 2026" | `stripe.refunds.re_3To0lTB4TZWxSIGU0BnMkFY8` = $0.67, `reason = requested_by_customer`, `created = 2026-07-14 23:09 UTC` (against ch_3To0lTB4TZWxSIGU0unURKPa / invoice 0022) — actually **mid-July**, not "June", but close enough | ⚠️ close (July, not June); harmless |
| "No default payment method set; Mastercard on file" | `customer.default_source_id = NULL`, but subscription-level `default_payment_method_id = pm_1RpsaJB4TZWxSIGUKqHyl4vO` → Mastercard \*0113. The default is set on the *subscription*, not the customer. Charge succeeded first attempt. | ⚠️ slightly misleading but not wrong — no refund friction here |

No corrections required for the human reply.

**One augmentation worth adding to future Sam summaries for annual seat-downgrade refund cases:**
"Stripe generated $X.XX in **pending proration invoice_items** that will apply to the next renewal a full year from now. To honour an immediate refund the operator must (a) delete/void those invoice_items and (b) refund the captured charge."

Right now that footwork is entirely in the operator's head; agents like Sam can't see the pending `invoice_items` (they don't show up on the invoice or the customer balance).

---

## 6. Product / UX finding — annual seat downgrade dashboard

The customer's mental model was reasonable — "click Remove on 4 users → get money back" — and Stripe *did* compute the credit correctly. What's missing is any user-facing signal that the credit is queued a year away rather than refunded to card.

**Symptoms this ticket shares with prior ones on file:**

- Similar pattern to **T-E53247 (Mobifilia, 2026-07-28)** and **JTAC I-Need (`cursor/user-usage-calculation-ashcollins1-d272`, 2026-07-24)**: renewal fires, customer takes corrective action within hours, human handoff needed to un-do a self-serve mismatch.
- Unlike those two (which were "cancel entirely"), this ticket is "downsize" — a case that the self-serve flow can theoretically handle end-to-end, but silently does something the customer would not want (queue the credit for 12 months) without a warning modal.

**Recommended dashboard/email tweaks (billing-frontend team):**

1. When an annual Teams admin reduces `seats` after the renewal invoice has been captured (i.e., current cycle billing already collected), pop a modal: *"You'll receive a proration credit of ~$X.XX applied to your next renewal on 2027-07-28. If you'd prefer a refund to your card today, contact support."*
2. In the "Payment history" surface, show pending proration credits as a separate line ("Credit − $1,535.67 pending, applies 2027-07-28") — currently they're invisible to the customer.
3. Consider changing the default `proration_behavior` on annual seat *downgrades* to `always_invoice` for admin-initiated changes → generates a real credit note the customer sees immediately, and the operator can then refund it from a single Stripe surface. This is a bigger product decision but would eliminate this entire ticket class.

---

## 7. Recommendation

**Primary path — refund the four unused seat-years now:**

1. In Stripe, **delete or void the eight pending proration invoice_items** so they don't double-credit against the 2027-07-28 renewal:
   - `ii_1TyE3MB4TZWxSIGULlM0cZHA`, `ii_1TyE3MB4TZWxSIGUmKC7iA0i` (12→11 pair)
   - `ii_1TyE3nB4TZWxSIGU9g0vflWE`, `ii_1TyE3nB4TZWxSIGUWqLfx7XR` (11→10 pair)
   - `ii_1TyEZVB4TZWxSIGU9pBQv7KV`, `ii_1TyEZVB4TZWxSIGU2f9SsDtI` (10→9 pair)
   - `ii_1TyEZhB4TZWxSIGUFIuQHT1u`, `ii_1TyEZhB4TZWxSIGUXTdWyme2` (9→8 pair)
   - Command: `stripe invoiceitems delete <id>` for each of the eight ids.
2. **Refund the captured charge** `ch_3TyDVOB4TZWxSIGU0gEH3FN3` by **$1,668.12** ($1,535.67 subtotal + $132.45 NY sales tax at 8.625%). Preferred method: issue a *credit note* against invoice `in_1TyCYCB4TZWxSIGU0DfWkMCb` with `refund = charge`, which produces a clean accounting trail and returns Stripe Tax to the customer automatically.
   - Preferred: **`POST /v1/credit_notes`** with `invoice = in_1TyCYCB4TZWxSIGU0DfWkMCb`, `lines = [{ type: 'invoice_line_item', invoice_line_item: 'il_1TyCYCB4TZWxSIGU4DQBPTbF', unit_amount = 38400, quantity = 4 }]`, `refund_amount = 166812` (cents), `reason = product_unsatisfactory` or `order_change`. Stripe Tax will size the tax return automatically off the invoice's original tax breakdown.
   - Alternative (simpler, but no tax auto-reversal): `POST /v1/refunds { charge: 'ch_3TyDVOB4TZWxSIGU0gEH3FN3', amount: 166812, reason: 'requested_by_customer' }`.
3. Confirm the sub is settled at 8 seats and no further billing surprises are queued. After steps 1–2, sanity-check with:
   - `stripe.stripe.subscription_items.quantity = 8` ✓ (already true)
   - No `invoice_items` for `sub_1RpsaLB4TZWxSIGUg1wOPVnd` with `invoice_id = NULL` remaining
   - `stripe.stripe.charges.ch_3TyDVOB4TZWxSIGU0gEH3FN3.amount_refunded = $1,668.12`
4. Reply to Jerry (email suggestion in §8).

**Refund envelope alternatives (only if a stricter interpretation is required):**

- **"Clean" number** — $1,536.00 subtotal + $132.48 tax = **$1,668.48** (round up to a full-seat-year, ignore the ~2h consumption). Costs Cursor $0.36 more, entirely trivial, cleaner customer-facing math.
- **Exact Stripe-proration number** — $1,535.67 subtotal + $132.45 tax = **$1,668.12**. Matches the pending credit to the cent; cleanest reconciliation with the void'd invoice_items.
- **Recommend: $1,668.12** to match Stripe's own math. If ops prefers round-number goodwill, $1,668.48 is $0.36 higher and equally defensible.

**Do NOT recommend:**

- Refunding the full $5,005.44 (customer wants to keep 8 seats).
- Cancelling the subscription — customer is not asking for that; they're keeping a healthy 8-seat team with two heavy users ($1,037 + $570 delivered value in Year 1).
- Sending them to the dashboard "just wait for next renewal" — economically legitimate but a bad customer-service posture given they've already committed $10,487.74 lifetime to Cursor across 23 invoices.
- Applying it as customer balance credit — a Y2 team will accumulate token overage invoices monthly (0007–0022 pattern), so credit *would* be consumed within a few months, but the customer explicitly asked for a **refund**, not credit. Honour the ask.

**Estimated resolution impact:** −$1,668.12 cash refund on a customer with $10,487.74 lifetime paid ($10,487.07 net after the prior $0.67 refund). One credit note + one refund + eight invoice-item deletions + one email reply. Low complexity; consistent with the "goodwill refund defensible" recommendation applied to prior annual/monthly renewal-disputed tickets.

---

## 7.5 Refund eligibility framework — is Honeydew a "yes"?

The prior Angel analyses (JTAC, Tomer, Resplendent, Mobifilia) established an informal set of criteria the billing team applies when deciding whether to honour a renewal-dispute refund. This section formalises them and applies each one to T-E53465.

### 7.5.1 Framework

For an annual-plan seat-downsize refund like this one, eight questions:

| # | Criterion | What "yes" looks like |
|---|---|---|
| 1 | **Standing** | Does the requester have authority to bind the team? (owner or admin) |
| 2 | **Cash captured?** | Is the disputed charge actually captured (vs. an open invoice that can be voided instead)? |
| 3 | **Dormancy evidence** | Did the seats being downsized actually go unused? Threshold: ≥ 30 days no activity per removed seat, ideally 60+. |
| 4 | **Timing of complaint** | Did the customer act quickly enough that a proration on their side is still fair? Threshold: same billing period as the charge. |
| 5 | **Auto-generated prorations exist?** | Did Stripe compute the credit for us (via `create_prorations`)? If yes, the operator work is a mechanical translation of pending items → refund. |
| 6 | **Customer tenure & LTV** | Is the customer historically profitable and low-noise? Threshold: > 6 months tenure and > $1,000 lifetime paid preferred. |
| 7 | **Refund abuse signal** | Does the customer show a pattern of repeated refund requests, chargebacks, or other adversarial behaviour? |
| 8 | **Prospective value** | Does the customer intend to remain on plan? If yes, "shrink" is preferable to "cancel + refund all". |

A refund is a **strong yes** when 8/8 pass, **defensible yes** when 6-7/8 pass, **negotiate** when 4-5/8 pass, and **decline / offer credit only** when < 4/8 pass.

### 7.5.2 Scoring T-E53465 (Honeydew Dev Team)

| # | Criterion | Ground truth | Pass? |
|---:|---|---|:-:|
| 1 | Standing | Jerry Westberg is a `role = 'owner'` on the team (`main.maindbpublic.userteam.userId = 206593299`) since 2026-02-02 | ✅ |
| 2 | Cash captured? | `ch_3TyDVOB4TZWxSIGU0gEH3FN3.status = 'succeeded'`, `captured = true` at 2026-07-28 16:05:25 UTC, `amount = $5,005.44`, `amount_refunded = $0.00` | ✅ |
| 3 | Dormancy evidence | All 4 removed users had **≥ 85 days** of continuous inactivity going into the renewal (nailson 158d, matias 163d, vicente 104d, dave.hall 85d). Removed cohort's share of the 90-day pre-renewal usage was **0.012 %** — see §1.5.4. | ✅ (well past threshold) |
| 4 | Timing of complaint | Renewal invoice generated 15:04 UTC → complaint email 17:18 UTC. Complaint arrived **2 h 14 m** after the invoice was created — well within the same billing period. | ✅ |
| 5 | Auto-generated prorations exist? | Yes — 8 unattached `invoice_items` totalling −$1,535.67 subtotal, one pair per seat removal — see §4. | ✅ |
| 6 | Customer tenure & LTV | 1 year exactly (created 2025-07-28) — the ticket landed on the day of the annual anniversary. Lifetime paid $10,487.74 across 23 invoices. Net $10,487.07 after one prior $0.67 refund. | ✅ (well above threshold) |
| 7 | Refund abuse signal | 1 prior refund on record: $0.67, `requested_by_customer`, 2026-07-14 (against a Cursor Usage invoice from June). Amount is trivial and unrelated to the current ticket. No dispute / chargeback records. | ✅ (no abuse pattern) |
| 8 | Prospective value | Customer is not asking to cancel — they're asking to keep 8 seats at $384/year = $3,072 committed for the Year 2 cycle, plus expected token overages given the past cycle-pattern ($1,564.06 in Year 1). Reasonable forward projection: **$4,500–5,000 in Year 2 revenue** even after refund. | ✅ |

**Score: 8 / 8 → strong yes.** T-E53465 is the cleanest annual seat-downsize refund case Angel has evaluated to date — every framework criterion clears cleanly, Stripe has pre-computed the math, no card friction, and the customer is a net-positive account with prospective revenue on the books.

### 7.5.3 How this compares to prior tickets

Applying the same framework retroactively to the four earlier cases in `analyses/`:

| Case | 1. Standing | 2. Cash captured | 3. Dormancy | 4. Timing | 5. Auto-prorations | 6. Tenure & LTV | 7. Abuse | 8. Prospective | Score | Outcome |
|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|---|
| **T-E53465 (Honeydew)** | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | **8/8** | Refund $1,668.12 (recommended) |
| T-E53247 (Mobifilia) | ✅ | ❌ (open, uncaptured) | ✅ | ✅ | n/a | ✅ | ✅ | ❌ (cancelling) | 6/8 | **Void** invoice — no cash movement |
| JTAC I-Need (ashcollins1) | ✅ | ✅ | ✅ | ✅ | n/a | ⚠ (2 months tenure) | ✅ | ❌ (cancelled) | 6/8 | Full $96 goodwill refund |
| Tomer's Team (gelbharttomer) | ✅ | ✅ | ❌ (heavy usage) | ✅ | n/a | ⚠ (<7d tenure) | ✅ | ❌ (cancelling) | 4/8 | Partial refund — waive accrued tokens |
| Resplendent Data | ✅ | ✅ | ❌ (real usage) | n/a | n/a | ✅ | ✅ | ✅ | 6/8 | Not a refund case — fix `pricing_strategy` flip |

The Honeydew case is the *only* one of the five that scores 8/8. Every other case had at least one criterion flagging (uncaptured cash, tenure risk, cancellation intent, or a systemic backend bug masquerading as a refund request). This is the most textbook case for a full mechanical refund the team has processed this month.

---

## 8. Suggested reply text to Jerry

> Hi Jerry,
>
> Thanks for the note and for catching this quickly — you're right that four of the seats on the renewed 12-seat annual plan won't be used, and we're happy to refund the unused four seat-years.
>
> I've refunded **$1,668.12** to the Mastercard ending in `0113` (invoice `#NF8WHI33-0023`), which covers the 4 seats you removed today plus their NY sales tax. Your subscription is now settled at **8 seats through 2027-07-28** at the same $384.00/seat/year rate, and I've also cleaned up the pending proration credits so nothing will double up at your next renewal.
>
> The refund should reach your statement in **5–10 business days** depending on Mastercard's posting cadence.
>
> A few housekeeping notes for you and your team:
>
> - Your team's on the new *tokens* pricing model as of today's renewal — the monthly "Cursor Usage" invoices you saw during Year 1 (e.g. `NF8WHI33-0020` through `NF8WHI33-0022`) roll into that per-token model instead of being separate flat-fee overage bills. You'll still see them itemized, but the shape of the bill will change.
> - If you'd like to change seat count in the future, doing so *before* the renewal date avoids this exact roundtrip — reductions before the anchor generate an immediate credit rather than one that queues for the following annual cycle.
>
> Thanks again for being a Cursor Teams customer for the past year and for the clear, easy-to-action email. Any issues at all, reply here and we'll sort it.
>
> Best,
> Angel Cureg
> Cursor · User Ops

---

## Appendix — key queries

```sql
-- Identity: team + Stripe customer
SELECT id, name, seats, purchased_seats, pricing_strategy, subscription_status,
       subscription_cancel_at, membership_type, account_closure_status,
       created_at, organization_id, customerId AS stripe_customer_id,
       token_pricing_start_date, membershipStart, membershipExpiration
FROM main.maindbpublic.team
WHERE customerId = 'cus_SlPLBeQiueeDEL' OR name ILIKE '%honeydew%';

-- Stripe subscription state (batch 2026-07-28 18:00 UTC)
SELECT id, customer_id, status, quantity, plan_id, cancel_at_period_end,
       canceled_at, ended_at, current_period_start, current_period_end,
       created, start_date, billing_cycle_anchor,
       default_payment_method_id, latest_invoice_id, batch_timestamp
FROM stripe.stripe.subscriptions
WHERE id = 'sub_1RpsaLB4TZWxSIGUg1wOPVnd';

SELECT id, subscription_id, quantity, price_id, plan_interval,
       item_current_period_start, item_current_period_end, batch_timestamp
FROM stripe.stripe.subscription_items
WHERE subscription_id = 'sub_1RpsaLB4TZWxSIGUg1wOPVnd';

-- Full invoice ledger for the team customer
SELECT id, number, subscription_id, billing_reason,
       subtotal/100.0 AS subtotal_usd, tax/100.0 AS tax_usd,
       total/100.0 AS total_usd, amount_paid/100.0 AS amount_paid_usd,
       status, paid, date, effective_at, period_start, period_end,
       charge_id, description
FROM stripe.stripe.invoices
WHERE customer_id = 'cus_SlPLBeQiueeDEL'
ORDER BY date DESC;

-- Reconstruct seat-count history via invoice line items
SELECT invoice_id, quantity, amount/100.0 AS amount_usd, description,
       period_start, period_end, proration
FROM stripe.stripe.invoice_line_items
WHERE subscription = 'sub_1RpsaLB4TZWxSIGUg1wOPVnd'
  AND description LIKE '%Cursor%'
ORDER BY period_start, invoice_id, id;

-- The disputed renewal charge (already captured, $0 refunded)
SELECT id, amount/100.0 AS amount_usd, amount_refunded/100.0 AS refunded_usd,
       status, paid, captured, captured_at, currency, invoice_id,
       payment_method_type, outcome_type
FROM stripe.stripe.charges
WHERE invoice_id = 'in_1TyCYCB4TZWxSIGU0DfWkMCb';

-- THE KEY QUERY — pending proration invoice_items (invoice_id IS NULL)
SELECT id, subscription_item, quantity, description,
       amount/100.0 AS amount_usd, period_start, period_end,
       proration, date, invoice_id
FROM stripe.stripe.invoice_items
WHERE customer_id = 'cus_SlPLBeQiueeDEL'
  AND date >= DATE '2026-07-28'
ORDER BY date, id;

-- Team roster (current)
SELECT ut.userId AS user_id, u.email, u.subscription_status,
       ut.role, ut.joined_at
FROM main.maindbpublic.userteam ut
LEFT JOIN main.maindbpublic.user u ON u.id = ut.userId
WHERE ut.teamId = 14596913
ORDER BY ut.joined_at;

-- Users who used Cursor via team 14596913 but are not on the current roster
SELECT user_id, MIN(dt) AS first_day, MAX(dt) AS last_day,
       COUNT(DISTINCT DATE(dt)) AS active_days,
       ROUND(SUM(inference_revenue_dollars),2) AS inference_usd,
       ROUND(SUM(total_events)) AS events
FROM main.dbt.int_daily_usage_revenue_by_user_combined
WHERE team_id = 14596913
GROUP BY user_id
ORDER BY inference_usd DESC;

-- Per-cycle usage summary (Year 1 monthly buckets)
WITH cycles AS (
  SELECT
    CASE
      WHEN dt >= DATE '2026-06-28' AND dt < DATE '2026-07-28' THEN 'jun28_jul28_final_month_cy1'
      WHEN dt >= DATE '2026-05-28' AND dt < DATE '2026-06-28' THEN 'may28_jun28_cy1'
      WHEN dt >= DATE '2026-04-28' AND dt < DATE '2026-05-28' THEN 'apr28_may28_cy1'
      WHEN dt >= DATE '2025-07-28' AND dt < DATE '2026-04-28' THEN 'lifetime_year1_pre_may'
      WHEN dt >= DATE '2026-07-28' THEN 'current_cycle_year2'
    END AS cycle_label, *
  FROM main.dbt.int_daily_usage_revenue_by_user_combined
  WHERE team_id = 14596913
)
SELECT cycle_label,
       COUNT(DISTINCT DATE(dt)) AS active_days,
       COUNT(DISTINCT user_id)  AS active_users,
       ROUND(SUM(inference_revenue_dollars),2) AS inference_usd,
       ROUND(SUM(cursor_token_fee_dollars),2)  AS token_fee_usd,
       ROUND(SUM(total_revenue_dollars),2)     AS total_revenue_usd,
       ROUND(SUM(total_events))                AS events,
       ROUND(SUM(total_tokens)/1e6,2)          AS tokens_millions
FROM cycles WHERE cycle_label IS NOT NULL
GROUP BY cycle_label ORDER BY cycle_label;

-- Prior refunds (only $0.67 in July 2026)
SELECT id, charge_id, amount/100.0 AS amount_usd, status, reason, created
FROM stripe.stripe.refunds
WHERE charge_id IN (
  SELECT charge_id FROM stripe.stripe.invoices
  WHERE customer_id = 'cus_SlPLBeQiueeDEL' AND charge_id IS NOT NULL
)
ORDER BY created DESC;

-- Cohort roll-up: current roster vs removed users (Year 1 only)
SELECT user_id,
       CASE WHEN user_id IN (255483081,288401105,292242705,314087317,
                             206593299,320988930,340601800,292132536)
            THEN 'current_roster'
            ELSE 'removed_2026_07_28' END AS cohort,
       COUNT(DISTINCT DATE(dt)) AS active_days,
       ROUND(SUM(inference_revenue_dollars),2) AS inference_usd,
       ROUND(SUM(cursor_token_fee_dollars),2)  AS token_fee_usd,
       ROUND(SUM(total_revenue_dollars),2)     AS total_revenue_usd,
       ROUND(SUM(total_tokens)/1e6,2)          AS tokens_M,
       ROUND(SUM(total_events))                AS events,
       MIN(dt) AS first_day, MAX(dt) AS last_day
FROM main.dbt.int_daily_usage_revenue_by_user_combined
WHERE team_id = 14596913 AND user_id > 0
  AND dt >= DATE '2025-07-28' AND dt < DATE '2026-07-28'
GROUP BY user_id ORDER BY cohort, total_revenue_usd DESC;

-- Removed-user model/feature composition
SELECT user_id, standardized_model, product_feature, spend_type,
       ROUND(SUM(inference_revenue_dollars),2) AS inference_usd,
       ROUND(SUM(total_tokens)/1e6,2)          AS tokens_M,
       ROUND(SUM(total_events))                AS events,
       COUNT(DISTINCT DATE(dt))                AS active_days,
       MIN(dt) AS first_day, MAX(dt) AS last_day
FROM main.dbt.int_daily_usage_revenue_by_user_combined
WHERE team_id = 14596913
  AND user_id IN (247662680, 264951479, 264990078, 295607841)
GROUP BY user_id, standardized_model, product_feature, spend_type
ORDER BY user_id, inference_usd DESC;

-- Per-user activity in the 90 days pre-renewal (Apr 28 - Jul 28, 2026)
WITH cycles AS (
  SELECT CASE
           WHEN dt >= DATE '2026-04-28' AND dt < DATE '2026-05-28' THEN 'apr28_may28'
           WHEN dt >= DATE '2026-05-28' AND dt < DATE '2026-06-28' THEN 'may28_jun28'
           WHEN dt >= DATE '2026-06-28' AND dt < DATE '2026-07-28' THEN 'jun28_jul28'
         END AS cycle_label, *
  FROM main.dbt.int_daily_usage_revenue_by_user_combined
  WHERE team_id = 14596913
    AND dt >= DATE '2026-04-28' AND dt < DATE '2026-07-28'
)
SELECT cycle_label, user_id,
       COUNT(DISTINCT DATE(dt)) AS active_days,
       ROUND(SUM(inference_revenue_dollars),2) AS inference_usd,
       ROUND(SUM(total_events))                AS events,
       ROUND(SUM(total_tokens)/1e6,2)          AS tokens_M
FROM cycles WHERE cycle_label IS NOT NULL
GROUP BY cycle_label, user_id
ORDER BY cycle_label, inference_usd DESC;

-- Movement timeline: 23 invoices with capture times and payment method
SELECT i.date AS event_time, i.number, i.billing_reason,
       i.subtotal/100.0  AS subtotal_usd,
       i.tax/100.0       AS tax_usd,
       i.total/100.0     AS total_usd,
       i.status, i.paid, i.charge_id,
       c.status AS charge_status, c.captured_at, c.payment_method_type
FROM stripe.stripe.invoices i
LEFT JOIN stripe.stripe.charges c ON c.id = i.charge_id
WHERE i.customer_id = 'cus_SlPLBeQiueeDEL'
ORDER BY i.date;
```
