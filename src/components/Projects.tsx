import { domains } from "@/data/content";
import { Reveal, SectionHeading } from "./Motion";

export function Projects() {
  return (
    <section id="projects" className="border-t border-line bg-charcoal" aria-labelledby="projects-title">
      <div className="mx-auto max-w-7xl px-5 py-28 md:px-10 md:py-36">
        <SectionHeading id="projects-title" eyebrow="04 — Domains" title="Where I've" accent="tested." />
        <p className="-mt-6 mb-12 max-w-2xl text-mute">
          Client and product names are kept confidential. Here is the kind of work, and what I tested.
        </p>
        <div className="grid gap-px border border-line bg-line lg:grid-cols-3">
          {domains.map((d, i) => (
            <Reveal key={d.title} delay={i * 0.1} className="group flex flex-col bg-charcoal p-8 transition-colors hover:bg-panel md:p-10">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="text-lime">{d.index}</span>
                <span className="border border-lime/40 px-2 py-0.5 text-lime">PASS</span>
              </div>
              <h3 className="mt-8 font-display text-4xl">{d.title}</h3>
              <p className="mt-4 text-mute">{d.summary}</p>
              <ul className="mt-8 space-y-2 border-t border-line pt-6 font-mono text-xs uppercase tracking-wider text-mute">
                {d.focus.map((f) => (
                  <li key={f} className="flex items-center gap-3 transition-colors group-hover:text-soft">
                    <span className="text-lime" aria-hidden>
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
