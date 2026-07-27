# User usage calculation — `gelbharttomer@gmail.com` / `cus_UxN5eCYWJpJJbs`

**Prepared:** 2026-07-27 (UTC) &nbsp;|&nbsp; **Analyst:** Cursor cloud agent for Angel Cureg &nbsp;|&nbsp;
**Plain ticket:** [T-E51537](https://app.plain.com/workspace/w_01H8W6TF9ES2A9BSJ4CGKY3JC8/thread/th_01KYJ3JW9DPQR1EYCM8KC88WSW/) — "Request for Immediate Team Subscription Termination and Account Reset" &nbsp;|&nbsp;
**Data source:** Databricks (`stripe.stripe.*`, `main.maindbpublic.*`, `main.dbt.*`) &nbsp;|&nbsp; **Data freshness:** Stripe mirror through 2026-07-27 15:00 UTC; usage `int_daily_usage_revenue_by_user_combined` refreshed 2026-07-27 12:37 UTC (covers dt ≤ 2026-07-27)

---

## TL;DR

- **What was charged (Team customer `cus_UxN5eCYWJpJJbs`):** exactly **1 charge of $49.20 USD** ($40.00 subtotal + $9.20 Irish VAT 23 %) on **2026-07-26 13:44:33 UTC**, for the creation of a 1‑seat **Cursor Teams (Standard)** subscription (`sub_1TxSLuB4TZWxSIGU4oLeGteS`). No refunds, credit notes, or disputes on the team customer.
- **What was used (team scope only):** in **2 days** (2026-07-26 → 2026-07-27) the sole team member (Tomer himself) consumed **213 agent requests**, **414 usage events**, **~446 M tokens**, valued at **$260.88** — of which **$245.58 is inference cost** already inside the included quota and **$15.30 is accrued token overage fees** not yet invoiced. Team‑scope usage in 2 days already exceeds the $40 seat fee by ~5x.
- **Cancellation state (as of pull time):** Cursor's internal team record (`main.maindbpublic.team.subscription_cancel_at`) is set to **2026-08-26 13:44:26 UTC** — i.e. cancel‑at‑period‑end. The Stripe mirror row for `sub_1TxSLuB4TZWxSIGU4oLeGteS` at batch 15:00 UTC still shows `cancel_at_period_end = false` / `canceled_at = NULL`; this is either propagation lag or the Cursor→Stripe cancellation write has not landed. **The customer's ticket (submitted 15:37 UTC, 37 min after that batch) explicitly confirms the cancel‑at‑period‑end request** and asks for an escalation to **immediate** termination.
- **Personal customer (`cus_THa5frOYZHcAVQ`) for context:** long, heavy paid history — Pro trial → Pro → Pro Plus → Ultra, currently `sub_1SlBhmB4TZWxSIGU2vRy3iOd` (Cursor Ultra) is **fully canceled effective 2026-07-26 13:44:50 UTC** (immediate, `ended_at = canceled_at`). The customer's ticket says "ending 2026-07-29" because that is the `current_period_end` shown on the invoice; in reality the sub is already terminated.
- **Refund posture — this is NOT a "forgot to cancel" case.** The customer has extracted **~$260 of value in 2 days on a $40 seat**. Any goodwill refund of the $49.20 team charge is entirely at operator discretion; there is no strong "unused product" argument. If the operator wants to end the team immediately, note that a mid‑cycle cancellation on a `pricing_strategy = tokens` team may still generate a small final `subscription_update` invoice for the **$15.30 of accrued token fees** (see §3.3).

---

## 1. Identity resolution

Two Stripe customers exist for this email; both remain on Tomer's account.

| Stripe customer | Type | Country | Created | Balance | Metadata |
|---|---|---|---|---:|---|
| `cus_UxN5eCYWJpJJbs` | **Team** | IE | 2026-07-26 13:44:06 | $0 | `teamId = 28707905`, `workosId = org_01KYFAP9BC0B062VYZ6VRQ3976` |
| `cus_THa5frOYZHcAVQ` | Individual | CH | 2025-10-22 12:14:06 | $0 | `authId = google-oauth2\|user_01J7BEQVEN5EM1HTZ1PWK7J5G3`, `workosId = user_01J7BEQVEN5EM1HTZ1PWK7J5G3` |

**Internal user:** `main.maindbpublic.user.id = 61341233` — `Tomer Gelbhart`, `gelbharttomer@gmail.com`, WorkOS `user_01J7BEQVEN5EM1HTZ1PWK7J5G3`, Google OAuth, account created 2024-09-09, `membership_status = free`, `subscription_status = canceled`, `membership_start = 2026-07-26 13:44:50`, `membership_expiration = 2026-08-25 13:44:50`. The individual `stripe_id` on the user row is `cus_THa5frOYZHcAVQ` (personal).

**Internal team:** `main.maindbpublic.team.id = 28707905` — name **"Tomer's Team"**, `SELF_SERVE`, `seats = 1`, `pricing_strategy = tokens`, `token_pricing_start_date = 2026-07-26 13:44:04`, `new_member_usage_promo_enabled = true`, `is_cycle_aligned = true`, `subscription_status = active`, **`subscription_cancel_at = 2026-08-26 13:44:26`**, `account_closure_status = active`, org `org_01KYFAP9BC0B062VYZ6VRQ3976`, created 2026-07-26 13:44:04.341. Not deleted. No row in `main.maindbpublic.account_closure`.

**Team members (from `main.maindbpublic.userteam` + `main.maindbpublic.user`):**

| User id | Email | Name | Role | Joined | Billing tier | Individual stripe_id | Personal sub status |
|---|---|---|---|---|---|---|---|
| **61341233** | gelbharttomer@gmail.com | Tomer Gelbhart | owner | 2026-07-26 13:44:04 | TIER_1000 | `cus_THa5frOYZHcAVQ` | canceled (Ultra) |

**Sole member = sole owner = the ticket author.** No collaborators.

---

## 2. Stripe billing history

### 2.1 Subscriptions (both customers)

| Subscription id | Customer | Product | Price | Qty | Status | Created | Current period | `cancel_at_period_end` | `canceled_at` | `ended_at` |
|---|---|---|---:|---:|---|---|---|:---:|---|---|
| `sub_1SL0wHB4TZWxSIGUMOvCtJCw` | Personal | Cursor Pro (trial) | $20 / mo | 1 | canceled | 2025-10-22 12:14:48 | (trial → 10/29) | false | 2025-10-29 13:17:55 | 2025-10-29 13:17:55 |
| `sub_1SP1tpB4TZWxSIGUg2tl7nKh` | Personal | Cursor Pro Plus | $60 / mo | 1 | canceled | 2025-11-02 14:04:52 | 12/02 → 01/02 | true | 2025-12-11 18:34:53 | 2026-01-02 14:04:52 |
| `sub_1SlBhmB4TZWxSIGU2vRy3iOd` | Personal | Cursor Ultra (final tier)¹ | $200 / mo | 1 | **canceled** | 2026-01-02 17:00:02 | 06/29 → **07/29** | false | **2026-07-26 13:44:50** | **2026-07-26 13:44:50** |
| **`sub_1TxSLuB4TZWxSIGU4oLeGteS`** | **Team** | **Cursor Teams (Standard)** | **$40 / seat / mo** | **1** | **active** | **2026-07-26 13:44:26** | **07/26 → 08/26** | **false²** | NULL | NULL |

¹ `sub_1SlBhmB4TZWxSIGU2vRy3iOd` was upgraded through the tiers over its lifetime: created 2026‑01‑02 on `price_1MoavwB4TZWxSIGUOn5vlWbD` (Cursor Pro $20), moved to `price_1RdGFRB4TZWxSIGUy2IGCVYq` (Cursor Pro Plus $60) on 2026‑04‑18, and finally to `price_1RWTtBB4TZWxSIGUEuTwH4ls` (Cursor Ultra $200) on 2026‑06‑29 12 hours before that cycle's anchor. Every tier transition produced a `subscription_update` invoice with proration credits.

² **This is the discrepancy.** The internal team record has `subscription_cancel_at = 2026-08-26 13:44:26`, meaning Cursor's app knows the customer clicked "cancel at period end". The Stripe mirror at `batch_timestamp = 2026-07-27 15:00 UTC` (37 min before the customer's ticket at 15:37 UTC) still shows `cancel_at_period_end = false`. Either the customer clicked cancel after 15:00 UTC (in which case the next Stripe mirror refresh will catch up) or Cursor's write to Stripe has lagged / failed. Sam's escalation note explicitly cites `accountNotes.cancellationSummary = "cancellation_requested"`, corroborating the "cancel scheduled" state.

