import { Bot, Cpu, Globe, ShieldCheck } from 'lucide-react';
import type { CapabilityGroup } from '../types/portfolio';

interface CapabilitiesSectionProps {
  capabilities: CapabilityGroup[];
}

function getDomainIcon(id: string) {
  switch (id) {
    case 'web-eng':
      return <Globe className="h-5 w-5 text-sky-400" />;
    case 'infra-devops':
      return <Cpu className="h-5 w-5 text-emerald-400" />;
    case 'ai-automation':
      return <Bot className="h-5 w-5 text-violet-400" />;
    default:
      return <ShieldCheck className="h-5 w-5 text-amber-400" />;
  }
}

export function CapabilitiesSection({ capabilities }: CapabilitiesSectionProps) {
  return (
    <section
      id="capabilities"
      className="mx-auto max-w-6xl border-t border-slate-800/80 px-4 py-16 sm:px-6"
    >
      <div>
        <p className="font-mono text-xs font-medium uppercase tracking-wider text-sky-400">
          02 // Tech Stack & Capabilities
        </p>
        <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Kemampuan Teknis per Domain
        </h2>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {capabilities.map((group) => (
          <div
            key={group.id}
            className="rounded-xl border border-slate-800 bg-[#0F1624] p-6"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#090D16]">
                {getDomainIcon(group.id)}
              </div>
              <h3 className="text-base font-semibold text-white">{group.title}</h3>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-slate-400">{group.description}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-slate-800 bg-[#090D16] px-2.5 py-1 font-mono text-xs text-slate-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
