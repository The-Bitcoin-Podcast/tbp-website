import type { PriceVisual, Visual } from "@/lib/newsletter";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** "2026-11-08" as "Nov 8". */
const shortDay = (iso: string) => `${MONTHS[Number(iso.slice(5, 7)) - 1]} ${Number(iso.slice(8, 10))}`;
const usd = (value: number) =>
  `$${value.toLocaleString("en-US", { maximumFractionDigits: value >= 1000 ? 0 : 2 })}`;
/** Axis prices: $74K above ten thousand, $2,100 below. */
const usdTick = (value: number) => (value >= 10000 ? `$${Math.round(value / 1000)}K` : usd(value));

/** A round step that gives four to six gridlines across the price range. */
function niceStep(range: number) {
  const raw = range / 5;
  const power = 10 ** Math.floor(Math.log10(raw));
  return ([1, 2, 5, 10].find((m) => m * power >= raw) ?? 10) * power;
}

/** Daily closes from Coinbase, on a price scale that fits the range rather than starting at zero. */
function PriceChart({ visual, tone }: { visual: PriceVisual; tone: string }) {
  const days = visual.days ?? [];
  const first = days[0];
  const last = days[days.length - 1];
  const closes = days.map((d) => d.close);
  const step = niceStep(Math.max(...closes) - Math.min(...closes));
  const lo = Math.floor(Math.min(...closes) / step) * step;
  const hi = Math.ceil(Math.max(...closes) / step) * step;
  const ticks: number[] = [];
  for (let v = lo; v <= hi + step / 2; v += step) ticks.push(v);
  // The line uses 8% to 86% of the height so mark labels fit above and below it.
  const x = (n: number) => (n / (days.length - 1)) * 100;
  const y = (v: number) => 86 - ((v - lo) / (hi - lo || 1)) * 78;
  const path = days.map((d, n) => `${n === 0 ? "M" : "L"}${x(n)} ${y(d.close)}`).join(" ");
  const area = `${path} L100 100 L0 100 Z`;
  const change = (last.close / first.close - 1) * 100;
  const changeText = `${change >= 0 ? "+" : "−"}${Math.abs(change).toFixed(1)}%`;
  const marks = (visual.marks ?? []).map((mark) => {
    const n = days.findIndex((d) => d.date === mark.date);
    const close = days[n].close;
    // A dip gets its label underneath, so the text sits clear of the line.
    const dip =
      close <= (days[n - 1]?.close ?? Infinity) && close <= (days[n + 1]?.close ?? Infinity);
    return { ...mark, n, close, dip };
  });
  // Date labels at both ends and the middle.
  const labelled = [0, Math.round((days.length - 1) / 2), days.length - 1];
  const market = visual.product.split("-")[0];

  return (
    <figure className={tone}>
      {visual.title && <figcaption className="nl-label mb-5">{visual.title}</figcaption>}
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
        <div>
          <p className="nl-number text-[clamp(2.25rem,6vw,3.5rem)]">{usd(last.close)}</p>
          <p className="nl-label mt-2">
            {market} close, {shortDay(last.date)}
          </p>
        </div>
        <div className="sm:text-right">
          <p className={`nl-number text-[clamp(1.5rem,3.6vw,2.25rem)] ${change < 0 ? "nl-hot" : ""}`}>
            {changeText}
          </p>
          <p className="nl-label mt-2">Since {shortDay(first.date)} close</p>
        </div>
      </div>
      <div className="nl-price mt-12">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          {ticks.map((t) => (
            <line key={t} x1="0" x2="100" y1={y(t)} y2={y(t)} className="nl-grid" />
          ))}
          <path d={area} className="nl-line-area" />
          <path d={path} className="nl-line-path nl-price-path" vectorEffect="non-scaling-stroke" />
        </svg>
        {ticks.map((t) => (
          <span key={t} className="nl-price-tick" style={{ top: `${y(t)}%` }}>
            {usdTick(t)}
          </span>
        ))}
        {marks.map((m) => (
          <div
            key={m.date}
            className="nl-price-mark"
            style={{ left: `${x(m.n)}%`, top: `${y(m.close)}%` }}
            data-place={m.dip ? "below" : "above"}
            data-edge={x(m.n) < 15 ? "start" : x(m.n) > 85 ? "end" : undefined}
          >
            <i aria-hidden />
            <span className="nl-number text-lg sm:text-2xl">{usd(m.close)}</span>
            <span className="nl-label !text-[0.62rem]">
              {m.label}, {shortDay(m.date)}
            </span>
          </div>
        ))}
        <span className="nl-price-end" style={{ top: `${y(last.close)}%` }} aria-hidden />
      </div>
      <div className="nl-line-labels">
        {labelled.map((n, i) => (
          <span
            key={n}
            style={{ left: `${x(n)}%` }}
            data-edge={i === 0 ? "start" : i === labelled.length - 1 ? "end" : undefined}
          >
            {shortDay(days[n].date)}
          </span>
        ))}
      </div>
      {visual.note && <p className="nl-note mt-5">{visual.note}</p>}
      <p className="nl-label nl-credit mt-4">Source: Coinbase, daily close</p>
    </figure>
  );
}

