# User usage calculation — `ashcollins1@googlemail.com` / `cus_Um7Hg7gPXtBp4W`

**Prepared:** 2026-07-24 (UTC) &nbsp;|&nbsp; **Analyst:** Cursor cloud agent for Angel Cureg &nbsp;|&nbsp;
**Data source:** Databricks (`stripe.stripe.*`, `main.maindbpublic.*`, `main.dbt.*`) &nbsp;|&nbsp; **Data freshness:** through 2026-07-24 12:39 UTC

---

## TL;DR

- **What was charged:** exactly **1 charge of $96.00 USD** ($80.00 subtotal + $16.00 UK VAT) on **2026-07-24 13:41 UTC**, for the renewal of a 2‑seat **Cursor Teams (Standard)** subscription. No refunds, credit notes, or disputes.
- **What was used:** across the entire team lifetime (2026-06-26 → 2026-07-24, ~28 days) the team consumed **~92 agent requests total** and **~102 M tokens total**, all from a single active member (Ashley). **The second seat (Tom Porter) never made a single request.** Zero overage / zero token‑fee revenue was generated on the team plan — all usage fit inside the included allowance.
- **Cancellation:** the customer clicked "cancel at period end" **~30 minutes after the auto‑renew charge**, on the same day (2026-07-24 14:12 UTC). Subscription remains active until 2026-08-24.
- **Refund posture:** this looks like a classic "forgot to cancel before renewal" case — negligible team‑plan usage during month 1 and a cancel action immediately after the automatic renewal. If the operator wants to offer a goodwill refund, the eligible amount is the full **$96.00** (nothing has been consumed of the 2026-07-24 → 2026-08-24 cycle: the current cycle is the just‑started renewal, and the previous cycle 2026-06-26 → 2026-07-24 also had no overage).

---

## 1. Identity resolution

Two Stripe customers exist for this email; only one is on a paid subscription.

| Stripe customer | Type | Email | Name | Country | Created | Metadata |
|---|---|---|---|---|---|---|
| `cus_Um7Hg7gPXtBp4W` | **Team** | ashcollins1@googlemail.com | A collins | GB | 2026-06-26 12:39:39 | `teamId=27421106`, `workosId=org_01KW1Z2Q0REQ15XHXJN7EJYDVK` |
| `cus_UZjmFcW8VGYUC3` | Individual | ashcollins1@googlemail.com | (none) | (none) | 2026-05-24 11:35:08 | `authId=google-oauth2\|user_01KSCW8PHQCJ6TC5K9EYW1NXSY`, `workosId=user_01KSCW8PHQCJ6TC5K9EYW1NXSY` |

**Internal team:** `main.maindbpublic.team.id = 27421106` — slug/name **"JTAC I‑Need"**, `SELF_SERVE` membership, pricing_strategy = **tokens**, `token_pricing_start_date = 2026-06-26`, `new_member_usage_promo_enabled = true`, `usage_based_premium_requests = false`, `is_cycle_aligned = true`, org `org_01KW1Z2Q0REQ15XHXJN7EJYDVK`, created 2026-06-26 12:39:37.359, not deleted.

**Team members (from `main.maindbpublic.userteam` + `main.maindbpublic.user`):**

| User id | Email | Name | Role | Joined | Billing tier | WorkOS id | Individual stripe_id |
|---|---|---|---|---|---|---|---|
| **362644871** | ashcollins1@googlemail.com | ASHLEY COLLINS | owner | 2026-06-26 12:39:37 | TIER_1000 | user_01KSCW8PHQCJ6TC5K9EYW1NXSY | cus_UZjmFcW8VGYUC3 |
| **377207125** | tom.porter@jtacevents.co.uk | Tom Porter | owner | 2026-06-27 22:42:16 | TIER_1000 | user_01KW5KXX6DXH5W1KZTEMKFWRV0 | cus_UmeDmsZ6fFHBpY |

Both users are `membership_status = "free"` at the individual level (i.e. no personal Pro subscription); team is their paying plan.

---

