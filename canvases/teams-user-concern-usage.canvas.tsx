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

const CASE_META = [
  {
    id: "jtac",
    team: "JTAC I-Need",
    teamId: "27421106",
    customer: "cus_Um7Hg7gPXtBp4W",
    ownerEmail: "ashcollins1@googlemail.com",
    country: "GB",
    seats: 2,
    activeSeats: 1,
    concern: "Forgot to cancel — auto-renewed then cancelled 30 min later",
    concernTone: "warning" as const,
    plan: "Cursor Teams (Standard) monthly",
    chargeDateUtc: "2026-07-24 13:41 UTC",
    cancelActionUtc: "2026-07-24 14:12 UTC",
    minutesToCancel: 30,
  },
  {
    id: "tomer",
    team: "Tomer's Team",
    teamId: "28707905",
    customer: "cus_UxN5eCYWJpJJbs",
    ownerEmail: "gelbharttomer@gmail.com",
    country: "IE",
    seats: 1,
    activeSeats: 1,
    concern: "Buyer's remorse — migrated Ultra → Team, now wants immediate termination",
    concernTone: "info" as const,
    plan: "Cursor Teams (Standard) monthly",
    chargeDateUtc: "2026-07-26 13:44 UTC",
    cancelActionUtc: "2026-07-27 15:37 UTC (ticket)",
    minutesToCancel: 60 * 25 + 53,
  },
  {
    id: "resplendent",
    team: "Resplendent Data",
    teamId: "14222813",
    customer: "cus_ShduXphryhemt7",
    ownerEmail: "mal@resplendentdata.com",
    country: "US",
    seats: 3,
    activeSeats: 3,
    concern: "Stuck on legacy request-based billing after annual → monthly transition",
    concernTone: "danger" as const,
    plan: "Cursor Teams (Standard) monthly (post annual)",
    chargeDateUtc: "2026-07-24 13:52 UTC",
    cancelActionUtc: "—",
    minutesToCancel: null as number | null,
  },
];

const CASE_FINANCIALS = [
  {
    id: "jtac",
    label: "JTAC",
    color: "warning" as const,
    paidThisCycleUsd: 96.0,
    measuredUsageValueUsd: 0.0,
    overageAccruedUsd: 0.0,
    lifetimeTeamNetCashUsd: 96.0,
    lifetimeInferenceCostUsd: 2.2,
    lifetimeTeamMembersInferenceUsd: 0.0,
  },
  {
    id: "tomer",
    label: "Tomer",
    color: "info" as const,
    paidThisCycleUsd: 49.2,
    measuredUsageValueUsd: 260.88,
    overageAccruedUsd: 15.3,
    lifetimeTeamNetCashUsd: 49.2,
    lifetimeInferenceCostUsd: 5496.41,
    lifetimeTeamMembersInferenceUsd: 260.88,
  },
  {
    id: "resplendent",
    label: "Resplendent",
    color: "danger" as const,
    paidThisCycleUsd: 220.42,
    measuredUsageValueUsd: 188.28,
    overageAccruedUsd: 0.0,
    lifetimeTeamNetCashUsd: 1880.84,
    lifetimeInferenceCostUsd: 1046.62,
    lifetimeTeamMembersInferenceUsd: 1046.62,
  },
];

const USAGE_INTENSITY = [
  {
    id: "jtac",
    label: "JTAC",
    days: 28,
    agentRequests: 76,
    totalTokensMillions: 102.0,
  },
  {
    id: "tomer",
    label: "Tomer",
    days: 2,
    agentRequests: 213,
    totalTokensMillions: 446.3,
  },
  {
    id: "resplendent",
    label: "Resplendent",
    days: 3,
    agentRequests: 119,
    totalTokensMillions: 153.3,
  },
];

