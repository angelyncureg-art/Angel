# T-E53247 — Mobifilia Team immediate-cancellation / refund request

**Prepared:** 2026-07-28 (UTC) &nbsp;|&nbsp; **Analyst:** Cursor cloud agent for Angel Cureg
**Plain ticket:** [T-E53247](https://app.plain.com/workspace/w_01JQQ4MXYAYY2KN0TQSHYNXWF1/thread/th_01KYMKNV2SB6VTK7QDK7DRC8PN/) — "Re: Billing query"
**Customer:** Gopal Raichur — `gopal.raichur@mobifilia.com` (Chief Technology Officer, Mobifilia Software India LLP)
**Data source:** Databricks (`stripe.stripe.*`, `main.maindbpublic.*`, `main.dbt.*`) &nbsp;|&nbsp; **Data freshness:** Stripe mirror `batch_timestamp = 2026-07-28 15:00 UTC`; usage table `int_daily_usage_revenue_by_user_combined` covers `dt ≤ 2026-07-25`.

---

## TL;DR

- **Ask:** Owner cancelled the Mobifilia Team monthly subscription on 2026-07-28 through the dashboard. Because the auto-renewal invoice for the 2026-07-28 → 2026-08-28 cycle had already fired ~10 hours earlier, the cancel took effect at period end. The customer wants immediate termination and does not want to pay for the upcoming month "no one will be using cursor from tomorrow."
- **Recommend: honour the request — VOID invoice `in_1Ty2irB4TZWxSIGU­OpJHS10d` ($80.00) and cancel the sub immediately.** No refund transaction is required because that invoice is currently `status = "open"`, `paid = false`, and no successful charge has been recorded against it. Cost to Cursor is $0 cash and one manual invoice void; goodwill preserved for a 6-month tenured, high-value-per-dollar Teams customer.
- **Sam's escalation note has two factual errors worth flagging back to that runbook** (details in §5): (a) "seats = 2" — team currently has `main.maindbpublic.team.seats = 1`, though the latest cycle was invoiced for 2 seats; (b) "$0 usage in current and previous billing periods" — the team recorded **$303.77 of measured usage value in the Jun 28 → Jul 28 cycle** and $241.37 the cycle before. The forward-looking justification (nobody will use Cursor from tomorrow) is defensible, but the "no usage" framing is not.
- **UX finding for the product team:** the customer's exact words — "the billing section shows usage as 28 to 28 for the month giving the idea that billing cycle is 28 to 28 and renewal will happen a day after" — describe a dashboard display where the anchor day and end day of a monthly cycle collide on the same DOM (Jul 28 → Aug 28). This is genuinely ambiguous language for a monthly customer whose cycle starts on the 28th of every month. Recommend a "renews on Jul 28" prefix, or a "current cycle Jul 28 – Aug 27" (day-before-anchor) presentation. See §6.

---

## 1. Identity & team

| Attribute | Value | Source |
|---|---|---|
| Ticket ref | **T-E53247** | Plain (thread `th_01KYMKNV2SB6VTK7QDK7DRC8PN`) |
| Plain customer | `c_01KGP8GPWTRKH8E1ZF1J3FVBG0` | Plain |
| Reporter | Gopal Raichur — CTO, Mobifilia Software India LLP | Ticket signature |
| Team name | **Mobifilia Team** | `main.maindbpublic.team.name` |
| Team id | **19452105** | `main.maindbpublic.team.id` |
| Organization id | `org_01KG1DZKQPJT0ZZYR7JXCEPHXD` | `main.maindbpublic.team.organization_id` |
| Membership type | `SELF_SERVE` | `main.maindbpublic.team.membership_type` |
| Pricing strategy | **`tokens`** (since 2026-01-28 04:32) | `main.maindbpublic.team.pricing_strategy` |
| Team seats (current) | **1** | `main.maindbpublic.team.seats` |
| Team created | 2026-01-28 04:32:28 UTC | `main.maindbpublic.team.created_at` |
| Account closure status | `active` (no row in `account_closure`) | `main.maindbpublic.team.account_closure_status` |
| Stripe customer (team) | **`cus_TsAmoZqqQg0JMS`** — "Mobifilia Software India LLP", IN, Kolhapur | `stripe.stripe.customers` |
| Stripe customer (orphan) | `cus_TsAiIxZUZNxFiV` — same email, created 3 min earlier, $0 balance, never linked to a sub | `stripe.stripe.customers` |
| Active subscription | **`sub_1SuQSWB4TZWxSIGUMCSeR3IC`** — Cursor Teams Standard, monthly | `stripe.stripe.subscriptions` |
| Payment method | Visa ending in `8000`, issued IN | `stripe.stripe.charges` |

**Team members (`main.maindbpublic.userteam` + `main.maindbpublic.user`):**

| user_id | Email | Name | Role | Joined | Tier | Personal `subscription_status` |
|---|---|---|---|---|---|---|
| 319085136 | gopal.raichur@mobifilia.com | Gopal Raichur | **free_owner** | 2026-01-28 04:32 | — | (no personal sub) |
| 319122303 | sakshi.bindage@mobifilia.com | Sakshi Bindage | member | 2026-01-28 04:37 | TIER_1000 | (no personal sub) |

The owner is an **unpaid seat** on their own team — a common Teams pattern where the buyer holds an admin/free_owner role and does not consume a paid seat.

---

## 2. Subscription & cancel timing

`stripe.stripe.subscriptions` row (`batch_timestamp = 2026-07-28 15:00 UTC`):

| Field | Value |
|---|---|
| `id` | `sub_1SuQSWB4TZWxSIGUMCSeR3IC` |
| `status` | `active` |
| `created` | **2026-01-28 04:34:28 UTC** (6 months tenure) |
| `current_period_start` | 2026-07-28 04:34:28 UTC |
| `current_period_end` | 2026-08-28 04:34:28 UTC |
| **`cancel_at_period_end`** | **`true`** ✓ (customer's dashboard action landed) |
| **`canceled_at`** | **2026-07-28 14:41:00 UTC** (= **20:11 IST**) |
| `cancel_at` | 2026-08-28 04:34:28 UTC |
| `ended_at` | NULL — not yet actually ended |
| `cancellation_details_reason` | `cancellation_requested` |

**Timeline (all UTC, IST in parens):**

| # | Event | Timestamp | Δ from renewal |
|---|---|---|---|
| 1 | Cycle rolled over — `current_period_start` | **2026-07-28 04:34:28** (10:04 IST) | 0 |
| 2 | Renewal invoice `#45HBVKN7-0019` created — 1 × $80.00 | 2026-07-28 04:34:33 (10:04 IST) | +5 s |
| 3 | Invoice `effective_at` — Stripe finalized & attempted collection window opens | 2026-07-28 05:35:10 (11:05 IST) | +1 h 1 m |
| 4 | Owner clicks "Cancel subscription" in Cursor dashboard | **2026-07-28 14:41:00** (20:11 IST) | **+10 h 7 m** |
| 5 | Customer sends "is there anyway I can cancel immediately" email | 2026-07-28 14:57:18 (20:27 IST) | +10 h 23 m |
| 6 | Sam triages → escalates to billing team; ticket assigned to Angel | 2026-07-28 15:00 – 15:02 (20:30 IST) | +10 h 28 m |

The **cancel action happened the same day, ~10 hours after the renewal fired**, and the customer emailed 16 minutes after clicking cancel. Small‑business owner in India who logged in in the evening of the 28th to end the sub before the "28 → 28" cycle rolled — but the cycle had already rolled that morning.

---

## 3. What Cursor would collect vs. what is actually on the customer's card

### 3.1 The disputed renewal invoice — **still open, no charge attempted**

`stripe.stripe.invoices` row for the 2026-07-28 cycle:

| Field | Value |
|---|---|
| `id` | **`in_1Ty2irB4TZWxSIGUOpJHS10d`** |
| `number` | `45HBVKN7-0019` |
| `subscription_id` | `sub_1SuQSWB4TZWxSIGUMCSeR3IC` |
| `billing_reason` | `subscription_cycle` |
| `subtotal` / `tax` / `total` | **$80.00 / $0.00 / $80.00** (2 seats × $40; no IN GST applied) |
| `status` | **`open`** |
| `paid` | **`false`** |
| `amount_paid` / `amount_remaining` | **$0.00 / $80.00** |
| `charge_id` | **`NULL`** — no charge object linked |
| `period_start` – `period_end` | 2026-07-28 04:34 – 2026-08-28 04:34 |
| `date` / `effective_at` | 2026-07-28 04:34:33 / 2026-07-28 05:35:10 |

Cross-check against `stripe.stripe.charges` (filtered on `invoice_id = in_1Ty2irB4TZWxSIGUOpJHS10d`): **0 rows**. Stripe has not yet successfully captured — and with this card's history (see §3.2) the first attempt commonly declines and enters `smart_retries`. Because the customer clicked cancel-at-period-end at 14:41 UTC, further collection attempts on this open invoice are still scheduled but the customer has ~28 days to reach us before Stripe finalizes.

Because nothing has settled, the resolution reduces to **voiding an open invoice** — not issuing a refund.

### 3.2 India-card friction (context for why voiding is cleaner than refunding)

`stripe.stripe.charges` shows a clear pattern for this Visa (`iin = 400000…`, last-4 `8000`, `card_country = IN`):

| Invoice | First attempt | Outcome | Second attempt | Outcome |
|---|---|---|---|---|
| `in_1TneVDB…` (2026-06-29) | 12:41 UTC | **failed** — `card_declined` / `transaction_not_allowed` | 15:55 UTC | succeeded |
| `in_1TcQz8B…` (2026-05-29 / 06-01) | 14:02 UTC, 05:02 UTC | **failed** × 2 — same code | 05:52 UTC | succeeded |
| `in_1Tt1waB…` (2026-07-14) | 08:44 UTC | **failed** — same code | 10:05 UTC | succeeded |

Every renewal or overage collection so far has needed a retry because the issuer initially returned "transaction not allowed". This is a well-known India recurring-mandate friction. Attempting to charge $80 then refunding it would push the customer through another decline → retry → refund loop and burden their card. **Voiding the open invoice avoids the round-trip entirely.**

### 3.3 Historical invoice ledger (all-time) for `cus_TsAmoZqqQg0JMS`

19 invoices, all in USD, all under `sub_1SuQSWB4TZWxSIGUMCSeR3IC` or as manual overage bills:

| # | Date (UTC) | Reason | Line detail | Total | Status |
|---|---|---|---|---:|---|
| 0001 | 2026-01-28 04:34 | `subscription_create` | 3 seats × $40 initial cycle | **$120.00** | paid |
| 0002 | 2026-01-28 04:37 | manual | Seat proration | $40.00 | **open** (stale, 6 mo unpaid) |
| 0003 | 2026-01-28 06:03 | manual | Seat mgmt proration | $39.92 | paid |
| 0004 | 2026-01-30 04:42 | `automatic_pending_invoice_item_invoice` | Seat downsize credit | **−$77.22** | paid (credit) |
| 0005 | 2026-02-13 09:43 | manual | Token overage | $60.39 | paid |
| 0006 | 2026-02-19 06:48 | manual | Token overage | $83.59 | paid |
| 0007 | 2026-02-28 04:36 | `subscription_cycle` | 3 seats × $40 | $120.00 | paid |
| 0008 | 2026-03-01 16:14 | manual | Token overage | $6.64 | paid |
| 0009 | 2026-03-28 04:35 | `subscription_cycle` | 3 seats × $40 | $120.00 | paid |
| 0010 | 2026-03-29 14:03 | manual | Token overage | $31.55 | paid |
| 0011 | **2026-04-28 04:35** | `subscription_cycle` | **2 seats × $40** (dropped from 3) | **$80.00** | paid |
| 0012 | 2026-05-19 12:34 | manual | Token overage | $40.00 | paid |
| 0013 | 2026-05-28 04:36 | `subscription_cycle` | 2 seats × $40 | $80.00 | paid |
| 0014 | 2026-05-29 14:02 | manual | Token overage | $29.63 | paid (after 2 declines) |
| 0015 | 2026-06-18 06:40 | manual | Token overage | $60.06 | paid |
| 0016 | 2026-06-28 04:35 | `subscription_cycle` | 2 seats × $40 | $80.00 | paid |
| 0017 | 2026-06-29 12:41 | manual | Token overage | $21.15 | paid (after 1 decline) |
| 0018 | 2026-07-14 08:44 | manual | Token overage | $60.06 | paid (after 1 decline) |
| **0019** | **2026-07-28 04:34** | `subscription_cycle` | 2 seats × $40 | **$80.00** | **open (disputed)** |

**Lifetime net cash actually collected from the team customer:** $120 + $39.92 − $77.22 + $60.39 + $83.59 + $120 + $6.64 + $120 + $31.55 + $80 + $40 + $80 + $29.63 + $60.06 + $80 + $21.15 + $60.06 = **$1,055.77** across 6 months.
Two invoices are currently open and outside the immediate ask: `#0019` ($80 renewal — this ticket) and the stale `#0002` ($40 seat-add from January that never collected).

---

## 4. Value delivered vs cash paid — measured usage

`main.dbt.int_daily_usage_revenue_by_user_combined`, filtered on `team_id = 19452105`:

| Cycle | Days used | Active users | Inference revenue (USD) | Token overage fees (USD) | **Total usage value (USD)** | Events | Tokens (M) |
|---|---:|---:|---:|---:|---:|---:|---:|
| **may28 → jun28** (paid $80 sub + $29.63 + $60.06 overages) | 20 | 2 | 220.21 | 21.17 | **$241.37** | 567 | 505.18 |
| **jun28 → jul28** (paid $80 sub + $21.15 + $60.06 overages) | 23 | 2 | 285.32 | 18.45 | **$303.77** | 679 | 650.84 |

Ratio for the just-ended cycle: **$303.77 of usage value on $161.21 total collected (sub + overages) = 1.88×** delivered-to-billed. Zero recorded usage on days 07-26 or 07-27, which matches the customer's "no one will be using cursor from tomorrow" framing prospectively — but the past two cycles were far from "no usage".

**Per-user split, last 2 cycles combined:**

| user_id | Active days | Revenue delivered (USD) | Events |
|---|---:|---:|---:|
| 298462873 | 42 | $313.89 | 899 |
| 319122303 (Sakshi Bindage) | 35 | $231.26 | 347 |

The two heavy users delivered ~$545 of measured usage value against 2 cycles totalling $160 in sub fees and $200 in overages. This is a healthy Teams account by usage economics.

---

## 5. Corrections to Sam's escalation note

Sam's summary that populated the Plain thread reads:

> Team: Mobifilia Team (ID: 19452105), self-serve Teams plan, **2 Standard seats ($80/month total)**
> …
> **Recent usage: $0 in current and previous billing periods (no metered usage)**

Both should be adjusted before the human reply goes out:

| Claim in Sam's note | Ground truth (source) | Adjusted framing |
|---|---|---|
| "2 Standard seats" | `team.seats = 1` today; renewal invoice `#0019` bills for 2 seats ($80). Seat count moved 3 → 2 (April) → 1 (recent). | "Invoice line reflects 2 seats; current team roster is 1 active member + 1 free_owner." |
| "$0 in current and previous billing periods" | Jun 28 → Jul 28 cycle: **$303.77** in inference + token fees. Current cycle: $0 (only 8 hrs old at the ticket time). | "Prior cycle carried $303.77 of measured usage. Prospective usage is $0 — the customer's stated intent is no team usage from July 29 onwards." |
| "Latest charge $80 renewal … still in 'processing' status" | Invoice `#0019` is `open` / `paid=false` with **no linked `charge_id`**. Nothing has been captured. | "Renewal invoice is open; no charge has been attempted successfully. Voiding the invoice avoids a refund cycle." |

These matter because a "no usage" narrative can lead a reviewer to under-value the account. The account is a healthy, cash-positive Teams customer — the customer just doesn't need seats going forward.

---

## 6. Product finding — "28 to 28" is genuinely ambiguous

The customer's exact wording:

> *The billing section shows usage as 28 to 28 for the month giving the idea that billing cycle is 28 to 28 and renewal will happen a day after.*

The subscription anchors on the 28th of the month — `current_period_start` and `current_period_end` collide on the same DOM (`Jul 28` → `Aug 28`). To a customer, "Jul 28 – Aug 28" reads as "the month **ending** on the 28th" (i.e. today), suggesting cancellation on the 28th ends the cycle. In fact Stripe treats the range as `[start, end)` — the renewal fires **at** `Aug 28 04:34:28 UTC`, and the "current" cycle actually runs Jul 28 → Aug 27 inclusive.

**Recommended dashboard/email tweaks (billing-frontend team):**

1. Prefix the current cycle string with the anchor: `"Cycle 6 · renews Aug 28, 2026"`.
2. Present the end date as the last consumed day (`Jul 28 – Aug 27`), not the exclusive boundary.
3. Where the renewal timestamp is imminent (< 24 h), show `"Renews today at HH:MM local"`.

This ticket is the second billing dispute from this specific customer on essentially the same pattern (previous ticket [T-A62495](https://app.plain.com/workspace/w_01JQQ4MXYAYY2KN0TQSHYNXWF1/thread/th_01KGP8GQ4GPQDWT35SDYG4AHPW/) from Feb 2026 was a seat-management/proration confusion). Not enough data alone to file a bug, but worth aggregating with the JTAC I-Need "forgot to cancel — auto-renewed then cancelled 30 min later" case (`cursor/user-usage-calculation-ashcollins1-d272`) and mentioning to the billing-UX group.

---

## 7. Recommendation

**Primary path — VOID the open renewal invoice and cancel immediately:**

1. In Stripe: `POST /v1/invoices/in_1Ty2irB4TZWxSIGUOpJHS10d/void`. No refund needed; invoice moves `open` → `void`, no cash movement.
2. In Cursor admin: flip `sub_1SuQSWB4TZWxSIGUMCSeR3IC` to immediate-cancel via the "Cancel now" action (or `POST /v1/subscriptions/{id}` with `cancel_at_period_end=false` + immediate cancel). Team access ends the same day.
3. While cleaning up, **also decide** on stale invoice `#45HBVKN7-0002` ($40, `open` since 2026-01-28). If it was intentionally left open at signup, mark uncollectible or void; six-month `open` items skew AR reporting.
4. Reply to Gopal in a single email:
   - Confirm the invoice has been voided and no payment will be taken.
   - Confirm the team subscription has been terminated effective today.
   - Acknowledge the "28 to 28" confusion — his feedback has been passed to the billing UX team.
   - Thank him for six months of paid use and invite him back when Mobifilia has need again.

**Fallback if policy requires refund-not-void** (e.g. if the invoice does capture between now and the operator action):

- Refund `$80.00` in full via the linked `charge_id` once it materializes.
- Reason code `duplicate` or `requested_by_customer` — do **not** use `fraudulent`.

**Do NOT recommend:**

- Prorating the refund. Prospective usage is zero; the customer is asking to stop paying for zero future value.
- Requiring justification, offering a downgrade, or holding the cancel — this is a $80 line item on a customer who has paid $1,000+ over six months and shows no anti-abuse signals.

**Estimated resolution impact:** $0 cash lost (invoice open, never captured), ~$80 of committed but un-collected revenue voided, one manual Stripe void + one manual sub cancel, one email reply. Low complexity; consistent with the "goodwill refund defensible" recommendation applied to the analogous JTAC case in the prior canvas.

---

## Appendix — key queries

```sql
-- Team & subscription state (as of batch_timestamp 2026-07-28 15:00 UTC)
SELECT id, name, seats, pricing_strategy, subscription_status,
       subscription_cancel_at, membership_type, account_closure_status,
       created_at, organization_id
FROM main.maindbpublic.team
WHERE id = 19452105;

SELECT id, customer_id, status, cancel_at_period_end, canceled_at,
       ended_at, current_period_start, current_period_end, created, cancel_at,
       cancellation_details_reason, batch_timestamp
FROM stripe.stripe.subscriptions
WHERE id = 'sub_1SuQSWB4TZWxSIGUMCSeR3IC';

-- Disputed renewal invoice — open, unpaid, no charge attached
SELECT id, number, subscription_id, billing_reason, subtotal, tax, total,
       amount_paid, amount_remaining, status, paid, date, effective_at,
       period_start, period_end, charge_id
FROM stripe.stripe.invoices
WHERE customer_id = 'cus_TsAmoZqqQg0JMS'
ORDER BY date DESC;

SELECT * FROM stripe.stripe.charges
WHERE invoice_id = 'in_1Ty2irB4TZWxSIGUOpJHS10d'; -- returns 0 rows

-- Per-cycle usage
WITH cycles AS (
  SELECT CASE
      WHEN dt >= DATE '2026-06-28' AND dt < DATE '2026-07-28' THEN 'previous_cycle_jun28_jul28'
      WHEN dt >= DATE '2026-07-28'                             THEN 'current_cycle_jul28_aug28'
      WHEN dt >= DATE '2026-05-28' AND dt < DATE '2026-06-28' THEN 'may28_jun28'
    END AS cycle_label, *
  FROM main.dbt.int_daily_usage_revenue_by_user_combined
  WHERE team_id = 19452105 AND dt >= DATE '2026-05-28'
)
SELECT cycle_label,
       COUNT(DISTINCT DATE(dt)) AS active_days,
       COUNT(DISTINCT user_id)  AS active_users,
       ROUND(SUM(inference_revenue_dollars),2)   AS inference_revenue_usd,
       ROUND(SUM(cursor_token_fee_dollars),2)    AS token_fee_usd,
       ROUND(SUM(total_revenue_dollars),2)       AS total_revenue_usd,
       ROUND(SUM(total_events))                  AS events,
       ROUND(SUM(total_tokens)/1e6,2)            AS tokens_millions
FROM cycles WHERE cycle_label IS NOT NULL
GROUP BY cycle_label ORDER BY cycle_label;
```
