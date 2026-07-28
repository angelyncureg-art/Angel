import {
  BarChart,
  Callout,
  Card,
  CardHeader,
  Grid,
  Stat,
  Table,
  useHostTheme,
} from "cursor/canvas";

const TICKET = {
  ref: "T-E53247",
  plainThreadId: "th_01KYMKNV2SB6VTK7QDK7DRC8PN",
  plainWorkspaceId: "w_01JQQ4MXYAYY2KN0TQSHYNXWF1",
  title: "Re: Billing query",
  channel: "email",
  priority: 1,
  status: "TODO" as const,
  reporter: "Gopal Raichur",
  reporterEmail: "gopal.raichur@mobifilia.com",
  reporterRole: "CTO, Mobifilia Software India LLP",
  assignee: "Angel Cureg",
  customerConcern:
    "Cancelled the Teams sub today (Jul 28) — dashboard \"28 to 28\" cycle text made me think today would be end of cycle. The renewal already fired this morning. Nobody will use Cursor from tomorrow — can we cancel immediately without the extra month?",
};

const ACCOUNT = {
  teamName: "Mobifilia Team",
  teamId: "19452105",
  orgId: "org_01KG1DZKQPJT0ZZYR7JXCEPHXD",
  membershipType: "SELF_SERVE",
  pricingStrategy: "tokens",
  seatsNow: 1,
  seatsBilledOnRenewal: 2,
  createdUtc: "2026-01-28 04:32 UTC",
  tenureMonths: 6,
  stripeCustomer: "cus_TsAmoZqqQg0JMS",
  stripeCustomerOrphan: "cus_TsAiIxZUZNxFiV",
  subscriptionId: "sub_1SuQSWB4TZWxSIGUMCSeR3IC",
  cardBrand: "Visa",
  cardLast4: "8000",
  cardCountry: "IN",
};

const DISPUTED_INVOICE = {
  id: "in_1Ty2irB4TZWxSIGUOpJHS10d",
  number: "45HBVKN7-0019",
  reason: "subscription_cycle",
  subtotalUsd: 80.0,
  taxUsd: 0.0,
  totalUsd: 80.0,
  amountPaidUsd: 0.0,
  amountRemainingUsd: 80.0,
  status: "open",
  paid: false,
  chargeIdLinked: null as string | null,
  createdUtc: "2026-07-28 04:34:33 UTC",
  effectiveAtUtc: "2026-07-28 05:35:10 UTC",
  periodStart: "2026-07-28 04:34 UTC",
  periodEnd: "2026-08-28 04:34 UTC",
};

const STALE_INVOICE = {
  id: "in_1SuQVPB4TZWxSIGUNGyBEUdX",
  number: "45HBVKN7-0002",
  totalUsd: 40.0,
  status: "open",
  ageDays: 182,
  note: "Stale seat-add invoice from signup day 2026-01-28; never captured. Consider void or write off separately.",
};

const TIMELINE = [
  {
    seq: "1",
    timeUtc: "2026-07-28 04:34:28",
    timeIst: "10:04 IST",
    kind: "System",
    detail: "Cycle rolled over — current_period_start on sub_1SuQSWB4TZWxSIGU…",
    deltaFromRenewal: "0",
  },
  {
    seq: "2",
    timeUtc: "2026-07-28 04:34:33",
    timeIst: "10:04 IST",
    kind: "Stripe",
    detail: "Renewal invoice 45HBVKN7-0019 created ($80.00, 2 seats × $40)",
    deltaFromRenewal: "+5s",
  },
  {
    seq: "3",
    timeUtc: "2026-07-28 05:35:10",
    timeIst: "11:05 IST",
    kind: "Stripe",
    detail: "Invoice finalized (effective_at) — collection window opens",
    deltaFromRenewal: "+1h 1m",
  },
  {
    seq: "4",
    timeUtc: "2026-07-28 14:41:00",
    timeIst: "20:11 IST",
    kind: "Customer",
    detail:
      "Owner clicks \"Cancel subscription\" in dashboard — cancel_at_period_end = true, canceled_at set",
    deltaFromRenewal: "+10h 7m",
  },
  {
    seq: "5",
    timeUtc: "2026-07-28 14:57:18",
    timeIst: "20:27 IST",
    kind: "Customer",
    detail:
      "Emails hi@cursor.com asking for immediate cancellation to avoid paying for unused month",
    deltaFromRenewal: "+10h 23m",
  },
  {
    seq: "6",
    timeUtc: "2026-07-28 15:00 – 15:02",
    timeIst: "20:30 IST",
    kind: "Support",
    detail:
      "Sam triages, labels (Refund Request Team + Human Handoff), assigns to Angel Cureg",
    deltaFromRenewal: "+10h 28m",
  },
];