const MOVEMENT_EVENTS = [
  {
    case: "JTAC",
    dateUtc: "2026-07-24 13:41",
    kind: "Charge",
    detail: "Team renewal cycle 2 — Cursor Teams Standard, 2 seats",
    amountUsd: 96.0,
    invoice: "HAP907WR-0001",
  },
  {
    case: "JTAC",
    dateUtc: "2026-07-24 14:12",
    kind: "Cancel (at period end)",
    detail: "Owner cancelled sub 30 min after auto-renew; access through 2026-08-24",
    amountUsd: 0.0,
    invoice: "—",
  },
  {
    case: "Tomer",
    dateUtc: "2026-07-26 13:44:26",
    kind: "Create + Charge",
    detail: "Team sub created (1 seat) — $40.00 + $9.20 IE VAT",
    amountUsd: 49.2,
    invoice: "OB7MHFND-0001",
  },
  {
    case: "Tomer",
    dateUtc: "2026-07-26 13:44:50",
    kind: "Plan movement",
    detail: "Personal Ultra ($200/mo) cancelled immediately, 24s after team creation",
    amountUsd: 0.0,
    invoice: "sub_1SlBhm…",
  },
  {
    case: "Tomer",
    dateUtc: "2026-07-27 15:37",
    kind: "Cancel requested",
    detail: "Ticket T-E51537 — asks for immediate termination of team",
    amountUsd: 0.0,
    invoice: "—",
  },
  {
    case: "Resplendent",
    dateUtc: "2026-07-23 09:52",
    kind: "Charge (overage)",
    detail: "Prior-cycle gpt-5.6-sol-xhigh-fast usage",
    amountUsd: 66.28,
    invoice: "WK75I5MX-0019",
  },
  {
    case: "Resplendent",
    dateUtc: "2026-07-24 13:35",
    kind: "Charge (overage)",
    detail: "Prior-cycle token usage settlement",
    amountUsd: 80.77,
    invoice: "WK75I5MX-0020",
  },
  {
    case: "Resplendent",
    dateUtc: "2026-07-24 13:48",
    kind: "Plan movement",
    detail: "Annual Teams + Fast Premium Requests sub ended",
    amountUsd: 0.0,
    invoice: "sub_1RmEcd…",
  },
  {
    case: "Resplendent",
    dateUtc: "2026-07-24 13:52",
    kind: "Create + Charge",
    detail: "New monthly Teams sub, 3 seats × $40",
    amountUsd: 120.0,
    invoice: "WK75I5MX-0021",
  },
  {
    case: "Resplendent",
    dateUtc: "2026-07-27 15:02",
    kind: "Charge (overage)",
    detail: "Current-cycle Max Mode / frontier usage settled as tokens",
    amountUsd: 100.42,
    invoice: "WK75I5MX-0022",
  },
];

const PLAN_JOURNEYS = [
  {
    case: "JTAC",
    journey: "New signup → Teams Standard (2 seats)",
    activePriorPlan: "—",
    outcome: "Cancel at period end (Aug 24)",
    outcomeTone: "warning" as const,
  },
  {
    case: "Tomer",
    journey: "Pro → Pro Plus → Ultra → Teams Standard (1 seat)",
    activePriorPlan: "Ultra ($200/mo) — cancelled 24s after team creation",
    outcome: "Cancel at period end (Aug 26); asking for immediate",
    outcomeTone: "info" as const,
  },
  {
    case: "Resplendent",
    journey: "Annual Teams + Fast Premium Requests → Monthly Teams (3 seats)",
    activePriorPlan: "Annual Teams (ended 2026-07-24)",
    outcome: "Active; billing model did not flip to tokens",
    outcomeTone: "danger" as const,
  },
];

const REFUND_POSTURE = [
  {
    case: "JTAC",
    eligibleRefundUsd: 96.0,
    argument: "Zero consumption on the renewed cycle; classic forgot-to-cancel",
    recommendation: "Full goodwill refund defensible",
    tone: "success" as const,
  },
  {
    case: "Tomer",
    eligibleRefundUsd: 49.2,
    argument: "Discretionary — customer already burned ~$261 of value in 2 days",
    recommendation: "Prorate + waive $15.30 accrued token fees",
    tone: "warning" as const,
  },
  {
    case: "Resplendent",
    eligibleRefundUsd: 100.42,
    argument: "Not a refund case — real usage; needs backend pricing_strategy flip",
    recommendation: "Fix legacy flag; optionally credit overage post-fix",
    tone: "info" as const,
  },
];

