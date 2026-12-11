import { Link } from 'react-router-dom';
import { ArrowRight, FileText } from 'lucide-react';
import { education, journey, profile } from '@/data/profile';
import { PageIntro, PageTransition, Reveal, SectionMark } from '@/components/ui';

export default function Journey() {
  return (
    <PageTransition>
      <PageIntro kicker="Journey · 2016 → now" title={<>Ten years, <em className="text-olive">five</em> very different jobs.</>}>
        {profile.summary}
      </PageIntro>

      <section className="page" data-ai-section="timeline">
        <SectionMark n="01">Experience</SectionMark>
        <ol className="relative mt-8 border-l border-line pl-8 sm:ml-[120px]">
          {journey.map((j, i) => (
            <Reveal key={j.period} delay={i * 0.05}>
              <li className="relative pb-12">
                <span className={`absolute -left-[37px] top-1.5 h-2.5 w-2.5 rounded-full ring-4 ring-paper ${i === 0 ? 'bg-marigold' : 'bg-ink'}`} />
                <span className="label mb-2 block sm:absolute sm:-left-[160px] sm:top-1 sm:mb-0 sm:w-[100px] sm:text-right">{j.period}</span>
                <h2 className="font-serif text-3xl">{j.title}</h2>
                <p className="mt-1 text-sm font-medium text-olive">{j.org}</p>
                <p className="mt-3 max-w-2xl leading-relaxed text-muted">{j.note}</p>
                {j.slug && <Link to={`/work/${j.slug}`} className="mt-3 inline-flex items-center gap-1 text-sm hover:underline">Case study <ArrowRight className="h-3.5 w-3.5" /></Link>}
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="page mt-12" data-ai-section="education">
        <SectionMark n="02">Education & certification</SectionMark>
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {education.map((e) => (
            <div key={e.title} className="card p-5">
              <p className="font-medium">{e.title}</p>
              <p className="mt-1 text-sm text-muted">{e.org}</p>
            </div>
          ))}
        </div>
        <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-ghost mt-8"><FileText className="h-4 w-4" />Open the full resume</a>
      </section>
    </PageTransition>
  );
}