const CYCLE_USAGE = [
  {
    cycle: "May 28 – Jun 28",
    activeDays: 20,
    activeUsers: 2,
    inferenceRevenueUsd: 220.21,
    tokenFeeUsd: 21.17,
    totalRevenueUsd: 241.37,
    events: 567,
    tokensMillions: 505.18,
    subFeeUsd: 80.0,
    overageInvoicedUsd: 69.69,
  },
  {
    cycle: "Jun 28 – Jul 28",
    activeDays: 23,
    activeUsers: 2,
    inferenceRevenueUsd: 285.32,
    tokenFeeUsd: 18.45,
    totalRevenueUsd: 303.77,
    events: 679,
    tokensMillions: 650.84,
    subFeeUsd: 80.0,
    overageInvoicedUsd: 81.21,
  },
  {
    cycle: "Jul 28 – ticket time (10h)",
    activeDays: 0,
    activeUsers: 0,
    inferenceRevenueUsd: 0.0,
    tokenFeeUsd: 0.0,
    totalRevenueUsd: 0.0,
    events: 0,
    tokensMillions: 0.0,
    subFeeUsd: 80.0,
    overageInvoicedUsd: 0.0,
  },
];

const INVOICE_LEDGER = [
  { num: "0001", dateUtc: "2026-01-28 04:34", reason: "subscription_create", detail: "3 seats × $40", totalUsd: 120.0, status: "paid" },
  { num: "0002", dateUtc: "2026-01-28 04:37", reason: "manual", detail: "Seat proration (never collected)", totalUsd: 40.0, status: "open" },
  { num: "0003", dateUtc: "2026-01-28 06:03", reason: "manual", detail: "Seat mgmt proration", totalUsd: 39.92, status: "paid" },
  { num: "0004", dateUtc: "2026-01-30 04:42", reason: "auto_credit", detail: "Seat downsize credit", totalUsd: -77.22, status: "paid" },
  { num: "0005", dateUtc: "2026-02-13 09:43", reason: "manual", detail: "Token overage", totalUsd: 60.39, status: "paid" },
  { num: "0006", dateUtc: "2026-02-19 06:48", reason: "manual", detail: "Token overage", totalUsd: 83.59, status: "paid" },
  { num: "0007", dateUtc: "2026-02-28 04:36", reason: "subscription_cycle", detail: "3 seats × $40", totalUsd: 120.0, status: "paid" },
  { num: "0008", dateUtc: "2026-03-01 16:14", reason: "manual", detail: "Token overage", totalUsd: 6.64, status: "paid" },
  { num: "0009", dateUtc: "2026-03-28 04:35", reason: "subscription_cycle", detail: "3 seats × $40", totalUsd: 120.0, status: "paid" },
  { num: "0010", dateUtc: "2026-03-29 14:03", reason: "manual", detail: "Token overage", totalUsd: 31.55, status: "paid" },
  { num: "0011", dateUtc: "2026-04-28 04:35", reason: "subscription_cycle", detail: "2 seats × $40 (dropped from 3)", totalUsd: 80.0, status: "paid" },
  { num: "0012", dateUtc: "2026-05-19 12:34", reason: "manual", detail: "Token overage", totalUsd: 40.0, status: "paid" },
  { num: "0013", dateUtc: "2026-05-28 04:36", reason: "subscription_cycle", detail: "2 seats × $40", totalUsd: 80.0, status: "paid" },
  { num: "0014", dateUtc: "2026-05-29 14:02", reason: "manual", detail: "Token overage (2 declines then paid)", totalUsd: 29.63, status: "paid" },
  { num: "0015", dateUtc: "2026-06-18 06:40", reason: "manual", detail: "Token overage", totalUsd: 60.06, status: "paid" },
  { num: "0016", dateUtc: "2026-06-28 04:35", reason: "subscription_cycle", detail: "2 seats × $40", totalUsd: 80.0, status: "paid" },
  { num: "0017", dateUtc: "2026-06-29 12:41", reason: "manual", detail: "Token overage (1 decline then paid)", totalUsd: 21.15, status: "paid" },
  { num: "0018", dateUtc: "2026-07-14 08:44", reason: "manual", detail: "Token overage (1 decline then paid)", totalUsd: 60.06, status: "paid" },
  { num: "0019", dateUtc: "2026-07-28 04:34", reason: "subscription_cycle", detail: "2 seats × $40 — DISPUTED", totalUsd: 80.0, status: "open" },
];