function formatUsd(n: number): string {
  if (n === 0) return "$0";
  if (n >= 1000) return `$${n.toLocaleString(undefined, { maximumFractionDigits: 0 })}`;
  return `$${n.toFixed(2)}`;
}

function ratio(paid: number, value: number): string {
  if (paid <= 0) return "—";
  if (value <= 0) return "0×";
  return `${(value / paid).toFixed(1)}×`;
}

export default function TeamsUserConcernUsage(): JSX.Element {
  const theme = useHostTheme();

  const totals = CASE_FINANCIALS.reduce(
    (acc, c) => ({
      paid: acc.paid + c.paidThisCycleUsd,
      valueDelivered: acc.valueDelivered + c.measuredUsageValueUsd,
      lifetimeCash: acc.lifetimeCash + c.lifetimeTeamNetCashUsd,
      lifetimeInference: acc.lifetimeInference + c.lifetimeInferenceCostUsd,
    }),
    { paid: 0, valueDelivered: 0, lifetimeCash: 0, lifetimeInference: 0 },
  );

  const valueVsPaidData = CASE_FINANCIALS.map((c) => ({
    category: c.label,
    Paid: Number(c.paidThisCycleUsd.toFixed(2)),
    "Usage value delivered": Number(c.measuredUsageValueUsd.toFixed(2)),
  }));

  const cyclePace = USAGE_INTENSITY.map((c) => ({
    category: c.label,
    "Agent requests / day": Number((c.agentRequests / c.days).toFixed(1)),
    "Tokens / day (M)": Number((c.totalTokensMillions / c.days).toFixed(1)),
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
      {/* HERO ROW ---------------------------------------------------------- */}
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <div
          style={{
            fontSize: 24,
            fontWeight: 600,
            color: theme.colors.foreground,
            letterSpacing: -0.2,
          }}
        >
          Teams user-concern usage — calculate & movement
        </div>
        <div style={{ fontSize: 13, color: theme.colors.mutedForeground }}>
          Three Cursor Teams accounts audited in the last 4 days after billing
          concerns. Consolidated value-vs-paid, cash movement, and plan movement
          across the tickets. Source: analyses under{" "}
          <code>analyses/2026-07-*.md</code> · Databricks (
          <code>stripe.stripe.*</code>, <code>main.maindbpublic.*</code>,{" "}
          <code>main.dbt.*</code>) · pulled 2026-07-24 → 2026-07-27 UTC.
        </div>
      </div>

      <Grid columns={4} gap={12}>
        <Stat
          label="Teams accounts audited"
          value="3"
          helpText="JTAC I-Need · Tomer's Team · Resplendent Data"
        />
        <Stat
          label="Charged this cycle (combined)"
          value={formatUsd(totals.paid)}
          helpText="$96 + $49.20 + $220.42"
          tone="info"
        />
        <Stat
          label="Measured usage value delivered"
          value={formatUsd(totals.valueDelivered)}
          helpText="Inference cost + accrued token fees this cycle"
        />
        <Stat
          label="Combined lifetime inference cost"
          value={formatUsd(totals.lifetimeInference)}
          helpText="Team + personal, all-time, all 3 customers"
          tone="warning"
        />
      </Grid>

      {/* VALUE VS PAID (THE CORE CALCULATION) ----------------------------- */}
      <Card>
        <CardHeader
          title="Value delivered vs cash paid — current cycle"
          subtitle="For each account: dollars invoiced this cycle vs measured usage value (inference cost absorbed by seat quota + any accrued overage fees). Ratios below the bars. Source: int_daily_usage_revenue_by_user_combined + stripe.stripe.invoices."
        />
        <BarChart
          data={valueVsPaidData}
          categoryKey="category"
          valueKeys={["Paid", "Usage value delivered"]}
          valuePrefix="$"
          xAxisLabel="Customer"
          yAxisLabel="USD (current billing cycle)"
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
          {CASE_FINANCIALS.map((c) => (
            <div
              key={c.id}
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
                {c.label} — value ÷ paid
              </div>
              <div
                style={{
                  fontSize: 22,
                  fontWeight: 600,
                  color: theme.colors.foreground,
                }}
              >
                {ratio(c.paidThisCycleUsd, c.measuredUsageValueUsd)}
              </div>
              <div
                style={{
                  fontSize: 12,
                  color: theme.colors.mutedForeground,
                }}
              >
                {formatUsd(c.measuredUsageValueUsd)} value on{" "}
                {formatUsd(c.paidThisCycleUsd)} paid
                {c.overageAccruedUsd > 0
                  ? ` · +${formatUsd(c.overageAccruedUsd)} accrued fees`
                  : ""}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* CASE COMPARISON GRID --------------------------------------------- */}
      <Grid columns={3} gap={12}>
        {CASE_META.map((c) => {
          const fin = CASE_FINANCIALS.find((f) => f.id === c.id)!;
          const use = USAGE_INTENSITY.find((u) => u.id === c.id)!;
          return (
            <Card key={c.id}>
              <CardHeader title={c.team} subtitle={c.ownerEmail} />
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  padding: 4,
                }}
              >
                <div
                  style={{
                    fontSize: 12,
                    color: theme.colors.mutedForeground,
                  }}
                >
                  <div>
                    <b>team_id</b> {c.teamId} · <b>customer</b>{" "}
                    <code>{c.customer}</code> · <b>country</b> {c.country}
                  </div>
                  <div>
                    <b>Seats</b> {c.seats} ({c.activeSeats} active) ·{" "}
                    <b>Plan</b> {c.plan}
                  </div>
                </div>

                <Callout tone={c.concernTone}>{c.concern}</Callout>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 8,
                  }}
                >
                  <Stat
                    label="Paid this cycle"
                    value={formatUsd(fin.paidThisCycleUsd)}
                  />
                  <Stat
                    label="Usage value delivered"
                    value={formatUsd(fin.measuredUsageValueUsd)}
                    tone={
                      fin.measuredUsageValueUsd > fin.paidThisCycleUsd
                        ? "warning"
                        : undefined
                    }
                  />
                  <Stat
                    label="Cycle days elapsed"
                    value={`${use.days}`}
                    helpText={`${use.agentRequests} agent req · ${use.totalTokensMillions.toFixed(1)}M tok`}
                  />
                  <Stat
                    label="Overage fees accrued"
                    value={formatUsd(fin.overageAccruedUsd)}
                    helpText={
                      fin.overageAccruedUsd > 0
                        ? "Not yet invoiced"
                        : "None accrued"
                    }
                  />
                </div>

                <div
                  style={{
                    fontSize: 12,
                    color: theme.colors.mutedForeground,
                    borderTop: `1px solid ${theme.colors.border}`,
                    paddingTop: 8,
                  }}
                >
                  <div>
                    <b>Charge:</b> {c.chargeDateUtc}
                  </div>
                  <div>
                    <b>Cancel action:</b> {c.cancelActionUtc}
                    {c.minutesToCancel !== null && (
                      <>
                        {" "}
                        (<i>Δ {formatMinutes(c.minutesToCancel)}</i>)
                      </>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </Grid>

      {/* MONEY MOVEMENT --------------------------------------------------- */}
      <Card>
        <CardHeader
          title="Cash & subscription movement — combined timeline"
          subtitle="Every material subscription/charge/cancel event across the three accounts in the last 5 days. Amounts are Stripe invoice totals in USD. Source: stripe.stripe.invoices + stripe.stripe.subscriptions."
        />
        <Table
          columns={[
            { key: "dateUtc", header: "Time (UTC)" },
            { key: "case", header: "Account" },
            { key: "kind", header: "Event" },
            { key: "detail", header: "Detail" },
            { key: "invoice", header: "Invoice / sub" },
            {
              key: "amountUsd",
              header: "Amount (USD)",
              align: "right" as const,
              format: (v: number) => (v > 0 ? formatUsd(v) : "—"),
            },
          ]}
          rows={MOVEMENT_EVENTS}
        />
      </Card>

      {/* PLAN MIGRATION --------------------------------------------------- */}
      <Grid columns={2} gap={12}>
        <Card>
          <CardHeader
            title="Plan movement — where each customer came from and is going"
            subtitle="What tier the account occupied before this cycle, and the direction after their ticket."
          />
          <Table
            columns={[
              { key: "case", header: "Account" },
              { key: "journey", header: "Plan journey" },
              { key: "activePriorPlan", header: "Prior active plan" },
              { key: "outcome", header: "Outcome / status" },
            ]}
            rows={PLAN_JOURNEYS}
          />
        </Card>

        <Card>
          <CardHeader
            title="Refund posture recommendation"
            subtitle="Per-case discretionary refund envelope derived from the usage calc — see analyses/ for the full argument."
          />
          <Table
            columns={[
              { key: "case", header: "Account" },
              {
                key: "eligibleRefundUsd",
                header: "Eligible refund (USD)",
                align: "right" as const,
                format: (v: number) => formatUsd(v),
              },
              { key: "argument", header: "Usage-based argument" },
              { key: "recommendation", header: "Recommendation" },
            ]}
            rows={REFUND_POSTURE}
          />
        </Card>
      </Grid>

      {/* CYCLE PACE CHART ------------------------------------------------- */}
      <Card>
        <CardHeader
          title="Usage pace per day (current cycle, normalized)"
          subtitle="Because the cycles are different lengths (28, 2, 3 days elapsed), per-day intensity is the fairer comparison. Source: int_agent_requests_daily_user_rollup + int_daily_usage_revenue_by_user_combined."
        />
        <BarChart
          data={cyclePace}
          categoryKey="category"
          valueKeys={["Agent requests / day", "Tokens / day (M)"]}
          xAxisLabel="Customer"
          yAxisLabel="Per-day usage (elapsed cycle days)"
          showValues
        />
      </Card>

      {/* SYSTEMIC FINDING ------------------------------------------------- */}
      <Callout tone="danger">
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <div style={{ fontWeight: 600 }}>
            Systemic finding surfaced by the Resplendent Data ticket
          </div>
          <div>
            Among active <code>SELF_SERVE</code> teams,{" "}
            <b>1,834 still have <code>pricing_strategy IS NULL</code></b>. Of
            those, <b>65 have <code>membershipStart ≥ 2026-07-01</code></b> and{" "}
            <b>9 are since 2026-07-24 alone</b> — including Resplendent Data.
            Healthy peers renewing the same day (e.g. Buildr, RxFood, Nexa Ligo)
            correctly flip to <code>pricing_strategy = 'tokens'</code> with a
            non-null <code>token_pricing_start_date</code>. Recommend a batch
            remediation job on the 65 stuck accounts. Source query:{" "}
            <code>main.maindbpublic.team</code> aggregated by{" "}
            <code>pricing_strategy</code> (see appendix in{" "}
            <code>analyses/2026-07-27-resplendent-data-user-usage.md</code>).
          </div>
        </div>
      </Callout>
    </div>
  );
}

function formatMinutes(mins: number): string {
  if (mins < 60) return `${mins}m`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h < 24) return m > 0 ? `${h}h ${m}m` : `${h}h`;
  const d = Math.floor(h / 24);
  const remH = h % 24;
  return remH > 0 ? `${d}d ${remH}h` : `${d}d`;
}