/**
 * A graphic attached to a newsletter story. Everything is plain HTML and CSS
 * set in the site's display and mono fonts, so the figures stay sharp at any
 * size and can be selected and read aloud like text.
 */
export function IssueVisual({ visual, dark = false }: { visual: Visual; dark?: boolean }) {
  const tone = dark ? "nl-figure nl-figure-dark" : "nl-figure";

  if (visual.type === "price") return <PriceChart visual={visual} tone={tone} />;

  if (visual.type === "stats") {
    return (
      <figure className={tone}>
        <dl
          className="grid gap-x-8 gap-y-6"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))" }}
        >
          {visual.items.map((item) => (
            <div key={item.label}>
              <dd className="nl-number text-[clamp(2rem,4.6vw,2.75rem)]">{item.value}</dd>
              <dt className="nl-label mt-2">{item.label}</dt>
            </div>
          ))}
        </dl>
      </figure>
    );
  }

  if (visual.type === "bars") {
    const max = Math.max(...visual.items.map((item) => item.value));
    return (
      <figure className={tone}>
        {visual.title && <figcaption className="nl-label mb-5">{visual.title}</figcaption>}
        <div className="space-y-4">
          {visual.items.map((item) => (
            <div key={item.label}>
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-sm font-medium">{item.label}</span>
                <span className="nl-number text-2xl sm:text-3xl">{item.display}</span>
              </div>
              <div className="nl-track mt-2">
                <div
                  className={item.highlight ? "nl-bar nl-bar-hot" : "nl-bar"}
                  style={{ width: `${Math.max(2, (item.value / max) * 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
        {visual.note && <p className="nl-note mt-5">{visual.note}</p>}
      </figure>
    );
  }

  if (visual.type === "share") {
    return (
      <figure className={tone}>
        <div className="flex flex-wrap items-end gap-x-6 gap-y-2">
          <span className="nl-number text-[clamp(3rem,9vw,5rem)]">{visual.display}</span>
          <figcaption className="max-w-sm pb-2 text-sm font-medium leading-snug">
            {visual.label}
          </figcaption>
        </div>
        <div className="nl-track mt-5 h-4">
          <div className="nl-bar nl-bar-hot" style={{ width: `${visual.percent}%` }} />
        </div>
        {visual.rest && <p className="nl-note mt-3">{visual.rest}</p>}
      </figure>
    );
  }

  if (visual.type === "donut") {
    const total = visual.items.reduce((sum, item) => sum + item.value, 0);
    const R = 42;
    const C = 2 * Math.PI * R;
    let offset = 0;
    return (
      <figure className={tone}>
        {visual.title && <figcaption className="nl-label mb-5">{visual.title}</figcaption>}
        <div className="flex flex-col items-center gap-8 sm:flex-row sm:gap-10">
          <div className="relative w-[200px] shrink-0">
            <svg viewBox="0 0 100 100" className="block w-full -rotate-90" aria-hidden>
              {visual.items.map((item, n) => {
                const length = (item.value / total) * C;
                // A hairline gap between slices keeps neighbours apart.
                const dash = `${Math.max(0, length - 0.8)} ${C}`;
                const el = (
                  <circle
                    key={item.label}
                    cx="50"
                    cy="50"
                    r={R}
                    fill="none"
                    strokeWidth="14"
                    strokeDasharray={dash}
                    strokeDashoffset={-offset}
                    className={`nl-slice nl-slice-${Math.min(n, 4)}`}
                  />
                );
                offset += length;
                return el;
              })}
            </svg>
            {visual.center && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="nl-number text-[1.9rem]">{visual.center.value}</span>
                {visual.center.label && (
                  <span className="nl-label mt-1 max-w-[110px] !text-[0.6rem] !tracking-[0.1em]">
                    {visual.center.label}
                  </span>
                )}
              </div>
            )}
          </div>
          <ul className="w-full min-w-0 flex-1">
            {visual.items.map((item, n) => (
              <li key={item.label} className="nl-legend-row">
                <span className={`nl-swatch nl-slice-${Math.min(n, 4)}`} aria-hidden />
                <span className="min-w-0 flex-1 text-sm font-medium leading-snug">{item.label}</span>
                <span className="nl-number text-xl sm:text-2xl">{item.display}</span>
              </li>
            ))}
          </ul>
        </div>
        {visual.note && <p className="nl-note mt-5">{visual.note}</p>}
      </figure>
    );
  }

  if (visual.type === "columns") {
    const max = Math.max(...visual.items.map((item) => item.value));
    return (
      <figure className={tone}>
        {visual.title && <figcaption className="nl-label mb-5">{visual.title}</figcaption>}
        <div className="nl-columns">
          {visual.items.map((item) => (
            <div key={item.label} className="nl-column">
              <span className="nl-number text-base sm:text-2xl">{item.display}</span>
              <div
                className={item.highlight ? "nl-col nl-bar-hot" : "nl-col"}
                style={{ height: `calc((100% - 3rem) * ${Math.max(0.015, item.value / max)})` }}
              />
            </div>
          ))}
        </div>
        <div className="nl-columns-labels">
          {visual.items.map((item) => (
            <span key={item.label}>{item.label}</span>
          ))}
        </div>
        {visual.note && <p className="nl-note mt-5">{visual.note}</p>}
      </figure>
    );
  }

  if (visual.type === "line") {
    const max = Math.max(...visual.points.map((point) => point.value));
    const last = visual.points.length - 1;
    // Chart box in viewBox units. Points sit between 6% and 94% across so the
    // end labels have room; the line never touches the top edge.
    const pts = visual.points.map((point, n) => ({
      ...point,
      px: 6 + (point.x ?? (last === 0 ? 0.5 : n / last)) * 88,
      py: 100 - (point.value / max) * 78,
    }));
    // End points hug the chart edge; a point crowded by its right neighbour leans left.
    const edgeOf = (n: number) =>
      n === 0
        ? "start"
        : n === last || pts[n + 1].px - pts[n].px < 28
          ? "end"
          : undefined;
    const path = pts.map((p, n) => `${n === 0 ? "M" : "L"}${p.px} ${p.py}`).join(" ");
    const area = `${path} L${pts[last].px} 100 L${pts[0].px} 100 Z`;
    return (
      <figure className={tone}>
        {visual.title && <figcaption className="nl-label mb-5">{visual.title}</figcaption>}
        <div className="nl-line">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
            {[25, 50, 75].map((y) => (
              <line key={y} x1="0" x2="100" y1={y} y2={y} className="nl-grid" />
            ))}
            <path d={area} className="nl-line-area" />
            <path d={path} className="nl-line-path" vectorEffect="non-scaling-stroke" />
          </svg>
          {pts.map((p, n) => (
            <div
              key={p.label}
              className="nl-line-point"
              style={{ left: `${p.px}%`, top: `${p.py}%` }}
              data-edge={edgeOf(n)}
            >
              <span className="nl-number text-lg sm:text-3xl">{p.display}</span>
              <i aria-hidden />
            </div>
          ))}
        </div>
        <div className="nl-line-labels">
          {pts.map((p, n) => (
            <span
              key={p.label}
              style={{ left: `${p.px}%` }}
              data-edge={edgeOf(n)}
            >
              {p.label}
            </span>
          ))}
        </div>
        {visual.note && <p className="nl-note mt-5">{visual.note}</p>}
      </figure>
    );
  }

  return (
    <figure className={tone}>
      {visual.title && <figcaption className="nl-label mb-5">{visual.title}</figcaption>}
      <ol
        className="nl-steps grid gap-6"
        style={{ gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))" }}
      >
        {visual.items.map((item) => (
          <li key={item.when}>
            <span className="nl-step-dot" aria-hidden />
            <p className="nl-number mt-3 text-xl sm:text-2xl">{item.when}</p>
            <p className="mt-1 text-sm leading-snug opacity-80">{item.what}</p>
          </li>
        ))}
      </ol>
    </figure>
  );
}
