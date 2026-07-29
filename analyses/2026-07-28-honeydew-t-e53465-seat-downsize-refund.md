# T-E53465 — Honeydew Dev Team annual seat-downsize refund request

**Prepared:** 2026-07-28 (UTC) &nbsp;|&nbsp; **Analyst:** Cursor cloud agent for Angel Cureg
**Plain ticket:** [T-E53465](https://app.plain.com/workspace/w_01JQQ4MXYAYY2KN0TQSHYNXWF1/thread/th_01KYMVS5XWJM94PAVFZ5XSG7MW/) — "Team billing question"
**Customer:** Jerry Westberg — `jerry@honeydewcare.com` (Head of Engineering, Honeydew)
**Data source:** Databricks (`stripe.stripe.*`, `main.maindbpublic.*`, `main.dbt.*`) &nbsp;|&nbsp; **Data freshness:** Stripe mirror `batch_timestamp = 2026-07-28 18:00 UTC` (post-renewal, post-downgrade); usage table `int_daily_usage_revenue_by_user_combined` refreshed `2026-07-28 12:43 UTC` (pre-renewal), so cycle-2 usage is not yet reflected.

---

## TL;DR

- **Ask:** Annual `Cursor Teams` subscription auto-renewed at **12 seats** on 2026-07-28 15:03 UTC for **$5,005.44 total** ($4,608 subtotal + $397.44 NY sales tax). Customer immediately removed 4 dormant users to drop the roster to 8 and is asking for a refund of the 4 unused seat-years.
- **Recommend: issue a partial refund of $1,668.12 against charge `ch_3TyDVOB4TZWxSIGU0gEH3FN3` and void the un-invoiced proration items Stripe has already generated.** The customer has done the right thing procedurally — Stripe already generated *pending* proration credits totalling **-$1,535.67 (subtotal)** across four `invoice_items`, but they're `invoice_id = NULL` and will only settle against the **next annual invoice (2027-07-28)**. Converting that credit to an immediate refund is the correct disposition for a customer who does not want to prepay for a year of unused capacity.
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
```
