import { Icon, type IconKey } from "./Icon";

/**
 * Original udoso example dashboard, built as UI (no stock photo).
 * Labels only: it shows no numbers, rankings or results.
 * Approved palette only: #6900AD → #A855F7 → #D946EF on #160A2E → #3B0764.
 */
const kpis: { label: string; icon: IconKey }[] = [
  { label: "Traffic Growth", icon: "chart" },
  { label: "Leads", icon: "target" },
  { label: "Ad Performance", icon: "megaphone" },
];

const keywords = ["web development uk", "seo services uk", "google ads uk", "digital marketing uk"];

// Decorative bar shapes (relative heights), not data.
const bars = [34, 52, 44, 63, 55, 72, 66, 80, 71, 88, 82, 96];

export function MarketingDashboard({ className = "" }: { className?: string }) {
  return (
    <figure
      role="img"
      aria-label="Example udoso Digital Marketing marketing dashboard with traffic, leads and keyword tracking"
      className={`relative m-0 overflow-hidden rounded-2xl border border-white/15 bg-ink/70 text-white shadow-lift backdrop-blur ${className}`}
    >
      {/* Top bar */}
      <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-magenta" />
          <span className="h-2.5 w-2.5 rounded-full bg-violet" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
        </span>
        <span className="font-heading text-sm font-bold text-white">udoso Digital Marketing dashboard</span>
        <span className="ml-auto rounded-full bg-brand px-2.5 py-1 font-heading text-[11px] font-bold uppercase tracking-wider text-white">
          Example dashboard
        </span>
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        {/* KPI cards: labels only */}
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {kpis.map((k) => (
            <div key={k.label} className="min-w-0 rounded-xl border border-white/10 bg-white/5 p-2.5 sm:p-3">
              <Icon name={k.icon} gradient width={22} height={22} strokeWidth={2} />
              <p className="mt-2 font-heading text-[11px] font-bold leading-tight text-white min-[400px]:text-[12px] sm:text-[13px]">{k.label}</p>
              <svg viewBox="0 0 80 20" className="mt-2 h-4 w-full" aria-hidden="true">
                <path
                  d="M2 17 C 14 15, 22 12, 32 12 S 52 7, 62 6 S 74 3, 78 2"
                  fill="none"
                  stroke="url(#udoso-icon-gradient)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          ))}
        </div>

        {/* Bar chart */}
        <div className="rounded-xl border border-white/10 bg-white/5 p-3 sm:p-4">
          <div className="flex items-center justify-between">
            <p className="font-heading text-[13px] font-bold text-white">Organic traffic</p>
            <p className="text-[12px] text-white/70">Monthly view</p>
          </div>
          <svg viewBox="0 0 240 90" preserveAspectRatio="none" className="mt-3 h-24 w-full sm:h-28" aria-hidden="true">
            <defs>
              <linearGradient id="udoso-bar-gradient" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0" stopColor="#6900AD" />
                <stop offset="0.55" stopColor="#A855F7" />
                <stop offset="1" stopColor="#D946EF" />
              </linearGradient>
            </defs>
            {bars.map((h, i) => (
              <rect key={i} x={4 + i * 19.6} y={90 - h * 0.9} width="12" height={h * 0.9} rx="4" fill="url(#udoso-bar-gradient)" />
            ))}
          </svg>
        </div>

        {/* Keyword rows: no ranking positions */}
        <div className="rounded-xl border border-white/10 bg-white/5 p-3 sm:p-4">
          <p className="font-heading text-[13px] font-bold text-white">Keyword tracking</p>
          <ul className="mt-2 divide-y divide-white/10">
            {keywords.map((kw) => (
              <li key={kw} className="flex items-center justify-between gap-3 py-2 text-[13px]">
                <span className="text-white/85">{kw}</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-white/85">
                  <Icon name="check" width={12} height={12} strokeWidth={3} />
                  Tracked
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </figure>
  );
}
