# User usage calculation — `mal@resplendentdata.com` / `cus_ShduXphryhemt7`

**Prepared:** 2026-07-27 (UTC) &nbsp;|&nbsp; **Analyst:** Cursor cloud agent for Angel Cureg &nbsp;|&nbsp;
**Plain ticket:** [T-E47934](https://app.plain.com/workspace/w_01JQQ4MXYAYY2KN0TQSHYNXWF1/thread/th_01KYAE5FZBSW85CR21ZMSA2YXE/) — "Billing shows legacy usage after plan ended." &nbsp;|&nbsp;
**Data source:** Databricks (`stripe.stripe.*`, `main.maindbpublic.*`, `main.dbt.*`) &nbsp;|&nbsp; **Data freshness:** Stripe mirror through 2026-07-27 15:00 UTC (active team sub); usage `int_daily_usage_revenue_by_user_combined` refreshed 2026-07-27 12:37 UTC (covers dt ≤ 2026-07-27)

---

## TL;DR

- **Customer is correct.** Team **"Resplendent Data"** (`team_id = 14222813`) is still on **legacy request-based billing** after their annual plan ended and a new monthly Teams sub started on **2026-07-24**. Internal `pricing_strategy` is **NULL**, `token_pricing_start_date` is **NULL**, and every usage row since renewal is stamped `pricing_strategy = 'requests'`.
- **Stripe product line is "new" monthly Teams, but the app billing model did not flip.** New sub `sub_1TwjWgB4TZWxSIGUkAw5VwAj` is **3 × Cursor Teams @ $40/mo = $120** (paid 2026-07-24 13:52 UTC). It has **no** "Fast Premium Requests Per Seat" add-on — yet the team record never received `pricing_strategy = 'tokens'`.
- **Hybrid charging is already happening.** Even while stuck on request-based, Max Mode / frontier usage is invoiced as **"token-based usage calls"**. Current cycle already produced manual overage invoice **WK75I5MX-0022 = $100.42** (paid 2026-07-27 15:02 UTC), ~3 days into the cycle.
- **Current-cycle product usage (team scope, 2026-07-24 → 2026-07-27):** **149 events**, **119 agent requests**, **~153.3 M tokens**, **$188.28** total revenue — **$61.09 included** + **$127.18 on-demand**. Token fee column is **$0** (request-based path).
- **This is not an isolated one-off.** Among active self-serve teams, **1,834** still have `pricing_strategy IS NULL`; **65** of those have `membershipStart ≥ 2026-07-01` (including Resplendent); **9** since 2026-07-24 alone. Most renewals correctly land on `tokens` (**52,228** active).
- **Operator posture:** Confirm the stuck transition, escalate for a backend flip to `pricing_strategy = 'tokens'` (with `token_pricing_start_date`), and reply with the verified state. Refund is **not** the primary ask; any goodwill on the $100.42 overage is discretionary (usage is real, but billed under a model the customer was told had ended).

---

## 1. Identity resolution

Two Stripe customers exist for this email.

| Stripe customer | Type | Country | Created | Balance | Metadata |
|---|---|---|---|---:|---|
| `cus_ShduXphryhemt7` | **Team** | US | 2025-07-18 13:46:23 | $0 | `teamId = 14222813` |
| `cus_RuCoWUcPYWHFsk` | Individual | PR | 2025-03-08 14:30:40 | $0 | `authId = github\|user_01J714RFCSXCYJN3WSD2ZG48ZF` |

**Internal user (ticket author):** `main.maindbpublic.user.id = 57080534` — Malachi Bazar, `mal@resplendentdata.com`, WorkOS `user_01J714RFCSXCYJN3WSD2ZG48ZF`, GitHub OAuth, account created 2024-09-05. Personal `stripe_id = cus_RuCoWUcPYWHFsk`. Individual `membership_status = free`, `subscription_status = canceled`, `new_pricing_opt_out = false`.

**Internal team:** `main.maindbpublic.team.id = 14222813` — name **"Resplendent Data"**, `SELF_SERVE`, `seats = 3`, `customerId = cus_ShduXphryhemt7`, org `org_01K0EWJDSD4J9H9G845W14P6Z0`, created 2025-11-14 (warehouse write; team has been active since mid-2025 via Stripe).

Critical team billing fields (as of pull):

| Field | Value | Expected for post–July 2026 monthly Teams |
|---|---|---|
| `subscription_status` | `active` | `active` |
| `membershipStart` / `membershipExpiration` | **2026-07-24 13:52:34 → 2026-08-24 13:52:34** | matches new monthly cycle |
| **`pricing_strategy`** | **NULL** | **`tokens`** |
| **`token_pricing_start_date`** | **NULL** | non-null (cycle / transition start) |
| `requestQuotaPerSeat` | `1` | often `1` even on tokens teams; alone not diagnostic |
| `usage_based_premium_requests` | `true` | on-demand enabled |
| `hardLimitDollars` | `600` | team on-demand hard limit |
| `dynamic_limit_per_seat_fractional_dollars` | `200.00` | ~$200 / seat dynamic limit |
| `admin_only_usage_pricing` | `true` | admin-controlled usage pricing |
| `new_member_usage_promo_enabled` | `true` | promo flag on |
| `subscription_cancel_at` | NULL | not canceling |
| `account_closure_status` | `active` | open |

**Team members (`userteam` + `user`):**

| User id | Email | Name | Role | Joined | Personal stripe_id | Personal sub |
|---|---|---|---|---|---|---|
| **57080534** | mal@resplendentdata.com | Malachi Bazar | **owner** | 2025-07-18 | `cus_RuCoWUcPYWHFsk` | canceled / free |
| 199081717 | michaelsoorys@gmail.com | Michael Ribca | member | 2025-07-21 | `cus_SLAJJXxYNujLcC` | canceled / free |
| 224184146 | zdafoe@gmail.com | Zech Dafoe | member | 2025-07-23 | `cus_SYKShZ8nBdmvKI` | canceled / free |

Matches Angel’s earlier reply (3 members) and Sam’s escalation note.

---

## 2. Stripe billing history

### 2.1 Subscriptions

| Subscription id | Customer | Product(s) | Price | Qty | Status | Created | Current / final period | Cancel flags |
|---|---|---|---:|---:|---|---|---|---|
| `sub_1R0OOiB4TZWxSIGUMKRmcMzl` | Personal | Cursor Pro | $20 / mo | 1 | canceled | 2025-03-08 | ended 2025-04-08 | CAPE true; canceled 2025-03-14 |
| `sub_1RCgULB4TZWxSIGUuKCelLa4` | Personal | Cursor Pro (annual path) | $192 / yr | 1 | canceled | 2025-04-11 | ended immediately 2025-07-18 13:46:58 | canceled same second team annual was created |
| **`sub_1RmEcdB4TZWxSIGUVk3sVhWn`** | **Team** | **Cursor Teams** + **Fast Premium Requests Per Seat** | $384 / yr × 3 seats; FPR add-on qty 0 | 3 | **canceled** | 2025-07-18 | **2025-07-24 → 2026-07-24** | CAPE true; `canceled_at` 2026-04-27; **`ended_at` 2026-07-24 13:48:19** |
| **`sub_1TwjWgB4TZWxSIGUkAw5VwAj`** | **Team** | **Cursor Teams only** | **$40 / seat / mo** | **3** | **active** | **2026-07-24 13:52:34** | **2026-07-24 → 2026-08-24** | CAPE false; no cancel |

Timeline on renewal day (2026-07-24 UTC):

1. **13:35** — final annual-cycle usage invoice **WK75I5MX-0020** ($80.77) paid (credits prior mid-month $66.28).
2. **13:48:19** — annual sub `sub_1RmEcd…` ends.
3. **13:52:34** — new monthly sub `sub_1TwjWg…` created; seat invoice **WK75I5MX-0021** $120 paid ~5s later.
4. Team `membershipStart` / `membershipExpiration` update to the new monthly window — **but `pricing_strategy` stays NULL**.

### 2.2 Invoices — Team customer (`cus_ShduXphryhemt7`) — recent / material

| # | Invoice | Reason | What it billed | Total | Paid at |
|---|---|---|---|---:|---|
| WK75I5MX-0022 | `in_1Txq2UB4TZWxSIGUjABY2Qwc` | `manual` | **Current-cycle token-based overage** (33 grok-4.5-high-fast $63.93 + 39 grok-4.5-high $27.14 + 5 composer-2.5-fast $9.35) | **$100.42** | 2026-07-27 15:02 |
| WK75I5MX-0021 | `in_1TwjWgB4TZWxSIGUo39H8vcr` | `subscription_create` | 3 × Cursor Teams @ $40 / mo | **$120.00** | 2026-07-24 13:52 |
| WK75I5MX-0020 | `in_1TwjFqB4TZWxSIGUFStLdMJe` | `manual` | Prior-cycle token usage ($116.66 gpt-5.6 + $30.39 grok) − $66.28 already paid | **$80.77** | 2026-07-24 13:35 |
| WK75I5MX-0019 | `in_1TwJIgB4TZWxSIGUMtiF5oYb` | `manual` | Prior-cycle gpt-5.6-sol-xhigh-fast usage | **$66.28** | 2026-07-23 09:52 |
| WK75I5MX-0008 | `in_1RoPVPB4TZWxSIGUh7TrP5Yf` | `subscription_update` | Annual seat / cycle alignment charge | **$1,097.44** | 2025-07-24 |
| WK75I5MX-0001 | `in_1RmEcdB4TZWxSIGUHu1FvAyI` | `subscription_create` | Initial team annual create | **$41.60** | 2025-07-18 |

Plus additional historical manual usage invoices across late 2025–mid 2026 (see appendix SQL). Team gross paid (all paid invoices): **$1,880.84**.

### 2.3 Invoices — Personal customer (`cus_RuCoWUcPYWHFsk`)

| # | Invoice | Reason | Total | Notes |
|---|---|---|---:|---|
| E2A4BFC2-0001 … 0004 | Pro create / cycles | $20–$22.30 | Historical Pro |
| E2A4BFC2-0005 | `subscription_update` | **$200.84** | 2025-06-23 — **refunded $178.93** on 2025-07-18 when personal annual was terminated as team was created (`re_3RdDpMB4TZWxSIGU0YFtoHlp`) |

Personal gross paid: **$285.44**; refunds: **−$178.93**; net personal ≈ **$106.51**.

### 2.4 Charges, refunds, credits, disputes

- **Refunds:** 1 — `$178.93` on personal customer (2025-07-18). None on the team customer.
- **Credit notes:** 0.
- **Billing credit grants:** not present / 0 for these customers in mirror checks.
- **Disputes / chargebacks:** 0.
- **Payment method:** Amex ending **1017**, exp 02/2030, US — present on both customers (Link/card). Matches Sam’s “Amex via Link” note; no default PM id set on the customer row itself.

### 2.5 Net cash to Cursor (approx)

| Customer | Gross paid | Refunds | **Net** |
|---|---:|---:|---:|
| `cus_ShduXphryhemt7` (Team) | $1,880.84 | $0.00 | **$1,880.84** |
| `cus_RuCoWUcPYWHFsk` (Personal) | $285.44 | −$178.93 | **$106.51** |
| **Combined** | **$2,166.28** | **−$178.93** | **$1,987.35** |

---

## 3. Product usage

Source: `main.dbt.int_daily_usage_revenue_by_user_combined` (refreshed 2026-07-27 12:37 UTC).

### 3.1 Lifetime team-scope rollup (`team_id = 14222813`)

| User | Active days | First → Last | Events | Tokens | Inference $ | Token fee $ | Total revenue $ |
|---|---:|---|---:|---:|---:|---:|---:|
| Malachi (57080534) | 202 | 2025-09-01 → 2026-07-25 | 4,459 | 3.929 B | $369.01 | $0 | **$369.01** |
| Michael (199081717) | 149 | 2025-09-01 → **2026-07-27** | 2,268 | 1.556 B | $588.60 | $0 | **$588.60** |
| Zech (224184146) | 128 | 2025-10-01 → 2026-07-24 | 1,218 | 1.150 B | $89.01 | $0 | **$89.01** |
| **Team members total** | | | **7,945** | **~6.635 B** | **$1,046.62** | **$0** | **$1,046.62** |

All lifetime team rows are `pricing_strategy = 'requests'`. Spend mix lifetime:

| spend_type | Events | Tokens | Revenue $ | Last dt |
|---|---:|---:|---:|---|
| included | 6,539 | 4.806 B | $541.07 | 2026-07-26 |
| on_demand | 1,404 | 1.808 B | $505.79 | **2026-07-27** |
| credits | 9 | 24.1 M | $0 | 2026-07-15 |

`cursor_token_fee_dollars` is **$0** throughout — consistent with request-based accounting (token fees show up on true `tokens` strategy teams). The Stripe overage invoices labeled “token-based usage calls” are Max Mode / frontier settlement on top of the legacy request model, not a flip of `team.pricing_strategy`.

`main.dbt.int_team_included_usage` for `team_id = 14222813`: **0 rows**.

### 3.2 Current monthly cycle (2026-07-24 → 2026-07-27) — the cycle that matters for T-E47934

| User | Active days | Events | Tokens | Included $ | On-demand $ | Total revenue $ | Agent requests (sessions) |
|---|---:|---:|---:|---:|---:|---:|---:|
| Michael (199081717) | 3 | 71 | 94.61 M | $40.29 | **$98.36** | **$138.64** | 52 (13) |
| Malachi (57080534) | 2 | 77 | 58.48 M | $20.58 | $28.83 | **$49.41** | 66 (16) |
| Zech (224184146) | 1 | 1 | 0.22 M | $0.23 | $0 | $0.23 | 1 (1) |
| **Team total** | | **149** | **~153.3 M** | **$61.09** | **$127.18** | **$188.28** | **119 (30)** |

Cross-check (`int_agent_requests_daily_user_rollup`, owning_team = 14222813, date ≥ 2026-07-24): **119 agent requests**, **0 auto**, **119 non-auto**, **30 sessions**. Matches a non-Auto / Max Mode–heavy workflow.

Daily (team):

| Date | Events | Tokens | Revenue $ | pricing_strategy stamps | spend_types |
|---|---:|---:|---:|---|---|
| 2026-07-27 | 10 | 11.57 M | $17.05 | **requests** | on_demand only |
| 2026-07-26 | 12 | 23.30 M | $39.26 | **requests** | included + on_demand |
| 2026-07-25 | 59 | 44.19 M | $32.50 | **requests** | included + on_demand |
| 2026-07-24 | 68 | 74.23 M | $99.47 | **requests** | included + on_demand |

### 3.3 Current-cycle model / feature breakdown (top lines)

All rows: `pricing_strategy = requests`, `is_auto_request = false`.

| Model | Intent | Spend | Events | Tokens | Revenue $ |
|---|---|---|---:|---:|---:|
| grok-4.5-fast | cursor-grok-4.5-high-fast | on_demand | 50 | 46.97 M | **$76.71** |
| grok-4.5-fast | cursor-grok-4.5-high-fast | included | 9 | 26.70 M | $39.65 |
| gpt-5.6-sol | gpt-5.6-sol-xhigh-fast | on_demand | 2 | 9.21 M | **$27.09** |
| grok-4.5 | cursor-grok-4.5-high | included | 37 | 26.85 M | $20.70 |
| grok-4.5 | cursor-grok-4.5-high | on_demand | 25 | 19.98 M | $14.60 |
| composer-2.5-fast | composer-2.5-fast | on_demand | 4 | 9.86 M | $8.53 |
| other | | | 22 | ~3.7 M | ~$1.00 |

This lines up with invoice WK75I5MX-0022’s descriptions (grok-4.5-high-fast / grok-4.5-high / composer-2.5-fast token-based usage calls).

---

## 4. Value received vs. amount paid (current cycle)

| | Current cycle 2026-07-24 → 2026-08-24 (through Jul 27) |
|---|---|
| Base plan cost (3 seats × $40) | **$120.00** |
| Overage already invoiced (WK75I5MX-0022) | **$100.42** |
| Total cash collected this cycle so far | **$220.42** |
| Measured usage revenue (dbt, through midday Jul 27) | **$188.28** ($61.09 included + $127.18 on-demand) |
| Agent requests / tokens | 119 requests / ~153 M tokens in **~3 days** |
| Refunds / credits this cycle | none |

**Interpretation:** The team is actively using the product. This is **not** an unused-seat refund case. The defect is that the **billing model flag / UX still presents legacy request-based usage** after the annual + Fast Premium Requests subscription ended, while overage continues to settle via token-style manual invoices.

---

## 5. Root cause assessment

### 5.1 What the customer reported
> After their legacy plan ended and a new monthly subscription began, billing still shows legacy request-based usage.

### 5.2 What the data shows
1. Annual legacy sub (Teams + Fast Premium Requests) **did end** on 2026-07-24 13:48 UTC.
2. New monthly Teams sub **did start** 4 minutes later at $40×3.
3. Internal team row **did not** set `pricing_strategy = 'tokens'` or `token_pricing_start_date`.
4. Usage warehouse continues to classify all events as `pricing_strategy = 'requests'` after renewal.
5. Sam’s live `search_customer` (2026-07-24) showing `usageType = request-based` / `usageLimits = requestBased` is **consistent** with the warehouse — not a stale UI cache alone.

### 5.3 Systemic scope
Active self-serve teams:

| `pricing_strategy` | Active teams | membershipStart ≥ 2026-07-01 | ≥ 2026-07-24 |
|---|---:|---:|---:|
| `tokens` | **52,228** | 37,708 | 5,596 |
| **NULL (legacy / unset)** | **1,834** | **65** | **9** |

Resplendent Data is one of the **9** recent renewals that did not flip. Healthy peers renewing the same day (e.g. Buildr, RxFood, Nexa Ligo) show `pricing_strategy = 'tokens'` with a non-null `token_pricing_start_date`.

### 5.4 Why the dashboard can look “legacy” while invoices say “token-based”
On legacy request-based Teams, frontier / Max Mode usage is still settled as **token-priced invoice items** (see enablement narrative for premium models behind Max Mode). So the customer can simultaneously see:

- Request-based usage / limits in product billing UI (`usageType` / `pricing_strategy` unset), **and**
- Stripe invoices describing “token-based usage calls”

That mismatch is exactly what makes this ticket feel broken.

---

## 6. Operator actions

1. **Acknowledge + confirm:** Customer’s observation is verified. Team is stuck on legacy request-based after annual → monthly transition.
2. **Backend fix (required):** Escalate to billing/engineering to set for `team_id = 14222813`:
   - `pricing_strategy = 'tokens'`
   - `token_pricing_start_date` = `2026-07-24 13:52:34` (or current UTC if product prefers “from now”)
   - Re-sync / invalidate any cached `usageType` / `usageLimits` so dashboard shows API/token pricing
   - Confirm whether `usage_based_premium_requests`, `hardLimitDollars = 600`, and `$200`/seat dynamic limit should remain as-is under tokens
3. **Do not treat as a pure refund ticket.** Primary ask is model correction. Product value this cycle is real (~$188 measured in 3 days; $100.42 already collected as overage).
4. **Optional goodwill:** If leadership wants to soften the confusing hybrid state, consider credit/void of **WK75I5MX-0022 ($100.42)** *after* the tokens flip — only as discretion, not because usage was fake.
5. **Broaden the bug:** Flag the **65** post–July 1 active self-serve teams still on `pricing_strategy IS NULL` (9 since Jul 24) for a batch remediation job — same failure mode as Resplendent.
6. **Customer reply:** Explain that investigation confirmed the stuck legacy flag, that the monthly seat invoice is correct ($120 for 3 seats), that overage invoices reflect real Max Mode / model usage, and that the team is being moved to the current token-based Teams pricing model.

### Draft customer reply (optional)

> Hi Malachi — thanks for the nudge, and sorry for the wait.
>
> We confirmed what you saw: when your annual Teams plan ended on July 24 and the new monthly plan started, the seat subscription updated correctly (3 seats × $40 = $120 for July 24–August 24), but your team’s usage model did **not** fully flip off the legacy request-based setting. That’s a backend issue on our side, not something you misconfigured.
>
> We’re correcting the team billing model to the current token-based Teams pricing now. Separately, the recent usage invoices (including the July 27 charge) reflect actual model usage from your team members during this cycle — happy to walk through the breakdown if useful.
>
> I’ll follow up as soon as the usage model update is confirmed on your account.
>
> Best,  
> Angel  
> Billing Support

### Draft internal note (optional)

> Usage calc complete for T-E47934 / Resplendent Data (`team 14222813`, `cus_ShduXphryhemt7`).
>
> Confirmed stuck on legacy request-based after annual→monthly transition on 2026-07-24:
> - `pricing_strategy` NULL, `token_pricing_start_date` NULL
> - Usage through 2026-07-27 still `pricing_strategy='requests'`
> - New sub `sub_1TwjWg…` is Teams-only $120/mo (no FPR add-on)
> - Current cycle: 119 agent req / ~153M tokens / $188.28 measured; overage invoice WK75I5MX-0022 $100.42 already paid
>
> Needs backend flip to `tokens` + dashboard re-sync. Systemic: 65 active self-serve teams with membershipStart≥2026-07-01 still NULL pricing_strategy. Not a no-usage refund case.

---

## 7. Appendix — SQL & tables

### Source queries

```sql
-- (1) Identity
SELECT id, email, first_name, last_name, membership_status, subscription_status,
       membership_start, membership_expiration, stripe_id, auth0_id, workos_id,
       createdAt, new_pricing_opt_out, usage_based_premium_requests,
       account_closure_status
FROM main.maindbpublic.user
WHERE lower(email) = 'mal@resplendentdata.com';

-- (2) Team record (stuck fields)
SELECT id, name, customerId, seats, membership_type, subscription_status,
       membershipStart, membershipExpiration, subscription_cancel_at,
       requestQuotaPerSeat, hardLimitDollars, hardLimitPerUserDollars,
       per_user_monthly_limit_dollars, dynamic_limit_per_seat_fractional_dollars,
       usage_based_premium_requests, admin_only_usage_pricing, is_cycle_aligned,
       pricing_strategy, token_pricing_start_date,
       new_member_usage_promo_enabled, organization_id, created_at, deleted_at,
       account_closure_status
FROM main.maindbpublic.team
WHERE id = 14222813;

-- (3) Members
SELECT ut.userId, ut.teamId, ut.role, ut.joined_at, u.email, u.first_name, u.last_name,
       u.stripe_id, u.subscription_status, u.membership_status, u.workos_id
FROM main.maindbpublic.userteam ut
JOIN main.maindbpublic.user u ON u.id = ut.userId
WHERE ut.teamId = 14222813
ORDER BY ut.joined_at;

-- (4) Stripe customers + metadata
SELECT id, email, name, created, currency, balance, address_country, batch_timestamp
FROM stripe.stripe.customers
WHERE id IN ('cus_ShduXphryhemt7','cus_RuCoWUcPYWHFsk');

SELECT customer_id, key, value
FROM stripe.stripe.customers_metadata
WHERE customer_id IN ('cus_ShduXphryhemt7','cus_RuCoWUcPYWHFsk');

-- (5) Subscriptions + items
SELECT id, customer_id, status, created, current_period_start, current_period_end,
       cancel_at_period_end, cancel_at, canceled_at, ended_at, start_date,
       billing_cycle_anchor, batch_timestamp
FROM stripe.stripe.subscriptions
WHERE customer_id IN ('cus_ShduXphryhemt7','cus_RuCoWUcPYWHFsk')
ORDER BY created DESC;

SELECT si.subscription_id, si.id, si.price_id, si.quantity,
       p.unit_amount, p.recurring_interval, pr.name AS product_name
FROM stripe.stripe.subscription_items si
JOIN stripe.stripe.prices p ON p.id = si.price_id
JOIN stripe.stripe.products pr ON pr.id = p.product_id
WHERE si.subscription_id IN (
  SELECT id FROM stripe.stripe.subscriptions
  WHERE customer_id IN ('cus_ShduXphryhemt7','cus_RuCoWUcPYWHFsk')
);

-- (6) Invoices + key line items
SELECT id, customer_id, number, status, billing_reason, subscription_id,
       total/100.0 AS total_usd, amount_paid/100.0 AS amount_paid_usd,
       date, status_transitions_paid_at, period_start, period_end
FROM stripe.stripe.invoices
WHERE customer_id IN ('cus_ShduXphryhemt7','cus_RuCoWUcPYWHFsk')
ORDER BY date DESC;

SELECT ili.invoice_id, ili.description, ili.amount/100.0 AS amount_usd,
       ili.quantity, ili.period_start, ili.period_end, pr.name AS product_name
FROM stripe.stripe.invoice_line_items ili
LEFT JOIN stripe.stripe.prices p ON p.id = ili.price_id
LEFT JOIN stripe.stripe.products pr ON pr.id = p.product_id
WHERE ili.invoice_id IN (
  'in_1Txq2UB4TZWxSIGUjABY2Qwc',
  'in_1TwjWgB4TZWxSIGUo39H8vcr',
  'in_1TwjFqB4TZWxSIGUFStLdMJe',
  'in_1TwJIgB4TZWxSIGUMtiF5oYb'
);

-- (7) Refunds / disputes
SELECT r.id, r.amount/100.0 AS amount_usd, r.created, r.status, c.customer_id, i.number
FROM stripe.stripe.refunds r
JOIN stripe.stripe.charges c ON c.id = r.charge_id
LEFT JOIN stripe.stripe.invoices i ON i.charge_id = r.charge_id
WHERE c.customer_id IN ('cus_ShduXphryhemt7','cus_RuCoWUcPYWHFsk');

-- (8) Current-cycle usage
SELECT user_id,
       COUNT(DISTINCT DATE(dt)) AS active_days,
       SUM(total_events) AS events,
       SUM(total_tokens) AS tokens,
       ROUND(SUM(CASE WHEN spend_type='included' THEN total_revenue_dollars ELSE 0 END),4) AS included_usd,
       ROUND(SUM(CASE WHEN spend_type='on_demand' THEN total_revenue_dollars ELSE 0 END),4) AS on_demand_usd,
       ROUND(SUM(total_revenue_dollars),4) AS total_revenue_usd
FROM main.dbt.int_daily_usage_revenue_by_user_combined
WHERE team_id = 14222813 AND dt >= '2026-07-24'
GROUP BY user_id;

SELECT pricing_strategy, spend_type,
       SUM(total_events) AS events,
       ROUND(SUM(total_revenue_dollars),4) AS revenue_usd,
       MIN(dt) AS first_dt, MAX(dt) AS last_dt
FROM main.dbt.int_daily_usage_revenue_by_user_combined
WHERE team_id = 14222813
GROUP BY pricing_strategy, spend_type;

-- (9) Agent-request cross-check
SELECT owning_user, owning_team, MIN(date), MAX(date),
       SUM(total_agent_requests), SUM(auto_requests), SUM(non_auto_requests), SUM(agent_sessions)
FROM main.dbt.int_agent_requests_daily_user_rollup
WHERE owning_team = 14222813 AND date >= '2026-07-24'
GROUP BY owning_user, owning_team;

-- (10) Systemic stuck-legacy count
SELECT pricing_strategy, COUNT(*) AS teams,
       SUM(CASE WHEN membershipStart >= '2026-07-01' THEN 1 ELSE 0 END) AS after_jul1,
       SUM(CASE WHEN membershipStart >= '2026-07-24' THEN 1 ELSE 0 END) AS after_jul24
FROM main.maindbpublic.team
WHERE subscription_status = 'active'
  AND membership_type = 'SELF_SERVE'
  AND deleted_at IS NULL
GROUP BY pricing_strategy;

-- (11) Freshness
SELECT MAX(dt) AS latest_data_date, MAX(usage_data_refreshed_at) AS refreshed_at
FROM main.dbt.int_daily_usage_revenue_by_user_combined;

SELECT MAX(batch_timestamp) AS latest_stripe_batch
FROM stripe.stripe.subscriptions
WHERE customer_id = 'cus_ShduXphryhemt7';
```

### Tables referenced

| Fully qualified table | Used for |
|---|---|
| `stripe.stripe.customers` / `customers_metadata` | Identity, country, teamId / authId |
| `stripe.stripe.subscriptions` / `subscription_items` | Annual end + monthly create; product mix (Teams vs Fast Premium Requests) |
| `stripe.stripe.prices` / `products` | Plan names and unit amounts |
| `stripe.stripe.invoices` / `invoice_line_items` | Seat invoice + “token-based usage calls” overage lines |
| `stripe.stripe.charges` / `refunds` / `disputes` / `credit_notes` / `payment_methods` | Cash movement, Amex 1017, no team refunds/disputes |
| `main.maindbpublic.team` | **Stuck `pricing_strategy` / `token_pricing_start_date`** |
| `main.maindbpublic.user` / `userteam` | Owner + 2 members |
| `main.dbt.int_daily_usage_revenue_by_user_combined` | Events, tokens, included vs on-demand, `pricing_strategy='requests'` stamp |
| `main.dbt.int_agent_requests_daily_user_rollup` | Agent request / session cross-check |
| `main.dbt.int_team_included_usage` | Checked; 0 rows |

```
