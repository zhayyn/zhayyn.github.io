import { ExternalLink, Github, Globe, Linkedin, Mail } from 'lucide-react';
import type { ProfileData } from '../types/portfolio';

interface ContactFooterProps {
  profile: ProfileData;
}

export function ContactFooter({ profile }: ContactFooterProps) {
  const hasSpecificLinkedIn =
    profile.contact.linkedin &&
    profile.contact.linkedin !== 'https://www.linkedin.com/in/';

  return (
    <footer
      id="contact"
      className="border-t border-slate-800/80 bg-[#070A12]"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-sky-400">
              04 // Connect
            </p>
            <h2 className="mt-1.5 text-xl font-bold text-white">
              Mari Berdiskusi Tentang Infrastruktur, Web, atau AI Automation
            </h2>
            <p className="mt-1.5 text-sm text-slate-400">
              {profile.name} (@{profile.username}) · {profile.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={profile.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-[#0F1624] px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/60 hover:text-white"
            >
              <Github className="h-4 w-4 text-slate-300" />
              <span>GitHub</span>
            </a>

            <a
              href={profile.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              title={
                hasSpecificLinkedIn
                  ? 'LinkedIn Profile'
                  : 'Lengkapi URL profil LinkedIn di src/data/profile.json'
              }
              className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-[#0F1624] px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/60 hover:text-white"
            >
              <Linkedin className="h-4 w-4 text-sky-400" />
              <span>LinkedIn</span>
            </a>

            <a
              href={`mailto:${profile.contact.email}`}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-[#0F1624] px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-emerald-400/60 hover:text-white"
            >
              <Mail className="h-4 w-4 text-emerald-400" />
              <span>{profile.contact.email}</span>
            </a>

            {profile.contact.website && (
              <a
                href={profile.contact.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-[#0F1624] px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-slate-600 hover:text-white"
              >
                <Globe className="h-4 w-4 text-slate-400" />
                <span>Juru Website</span>
                <ExternalLink className="h-3 w-3 opacity-70" />
              </a>
            )}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-slate-800/70 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {profile.name} · Built with React, TypeScript & Tailwind CSS.</p>
          <p className="font-mono">Deployed via GitHub Pages Actions</p>
        </div>
      </div>
    </footer>
  );
}
