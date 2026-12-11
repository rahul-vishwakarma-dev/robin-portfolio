import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ironman, storyChapters } from '@/data/profile';
import { PageTransition, Reveal, SectionMark } from '@/components/ui';

export default function Story() {
  const facts = [
    ironman.race && { k: 'Race', v: ironman.race },
    ironman.date && { k: 'Date', v: ironman.date },
    ironman.finishTime && { k: 'Finish', v: ironman.finishTime },
  ].filter(Boolean) as { k: string; v: string }[];

  return (
    <PageTransition>
      <section className="bg-ink pb-20 pt-16 text-paper sm:pt-24" data-ai-section="ironman">
        <div className="page">
          <Reveal>
            <p className="label !text-paper/60">The story · Soldier to Ironman</p>
            <h1 className="display mt-6 max-w-5xl text-6xl sm:text-8xl">
              The finish line was <em className="text-marigold">never</em> the point.
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-paper/70">
              I recently finished an Ironman. Swim, bike and a full marathon, back to back, in one day. It is the most honest test I know: no shortcuts, no one to hand the work to, and every hour of preparation shows up on race day. Product work is the same.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-3 sm:grid-cols-3">
            {ironman.legs.map((l, i) => (
              <Reveal key={l.sport} delay={i * 0.1} className="rounded-2xl border border-paper/15 p-6">
                <div className="flex items-baseline justify-between">
                  <p className="label !text-paper/60">{String(i + 1).padStart(2, '0')} · {l.sport}</p>
                </div>
                <p className="mt-6 font-serif text-6xl">{l.distance}</p>
                <p className="mt-4 text-sm leading-relaxed text-paper/65">{l.note}</p>
              </Reveal>
            ))}
          </div>

          {facts.length > 0 && (
            <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4 border-t border-paper/15 pt-6">
              {facts.map((f) => (
                <div key={f.k}><dt className="label !text-paper/60">{f.k}</dt><dd className="mt-1 font-serif text-2xl">{f.v}</dd></div>
              ))}
            </dl>
          )}
        </div>
      </section>

      <section className="page mt-20" data-ai-section="chapters">
        <SectionMark n="01">How I got here</SectionMark>
        <div className="mt-10 space-y-16">
          {storyChapters.map((c, i) => (
            <Reveal key={c.year}>
              <article className="grid gap-4 sm:grid-cols-[160px_1fr] sm:gap-10">
                <p className="font-serif text-6xl text-olive/80 sm:text-7xl">{c.year}</p>
                <div className="max-w-2xl">
                  <p className="label">Chapter {i + 1}</p>
                  <h2 className="mt-2 font-serif text-4xl">{c.title}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-muted">{c.body}</p>
                </div>
              </article>
            </Reveal>
          ))}
          <Reveal>
            <article className="grid gap-4 sm:grid-cols-[160px_1fr] sm:gap-10">
              <p className="font-serif text-6xl text-marigold sm:text-7xl">Now</p>
              <div className="max-w-2xl">
                <p className="label">Chapter {storyChapters.length + 1}</p>
                <h2 className="mt-2 font-serif text-4xl">What the race taught me about product</h2>
                <ul className="mt-5 space-y-3 text-lg leading-relaxed text-muted">
                  <li><strong className="text-ink">Pace beats panic.</strong> The plan you make in training is the one that carries you at kilometre 150.</li>
                  <li><strong className="text-ink">Transitions matter.</strong> Races are lost between the legs, like products are lost between teams.</li>
                  <li><strong className="text-ink">Finish, then improve.</strong> Shipping and learning beats a perfect plan that never starts.</li>
                </ul>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="page mt-24">
        <Link to="/contact" className="group flex items-center justify-between gap-6 border-y border-line py-10">
          <p className="font-serif text-3xl transition-colors group-hover:text-olive sm:text-5xl">Training for the next one. Is it your product?</p>
          <ArrowRight className="h-8 w-8 shrink-0 transition-transform group-hover:translate-x-2" />
        </Link>
      </section>
    </PageTransition>
  );
}