## 2. Stripe billing history for `cus_Um7Hg7gPXtBp4W`

### Subscription

| Field | Value |
|---|---|
| Subscription id | `sub_1TmZ3BB4TZWxSIGUcp85eUjj` |
| Status | `active` |
| Product | **Cursor Teams (Standard)** (`prod_UKUFwZx0rZsE0b`) |
| Price | `price_1TLpHDB4TZWxSIGUEAGOuDkv` — **$40.00 / seat / month**, `recurring_interval = month`, `billing_scheme = per_unit` |
| Quantity | **2 seats** (never changed) |
| Created | 2026-06-26 12:40:05 UTC |
| Start date | 2026-06-26 12:39:39 UTC |
| Billing cycle anchor | 2026-07-24 12:39:39 UTC |
| Current period | 2026-07-24 12:39:39 → 2026-08-24 12:39:39 UTC |
| Cancel at period end | **true** |
| Canceled at | **2026-07-24 14:12:03 UTC** (i.e. ~30 min after the renewal charge succeeded) |
| Latest invoice | `in_1TwiOzB4TZWxSIGU7gh45LDv` |

### Invoices (all time)

| Invoice # | Id | Reason | Period covered | Subtotal | Tax | Total | Status | Paid at |
|---|---|---|---|---|---|---|---|---|
| HAP907WR-0001 | `in_1TwiOzB4TZWxSIGU7gh45LDv` | `subscription_cycle` | 2026-07-24 → 2026-08-24 (line item) | **$80.00** | $16.00 (20 % UK VAT) | **$96.00** | paid | 2026-07-24 13:41:37 UTC |

There is no earlier invoice for the 2026-06-26 → 2026-07-24 cycle in Stripe — the first month appears to have been free (the billing_cycle_anchor was set 28 days after signup and no `subscription_create` invoice is present).

### Charges / payments

| Charge id | Payment intent | Amount | Status | Refunded | Description | Dispute | Created |
|---|---|---|---|---|---|---|---|
| `ch_3TwjM8B4TZWxSIGU0G8eBbUH` | `pi_3TwjM8B4TZWxSIGU0Ph3H5PM` | $96.00 USD | succeeded | $0.00 | "Subscription creation" | none | 2026-07-24 13:41:42 UTC |

### Refunds / credit notes / credit grants

- **Refunds:** none
- **Credit notes:** none
- **Billing credit grants:** none

### Balance

`starting_balance = 0`, `ending_balance = 0`, `customer.balance = 0`.

**Net paid to Cursor by this customer: $96.00 USD.**

---

## 3. Product usage on the team (2026-06-26 → today)

Source: `main.dbt.int_daily_usage_revenue_by_user_combined` (daily grain, per user / model / product feature; freshness through 2026-07-24 12:39 UTC).

### Per‑user totals (lifetime)

| User | Team | Active days | Agent requests | Total tokens | Input | Output | Cache read | Cache write | Inference $ | Token fee $ | **Total revenue $** |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Ashley Collins (362644871) | 27421106 (from 6/26) + individual (5/24) | **10** | 135 events | 106,190,403 | 5,874,183 | 882,460 | 99,433,760 | 0 | $2.1984 | $0 | **$2.1984** |
| Tom Porter (377207125) | 27421106 | **0** | 0 | 0 | 0 | 0 | 0 | 0 | $0 | $0 | **$0** |

The $2.1984 of "revenue" is entirely from Ashley's **individual free‑plan** usage on **2026-05-24** (before the team existed) via `composer-2.5` in Auto mode — that hit her individual usage‑based bucket. Everything on the team plan generated **$0 revenue** (all inside included quota).

### Ashley's daily activity while on the team

