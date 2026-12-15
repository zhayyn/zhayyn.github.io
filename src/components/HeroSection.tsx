import { ArrowDownRight, Github, MapPin } from 'lucide-react';
import type { ProfileData } from '../types/portfolio';

interface HeroSectionProps {
  profile: ProfileData;
}

export function HeroSection({ profile }: HeroSectionProps) {
  return (
    <section id="top" className="mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20">
      <div className="max-w-3xl">
        <div className="mb-5 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-300">
          <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
          <span>{profile.availability}</span>
        </div>

        <div className="mb-3 flex flex-wrap items-center gap-3 text-sm text-slate-400">
          <span className="font-mono text-sky-400">@{profile.username}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-slate-400" />
            {profile.location}
          </span>
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
          {profile.name}
        </h1>
        <p className="mt-2 font-mono text-base font-medium text-sky-400 sm:text-lg">
          {profile.roleHeadline}
        </p>

        <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
          {profile.heroSummary}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3.5">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-lg bg-sky-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-300 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 focus:ring-offset-[#090D16]"
          >
            <span>Lihat Proyek</span>
            <ArrowDownRight className="h-4 w-4" />
          </a>

          <a
            href={profile.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#0F1624] px-5 py-2.5 text-sm font-medium text-slate-100 transition-colors hover:border-slate-500 hover:bg-slate-800/80"
          >
            <Github className="h-4 w-4" />
            <span>GitHub</span>
          </a>
        </div>
      </div>

      <dl className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {profile.metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-xl border border-slate-800/90 bg-[#0F1624]/90 px-4 py-3.5"
          >
            <dt className="text-xs font-medium text-slate-400">{metric.label}</dt>
            <dd className="mt-1 font-mono text-base font-semibold text-slate-100 sm:text-lg">
              {metric.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
