import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { playbook, principles, skills, tools } from '@/data/profile';
import { PageIntro, PageTransition, Reveal, SectionMark } from '@/components/ui';

export default function HowIWork() {
  const [open, setOpen] = useState(0);
  return (
    <PageTransition>
      <PageIntro kicker="How I work · Playbook" title={<>Army discipline, <em className="text-olive">founder</em> instincts.</>}>
        Five principles I keep coming back to, the loop I run every product through, and the tools I use.
      </PageIntro>

      <section className="page" data-ai-section="principles">
        <SectionMark n="01">Principles</SectionMark>
        <div className="mt-6 border-t border-line">
          {principles.map((p, i) => (
            <div key={p.n} className="border-b border-line">
              <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className="group flex w-full items-center gap-6 py-6 text-left">
                <span className="font-mono text-sm text-marigold">{p.n}</span>
                <span className="flex-1 font-serif text-3xl transition-colors group-hover:text-olive sm:text-4xl">{p.title}</span>
                <span className={`text-2xl text-muted transition-transform ${open === i ? 'rotate-45' : ''}`}>+</span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <span className="block max-w-2xl pb-7 pl-12 text-lg leading-relaxed text-muted">{p.body}</span>
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>

      <section className="page mt-24" data-ai-section="playbook">
        <SectionMark n="02">The loop</SectionMark>
        <div className="mt-8 grid gap-3 md:grid-cols-5">
          {playbook.map((p, i) => (
            <Reveal key={p.step} delay={i * 0.06} className="card relative p-6">
              <span className="font-mono text-xs text-marigold">0{i + 1}</span>
              <p className="mt-8 font-serif text-3xl">{p.step}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.detail}</p>
              {i < playbook.length - 1 && <span className="absolute -right-2.5 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 place-items-center rounded-full border border-line bg-paper text-[10px] text-muted md:grid">→</span>}
            </Reveal>
          ))}
        </div>
        <p className="label mt-4 text-center">↺ Learn feeds the next round of discovery</p>
      </section>

      <section className="page mt-24 grid gap-10 lg:grid-cols-2" data-ai-section="toolkit">
        <div>
          <SectionMark n="03">Skills</SectionMark>
          <div className="mt-6 flex flex-wrap gap-2">{skills.map((s) => <span key={s} className="rounded-full bg-ink px-3.5 py-1.5 text-sm text-paper">{s}</span>)}</div>
        </div>
        <div>
          <SectionMark n="04">Toolkit</SectionMark>
          <div className="mt-6 flex flex-wrap gap-2">{tools.map((t) => <span key={t} className="chip !text-sm !text-ink">{t}</span>)}</div>
        </div>
      </section>
    </PageTransition>
  );
}
