import type { ProfileData } from '../types/portfolio';

interface AboutTimelineSectionProps {
  profile: ProfileData;
}

export function AboutTimelineSection({ profile }: AboutTimelineSectionProps) {
  return (
    <section id="about" className="mx-auto max-w-6xl border-t border-slate-800/80 px-4 py-16 sm:px-6">
      <div>
        <p className="font-mono text-xs font-medium uppercase tracking-wider text-sky-400">
          03 // About & Engineering Timeline
        </p>
        <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Ringkasan Perjalanan & Prinsip Kerja
        </h2>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
            {profile.aboutNarrative}
          </p>

          <div className="space-y-3">
            {profile.principles.map((principle) => (
              <div
                key={principle.title}
                className="rounded-xl border border-slate-800 bg-[#0F1624] p-4"
              >
                <h3 className="font-mono text-sm font-semibold text-sky-300">
                  {principle.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-400 sm:text-sm">
                  {principle.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <ol className="relative space-y-6 border-l border-slate-800 pl-6">
            {profile.timeline.map((step) => (
              <li key={step.period} className="relative">
                <span
                  className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-[#090D16] bg-sky-400"
                  aria-hidden="true"
                />
                <div className="rounded-xl border border-slate-800 bg-[#0F1624] p-5">
                  <span className="font-mono text-xs font-medium text-emerald-300">
                    {step.period}
                  </span>
                  <h3 className="mt-1 text-base font-semibold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.detail}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {step.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-slate-800 bg-[#090D16] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