const INDIA_CARD_HISTORY = [
  { invoice: "in_1TcQz8B… ($29.63)", firstAttempt: "2026-05-29 14:02 UTC · failed · card_declined", retry: "2026-06-01 05:52 UTC · succeeded" },
  { invoice: "in_1TneVD… ($21.15)", firstAttempt: "2026-06-29 12:41 UTC · failed · card_declined", retry: "2026-06-29 15:55 UTC · succeeded" },
  { invoice: "in_1Tt1wa… ($60.06)", firstAttempt: "2026-07-14 08:44 UTC · failed · card_declined", retry: "2026-07-14 10:05 UTC · succeeded" },
  { invoice: "in_1Ty2ir… ($80.00) — this ticket", firstAttempt: "—", retry: "0 attempts on record" },
];

const SAM_CORRECTIONS = [
  {
    claim: "\"2 Standard seats ($80/month total)\"",
    truth: "team.seats = 1 today. Renewal line item still bills 2 (Sam looked at the invoice, not the roster).",
    correction: "Say \"invoice bills 2 seats; roster is 1 active member + 1 free_owner\".",
    tone: "warning" as const,
  },
  {
    claim: "\"Recent usage: $0 in current and previous billing periods\"",
    truth: "Jun 28 → Jul 28 cycle: $303.77 measured usage (679 events, 651 M tokens). May 28 → Jun 28: $241.37.",
    correction: "Reframe as \"prior cycles heavily used; prospective (forward-looking) usage is $0\".",
    tone: "danger" as const,
  },
  {
    claim: "\"Latest charge $80 renewal, still in 'processing' status\"",
    truth: "Invoice 45HBVKN7-0019 is `open` / `paid=false`. No `charge_id` linked. Zero attempts logged.",
    correction: "\"Renewal invoice is open; resolve by VOID, not refund.\"",
    tone: "info" as const,
  },
];

const REFUND_POSTURE = {
  eligibleAmountUsd: 80.0,
  actionKind: "VOID open invoice" as const,
  refundEventNeeded: false,
  policyBucket: "Goodwill defensible — same profile as JTAC I-Need (forgot-to-cancel-in-time, zero forward usage)",
  cashCostToCursor: 0.0,
  writeOffCost: 80.0,
};

const RECOMMENDATION_STEPS = [
  {
    step: "1",
    who: "Angel / Billing Ops",
    action:
      "In Stripe, void invoice in_1Ty2irB4TZWxSIGUOpJHS10d (`POST /v1/invoices/{id}/void`).",
    outcome: "Invoice moves open → void. No refund event. No cash movement.",
  },
  {
    step: "2",
    who: "Angel / Billing Ops",
    action:
      "In Cursor admin, cancel sub_1SuQSWB4TZWxSIGUMCSeR3IC immediately (not at period end). Team access ends today.",
    outcome:
      "sub.status → canceled, ended_at set to now. Team `subscription_status` → canceled.",
  },
  {
    step: "3",
    who: "Angel / Billing Ops",
    action:
      "Separately: decide on stale invoice #45HBVKN7-0002 ($40 open since Jan 28). Recommend void or mark uncollectible.",
    outcome: "Cleans up 6-month-old open AR line for this customer.",
  },
  {
    step: "4",
    who: "Angel (customer reply)",
    action:
      "One email to Gopal: (a) confirm invoice voided, no charge taken; (b) confirm team terminated today; (c) acknowledge \"28 to 28\" UX confusion & forward to billing UX; (d) thank him for 6 months of paid use.",
    outcome:
      "Closes ticket. Customer left with positive final touchpoint (matches Sam's low-severity, Refund Request labeling).",
  },
  {
    step: "5",
    who: "Billing UX / product (async)",
    action:
      "File cycle-display UX ticket: prefix current cycle with \"renews on Aug 28\", present end date as last-consumed-day (Aug 27), and show \"renews today at HH:MM\" when the boundary is < 24 h away.",
    outcome:
      "Reduces repeat forgot-to-cancel tickets. Cross-refs JTAC I-Need case (cursor/user-usage-calculation-ashcollins1-d272).",
  },
];

