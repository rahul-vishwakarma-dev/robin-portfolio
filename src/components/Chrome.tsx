import { Link, NavLink } from 'react-router-dom';
import { Briefcase, Compass, Home, Mail, Moon, Search, Sun, Flag } from 'lucide-react';
import { profile } from '@/data/profile';
import { useTheme } from '@/lib/theme';

const LINKS = [
  { to: '/work', label: 'Work' },
  { to: '/how-i-work', label: 'How I work' },
  { to: '/journey', label: 'Journey' },
  { to: '/story', label: 'Story' },
];

const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);

export function Nav({ onSearch }: { onSearch: () => void }) {
  const { theme, toggle } = useTheme();
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/80 backdrop-blur-md">
      <div className="page flex h-16 items-center justify-between gap-4">
        <Link to="/" className="group flex items-baseline gap-2" aria-label="Robin Bisht, home">
          <span className="font-serif text-2xl italic leading-none">Robin Bisht</span>
          <span className="h-1.5 w-1.5 rounded-full bg-marigold transition-transform group-hover:scale-150" />
          <span className="label hidden md:inline">Product Manager</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `rounded-full px-3.5 py-1.5 text-sm transition-colors ${isActive ? 'bg-ink text-paper' : 'text-muted hover:text-ink'}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button onClick={onSearch} className="flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-sm text-muted transition-colors hover:border-ink hover:text-ink" aria-label="Search the site">
            <Search className="h-4 w-4" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden rounded border border-line px-1.5 font-mono text-[10px] sm:inline">{isMac ? '⌘' : 'Ctrl'} K</kbd>
          </button>
          <button onClick={toggle} className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-ink hover:text-ink" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <Link to="/contact" className="btn-ink hidden !py-2 sm:inline-flex">Let’s talk</Link>
        </div>
      </div>
    </header>
  );
}

const DOCK = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/work', label: 'Work', icon: Briefcase },
  { to: '/how-i-work', label: 'Method', icon: Compass },
  { to: '/story', label: 'Story', icon: Flag },
  { to: '/contact', label: 'Contact', icon: Mail },
];

export function MobileDock() {
  return (
    <nav className="fixed inset-x-3 bottom-3 z-40 flex justify-around rounded-2xl border border-line bg-card/85 px-1 py-1.5 shadow-[0_12px_40px_-16px_rgb(0_0_0/0.35)] backdrop-blur-lg lg:hidden" aria-label="Mobile">
      {DOCK.map(({ to, label, icon: Icon }) => (
        <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `flex flex-1 flex-col items-center gap-0.5 rounded-xl py-1.5 text-[10px] ${isActive ? 'bg-ink text-paper' : 'text-muted'}`}>
          <Icon className="h-[18px] w-[18px]" />
          {label}
        </NavLink>
      ))}
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line pb-28 pt-12 lg:pb-12">
      <div className="page grid gap-8 sm:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <p className="font-serif text-3xl italic">Robin Bisht</p>
          <p className="mt-2 max-w-sm text-sm text-muted">Product manager. Army veteran. Founder. Ironman. Building products people actually need, from {profile.location}.</p>
        </div>
        <div className="space-y-2 text-sm">
          <p className="label mb-3">Explore</p>
          {LINKS.map((l) => <Link key={l.to} to={l.to} className="block text-muted hover:text-ink">{l.label}</Link>)}
        </div>
        <div className="space-y-2 text-sm">
          <p className="label mb-3">Reach</p>
          <a href={`mailto:${profile.email}`} className="block text-muted hover:text-ink">{profile.email}</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="block text-muted hover:text-ink">LinkedIn</a>
          <a href={profile.resume} target="_blank" rel="noreferrer" className="block text-muted hover:text-ink">Resume (PDF)</a>
        </div>
      </div>
      <div className="page mt-10 flex flex-wrap justify-between gap-2 label">
        <span>© {new Date().getFullYear()} Robin Bisht</span>
        <span>{profile.coords}</span>
      </div>
    </footer>
  );
}
