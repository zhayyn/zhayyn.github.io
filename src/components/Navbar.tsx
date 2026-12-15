import { Github, Terminal } from 'lucide-react';
import type { ProfileData } from '../types/portfolio';

interface NavbarProps {
  profile: ProfileData;
}

const NAV_LINKS = [
  { href: '#projects', label: 'Proyek' },
  { href: '#capabilities', label: 'Keahlian' },
  { href: '#about', label: 'Tentang' },
  { href: '#contact', label: 'Kontak' },
];

export function Navbar({ profile }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#090D16]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-slate-100 hover:text-sky-300 transition-colors"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700/80 bg-[#0F1624] text-sky-400">
            <Terminal className="h-4 w-4" />
          </span>
          <span className="font-mono">{profile.handle}</span>
        </a>

        <nav className="hidden items-center gap-6 text-sm text-slate-300 sm:flex" aria-label="Navigasi utama">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-sky-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={profile.contact.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-[#0F1624] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/60 hover:text-white"
        >
          <Github className="h-3.5 w-3.5" />
          <span>@{profile.username}</span>
        </a>
      </div>
    </header>
  );
}
