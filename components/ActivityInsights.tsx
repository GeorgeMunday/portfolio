import { ACCOUNTS, CAL_START } from "@/lib/data";

const MN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const day = (i: number) => { const d = new Date(CAL_START + "T12:00:00"); d.setDate(d.getDate() + i); return d; };

// Contributions per calendar month, personal and work kept apart.
function byMonth() {
  const m = new Map<string, { label: string; p: number; w: number }>();
  ACCOUNTS.p.days.forEach((n, i) => {
    const d = day(i), k = `${d.getFullYear()}-${d.getMonth()}`;
    const e = m.get(k) ?? { label: `${MN[d.getMonth()]}${d.getMonth() === 0 || m.size === 0 ? ` ${String(d.getFullYear()).slice(2)}` : ""}`, p: 0, w: 0 };
    e.p += n; e.w += ACCOUNTS.w.days[i]; m.set(k, e);
  });
  return [...m.values()];
}

function stats(days: number[]) {
  let run = 0, best = 0;
  for (const n of days) { run = n ? run + 1 : 0; best = Math.max(best, run); }
  return { total: days.reduce((a, b) => a + b, 0), active: days.filter(Boolean).length, best, peak: Math.max(...days) };
}

export default function ActivityInsights() {
  const months = byMonth();
  const max = Math.max(...months.map((m) => m.p + m.w));
  const top = months.reduce((a, b) => (a.p + a.w >= b.p + b.w ? a : b));
  const rows = (["p", "w", "c"] as const).map((k) => ({ k, n: ACCOUNTS[k].n, ...stats(ACCOUNTS[k].days) }));

  return (
    <>
      <section className="card"><div className="sec" style={{ paddingBottom: 20 }}>
        <h2>Contributions by month</h2>
        <div className="sub">Busiest month: {top.label.split(" ")[0]}, with {top.p + top.w} contributions</div>
        <div className="mb" role="img" aria-label="Bar chart of contributions per month, personal and work">
          {months.map((m, i) => (
            <div className="mbc" key={i} title={`${m.label}: ${m.p} personal, ${m.w} work`}>
              <span className="mbv">{m.p + m.w || ""}</span>
              <div className="mbs">
                <i className="w" style={{ height: `${(m.w / max) * 100}%` }} />
                <i className="p" style={{ height: `${(m.p / max) * 100}%` }} />
              </div>
              <span className="mbl">{m.label}</span>
            </div>
          ))}
        </div>
        <div className="mk"><span><i className="p" />Personal</span><span><i className="w" />Work</span></div>
      </div></section>

      <section className="card"><div className="sec" style={{ paddingBottom: 20 }}>
        <h2>Accounts compared</h2>
        <div className="sub">Same 12 months, both GitHub accounts</div>
        <div className="tw">
          <table className="at">
            <thead><tr><th scope="col">Account</th><th scope="col">Contributions</th><th scope="col">Active days</th><th scope="col">Longest streak</th><th scope="col">Busiest day</th></tr></thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.k} className={r.k === "c" ? "tot" : ""}>
                  <th scope="row">{r.n}</th><td>{r.total}</td><td>{r.active}</td><td>{r.best} days</td><td>{r.peak}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="hn">The work account started in September 2026 and is mostly private repositories, so GitHub shows how much, not where.</p>
      </div></section>
    </>
  );
}
