import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText } from 'lucide-react';
import { caseStudies, ironman, metrics, playbook, profile } from '@/data/profile';
import { ArrowLink, PageTransition, Reveal, SectionMark } from '@/components/ui';

/** The hero's signature: a product brief that cycles through Robin's work. */
function LiveBrief() {
  const briefs = caseStudies.slice(0, 3);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((n) => (n + 1) % briefs.length), 5200);
    return () => clearInterval(t);
  }, [paused, briefs.length]);
  const c = briefs[i];
  const rows = [
    { k: 'Problem', v: c.problem },
    { k: 'Bet', v: c.decisions[0].call },
    { k: 'Outcome', v: c.outcomes[0] },
  ];

  return (
    <div className="card relative overflow-hidden p-5 sm:p-6" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="flex items-center justify-between">
        <p className="label">Product brief · {String(i + 1).padStart(2, '0')}/{String(briefs.length).padStart(2, '0')}</p>
        <div className="flex gap-1.5" role="tablist" aria-label="Choose a brief">
          {briefs.map((b, n) => (
            <button key={b.slug} role="tab" aria-selected={n === i} aria-label={b.title} onClick={() => setI(n)} className={`h-1.5 rounded-full transition-all ${n === i ? 'w-6 bg-marigold' : 'w-1.5 bg-line hover:bg-muted'}`} />
          ))}
        </div>
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={c.slug} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35 }}>
          <p className="mt-5 text-xs text-muted">{c.org.split(' (')[0]}</p>
          <h3 className="mt-1 font-serif text-3xl leading-tight">{c.title}</h3>
          <dl className="mt-5 space-y-3">
            {rows.map((r) => (
              <div key={r.k} className="grid grid-cols-[72px_1fr] gap-3 border-t border-line pt-3 text-sm">
                <dt className="label pt-0.5">{r.k}</dt>
                <dd className="leading-relaxed">{r.v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-5 flex items-end justify-between border-t border-line pt-4">
            <div>
              <p className="font-serif text-4xl leading-none text-olive">{c.metrics[0].value}</p>
              <p className="mt-1 text-xs text-muted">{c.metrics[0].label}</p>
            </div>
            <ArrowLink to={`/work/${c.slug}`}>Read the case</ArrowLink>
          </div>
        </motion.div>
      </AnimatePresence>
      {!paused && (
        <motion.span key={`bar-${i}`} className="absolute bottom-0 left-0 h-0.5 bg-marigold" initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 5.2, ease: 'linear' }} />
      )}
    </div>
  );
}

export default function Home() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="page grid items-center gap-10 pb-16 pt-12 sm:pt-20 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
        <Reveal>
          <div className="mb-8 flex flex-wrap items-center gap-2">
            <span className="chip"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-olive" />Open to PM roles</span>
            <span className="chip">{profile.location}</span>
          </div>
          <h1 className="display text-[3.4rem] sm:text-7xl xl:text-[5.6rem]">
            I find the problem <em className="text-olive">before</em> I build the product.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">
            Product manager with founder scars. Army veteran, co-founder of a ₹1 crore+ wellness brand, and product lead on an AI warehouse platform used by enterprise clients and 5,000+ farmers.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link to="/work" className="btn-ink">See the work <ArrowRight className="h-4 w-4" /></Link>
            <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-ghost"><FileText className="h-4 w-4" />Resume</a>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <LiveBrief />
        </Reveal>
      </section>

      {/* Numbers */}
      <section className="page" data-ai-section="numbers">
        <div className="grid grid-cols-2 border-y border-line lg:grid-cols-4">
          {metrics.map((m, i) => (
            <Reveal key={m.label} delay={i * 0.06} className={`px-1 py-7 sm:px-6 ${i % 2 ? 'border-l border-line' : ''} ${i >= 2 ? 'border-t border-line lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''}`}>
              <p className="font-serif text-4xl sm:text-5xl">{m.value}</p>
              <p className="mt-2 text-sm">{m.label}</p>
              <p className="label mt-1">{m.note}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Recent work */}
      <section className="page mt-24" data-ai-section="featured">
        <SectionMark n="01">Recent work</SectionMark>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {caseStudies.slice(0, 3).map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.08}>
              <Link to={`/work/${c.slug}`} className="card group flex h-full flex-col p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ink">
                <div className="flex items-center justify-between">
                  <span className="label">{c.period.split(' – ')[0]}</span>
                  <span className={`h-2 w-2 rounded-full ${c.accent === 'olive' ? 'bg-olive' : 'bg-marigold'}`} />
                </div>
                <h3 className="mt-8 font-serif text-[1.9rem] leading-[1.05]">{c.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{c.oneLiner}</p>
                <div className="mt-6 flex items-end justify-between border-t border-line pt-4">
                  <div>
                    <p className="font-serif text-2xl">{c.metrics[0].value}</p>
                    <p className="text-xs text-muted">{c.metrics[0].label}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="mt-6"><ArrowLink to="/work">All case studies</ArrowLink></div>
      </section>

      {/* Operating system */}
      <section className="page mt-24" data-ai-section="operating-system">
        <SectionMark n="02">How I work</SectionMark>
        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <Reveal>
            <h2 className="display text-4xl sm:text-5xl">Recon first. <em className="text-olive">Then</em> roadmap.</h2>
            <p className="mt-4 text-muted">Six years in the Army taught me to understand the ground before moving. That is still how I run product.</p>
            <ArrowLink to="/how-i-work" className="mt-6">The full playbook</ArrowLink>
          </Reveal>
          <ol className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-5">
            {playbook.map((p, i) => (
              <li key={p.step} className="bg-card p-5">
                <span className="font-mono text-xs text-marigold">0{i + 1}</span>
                <p className="mt-6 font-serif text-2xl">{p.step}</p>
                <p className="mt-2 text-xs leading-relaxed text-muted">{p.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Story teaser */}
      <section className="page mt-24" data-ai-section="story-teaser">
        <Reveal>
          <Link to="/story" className="group relative block overflow-hidden rounded-3xl bg-ink p-8 text-paper sm:p-12">
            <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
              <div>
                <p className="label !text-paper/60">The story</p>
                <h2 className="display mt-5 text-5xl sm:text-6xl">From the uniform <br />to the <em className="text-marigold">finish line.</em></h2>
                <p className="mt-5 max-w-md text-paper/70">Soldier, gym owner, campaign strategist, founder, product manager, and now an Ironman finisher.</p>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {ironman.legs.map((l) => (
                  <div key={l.sport} className="rounded-2xl border border-paper/15 p-4">
                    <p className="font-serif text-3xl">{l.distance}</p>
                    <p className="label mt-1 !text-paper/60">{l.sport}</p>
                  </div>
                ))}
              </div>
            </div>
            <span className="mt-8 inline-flex items-center gap-2 text-sm">Read the story <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
          </Link>
        </Reveal>
      </section>

      {/* CTA */}
      <section className="page mt-24 text-center">
        <Reveal>
          <p className="label">Next mission</p>
          <h2 className="display mx-auto mt-5 max-w-3xl text-5xl sm:text-6xl">Have a product that needs an owner?</h2>
          <div className="mt-8 flex justify-center gap-3">
            <Link to="/contact" className="btn-ink">Start a conversation <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </Reveal>
      </section>
    </PageTransition>
  );
}
