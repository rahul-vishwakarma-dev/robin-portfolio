import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { caseStudies } from '@/data/profile';
import { PageIntro, PageTransition, Reveal, SectionMark } from '@/components/ui';
import NotFound from './NotFound';

export function Work() {
  return (
    <PageTransition>
      <PageIntro kicker="Work · Case studies" title={<>Products I’ve <em className="text-olive">owned</em>, end to end.</>}>
        Each one is written like a product review: the problem, who it was for, the calls I made and what happened.
      </PageIntro>
      <section className="page" data-ai-section="cases">
        <ul className="border-t border-line">
          {caseStudies.map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.05}>
              <li className="border-b border-line">
                <Link to={`/work/${c.slug}`} className="group grid items-center gap-4 py-8 sm:grid-cols-[60px_1fr_auto] sm:gap-8">
                  <span className="font-mono text-sm text-marigold">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <p className="label">{c.org.split(' (')[0]} · {c.period}</p>
                    <h2 className="mt-2 font-serif text-3xl leading-tight transition-colors group-hover:text-olive sm:text-[2.6rem]">{c.title}</h2>
                    <p className="mt-2 max-w-2xl text-sm text-muted">{c.oneLiner}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">{c.tags.map((t) => <span key={t} className="chip">{t}</span>)}</div>
                  </div>
                  <div className="flex items-center gap-6 sm:flex-col sm:items-end">
                    <div className="sm:text-right">
                      <p className="font-serif text-3xl">{c.metrics[0].value}</p>
                      <p className="text-xs text-muted">{c.metrics[0].label}</p>
                    </div>
                    <span className="grid h-11 w-11 place-items-center rounded-full border border-line transition-all group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </li>
            </Reveal>
          ))}
        </ul>
      </section>
    </PageTransition>
  );
}

export function CaseStudyPage() {
  const { slug } = useParams();
  const idx = caseStudies.findIndex((c) => c.slug === slug);
  if (idx < 0) return <NotFound />;
  const c = caseStudies[idx];
  const next = caseStudies[(idx + 1) % caseStudies.length];

  return (
    <PageTransition>
      <article>
        <header className="page pt-10 sm:pt-14">
          <Link to="/work" className="label inline-flex items-center gap-2 hover:text-ink"><ArrowLeft className="h-3.5 w-3.5" />All work</Link>
          <Reveal>
            <h1 className="display mt-8 max-w-4xl text-5xl sm:text-7xl">{c.title}</h1>
            <p className="mt-5 max-w-2xl text-lg text-muted">{c.oneLiner}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <dl className="mt-10 grid grid-cols-2 gap-6 border-y border-line py-6 text-sm md:grid-cols-4">
              <div><dt className="label">Company</dt><dd className="mt-1.5">{c.org}</dd></div>
              <div><dt className="label">My role</dt><dd className="mt-1.5">{c.role}</dd></div>
              <div><dt className="label">Timeline</dt><dd className="mt-1.5">{c.period}</dd></div>
              <div>
                <dt className="label">Focus</dt>
                <dd className="mt-1.5">{c.tags.slice(0, 2).join(' · ')}</dd>
                {c.link && <a href={c.link} target="_blank" rel="noreferrer" className="mt-1 inline-flex items-center gap-1 text-olive hover:underline">Visit site <ArrowUpRight className="h-3.5 w-3.5" /></a>}
              </div>
            </dl>
          </Reveal>
        </header>

        <section className="page mt-10" data-ai-section="metrics">
          <div className={`grid gap-3 sm:grid-cols-2 ${c.metrics.length > 3 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
            {c.metrics.map((m, i) => (
              <Reveal key={m.label} delay={i * 0.05} className="card p-6">
                <p className={`font-serif text-5xl ${i === 0 ? (c.accent === 'olive' ? 'text-olive' : 'text-marigold') : ''}`}>{m.value}</p>
                <p className="mt-2 text-sm text-muted">{m.label}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <div className="page mt-20 grid gap-16 lg:grid-cols-[220px_1fr]">
          <aside className="hidden lg:block">
            <nav className="sticky top-24 space-y-2 text-sm" aria-label="On this page">
              {['Problem', 'Discovery', 'Decisions', 'Outcomes'].map((s) => (
                <a key={s} href={`#${s.toLowerCase()}`} className="block text-muted hover:text-ink">{s}</a>
              ))}
            </nav>
          </aside>

          <div className="space-y-20">
            <section id="problem" data-ai-section="problem" className="scroll-mt-24">
              <SectionMark n="01">The problem</SectionMark>
              <Reveal><p className="mt-6 font-serif text-3xl leading-snug sm:text-[2.2rem]">{c.problem}</p></Reveal>
              <div className="mt-8">
                <p className="label">Who it was for</p>
                <div className="mt-3 flex flex-wrap gap-2">{c.users.map((u) => <span key={u} className="chip !text-ink">{u}</span>)}</div>
              </div>
            </section>

            <section id="discovery" data-ai-section="discovery" className="scroll-mt-24">
              <SectionMark n="02">Discovery</SectionMark>
              <ul className="mt-6 space-y-4">
                {c.discovery.map((d) => (
                  <Reveal key={d}><li className="flex gap-4 text-lg leading-relaxed"><span className="mt-3 h-px w-6 shrink-0 bg-marigold" />{d}</li></Reveal>
                ))}
              </ul>
            </section>

            <section id="decisions" data-ai-section="decisions" className="scroll-mt-24">
              <SectionMark n="03">Decision log</SectionMark>
              <div className="mt-6 overflow-hidden rounded-2xl border border-line">
                {c.decisions.map((d, i) => (
                  <Reveal key={d.call} delay={i * 0.05}>
                    <div className={`grid gap-2 bg-card p-5 sm:grid-cols-[40px_1fr_1.2fr] sm:gap-6 ${i ? 'border-t border-line' : ''}`}>
                      <span className="font-mono text-xs text-marigold">D{i + 1}</span>
                      <p className="font-medium">{d.call}</p>
                      <p className="text-sm leading-relaxed text-muted">{d.why}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
              <div className="mt-8">
                <p className="label">What we shipped</p>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {c.shipped.map((s) => <li key={s} className="rounded-xl border border-line px-4 py-3 text-sm">{s}</li>)}
                </ul>
              </div>
            </section>

            <section id="outcomes" data-ai-section="outcomes" className="scroll-mt-24">
              <SectionMark n="04">Outcomes</SectionMark>
              <ul className="mt-6 space-y-3">
                {c.outcomes.map((o) => (
                  <Reveal key={o}><li className="flex gap-3 text-lg"><span className="text-olive">✓</span>{o}</li></Reveal>
                ))}
              </ul>
              <Reveal>
                <blockquote className="mt-12 border-l-2 border-marigold pl-6">
                  <p className="label">What I took away</p>
                  <p className="mt-3 font-serif text-3xl italic leading-snug">“{c.learned}”</p>
                </blockquote>
              </Reveal>
            </section>
          </div>
        </div>

        <section className="page mt-24">
          <Link to={`/work/${next.slug}`} className="group flex items-center justify-between gap-6 border-y border-line py-10">
            <div>
              <p className="label">Next case</p>
              <p className="mt-2 font-serif text-3xl transition-colors group-hover:text-olive sm:text-5xl">{next.title}</p>
            </div>
            <ArrowRight className="h-8 w-8 shrink-0 transition-transform group-hover:translate-x-2" />
          </Link>
        </section>
      </article>
    </PageTransition>
  );
}
