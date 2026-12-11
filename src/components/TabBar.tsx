import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Briefcase, Compass, Flag, Home, Mail } from 'lucide-react';
import { haptic, platform } from '@/lib/platform';

const TABS = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/work', label: 'Work', icon: Briefcase },
  { to: '/how-i-work', label: 'Method', icon: Compass },
  { to: '/story', label: 'Story', icon: Flag },
  { to: '/contact', label: 'Contact', icon: Mail },
];

const isActive = (path: string, to: string) => (to === '/' ? path === '/' : path === to || path.startsWith(`${to}/`));

/**
 * Native-style bottom navigation, shown below 1024px.
 * iOS: translucent blurred tab bar, tinted icon + label (UITabBar).
 * Android & others: Material 3 navigation bar with a pill indicator.
 * Both sit on the home-indicator / gesture-bar safe area.
 */
export function TabBar() {
  const { pathname } = useLocation();
  const ios = platform === 'ios';

  return (
    <nav
      aria-label="Main"
      className={`fixed inset-x-0 bottom-0 z-40 lg:hidden ${ios ? 'tabbar-ios' : 'tabbar-android'}`}
      style={{ paddingBottom: 'var(--safe-bottom)' }}
    >
      <ul className="mx-auto flex max-w-xl" style={{ height: ios ? 'var(--tabbar-h)' : 'calc(var(--tabbar-h) + 12px)' }}>
        {TABS.map(({ to, label, icon: Icon }) => {
          const active = isActive(pathname, to);
          return (
            <li key={to} className="flex-1">
              <NavLink
                to={to}
                onClick={() => !ios && haptic()}
                aria-current={active ? 'page' : undefined}
                className="flex h-full flex-col items-center justify-center gap-1"
              >
                {ios ? (
                  <>
                    <Icon className={`h-[22px] w-[22px] transition-colors ${active ? 'text-marigold' : 'text-muted'}`} strokeWidth={active ? 2.3 : 1.8} />
                    <span className={`text-[10px] font-medium leading-none ${active ? 'text-marigold' : 'text-muted'}`}>{label}</span>
                  </>
                ) : (
                  <>
                    <span className={`m3-pill relative grid h-8 place-items-center rounded-full ${active ? 'w-16' : 'w-12'}`}>
                      {active && <motion.span layoutId="m3-pill" className="absolute inset-0 rounded-full bg-marigold/20" transition={{ type: 'spring', stiffness: 500, damping: 38 }} />}
                      <Icon className={`relative h-5 w-5 ${active ? 'text-ink' : 'text-muted'}`} strokeWidth={active ? 2.2 : 1.8} />
                    </span>
                    <span className={`text-[11px] leading-none ${active ? 'font-semibold text-ink' : 'text-muted'}`}>{label}</span>
                  </>
                )}
              </NavLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
