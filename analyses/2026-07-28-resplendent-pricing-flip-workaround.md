# Manual pricing-model flip workaround — Resplendent Data (T-E47934)

**Prepared:** 2026-07-28 (UTC) &nbsp;|&nbsp; **Analyst:** Cursor cloud agent for Angel Cureg &nbsp;|&nbsp;
**Follow-up to:** [`analyses/2026-07-27-resplendent-data-user-usage.md`](2026-07-27-resplendent-data-user-usage.md) (usage calc + root cause) &nbsp;|&nbsp;
**Plain ticket:** [T-E47934](https://app.plain.com/workspace/w_01JQQ4MXYAYY2KN0TQSHYNXWF1/thread/th_01KYAE5FZBSW85CR21ZMSA2YXE/)

---

## TL;DR

**Yes — there is a workaround, but it is not self-serve and not User-Ops-side.** The flip has to be run by Billing Ops (Micah Ng, `@U08NRPLDWMB`) via the internal "sync" tool that writes to production. Same fix that was used on **T-D97739 / team 849633 (shiguredo)** on 2026-07-07 — Micah ran a manual sync, "usually it takes ~30 min to apply" ([Slack thread](https://anysphere.enterprise.slack.com/archives/C0869678TJ4/p1783436620780299)). No dashboard toggle, no `search_customer` / cursorops.com action, no SQL-mirror write can move it.

**Post in `#support-self-serve-billing` and tag Micah** with the payload in §3. Ready-to-paste message below.

---

## 1. Confirmed live state (2026-07-28)

Re-checked `main.maindbpublic.team` right before writing this:

| Field | Current | Target |
|---|---|---|
| `id` / `name` | 14222813 / Resplendent Data | — |
| `subscription_status` | active | active |
| `membershipStart / membershipExpiration` | 2026-07-24T13:52:34Z → 2026-08-24T13:52:34Z | unchanged |
| **`pricing_strategy`** | **NULL** | **`tokens`** |
| **`token_pricing_start_date`** | **NULL** | **`2026-07-24T13:52:34Z`** |
| `requestQuotaPerSeat` | 1 | (leave at 1 — non-diagnostic; healthy `tokens` teams keep this at 1) |
| `usage_based_premium_requests` | true | true |
| `hardLimitDollars` / `dynamic_limit_per_seat_fractional_dollars` | $600 / $200 | leave as-is unless Billing wants a reset |
| `admin_only_usage_pricing` / `is_cycle_aligned` | true / true | unchanged |

Systemic view unchanged from yesterday: still **1,811 active self-serve teams with `pricing_strategy IS NULL`** (65 with `membershipStart ≥ 2026-07-01`, 9 with `membershipStart ≥ 2026-07-24`). None of the 9 in Resplendent's cohort has flipped in the last 24 h — so this is not going to self-heal.

Note on `requestQuotaPerSeat = 1`: I checked 20 recently-flipped legacy teams (Diligent Pharma, New Wave Software, Kingdom Shared Services, SYNPLI, Precitec, Norstella, etc.). **All of them still show `requestQuotaPerSeat = 1` after being on `tokens`.** It's a stale field, not a "still legacy" signal. The only reliable diagnostic is `pricing_strategy IS NULL` (and `token_pricing_start_date IS NULL`).

## 2. Root cause of the stuck flip (why the "workaround" is needed)

From Chris Bowie's escalation on T-D97739 (2026-07-07, shiguredo):

> "The gating code (`isTieredSelfServeTeamPricingEnabled`) checks `pricingStrategy === "tokens"` before it ever looks at the allowlist. … `team.pricingStrategy` is still NULL, not "tokens". … This normally auto-sets on a **subscription cycle-change webhook**, but a **fresh re-subscribe (vs. a renewal) doesn't appear to trigger that path**."

That is exactly the Resplendent path:

1. 2026-07-24 13:48:19 UTC — legacy annual sub `sub_1RmEcd…` **ended** (Stripe `customer.subscription.deleted`).
2. 2026-07-24 13:52:34 UTC — brand-new monthly sub `sub_1TwjWg…` **created** (Stripe `customer.subscription.created`, not `updated`).

The token-pricing auto-flip listens on `customer.subscription.updated` cycle-change events (renewal path), so cancel-then-recreate leaves `pricing_strategy` at its old value (in this case NULL, because the team predates the Sep 15 2025 auto-transition and never renewed on the new codepath). This is the same failure signature as ~1,800 other teams in the warehouse — Resplendent is not a one-off.

## 3. Escalation payload (drop into `#support-self-serve-billing`)

```
Hi <@U08NRPLDWMB> — can you run a manual sync / pricingStrategy flip for the team below? Same pattern as T-D97739 / team 849633 (shiguredo, 2026-07-07): annual sub ended + fresh monthly sub created ≠ cycle-change webhook, so pricing_strategy never moved off NULL.

• Plain: T-E47934 — https://app.plain.com/workspace/w_01JQQ4MXYAYY2KN0TQSHYNXWF1/thread/th_01KYAE5FZBSW85CR21ZMSA2YXE/
• Team: Resplendent Data — id 14222813 (SELF_SERVE, 3 seats, active)
• Stripe customer: cus_ShduXphryhemt7
• Old sub (ended 2026-07-24 13:48:19 UTC): sub_1RmEcdB4TZWxSIGUVk3sVhWn — Cursor Teams (annual) + Fast Premium Requests Per Seat
• New sub (created 2026-07-24 13:52:34 UTC): sub_1TwjWgB4TZWxSIGUkAw5VwAj — Cursor Teams monthly $40 × 3 = $120

Desired writes on team 14222813:
  pricing_strategy         = 'tokens'
  token_pricing_start_date = 2026-07-24 13:52:34 UTC   (= new sub start; matches the pattern used by all healthy peer flips)

Please leave requestQuotaPerSeat (1), hardLimitDollars ($600), dynamic_limit_per_seat_fractional_dollars ($200), and admin_only_usage_pricing (true) as-is unless you see a reason to reset.

Notes:
- Current-cycle on-demand invoice WK75I5MX-0022 ($100.42) already collected 2026-07-27 15:02 UTC, so no "close-out invoice" needs to be minted at flip time (the concern flagged on T-D81384 LiU REAL).
- Customer (Malachi Bazar, mal@resplendentdata.com) is following up asking for an update — happy to send the confirmation reply once the sync lands.
```

## 4. Post-flip verification

Once Micah confirms the sync ran (allow ~30 min for it to propagate), verify with this SQL and then reply to Malachi:

```sql
SELECT id, name, pricing_strategy, token_pricing_start_date,
       requestQuotaPerSeat, hardLimitDollars,
       membershipStart, membershipExpiration, subscription_status
FROM main.maindbpublic.team
WHERE id = 14222813;

-- Expect:
--   pricing_strategy         = 'tokens'
--   token_pricing_start_date ≈ 2026-07-24 13:52:34
```

And cross-check that new usage rows land under the new strategy:

```sql
SELECT dt, pricing_strategy, spend_type,
       COUNT(*) AS events, SUM(total_tokens) AS tokens,
       ROUND(SUM(total_revenue_dollars),4) AS revenue_usd,
       ROUND(SUM(cursor_token_fee_dollars),4) AS ctf_usd
FROM main.dbt.int_daily_usage_revenue_by_user_combined
WHERE team_id = 14222813
  AND dt >= DATE '2026-07-28'
GROUP BY dt, pricing_strategy, spend_type
ORDER BY dt DESC;

-- Expect at least one row with pricing_strategy='tokens' once new events flow.
```

Warehouse lag on `int_daily_usage_revenue_by_user_combined` is ~half-day; if the check runs same-day, it's normal to still see `pricing_strategy='requests'` on already-emitted rows. Only rows emitted **after** the prod flip will carry `tokens`.

## 5. Draft customer reply (post-flip)

> Hi Malachi — quick update. You were right: your team's usage model didn't fully flip when your annual plan ended on July 24 and the new monthly plan started. Our billing team just corrected the setting; the team is now on our current API/token-based Teams pricing.
>
> Your seat subscription remains unchanged (3 seats × $40 = $120 for July 24 – August 24). The July 27 usage invoice (WK75I5MX-0022, $100.42) reflects real Max-Mode / model usage from your team members earlier in the cycle — happy to walk through the per-model breakdown if useful.
>
> Let me know if you notice anything off on the dashboard now.
>
> Best,
> Angel — Billing Support

## 6. Systemic follow-up (optional, for John / Micah / Michael Salomon)

Same fix pattern applies to the other 8 post-2026-07-24 stuck teams and the 56 stuck July teams before them. Suggestion: run a one-off backfill job that flips `pricing_strategy → 'tokens'` and sets `token_pricing_start_date = membershipStart` on the cohort

```
WHERE subscription_status = 'active'
  AND membership_type = 'SELF_SERVE'
  AND deleted_at IS NULL
  AND pricing_strategy IS NULL
  AND membershipStart >= '2025-09-15'
```

…since these teams have already passed the auto-transition cutoff by any reasonable interpretation. (This is the same one-time backfill implied by the LiU REAL escalation.)

---

## Appendix — precedent references

| Ticket / thread | Team | Symptom | Resolution |
|---|---|---|---|
| [T-D97739](https://anysphere.enterprise.slack.com/archives/C0869678TJ4/p1783436620780299) (2026-07-07) | 849633 shiguredo | `pricingStrategy` NULL after re-subscribe | Micah Ng ran manual sync, ~30 min |
| [T-D81384](https://anysphere.enterprise.slack.com/archives/C0AMHUU8E4B/p1782328621447869) (2026-06-25) | 15820673 LiU REAL | Early request→token migration ask | Backend-only; billing mints close-out invoice before flip |
| [T-C20243](https://anysphere.enterprise.slack.com/archives/C0869678TJ4/p1779171430039879) (2026-05-19) | 9819957 | Same stuck-legacy post-renewal | Prorated refund path; no self-serve fix |
| [ENT-2898](https://linear.app/anysphere/issue/ENT-2898) / [ENT-3028](https://linear.app/anysphere/issue/ENT-3028) | many | Related tiered-pricing opt-in failures | Backend manual migration |

## Appendix — Runbook

Notion — Teams Billing Guide and Runbook (linked from ticket): <https://www.notion.so/cursorai/197da74ef045802d8948f5256f32c203?v=197da74ef045801cb20d000ced2eedf8&p=2f7da74ef04581ae99c1d94f9413542d>