function usd(n: number): string {
  if (n === 0) return "$0";
  const abs = Math.abs(n);
  const formatted =
    abs >= 1000
      ? abs.toLocaleString(undefined, { maximumFractionDigits: 0 })
      : abs.toFixed(2);
  return `${n < 0 ? "-$" : "$"}${formatted}`;
}

function ratio(paid: number, value: number): string {
  if (paid <= 0) return "—";
  if (value <= 0) return "0×";
  return `${(value / paid).toFixed(2)}×`;
}

export default function MobifiliaT_E53247_Resolution(): JSX.Element {
  const theme = useHostTheme();

  const lifetimePaid = INVOICE_LEDGER.filter((r) => r.status === "paid").reduce(
    (sum, r) => sum + r.totalUsd,
    0,
  );
  const openAtRisk = INVOICE_LEDGER.filter((r) => r.status === "open").reduce(
    (sum, r) => sum + r.totalUsd,
    0,
  );
  const cyclesForChart = CYCLE_USAGE.filter((c) => c.activeDays > 0).map(
    (c) => ({
      category: c.cycle,
      "Total invoiced (sub + overage)": Number(
        (c.subFeeUsd + c.overageInvoicedUsd).toFixed(2),
      ),
      "Measured usage value": Number(c.totalRevenueUsd.toFixed(2)),
    }),
  );

  const ledgerRows = INVOICE_LEDGER.map((r) => ({
    ...r,
    _highlight:
      r.num === DISPUTED_INVOICE.number
        ? "danger"
        : r.status === "open"
          ? "warning"
          : undefined,
  }));

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 20,
        padding: 24,
        background: theme.colors.background,
        color: theme.colors.foreground,
        fontFamily: theme.fontFamily,
      }}
    >
      {/* HERO ---------------------------------------------------------- */}
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <div
          style={{
            fontSize: 24,
            fontWeight: 600,
            color: theme.colors.foreground,
            letterSpacing: -0.2,
          }}
        >
          {TICKET.ref} — Mobifilia Team immediate-cancellation & refund
        </div>
        <div style={{ fontSize: 13, color: theme.colors.mutedForeground }}>
          Priority {TICKET.priority} · status {TICKET.status} · assigned to{" "}
          {TICKET.assignee} · reporter{" "}
          <b>{TICKET.reporter}</b> ({TICKET.reporterRole}) · Plain thread{" "}
          <a
            href={`https://app.plain.com/workspace/${TICKET.plainWorkspaceId}/thread/${TICKET.plainThreadId}/`}
            style={{ color: theme.colors.primary }}
          >
            {TICKET.plainThreadId}
          </a>
          . Source: Plain thread timeline · Databricks
          (<code>stripe.stripe.*</code>, <code>main.maindbpublic.*</code>,{" "}
          <code>main.dbt.int_daily_usage_revenue_by_user_combined</code>),
          pulled 2026-07-28 15:00 UTC.
        </div>
      </div>

      <Callout tone="info">
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <div style={{ fontWeight: 600 }}>Customer&rsquo;s ask (verbatim)</div>
          <div style={{ fontSize: 13 }}>
            &ldquo;{TICKET.customerConcern}&rdquo;
          </div>
        </div>
      </Callout>

      {/* HEADLINE STATS ------------------------------------------------ */}
      <Grid columns={4} gap={12}>
        <Stat
          label="Disputed invoice"
          value={usd(DISPUTED_INVOICE.totalUsd)}
          helpText={`${DISPUTED_INVOICE.number} · status ${DISPUTED_INVOICE.status} · unpaid`}
          tone="warning"
        />
        <Stat
          label="Cash on card so far"
          value={usd(DISPUTED_INVOICE.amountPaidUsd)}
          helpText="No charge_id linked to renewal invoice. Zero collection attempts on record."
          tone="success"
        />
        <Stat
          label="Lifetime paid (6 mo)"
          value={usd(lifetimePaid)}
          helpText="17 paid invoices under sub + manual token overage"
        />
        <Stat
          label="Cost of doing the right thing"
          value={usd(REFUND_POSTURE.cashCostToCursor)}
          helpText={`Voided AR: ${usd(REFUND_POSTURE.writeOffCost)} committed but never captured`}
          tone="success"
        />
      </Grid>

      {/* RECOMMENDATION ------------------------------------------------ */}
      <Card>
        <CardHeader
          title="Recommendation — void the open renewal invoice + cancel now"
          subtitle="No refund event required. Preserves goodwill for a 6-month tenured Teams customer, no cash lost, resolves ticket in one email."
        />
        <Grid columns={3} gap={12}>
          <Stat
            label="Refund envelope"
            value={usd(REFUND_POSTURE.eligibleAmountUsd)}
            helpText={REFUND_POSTURE.policyBucket}
          />
          <Stat
            label="Action kind"
            value={REFUND_POSTURE.actionKind}
            helpText={
              REFUND_POSTURE.refundEventNeeded
                ? "Refund event required"
                : "No refund event — invoice void only"
            }
            tone="success"
          />
          <Stat
            label="Stale AR to also address"
            value={`${usd(STALE_INVOICE.totalUsd)} · #${STALE_INVOICE.number}`}
            helpText={`Open ${STALE_INVOICE.ageDays} days on same customer`}
            tone="warning"
          />
        </Grid>
        <Table
          columns={[
            { key: "step", header: "#" },
            { key: "who", header: "Owner" },
            { key: "action", header: "Action" },
            { key: "outcome", header: "Expected outcome" },
          ]}
          rows={RECOMMENDATION_STEPS}
        />
      </Card>

      {/* TIMELINE ------------------------------------------------------ */}
      <Card>
        <CardHeader
          title="Timeline — everything that happened on 2026-07-28"
          subtitle="10h 7m elapsed between the auto-renewal firing and the owner clicking cancel; the email came 16 minutes after the cancel click. All timestamps confirmed against Stripe mirror batch_timestamp 15:00 UTC."
        />
        <Table
          columns={[
            { key: "seq", header: "#" },
            { key: "timeUtc", header: "Time (UTC)" },
            { key: "timeIst", header: "IST" },
            { key: "kind", header: "Actor" },
            { key: "detail", header: "Event" },
            { key: "deltaFromRenewal", header: "Δ from renewal" },
          ]}
          rows={TIMELINE}
        />
      </Card>

      {/* VALUE VS PAID ------------------------------------------------- */}
      <Card>
        <CardHeader
          title="Value delivered vs cash invoiced — last two full cycles"
          subtitle="Measured usage value = inference_revenue_dollars + cursor_token_fee_dollars from int_daily_usage_revenue_by_user_combined. Invoiced = sub fee + overage invoices actually raised. Ratio below the bars."
        />
        <BarChart
          data={cyclesForChart}
          categoryKey="category"
          valueKeys={["Total invoiced (sub + overage)", "Measured usage value"]}
          valuePrefix="$"
          xAxisLabel="Billing cycle"
          yAxisLabel="USD"
          showValues
        />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 12,
            marginTop: 12,
          }}
        >
          {CYCLE_USAGE.map((c) => {
            const invoiced = c.subFeeUsd + c.overageInvoicedUsd;
            return (
              <div
                key={c.cycle}
                style={{
                  padding: 12,
                  border: `1px solid ${theme.colors.border}`,
                  borderRadius: 8,
                }}
              >
                <div
                  style={{
                    fontSize: 11,
                    color: theme.colors.mutedForeground,
                    textTransform: "uppercase",
                    letterSpacing: 0.4,
                  }}
                >
                  {c.cycle}
                </div>
                <div
                  style={{
                    fontSize: 20,
                    fontWeight: 600,
                    color: theme.colors.foreground,
                  }}
                >
                  {ratio(invoiced, c.totalRevenueUsd)}
                </div>
                <div
                  style={{
                    fontSize: 12,
                    color: theme.colors.mutedForeground,
                  }}
                >
                  {usd(c.totalRevenueUsd)} value on {usd(invoiced)} invoiced ·{" "}
                  {c.activeDays} active days · {c.activeUsers} user(s) ·{" "}
                  {c.events} events · {c.tokensMillions.toFixed(1)} M tokens
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* ACCOUNT + DISPUTED INVOICE ------------------------------------ */}
      <Grid columns={2} gap={12}>
        <Card>
          <CardHeader
            title="Account snapshot"
            subtitle="Data as of Stripe mirror batch 2026-07-28 15:00 UTC and main.maindbpublic latest snapshot."
          />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 4,
              fontSize: 12,
              color: theme.colors.mutedForeground,
              padding: 4,
            }}
          >
            <div>
              <b>Team</b> {ACCOUNT.teamName} · <b>team_id</b>{" "}
              <code>{ACCOUNT.teamId}</code>
            </div>
            <div>
              <b>Organization</b> <code>{ACCOUNT.orgId}</code> ·{" "}
              <b>membership</b> {ACCOUNT.membershipType}
            </div>
            <div>
              <b>Pricing strategy</b> <code>{ACCOUNT.pricingStrategy}</code> ·{" "}
              <b>seats now</b> {ACCOUNT.seatsNow} ·{" "}
              <b>seats on renewal invoice</b> {ACCOUNT.seatsBilledOnRenewal}
            </div>
            <div>
              <b>Created</b> {ACCOUNT.createdUtc} · <b>tenure</b>{" "}
              {ACCOUNT.tenureMonths} months
            </div>
            <div>
              <b>Stripe customer</b> <code>{ACCOUNT.stripeCustomer}</code>{" "}
              (orphan on same email: <code>{ACCOUNT.stripeCustomerOrphan}</code>
              , never linked)
            </div>
            <div>
              <b>Subscription</b> <code>{ACCOUNT.subscriptionId}</code>
            </div>
            <div>
              <b>Card on file</b> {ACCOUNT.cardBrand} …{ACCOUNT.cardLast4} ·{" "}
              issued {ACCOUNT.cardCountry}
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader
            title="The disputed invoice — void, don't refund"
            subtitle="Sam's escalation note called this \"processing\"; ground truth is `status = open`, `paid = false`, `charge_id = NULL`, no attempts on record."
          />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 6,
              fontSize: 12,
              color: theme.colors.mutedForeground,
              padding: 4,
            }}
          >
            <div>
              <b>Invoice</b> <code>{DISPUTED_INVOICE.id}</code> ·{" "}
              <b>#</b>
              {DISPUTED_INVOICE.number}
            </div>
            <div>
              <b>Reason</b> {DISPUTED_INVOICE.reason} · <b>subtotal / tax /
              total</b> {usd(DISPUTED_INVOICE.subtotalUsd)} /{" "}
              {usd(DISPUTED_INVOICE.taxUsd)} / <b>{usd(DISPUTED_INVOICE.totalUsd)}</b>
            </div>
            <div>
              <b>Status</b>{" "}
              <span
                style={{
                  padding: "1px 6px",
                  borderRadius: 4,
                  background: theme.colors.warningBackground,
                  color: theme.colors.warningForeground,
                }}
              >
                {DISPUTED_INVOICE.status}
              </span>{" "}
              · <b>paid</b> {String(DISPUTED_INVOICE.paid)} ·{" "}
              <b>charge_id</b>{" "}
              {DISPUTED_INVOICE.chargeIdLinked ?? (
                <code>NULL</code>
              )}
            </div>
            <div>
              <b>Created</b> {DISPUTED_INVOICE.createdUtc} ·{" "}
              <b>effective_at</b> {DISPUTED_INVOICE.effectiveAtUtc}
            </div>
            <div>
              <b>Period</b> {DISPUTED_INVOICE.periodStart} →{" "}
              {DISPUTED_INVOICE.periodEnd}
            </div>
            <div
              style={{
                borderTop: `1px solid ${theme.colors.border}`,
                paddingTop: 8,
                marginTop: 4,
              }}
            >
              Suggested Stripe API call:{" "}
              <code>
                POST /v1/invoices/{DISPUTED_INVOICE.id}/void
              </code>
            </div>
          </div>
        </Card>
      </Grid>

      {/* CARD PATTERN + LEDGER ---------------------------------------- */}
      <Grid columns={2} gap={12}>
        <Card>
          <CardHeader
            title="India-card decline history — why voiding beats refunding"
            subtitle="This Visa (…8000 · IN issuer) rejects every recurring attempt with `card_declined / transaction_not_allowed` and only succeeds on retry. Attempting to charge $80 just to refund it would burden the card with a needless decline → retry → refund loop."
          />
          <Table
            columns={[
              { key: "invoice", header: "Invoice" },
              { key: "firstAttempt", header: "First attempt" },
              { key: "retry", header: "Retry / result" },
            ]}
            rows={INDIA_CARD_HISTORY}
          />
        </Card>

        <Card>
          <CardHeader
            title="All-time invoice ledger — cus_TsAmoZqqQg0JMS"
            subtitle="19 invoices across 6 months. One disputed ($80 renewal, this ticket) + one stale-open ($40 from signup day) = $120 open AR. Everything else has cleared."
          />
          <div
            style={{
              fontSize: 12,
              color: theme.colors.mutedForeground,
              marginBottom: 6,
            }}
          >
            <b>Lifetime paid:</b> {usd(lifetimePaid)} · <b>Currently open:</b>{" "}
            {usd(openAtRisk)} (highlighted below)
          </div>
          <Table
            columns={[
              { key: "num", header: "#" },
              { key: "dateUtc", header: "Date (UTC)" },
              { key: "reason", header: "Reason" },
              { key: "detail", header: "Detail" },
              {
                key: "totalUsd",
                header: "Total",
                align: "right" as const,
                format: (v: number) => usd(v),
              },
              { key: "status", header: "Status" },
            ]}
            rows={ledgerRows}
          />
        </Card>
      </Grid>

      {/* CORRECTIONS TO SAM'S NOTE ------------------------------------ */}
      <Card>
        <CardHeader
          title="Corrections to Sam's escalation note"
          subtitle="Before Angel replies, the escalation summary posted to the thread has three factual issues that would mislead a reviewer skimming the ticket. Grounding data in §2–§4."
        />
        <Table
          columns={[
            { key: "claim", header: "Sam's claim" },
            { key: "truth", header: "Ground truth (Databricks)" },
            { key: "correction", header: "Recommended framing" },
          ]}
          rows={SAM_CORRECTIONS}
        />
      </Card>

      {/* SYSTEMIC ------------------------------------------------------ */}
      <Callout tone="warning">
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <div style={{ fontWeight: 600 }}>
            UX finding for the billing-frontend team — &ldquo;28 to 28&rdquo; is
            genuinely ambiguous
          </div>
          <div style={{ fontSize: 13 }}>
            The customer wrote: <i>&ldquo;the billing section shows usage as 28
            to 28 for the month giving the idea that billing cycle is 28 to 28
            and renewal will happen a day after&rdquo;</i>. The subscription
            anchors on the 28th, so <code>current_period_start</code> and{" "}
            <code>current_period_end</code> collide on the same DOM — the range
            reads as &ldquo;the month ending on the 28th&rdquo; even though
            Stripe treats it as <code>[Jul 28, Aug 28)</code>. Recommend:
            (1) prefix the current-cycle string with{" "}
            <code>&ldquo;renews Aug 28, 2026&rdquo;</code>; (2) present the end
            date as the last consumed day (<code>Jul 28 – Aug 27</code>);
            (3) if the boundary is <code>&lt; 24 h</code> away, show{" "}
            <code>&ldquo;renews today at HH:MM local&rdquo;</code>. This is the
            second billing-confusion ticket from this customer (prior: T-A62495,
            Feb 2026 seat-management proration) and pattern-matches the JTAC
            I-Need &ldquo;forgot-to-cancel-in-time&rdquo; case in{" "}
            <code>cursor/user-usage-calculation-ashcollins1-d272</code>.
          </div>
        </div>
      </Callout>
    </div>
  );
}