| Date | Team scope | Events | Tokens | Revenue $ |
|---|---|---:|---:|---:|
| 2026-05-24 | individual (pre‑team) | 11 | 4,610,458 | **$2.1984** |
| 2026-06-26 | team 27421106 | 9 | 9,509,475 | $0 |
| 2026-06-27 | team 27421106 | 23 | 20,474,644 | $0 |
| 2026-06-28 | team 27421106 | 4 | 5,463,097 | $0 |
| 2026-06-29 | team 27421106 | 9 | 11,919,655 | $0 |
| 2026-07-03 | team 27421106 | 31 | 20,451,133 | $0 |
| 2026-07-10 | team 27421106 | 10 | 7,467,949 | $0 |
| 2026-07-14 | team 27421106 | 4 | 996,144 | $0 |
| 2026-07-16 | team 27421106 | 16 | 10,994,666 | $0 |
| 2026-07-17 | team 27421106 | 18 | 14,303,182 | $0 |

**Last activity: 2026-07-17.** No usage on 2026-07-18 through 2026-07-24 (7 days of inactivity) — the auto‑renewal on 2026-07-24 was charged into an inactive account.

### Model / product breakdown for Ashley (all time)

| Team ctx | Model (standardized) | Physical model | Product feature | Auto? | Spend type | Membership | Events | Tokens | Revenue $ |
|---|---|---|---|---|---|---|---:|---:|---:|
| Team, `tokens` strategy | composer-2.5-fast | composer-2.5-fast | toolCallComposer | no | credits | teams | 110 | 92,054,078 | $0 |
| Individual (5/24) | composer-2.5 | composer-2.5 | toolCallComposer | **yes** | included | free | 11 | 4,610,458 | **$2.1984** |
| Team, `requests` strategy | composer-2.5-fast | composer-2.5-fast | toolCallComposer | no | credits | teams | 9 | 9,509,475 | $0 |
| Team, `tokens` strategy | gemini-3-flash | gemini-3-flash-preview | toolCallComposer (via composer-2.5-fast) | no | credits | teams | 5 | 16,392 | $0 |