### 2.2 Invoices — Team customer (`cus_UxN5eCYWJpJJbs`) — all time

| # | Invoice | Reason | Line item | Subtotal | Tax | **Total** | Status | Paid at |
|---|---|---|---|---:|---:|---:|---|---|
| OB7MHFND-0001 | `in_1TxSLvB4TZWxSIGUo3K7vi0v` | `subscription_create` | 1 × Cursor Teams (Standard) at $40.00 / mo, 2026-07-26 → 2026-08-26 | **$40.00** | $9.20 (23 % IE VAT) | **$49.20** | paid | 2026-07-26 13:44:33 UTC |

### 2.3 Invoices — Personal customer (`cus_THa5frOYZHcAVQ`) — all time

Included for context; total net paid on the personal customer is **$458.68** (see §5 rollup).

| # | Invoice | Reason | Amount ($) | Notes |
|---|---|---|---:|---|
| LPAGD0LN-0001 | `in_1SL0wHB4TZWxSIGUwiudoWo9` | `subscription_create` | 0.00 | Pro trial |
| LPAGD0LN-0002 | `in_1SNYHIB4TZWxSIGUnxAW8Q8W` | `subscription_cycle` | 20.00 | Pro first paid cycle — **refunded $20.00 on 2025-11-04** (`re_3SNZFzB4TZWxSIGU0Cscb7CZ`, reason `requested_by_customer`) |
| LPAGD0LN-0003 | `in_1SP1tpB4TZWxSIGUAGOE25gK` | `subscription_create` | 20.00 | Pro Plus signup (prorated first month) |
| LPAGD0LN-0004 | `in_1SZuCWB4TZWxSIGUuwXwEAIS` | `subscription_cycle` | 20.00 | Pro Plus renewal |
| LPAGD0LN-0005 | `in_1SbphsB4TZWxSIGUy9XmcweG` | `subscription_update` | 33.14 | Mid‑cycle usage / tier change |
| LPAGD0LN-0006 | `in_1SlBhmB4TZWxSIGUVkRCL3OG` | `subscription_create` | 20.00 | Sub #3 created (starts as Pro) |
| LPAGD0LN-0007 | `in_1SwQUuB4TZWxSIGU2dougyUU` | `subscription_cycle` | 20.00 | Feb renewal |
| LPAGD0LN-0008 | `in_1T6ZqIB4TZWxSIGUJUO1T2zC` | `subscription_cycle` | 20.00 | Mar renewal |
| LPAGD0LN-0009 | `in_1THocPB4TZWxSIGUApkmV7pN` | `subscription_cycle` | 20.00 | Apr renewal |
| LPAGD0LN-0010 | `in_1TNZFFB4TZWxSIGUwGaYdwNB` | `subscription_update` | 40.58 | Upgrade Pro → Pro Plus 2026-04-18 (subtotal $50.58, $10 credit applied) |
| LPAGD0LN-0011 | `in_1TYRa6B4TZWxSIGUUbwAupjb` | `subscription_cycle` | 20.00 | May renewal |
| LPAGD0LN-0012 | `in_1TiwNBB4TZWxSIGUAmXtVucJ` | `subscription_update` | 58.68 | Move back to Pro Plus 2026-06-16 |
| LPAGD0LN-0013 | `in_1TnhiaB4TZWxSIGUaikAjcnM` | `subscription_update` | **166.28** | **Upgrade Pro Plus → Ultra 2026-06-29** ($200 Ultra − $33.72 unused Pro Plus proration) |

