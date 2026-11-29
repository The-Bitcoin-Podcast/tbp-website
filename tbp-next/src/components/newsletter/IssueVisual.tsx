import type { Visual } from "@/lib/newsletter";

/**
 * A graphic attached to a newsletter story. Everything is plain HTML and CSS
 * set in the site's display and mono fonts, so the figures stay sharp at any
 * size and can be selected and read aloud like text.
 */
export function IssueVisual({ visual, dark = false }: { visual: Visual; dark?: boolean }) {
  const tone = dark ? "nl-figure nl-figure-dark" : "nl-figure";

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