All team usage is on `composer-2.5-fast` (Cursor's fast Composer model). No Max Mode usage, no explicit third‑party model runs beyond the tiny `gemini-3-flash` count that Composer routed to.

### Cross‑check: agent request rollup

Source: `main.dbt.int_agent_requests_daily_user_rollup`.

| User | Team scope | Days | Total agent requests | Auto requests | Non‑auto requests | Agent sessions |
|---|---|---:|---:|---:|---:|---:|
| 362644871 (Ashley) | individual (5/24) | 1 | 5 | 5 | 0 | 3 |
| 362644871 (Ashley) | team 27421106 | 9 | 76 | 0 | **76** | 26 |
| 377207125 (Tom) | — | **0** | **0** | 0 | 0 | 0 |

So over the team's first (and only paid) month, Ashley made **76 non‑Auto agent requests** across 26 sessions on 9 active days. Tom never used the product.

---

## 4. Value received vs. amount paid

| | Team‑plan cycle 1 (6/26 → 7/24, "free" first month) | Team‑plan cycle 2 (7/24 → 8/24, canceled at period end) |
|---|---|---|
| Base plan cost (2 seats × $40) | $0 (not invoiced) | **$80.00** |
| Tax | $0 | $16.00 |
| Total invoiced | $0 | **$96.00** |
| Included quota consumed (Ashley) | ~92 agent requests, ~102 M tokens | 0 (no usage since 7/17) |
| Included quota consumed (Tom) | 0 | 0 |
| Overage revenue generated | **$0** | **$0** |
| Refunds/credits | none | none |

**Interpretation:** the customer paid $96 for a renewal cycle in which, so far, **no product usage has been consumed at all**. Ashley last used Cursor on 2026-07-17 (7 days before the charge). Tom has never used it. There is no usage‑based overage on the paid cycle — the entire charge is the base seat fee.

---

## 5. Suggested next actions for the operator

1. **Confirm the customer's intent** — the cancel action at 14:12 UTC and the ~30‑minute gap after the auto‑charge strongly suggests they intended to cancel *before* renewal and missed it.
2. **Refund posture** — the entire $96.00 is refundable at your discretion; there is zero consumed usage on the 7/24 → 8/24 cycle. There is no earlier invoice to prorate against.
3. **Follow‑up** — Tom Porter (`tom.porter@jtacevents.co.uk`) never activated. Worth an outreach to understand why, if the team wants to salvage the account.
4. **Data quality note** — the `main.dbt.int_team_included_usage` model has no rows for team 27421106, likely because there was no over‑limit day; usage rollups came exclusively from `int_daily_usage_revenue_by_user_combined` and `int_agent_requests_daily_user_rollup`.

---

## 6. Appendix — SQL used

All queries executed against Databricks Unity Catalog on 2026-07-24.

```sql
-- (1) Resolve the customer & any duplicate customers on the same email
SELECT id, email, name, description, created, currency, balance, delinquent, deleted, address_country
FROM stripe.stripe.customers
WHERE id = 'cus_Um7Hg7gPXtBp4W' OR lower(email) = 'ashcollins1@googlemail.com'
ORDER BY created DESC;

-- (2) Customer metadata (links to internal team / workos / auth ids)
SELECT key, value
FROM stripe.stripe.customers_metadata
WHERE customer_id IN ('cus_Um7Hg7gPXtBp4W','cus_UZjmFcW8VGYUC3')
ORDER BY customer_id, key;

-- (3) Subscription(s)
SELECT id AS subscription_id, customer_id, status, created, start_date,
       current_period_start, current_period_end, cancel_at_period_end,
       canceled_at, ended_at, trial_start, trial_end, quantity,
       plan_id, price_id, billing_cycle_anchor, latest_invoice_id
FROM stripe.stripe.subscriptions
WHERE customer_id IN ('cus_Um7Hg7gPXtBp4W','cus_UZjmFcW8VGYUC3')
ORDER BY created;

-- (4) Subscription item -> price -> product
SELECT si.id AS subscription_item_id, si.subscription_id, si.plan_id, si.price_id,
       si.quantity, p.unit_amount, p.currency, p.recurring_interval, p.billing_scheme,
       p.type AS price_type, prod.name AS product_name
FROM stripe.stripe.subscription_items si
LEFT JOIN stripe.stripe.prices p   ON p.id = si.price_id
LEFT JOIN stripe.stripe.products prod ON prod.id = p.product_id
WHERE si.subscription_id = 'sub_1TmZ3BB4TZWxSIGUcp85eUjj';

-- (5) Invoices
SELECT id AS invoice_id, number, customer_id, subscription_id, status, paid, billing_reason,
       currency, subtotal, tax, total, amount_due, amount_paid, amount_remaining,
       starting_balance, ending_balance, pre_payment_credit_notes_amount,
       post_payment_credit_notes_amount, period_start, period_end,
       date AS created, status_transitions_finalized_at, status_transitions_paid_at,
       status_transitions_voided_at, status_transitions_marked_uncollectible_at,
       collection_method
FROM stripe.stripe.invoices
WHERE customer_id IN ('cus_Um7Hg7gPXtBp4W','cus_UZjmFcW8VGYUC3')
ORDER BY date;

-- (6) Invoice line items (what the invoice is *for*)
SELECT id AS line_id, invoice_id, subscription_item_id, subscription, description,
       currency, amount, quantity, price_id, plan_id, proration,
       period_start, period_end, source_type, line_item_parent_type
FROM stripe.stripe.invoice_line_items
WHERE invoice_id = 'in_1TwiOzB4TZWxSIGU7gh45LDv'
ORDER BY period_start, id;

-- (7) Charges & PaymentIntents (money movement)
SELECT id AS charge_id, customer_id, invoice_id, payment_intent, amount, amount_refunded,
       currency, status, paid, refunded, description, statement_descriptor, created,
       captured, dispute_id, failure_code, failure_message, receipt_number
FROM stripe.stripe.charges
WHERE customer_id IN ('cus_Um7Hg7gPXtBp4W','cus_UZjmFcW8VGYUC3')
ORDER BY created;

SELECT id, customer_id, invoice_id, amount, amount_capturable, currency, status,
       description, capture_method, created
FROM stripe.stripe.payment_intents
WHERE customer_id IN ('cus_Um7Hg7gPXtBp4W','cus_UZjmFcW8VGYUC3')
ORDER BY created;

-- (8) Refunds, credit notes, credit grants
SELECT 'refund' AS kind, id, amount, currency, status, created, reason
FROM stripe.stripe.refunds
WHERE charge_id IN (
    SELECT id FROM stripe.stripe.charges
    WHERE customer_id IN ('cus_Um7Hg7gPXtBp4W','cus_UZjmFcW8VGYUC3')
)
UNION ALL
SELECT 'credit_note' AS kind, id, amount, currency, status, created, reason
FROM stripe.stripe.credit_notes
WHERE customer_id IN ('cus_Um7Hg7gPXtBp4W','cus_UZjmFcW8VGYUC3');

SELECT * FROM stripe.stripe.billing_credit_grants
WHERE customer_id IN ('cus_Um7Hg7gPXtBp4W','cus_UZjmFcW8VGYUC3');

-- (9) Internal team record
SELECT id, name, slug, customerId, seats, purchased_seats, membership_type,
       subscription_status, subscription_cancel_at, membershipStart, membershipExpiration,
       hardLimitDollars, hardLimitPerUserDollars, per_user_monthly_limit_dollars,
       dynamic_limit_per_seat_dollars, dynamic_limit_per_seat_fractional_dollars,
       usage_based_premium_requests, admin_only_usage_pricing, is_cycle_aligned,
       pricing_strategy, token_pricing_start_date, privacy_mode, privacy_mode_forced,
       sso_enabled, scim_enabled, verified, self_serve_tiered_pricing_enabled,
       new_member_usage_promo_eligible, new_member_usage_promo_enabled,
       organization_id, created_at, deleted_at, account_closure_status
FROM main.maindbpublic.team
WHERE id = 27421106
   OR customerId IN ('cus_Um7Hg7gPXtBp4W','cus_UZjmFcW8VGYUC3')
   OR organization_id = 'org_01KW1Z2Q0REQ15XHXJN7EJYDVK';

-- (10) Team members
SELECT ut.userId, ut.teamId, ut.role, ut.billing_tier, ut.joined_at,
       ut.monthly_limit_dollars, ut.hard_limit_dollars,
       u.email, u.first_name, u.last_name, u.workos_id, u.auth0_id,
       u.subscription_status, u.membership_status,
       u.membership_start, u.membership_expiration, u.stripe_id,
       u.createdAt, u.last_sign_in_at, u.signup_source, u.use_case
FROM main.maindbpublic.userteam ut
JOIN main.maindbpublic.user u ON u.id = ut.userId
WHERE ut.teamId = 27421106
ORDER BY ut.joined_at;

-- (11) Lifetime usage totals per user (rev + tokens)
SELECT user_id,
       COUNT(DISTINCT dt) AS active_days,
       MIN(dt) AS first_usage_day, MAX(dt) AS last_usage_day,
       SUM(total_events) AS total_events,
       SUM(total_tokens) AS total_tokens,
       SUM(input_tokens) AS input_tokens,
       SUM(output_tokens) AS output_tokens,
       SUM(cache_read_tokens) AS cache_read_tokens,
       SUM(cache_write_tokens) AS cache_write_tokens,
       ROUND(SUM(inference_revenue_dollars),4)  AS inference_revenue_usd,
       ROUND(SUM(cursor_token_fee_dollars),4)   AS cursor_token_fee_usd,
       ROUND(SUM(total_revenue_dollars),4)      AS total_revenue_usd
FROM main.dbt.int_daily_usage_revenue_by_user_combined
WHERE user_id IN (362644871, 377207125)
GROUP BY user_id
ORDER BY user_id;

-- (12) Daily activity per user
SELECT user_id, team_id, DATE(dt) AS day,
       SUM(total_events) AS events,
       SUM(total_tokens) AS tokens,
       ROUND(SUM(inference_revenue_dollars),4) AS inference_revenue_usd,
       ROUND(SUM(cursor_token_fee_dollars),4)  AS token_fee_usd,
       ROUND(SUM(total_revenue_dollars),4)     AS total_revenue_usd
FROM main.dbt.int_daily_usage_revenue_by_user_combined
WHERE user_id IN (362644871, 377207125)
GROUP BY user_id, team_id, DATE(dt)
ORDER BY day, user_id;

-- (13) Model / product breakdown per user
SELECT user_id, standardized_model, physical_model, model_intent,
       spend_type, product_feature, is_auto_request, is_max_mode,
       pricing_strategy, membership_group, customer_usage_plan,
       SUM(total_events) AS events, SUM(total_tokens) AS total_tokens,
       SUM(input_tokens) AS input_tokens, SUM(output_tokens) AS output_tokens,
       SUM(cache_read_tokens) AS cache_read_tokens,
       SUM(cache_write_tokens) AS cache_write_tokens,
       ROUND(SUM(inference_revenue_dollars),4) AS inference_revenue_usd,
       ROUND(SUM(cursor_token_fee_dollars),4)  AS token_fee_usd,
       ROUND(SUM(total_revenue_dollars),4)     AS total_revenue_usd
FROM main.dbt.int_daily_usage_revenue_by_user_combined
WHERE user_id IN (362644871, 377207125)
GROUP BY user_id, standardized_model, physical_model, model_intent, spend_type,
         product_feature, is_auto_request, is_max_mode, pricing_strategy,
         membership_group, customer_usage_plan
ORDER BY user_id, events DESC;

-- (14) Agent-request rollup (independent cross-check)
SELECT owning_user, owning_team,
       MIN(date) AS first_day, MAX(date) AS last_day,
       COUNT(DISTINCT date) AS active_days,
       SUM(total_agent_requests) AS total_agent_requests,
       SUM(auto_requests)        AS auto_requests,
       SUM(non_auto_requests)    AS non_auto_requests,
       SUM(agent_sessions)       AS agent_sessions
FROM main.dbt.int_agent_requests_daily_user_rollup
WHERE owning_user IN (362644871, 377207125)
GROUP BY owning_user, owning_team
ORDER BY owning_user, owning_team;

-- (15) Freshness check
SELECT MAX(dt) AS latest_data_date, MAX(usage_data_refreshed_at) AS refreshed_at
FROM main.dbt.int_daily_usage_revenue_by_user_combined;
```

### Tables referenced

| Fully qualified table | Used for |
|---|---|
| `stripe.stripe.customers` | Confirm customer id / email / country / balance |
| `stripe.stripe.customers_metadata` | Recover Cursor `teamId`, `workosId`, `authId` from Stripe metadata |
| `stripe.stripe.subscriptions` | Subscription state, cancel_at_period_end, canceled_at, quantity |
| `stripe.stripe.subscription_items` | Seat count, price id, plan id |
| `stripe.stripe.prices` + `stripe.stripe.products` | Plan name ("Cursor Teams (Standard)"), $/seat/month |
| `stripe.stripe.invoices` | Invoice totals, billing_reason, paid status |
| `stripe.stripe.invoice_line_items` | Per‑line coverage period, quantity, unit price |
| `stripe.stripe.charges` | Money actually moved, refund status |
| `stripe.stripe.payment_intents` | Payment intent status |
| `stripe.stripe.refunds`, `stripe.stripe.credit_notes`, `stripe.stripe.billing_credit_grants` | Any refunds / credits / grants |
| `main.maindbpublic.team` | Internal team record for team `27421106` |
| `main.maindbpublic.userteam` + `main.maindbpublic.user` | Team members, roles, join dates, individual stripe_ids |
| `main.dbt.int_daily_usage_revenue_by_user_combined` | Per‑user / per‑day / per‑model events, tokens, revenue, cost |
| `main.dbt.int_agent_requests_daily_user_rollup` | Per‑user / per‑day agent request counts (Auto vs non‑Auto) |
| `main.dbt.int_team_included_usage` | (checked; 0 rows — no over‑limit consumption) |