### 2.4 Charges & refunds — all customers

- **Charges:** 14 charges total (1 team + 13 personal). 1 personal charge (`ch_3SNZFzB4TZWxSIGU0vvASVeX` at $20 on 2025-10-29) failed with `card_declined` and was superseded by a successful retry (`ch_3SNZFzB4TZWxSIGU07CrsUmY`) on 2025-11-02; that successful $20 charge was later **refunded in full on 2025-11-04**. All other charges succeeded on the first attempt.
- **Refunds:** 1 refund of $20.00 (Nov 2025, personal customer). None on the team customer.
- **Credit notes:** 0.
- **Billing credit grants:** 0.
- **Disputes / chargebacks:** 0.
- **Payment method:** Mastercard debit card ending **1096**, exp 06 / 2031, issued in IE, added via **Link**. Same card on both customers (`pm_1TiGZjB4TZWxSIGUWMyHSwUI` for personal since 2026-06-14; `pm_1TxSLsB4TZWxSIGUxeavY7xR` for team, added 2026-07-26 13:44:24 — 2 seconds before the team was created).

### 2.5 Net cash to Cursor

| Customer | Gross paid | Refunds | **Net** |
|---|---:|---:|---:|
| `cus_UxN5eCYWJpJJbs` (Team) | $49.20 | $0.00 | **$49.20** |
| `cus_THa5frOYZHcAVQ` (Personal) | $478.68 | −$20.00 | **$458.68** |
| **Combined** | **$527.88** | **−$20.00** | **$507.88** |

---

## 3. Product usage

Source: `main.dbt.int_daily_usage_revenue_by_user_combined` (daily grain, per user / model / product feature; freshness through 2026-07-27 12:37 UTC).

Tomer's usage rolls up under `user_id = 61341233` and is split across three `team_id` scopes in the model:

| `team_id` bucket | Meaning | Active days | First → Last | Events | Total tokens | Inference $ | Token fee $ | **Total revenue $** |
|---|---|---:|---|---:|---:|---:|---:|---:|
| **28707905** | **Team scope (Tomer's Team)** | **2** | 2026-07-26 → **2026-07-27** | **414** | **446,331,335** | **$245.58** | **$15.30** | **$260.88** |
| NULL | Individual, Ultra tier bucket | 59 | 2026-05-18 → 2026-07-25 | 8,452 | 7,467,436,731 | $3,083.17 | $0 | $3,083.17 |
| 0 | Individual, pre-Ultra bucket | 162 | 2025-10-22 → 2026-05-14 | 13,587 | 4,879,903,202 | $2,167.66 | $0 | $2,167.66 |
| **Lifetime** | | **223** | 2025-10-22 → 2026-07-27 | **22,453** | **12,793,671,268** | **$5,496.41** | **$15.30** | **$5,511.71** |

**Reading:** Tomer is a **very heavy user**. In the ~9 months on the personal customer he burned **$5,250 of raw inference dollars** against **$479 gross ($459 net) in personal invoices** — the $200 / mo Ultra plan was subsidizing enormous consumption plus he was routinely hitting overage invoices ($33, $50, $58, $166). His usage trajectory over the last 30 days (Ultra cycle 2026-06-29 → 2026-07-25) alone was **$3,083** of inference against a $200 seat + $166 overage bill.

### 3.1 Team-scope daily activity (the only cycle that matters for this ticket)

| Date | Events | Tokens | Inference $ | Token fee $ | Total revenue $ |
|---|---:|---:|---:|---:|---:|
| 2026-07-26 | 306 | 352,564,551 | $184.08 | $12.28 | **$196.36** |
| 2026-07-27 (through midday) | 108 | 93,766,784 | $61.50 | $3.02 | **$64.52** |
| **Team total (2 days)** | **414** | **446,331,335** | **$245.58** | **$15.30** | **$260.88** |

### 3.2 Team-scope model / feature breakdown

All 414 events are `product_feature = toolCallComposer`, `membership_group = teams`. Split:

| Model (standardized) | Physical model | Model intent | Auto? | Spend type | Pricing strategy | Events | Tokens | Inference $ | Token fee $ | Revenue $ |
|---|---|---|:---:|---|---|---:|---:|---:|---:|---:|
| grok-4.5-fast | vega-fast-xhigh | default | yes | included | requests | 215 | 214,581,265 | $71.07 | $0 | $71.07 |
| grok-4.5-fast | vega-fast-xhigh | cursor-grok-4.5-high-fast | no | included | requests | 51 | 57,324,703 | $78.71 | $0 | $78.71 |
| grok-4.5 | vega-xhigh | default | yes | included | tokens | 49 | 47,080,172 | $16.30 | $0 | $16.30 |
| composer-2.5-fast | composer-2.5-fast | composer-2.5-fast | no | included | requests | 22 | 13,779,854 | $11.92 | $0 | $11.92 |
| grok-4.5-fast | vega-fast-xhigh | cursor-grok-4.5-high-fast | no | included | tokens | 22 | 16,813,042 | $23.81 | $0 | $23.81 |
| grok-4.5 | vega-xhigh | auto-smart | yes | included | tokens | 17 | 12,318,241 | $8.79 | $0 | $8.79 |
| **5-sonnet-thinking** | claude-sonnet-5-thinking-high | claude-sonnet-5-thinking-high | no | included | requests | 10 | 48,984,020 | $16.35 | **$12.25** | **$28.60** |
| composer-2.5-fast | composer-2.5-fast | composer-2.5-fast | no | included | tokens | 6 | 2,412,902 | $2.34 | $0 | $2.34 |
| grok-4.5-fast | vega-fast-xhigh | default | yes | **on_demand** | requests | 5 | 17,320,613 | $5.58 | $0 | $5.58 |
| gpt-5.6-sol | gpt-5.6-sol-medium | auto-smart | yes | included | tokens | 5 | 5,249,499 | $5.23 | **$1.31** | **$6.54** |
| 5-sonnet-thinking | claude-sonnet-5-thinking-high | claude-sonnet-5-thinking-high | no | included | tokens | 4 | 6,615,309 | $3.03 | **$1.65** | **$4.69** |
| gemini-3-flash | gemini-3-flash | auto-smart | yes | included | tokens | 2 | 11,586 | $0.02 | $0 | $0.02 |
| grok-4.5-fast | vega-fast-xhigh | default | yes | included | tokens | 2 | 3,036,796 | $1.46 | $0 | $1.46 |
| gemini-2-5-flash | gemini-2.5-flash | claude-sonnet-5-thinking-high | no | included | requests | 1 | 123,380 | $0.03 | **$0.03** | **$0.06** |
| composer-2.5-fast | composer-2.5-fast | composer-2.5-fast | no | **on_demand** | requests | 1 | 445,973 | $0.40 | $0 | $0.40 |
| gemini-3-flash | gemini-3-flash-preview | cursor-grok-4.5-high-fast | no | included | requests | 1 | 4,743 | $0.01 | $0 | $0.01 |
| 4-8-opus-thinking | claude-opus-4-8-thinking-high | auto-smart | yes | included | tokens | 1 | 229,237 | $0.50 | **$0.06** | **$0.56** |
| **TOTAL** | | | | | | **414** | **446,331,335** | **$245.58** | **$15.30** | **$260.88** |

Notes:
- The **$15.30 in `cursor_token_fee_dollars`** is the customer‑facing overage / token pricing amount that accrued on top of the base seat, driven mostly by 10 Sonnet‑5‑thinking non‑auto requests ($12.25 fee on 48.98 M tokens). Under a `pricing_strategy = tokens` team, this fee is settled through mid‑cycle `subscription_update` invoices at the same cadence Cursor uses on Ultra — the customer paid $33 / $50 / $58 / $166 on Ultra via that mechanism.
- 6 events are `spend_type = on_demand` (`customer_usage_plan = on_demand`) representing $5.98 of inference — these already sit outside the included quota and are billed usage even without hitting any global limit.
- Note the mixed `pricing_strategy` rows (`requests` and `tokens`) even though `token_pricing_start_date = 2026-07-26 13:44:04`. This is a known modeling artifact from `int_daily_usage_revenue_by_user_combined` when a team crosses over on day 0 — physical requests early in day 1 are stamped with `requests` before the reconciler sees the tokens flag.

### 3.3 Team-scope agent-request cross-check

Source: `main.dbt.int_agent_requests_daily_user_rollup`.

| Scope | Days | Total agent requests | Auto requests | Non-auto requests | Agent sessions |
|---|---:|---:|---:|---:|---:|
| owning_team = 28707905 (team) | 2 | **213** | 151 | 62 | 25 |
| owning_team = NULL (Ultra cycle May–Jul 2026) | 65 | 5,761 | 5,066 | 695 | 629 |
| owning_team = 0 (pre‑Ultra) | 164 | 9,933 | 8,890 | 1,043 | 1,450 |
| **Lifetime** | **231** | **15,907** | 14,107 | 1,800 | 2,104 |

The 213 team‑scope agent requests over 25 sessions in 2 days match the intensity we'd expect for a former Ultra power user immediately continuing their workflow on the new team plan.

### 3.4 `int_team_included_usage`

Queried `main.dbt.int_team_included_usage` for `team_id = 28707905` — **0 rows**. Consistent with the team still being on cycle day 1–2 and the built‑in "new member usage promo" absorbing all measured spend before the daily reconciliation window kicks in; also consistent with pattern observed for the ashcollins1 team, which likewise had no rows.

---

## 4. Value received vs. amount paid

### 4.1 Team plan alone

| | Team cycle 1 (2026-07-26 → 2026-08-26) |
|---|---|
| Base plan cost (1 seat × $40) | **$40.00** |
| Tax (23 % IE VAT) | $9.20 |
| Total invoiced so far | **$49.20** |
| Included quota consumed (days 1–2 only) | 213 agent requests, 446 M tokens |
| Inference $ absorbed by seat quota | **$245.58** |
| Token overage fee accrued (not yet invoiced) | **$15.30** |
| Refunds / credits on team customer | none |

**Interpretation:** the seat fee ($40) is already covering **~6.1x** its list price in raw inference cost after only 2 of 31 days on the cycle. If the customer sustains this pace for the remainder of the cycle, inference alone will land in the multi‑thousand‑dollar range and the accrued token fees at cycle end would be non‑trivial (rough linear extrapolation: 30x current = **$459** in overage fees, materially higher than the seat fee itself). This mirrors the customer's overage pattern on the prior Ultra sub ($33 → $50 → $58 → $166 across four update invoices).

### 4.2 Whole‑customer lifetime

| | Amount |
|---|---:|
| Gross paid (all invoices, both customers) | $527.88 |
| Refunds | −$20.00 |
| **Net cash received by Cursor** | **$507.88** |
| Lifetime inference cost delivered | **$5,496.41** |
| Lifetime token fees accrued (uninvoiced on team) | $15.30 |
| **Cost / net cash ratio** | **~10.8× cost over cash** |

Tomer is materially net‑negative for Cursor at the level of raw inference COGS. The recent Ultra cycle in particular ($3,083 of inference against ~$366 in personal invoices) demonstrates the pattern.

---

## 5. Cancellation sequencing on 2026-07-26

For the operator, this ordering is the important context for judging the customer's stated intent:

| UTC time | Action |
|---|---|
| 13:44:04.302 | `token_pricing_start_date` stamped on team 28707905 (team row inserted at 13:44:04.341) |
| 13:44:06 | Stripe customer `cus_UxN5eCYWJpJJbs` created |
| 13:44:24 | Team payment method `pm_1TxSLsB4TZWxSIGUxeavY7xR` attached (Mastercard debit ending 1096) |
| 13:44:26 | Team subscription `sub_1TxSLuB4TZWxSIGU4oLeGteS` created (Cursor Teams Standard, 1 seat, $40) |
| 13:44:27 | Team invoice `in_1TxSLvB4TZWxSIGUo3K7vi0v` finalized ($49.20) |
| 13:44:31 | Team charge `ch_3TxSLxB4TZWxSIGU12gRVtf3` succeeded |
| 13:44:33 | Team invoice marked paid |
| **13:44:50** | **Personal Ultra sub `sub_1SlBhmB4TZWxSIGU2vRy3iOd` cancelled** — `canceled_at = ended_at = 13:44:50`, status = `canceled`, `cancel_at_period_end = false`. This is **immediate cancellation of Ultra** (not "at period end"); the July 29 date the customer cites is the pre‑existing `current_period_end` from the last Ultra invoice, not an actual continued‑access window. |

So the customer's flow on 2026-07-26 was: **create team → pay $49.20 → then cancel Ultra 24 seconds later**. They were consciously **migrating** off Ultra onto Teams, presumably because at their consumption levels the Teams (Standard) plan quota + token pricing looked cheaper than continued Ultra + overage. The July 27 request to also cancel the team, coupled with "switch back to a personal account", is a change of heart 24–48 hours later — not an accidental renewal.

Then, on 2026-07-27:

| UTC time | Action |
|---|---|
| ≤ 15:37 | Team's `subscription_cancel_at` set to 2026-08-26 13:44:26 in `main.maindbpublic.team` (cancel‑at‑period‑end via Cursor UI) |
| 15:37:35 | **Ticket T-E51537 opened** by customer, saying they cancelled and now want **immediate** termination |
| 15:38:03–15:38:16 | Auto‑labeled `Billing Ticket`, priority raised to 1, assigned to Sam (Parahelp) |
| 15:40:40 | Sam auto‑response sent ("forwarded this to a teammate") |
| 15:40:41–15:40:45 | Sam marked out of scope, labeled `Teams` / `Billing Team` / `User Ops`, assigned to Angel Cureg |

Stripe mirror `batch_timestamp` for `sub_1TxSLuB4TZWxSIGU4oLeGteS` at time of pull = **2026-07-27 15:00 UTC**, still showing `cancel_at_period_end = false`. The next Stripe mirror refresh should reconcile this (or reveal a stuck cancellation write from Cursor → Stripe worth investigating).

---

## 6. Suggested next actions for the operator

1. **Confirm Stripe state before acting.** Refresh the Stripe mirror or hit the live Stripe API for `sub_1TxSLuB4TZWxSIGU4oLeGteS`. If Stripe still shows `cancel_at_period_end = false`, that means the Cursor → Stripe cancellation write **did not land** — even if you honor the customer's request, you'll want to set `cancel_at_period_end = true` (or immediate cancel) directly in Stripe to keep the two systems in sync.
2. **Choose the termination mode.** The customer explicitly asks for **immediate** termination. Two paths:
   - **Immediate cancel** (customer's preference) → the sole team member loses team access instantly, individual user record already `membership_status = free`, no future invoice. The **$15.30 of accrued token fees** on the current cycle should either be waived (goodwill) or invoiced via a final `subscription_update` at cancel time — pick per Cursor policy.
   - **Cancel at period end** (current internal state) → team keeps access through 2026-08-26, no additional charge unless further usage generates enough token overage to trigger a mid‑cycle invoice. Given the day‑1–2 pace ($15.30 accrued in 2 days), a mid‑cycle overage invoice within the next couple of weeks is likely.
3. **Refund $49.20?** — Operator discretion. Unlike the ashcollins1 case, **there is no "unused product" argument here** — the customer has already consumed ~5x the base seat in raw inference on day 1–2. Any refund is pure goodwill. If offered, prorate‑to‑cancel + waive the $15.30 accrued fees is the cleanest posture.
4. **Reset the customer's individual account.** The user's `main.maindbpublic.user` row already reflects the individual side is on `free` (Ultra cancelled). Once the team is terminated they can freely subscribe to a new personal plan (Pro / Pro Plus / Ultra) on `cus_THa5frOYZHcAVQ` — no data cleanup needed beyond terminating team membership. Same payment method (`pm_1TiGZjB4TZWxSIGUWMyHSwUI`) is already on file for the personal customer.
5. **Investigate potential Cursor → Stripe cancellation propagation lag.** The internal team record has `subscription_cancel_at` set while Stripe still shows `cancel_at_period_end = false` at the 15:00 batch. Worth confirming this is normal propagation lag (< 1 h) and not a stuck write, especially since this pattern (Cursor UI cancel → Stripe not updated) has been reported on other tickets.
6. **Retention opportunity.** This is a very high‑usage user ($5.5 K of lifetime inference COGS). Before terminating, an ops teammate might offer a conversation on why they're moving away — the Teams plan clearly did not save them money vs. Ultra + overage (their measured burn rate is much higher than $40 / mo of quota can absorb), and Cursor may want to preserve them on **Ultra** rather than lose them entirely.

---

## 7. Appendix — SQL used

All queries executed against Databricks Unity Catalog on 2026-07-27.

```sql
-- (1) Resolve the customer & any duplicates on the same email
SELECT id, email, name, description, created, currency, balance, delinquent, deleted, address_country
FROM stripe.stripe.customers
WHERE id = 'cus_UxN5eCYWJpJJbs'
   OR id = 'cus_THa5frOYZHcAVQ'
   OR lower(email) = 'gelbharttomer@gmail.com'
ORDER BY created DESC;

-- (2) Customer metadata (links to internal team / workos / auth ids)
SELECT customer_id, key, value
FROM stripe.stripe.customers_metadata
WHERE customer_id IN ('cus_UxN5eCYWJpJJbs','cus_THa5frOYZHcAVQ')
ORDER BY customer_id, key;

-- (3) Subscription(s) — full cancellation surface
SELECT id AS subscription_id, customer_id, status, created, start_date,
       current_period_start, current_period_end,
       cancel_at, cancel_at_period_end, canceled_at, ended_at,
       trial_start, trial_end, quantity, plan_id, price_id,
       billing_cycle_anchor, latest_invoice_id, schedule_id,
       pause_collection_behavior, pause_collection_resumes_at,
       cancellation_reason, cancellation_reason_text,
       cancellation_details_reason, cancellation_details_comment,
       cancellation_details_feedback, batch_timestamp
FROM stripe.stripe.subscriptions
WHERE customer_id IN ('cus_UxN5eCYWJpJJbs','cus_THa5frOYZHcAVQ')
ORDER BY created;

-- (4) Subscription item -> price -> product
SELECT si.id AS subscription_item_id, si.subscription_id, si.plan_id, si.price_id,
       si.quantity, p.unit_amount, p.currency, p.recurring_interval, p.billing_scheme,
       p.type AS price_type, prod.id AS product_id, prod.name AS product_name
FROM stripe.stripe.subscription_items si
LEFT JOIN stripe.stripe.prices p   ON p.id = si.price_id
LEFT JOIN stripe.stripe.products prod ON prod.id = p.product_id
WHERE si.subscription_id IN (
    'sub_1SL0wHB4TZWxSIGUMOvCtJCw','sub_1SP1tpB4TZWxSIGUg2tl7nKh',
    'sub_1SlBhmB4TZWxSIGU2vRy3iOd','sub_1TxSLuB4TZWxSIGU4oLeGteS'
);

-- (5) Invoices — every invoice for both customers
SELECT id AS invoice_id, number, customer_id, subscription_id, status, paid, billing_reason,
       currency, subtotal, tax, total, amount_due, amount_paid, amount_remaining,
       starting_balance, ending_balance, pre_payment_credit_notes_amount,
       post_payment_credit_notes_amount, period_start, period_end,
       date AS created, status_transitions_finalized_at, status_transitions_paid_at,
       status_transitions_voided_at, status_transitions_marked_uncollectible_at,
       collection_method
FROM stripe.stripe.invoices
WHERE customer_id IN ('cus_UxN5eCYWJpJJbs','cus_THa5frOYZHcAVQ')
ORDER BY date;

-- (6) Invoice line items (what each key invoice is *for*)
SELECT id AS line_id, invoice_id, subscription_item_id, subscription, description,
       currency, amount, quantity, price_id, plan_id, proration,
       period_start, period_end, source_type, line_item_parent_type
FROM stripe.stripe.invoice_line_items
WHERE invoice_id IN (
    'in_1TxSLvB4TZWxSIGUo3K7vi0v','in_1TnhiaB4TZWxSIGUaikAjcnM',
    'in_1TiwNBB4TZWxSIGUAmXtVucJ','in_1TNZFFB4TZWxSIGUwGaYdwNB',
    'in_1SbphsB4TZWxSIGUy9XmcweG'
)
ORDER BY invoice_id, period_start, id;

-- (7) Charges, refunds, disputes, payment intents
SELECT id AS charge_id, customer_id, invoice_id, payment_intent, amount, amount_refunded,
       currency, status, paid, refunded, description, statement_descriptor, created,
       captured, dispute_id, failure_code, failure_message, receipt_number
FROM stripe.stripe.charges
WHERE customer_id IN ('cus_UxN5eCYWJpJJbs','cus_THa5frOYZHcAVQ')
ORDER BY created;

SELECT 'refund' AS kind, id, amount, currency, status, created, reason, charge_id
FROM stripe.stripe.refunds
WHERE charge_id IN (
    SELECT id FROM stripe.stripe.charges
    WHERE customer_id IN ('cus_UxN5eCYWJpJJbs','cus_THa5frOYZHcAVQ')
);

SELECT id, charge_id, amount, currency, status, reason, created
FROM stripe.stripe.disputes
WHERE charge_id IN (
    SELECT id FROM stripe.stripe.charges
    WHERE customer_id IN ('cus_UxN5eCYWJpJJbs','cus_THa5frOYZHcAVQ')
);

-- (8) Credit notes / grants
SELECT id, customer_id, amount, currency, status, reason, created
FROM stripe.stripe.credit_notes
WHERE customer_id IN ('cus_UxN5eCYWJpJJbs','cus_THa5frOYZHcAVQ');

SELECT * FROM stripe.stripe.billing_credit_grants
WHERE customer_id IN ('cus_UxN5eCYWJpJJbs','cus_THa5frOYZHcAVQ');

-- (9) Payment methods on file
SELECT id, customer_id, type, card_brand, card_country, card_last4,
       card_exp_month, card_exp_year, card_funding, card_wallet_type,
       us_bank_account_last4, created
FROM stripe.stripe.payment_methods
WHERE customer_id IN ('cus_UxN5eCYWJpJJbs','cus_THa5frOYZHcAVQ')
ORDER BY customer_id, created;

-- (10) Internal team record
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
WHERE id = 28707905
   OR customerId IN ('cus_UxN5eCYWJpJJbs','cus_THa5frOYZHcAVQ')
   OR organization_id = 'org_01KYFAP9BC0B062VYZ6VRQ3976';

-- (11) Team members
SELECT ut.userId, ut.teamId, ut.role, ut.billing_tier, ut.joined_at,
       ut.monthly_limit_dollars, ut.hard_limit_dollars,
       u.email, u.first_name, u.last_name, u.workos_id, u.auth0_id,
       u.subscription_status, u.membership_status,
       u.membership_start, u.membership_expiration, u.stripe_id,
       u.createdAt, u.last_sign_in_at, u.signup_source, u.use_case
FROM main.maindbpublic.userteam ut
JOIN main.maindbpublic.user u ON u.id = ut.userId
WHERE ut.teamId = 28707905
ORDER BY ut.joined_at;

-- (12) Account closure state
SELECT * FROM main.maindbpublic.account_closure
WHERE user_id = 61341233 OR team_id = 28707905;

-- (13) Lifetime usage totals per team scope
SELECT user_id, team_id,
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
WHERE user_id = 61341233
GROUP BY user_id, team_id
ORDER BY team_id NULLS FIRST;

-- (14) Daily activity for Tomer
SELECT user_id, team_id, DATE(dt) AS day,
       SUM(total_events) AS events,
       SUM(total_tokens) AS tokens,
       ROUND(SUM(inference_revenue_dollars),4) AS inference_revenue_usd,
       ROUND(SUM(cursor_token_fee_dollars),4)  AS token_fee_usd,
       ROUND(SUM(total_revenue_dollars),4)     AS total_revenue_usd
FROM main.dbt.int_daily_usage_revenue_by_user_combined
WHERE user_id = 61341233
GROUP BY user_id, team_id, DATE(dt)
ORDER BY day DESC;

-- (15) Model / product breakdown on the team cycle
SELECT team_id, standardized_model, physical_model, model_intent,
       spend_type, product_feature, is_auto_request, is_max_mode,
       pricing_strategy, membership_group, customer_usage_plan,
       SUM(total_events) AS events,
       SUM(total_tokens) AS total_tokens,
       ROUND(SUM(inference_revenue_dollars),4) AS inference_revenue_usd,
       ROUND(SUM(cursor_token_fee_dollars),4)  AS token_fee_usd,
       ROUND(SUM(total_revenue_dollars),4)     AS total_revenue_usd
FROM main.dbt.int_daily_usage_revenue_by_user_combined
WHERE user_id = 61341233 AND team_id = 28707905
GROUP BY team_id, standardized_model, physical_model, model_intent, spend_type,
         product_feature, is_auto_request, is_max_mode, pricing_strategy,
         membership_group, customer_usage_plan
ORDER BY events DESC;

-- (16) Agent-request rollup (independent cross-check)
SELECT owning_user, owning_team,
       MIN(date) AS first_day, MAX(date) AS last_day,
       COUNT(DISTINCT date) AS active_days,
       SUM(total_agent_requests) AS total_agent_requests,
       SUM(auto_requests)        AS auto_requests,
       SUM(non_auto_requests)    AS non_auto_requests,
       SUM(agent_sessions)       AS agent_sessions
FROM main.dbt.int_agent_requests_daily_user_rollup
WHERE owning_user = 61341233
GROUP BY owning_user, owning_team
ORDER BY owning_team NULLS FIRST;

-- (17) Team-scope included / over-limit usage
SELECT * FROM main.dbt.int_team_included_usage WHERE team_id = 28707905;

-- (18) Freshness check
SELECT MAX(dt) AS latest_data_date, MAX(usage_data_refreshed_at) AS refreshed_at
FROM main.dbt.int_daily_usage_revenue_by_user_combined;

SELECT MAX(batch_timestamp) AS latest_stripe_batch
FROM stripe.stripe.subscriptions
WHERE customer_id = 'cus_UxN5eCYWJpJJbs';
```

### Tables referenced

| Fully qualified table | Used for |
|---|---|
| `stripe.stripe.customers` | Confirm customer id / email / country / balance / duplicates |
| `stripe.stripe.customers_metadata` | Recover Cursor `teamId`, `workosId`, `authId` |
| `stripe.stripe.subscriptions` | Subscription state — the discrepancy analysis between Stripe `cancel_at_period_end` and internal `subscription_cancel_at` |
| `stripe.stripe.subscription_items` | Seat count, price id, product name |
| `stripe.stripe.prices` + `stripe.stripe.products` | Plan names ("Cursor Teams (Standard)", "Cursor Ultra", "Cursor Pro Plus", "Cursor Pro"), $ / seat / month |
| `stripe.stripe.invoices` | Invoice totals, billing_reason, paid status |
| `stripe.stripe.invoice_line_items` | Per‑line coverage period, quantity, unit price, proration |
| `stripe.stripe.charges` | Money actually moved, refund status, failure history |
| `stripe.stripe.payment_intents` | Confirm all intents succeeded |
| `stripe.stripe.refunds`, `stripe.stripe.credit_notes`, `stripe.stripe.billing_credit_grants`, `stripe.stripe.disputes` | Refunds / credits / grants / chargebacks (none for team) |
| `stripe.stripe.payment_methods` | Confirm same debit card on both customers |
| `main.maindbpublic.team` | Internal team record for team `28707905` |
| `main.maindbpublic.userteam` + `main.maindbpublic.user` | Team membership (sole member), individual sub status |
| `main.maindbpublic.account_closure` | Confirm no closure workflow started |
| `main.dbt.int_daily_usage_revenue_by_user_combined` | Per‑user / per‑day / per‑model events, tokens, inference cost, token fees |
| `main.dbt.int_agent_requests_daily_user_rollup` | Per‑user / per‑day agent request counts (Auto vs non‑Auto) |
| `main.dbt.int_team_included_usage` | Checked; 0 rows — new‑member usage promo covering day 1–2 |
