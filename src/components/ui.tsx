import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** "§ 02 · Discovery" style section marker used across the site. */
export function SectionMark({ n, children }: { n?: string; children: ReactNode }) {
  return (
    <div className="label flex items-center gap-3">
      {n && <span className="text-marigold">§ {n}</span>}
      <span>{children}</span>
      <span className="h-px flex-1 bg-line" />
    </div>
  );
}

export function ArrowLink({ to, children, className = '' }: { to: string; children: ReactNode; className?: string }) {
  const inner = (
    <>
      <span className="border-b border-transparent transition-colors group-hover:border-ink">{children}</span>
      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </>
  );
  const cls = `group inline-flex items-center gap-1 text-sm font-medium ${className}`;
  return to.startsWith('http') || to.startsWith('mailto') || to.endsWith('.pdf') ? (
    <a href={to} target="_blank" rel="noreferrer" className={cls}>{inner}</a>
  ) : (
    <Link to={to} className={cls}>{inner}</Link>
  );
}

export function PageIntro({ kicker, title, children }: { kicker: string; title: ReactNode; children?: ReactNode }) {
  return (
    <header className="page pb-10 pt-14 sm:pt-20">
      <Reveal>
        <p className="label mb-6">{kicker}</p>
        <h1 className="display max-w-4xl text-5xl sm:text-7xl">{title}</h1>
        {children && <div className="mt-6 max-w-2xl text-lg text-muted">{children}</div>}
      </Reveal>
    </header>
  );
}

export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="pb-24"
    >
      {children}
    </motion.main>
  );
}
