import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { major, minor, evidence, outcome, domain, facts, tracks, path, EMAIL } from "../data/content";

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mt-10 first:mt-0">
    <h3 className="text-[15px] font-semibold tracking-[-0.01em]">{title}</h3>
    <div className="mt-1 h-px w-full bg-[color:var(--screen-line)]" />
    <div className="mt-5">{children}</div>
  </section>
);

export function WorkPanel() {
  return (
    <>
      <h2 className="text-3xl font-semibold tracking-[-0.035em] md:text-5xl">
        What I am building
      </h2>
      <p className="mt-3 max-w-[58ch] text-[16px] leading-relaxed text-[color:var(--on-void-2)]">
        NeuroPop, an app for people after a stroke, is what I&apos;m building
        now. Neuro Ad Analyzer came before it.
      </p>

      <Section title="Now">
        <ul className="grid gap-5 sm:grid-cols-2">
          {/* NeuroPop */}
          <li className="card-surface overflow-hidden rounded-xl border border-[color:var(--screen-line)] sm:col-span-2">
            <div className="grid sm:grid-cols-2">
              <Image
                src={major[0].cover}
                alt={`${major[0].name} interface`}
                width={1280}
                height={800}
                className="h-full w-full object-cover"
              />
              <div className="p-5">
                <div className="mono flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-[color:var(--on-void-2)]">
                  <span className="strong">{evidence[major[0].slug]}</span>
                  <span>{major[0].year}</span>
                </div>
                <h4 className="mt-1.5 text-xl font-semibold tracking-[-0.02em]">
                  {major[0].name}
                </h4>
                <p className="mt-2 text-[14px] leading-relaxed">{outcome[major[0].slug]}</p>
                <div className="-mx-2 mt-2 flex flex-wrap items-center gap-1 text-[12px]">
                  <a
                    href={`/work/${major[0].slug}`}
                    className="wash rounded-md px-2 py-2 underline decoration-[color:var(--on-void-2)] underline-offset-4 transition-colors hover:decoration-[color:var(--on-void)]"
                  >
                    Read the case
                  </a>
                  <a
                    href={major[0].externalLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="wash inline-flex items-center gap-1 rounded-md px-2 py-2 text-[color:var(--on-void-2)] transition-colors hover:text-[color:var(--on-void)]"
                  >
                    {domain(major[0])} <ArrowUpRight size={12} strokeWidth={1.5} />
                  </a>
                </div>
              </div>
            </div>
          </li>

        </ul>
      </Section>

      <Section title="Also built">
        <ul>
          {minor.map((p) => (
            <li key={p.slug} className="border-t border-[color:var(--screen-line)]">
              <div className="grid gap-1 py-4 md:grid-cols-[11rem_1fr_8rem] md:items-baseline md:gap-6">
                <span className="text-[15px] font-semibold tracking-[-0.01em]">{p.name}</span>
                <span className="text-[13.5px] leading-relaxed text-[color:var(--on-void-2)]">
                  {outcome[p.slug]}
                </span>
                <a
                  href={p.externalLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mono wash inline-flex items-center gap-1 rounded-md px-2 py-2 text-[11px] text-[color:var(--on-void-2)] transition-colors hover:text-[color:var(--on-void)] md:justify-self-end"
                >
                  Open <ArrowUpRight size={11} strokeWidth={1.5} />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}

/** One track: a lane label, the thing, its live status, and who it is for. */
function Track({ t }: { t: (typeof tracks)[number] }) {
  return (
    <div>
      <span className="mono block text-[10.5px] uppercase tracking-[0.18em] text-[color:var(--on-void-2)]">
        {t.lane}
      </span>
      <h3 className="mt-1 text-[20px] font-semibold tracking-[-0.02em]">{t.title}</h3>
      <span className="mono mt-2 inline-flex items-center gap-2 rounded-full border border-[color:var(--accent)]/35 px-2.5 py-1 text-[10.5px] text-[color:var(--accent-ink)]">
        <span className="h-[6px] w-[6px] rounded-full bg-[color:var(--accent)]" />
        {t.status}
      </span>
      <p className="mt-3 text-[14px] leading-relaxed text-[color:var(--on-void-2)]">{t.body}</p>
      <p className="mt-2.5 text-[14px] leading-relaxed">{t.ask}</p>
    </div>
  );
}

export function AboutPanel() {
  return (
    <>
      <h2 className="text-3xl font-semibold tracking-[-0.035em] md:text-5xl">
        Neuroscience + AI
      </h2>
      <p className="mt-3 max-w-[56ch] text-[16px] leading-relaxed text-[color:var(--on-void-2)]">
        I studied neuroscience at UCL, spent three years building AI at IBM, and
        now I&apos;m building an app for people after a stroke.
      </p>

      <ol className="relative mt-8 border-l border-[color:var(--screen-line)] pl-6">
        {path.map((e) => (
          <li key={e.when} className="relative pb-6">
            <span className="absolute -left-[26px] top-[7px] h-2 w-2 rounded-full bg-[color:var(--screen-line)]" />
            <span className="mono block text-[11px] text-[color:var(--on-void-2)]">{e.when}</span>
            <span className="mt-0.5 block text-[15px] font-semibold tracking-[-0.01em]">
              {e.what}
            </span>
            <p className="mt-1 max-w-[58ch] text-[13.5px] leading-relaxed text-[color:var(--on-void-2)]">
              {e.body}
            </p>
          </li>
        ))}
      </ol>

      <div className="grid gap-8 border-t border-[color:var(--accent)]/25 pt-7">
        {tracks.map((t) => (
          <Track key={t.title} t={t} />
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href={`mailto:${EMAIL}`}
          className="cta inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-medium transition-transform hover:scale-[1.03] active:translate-y-px"
        >
          Email me <ArrowUpRight size={14} strokeWidth={1.5} />
        </a>
        <a
          href="/resume"
          className="cta-ghost rounded-full px-5 py-2.5 text-[13px] font-medium transition-colors active:translate-y-px"
        >
          The full CV
        </a>
      </div>

      <Section title="On paper">
        <dl className="mono grid gap-x-10 text-[13px] sm:grid-cols-2">
          {facts.map(([k, v]) => (
            <div
              key={k}
              className="flex items-baseline justify-between gap-5 border-b border-[color:var(--screen-line)] py-2.5"
            >
              <dt className="text-[color:var(--on-void-2)]">{k}</dt>
              <dd className="text-right">{v}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  );
}
