import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Copy, FileText, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { profile } from '@/data/profile';
import { emailConfigured, mailtoFor, sendContact, type ContactMessage } from '@/lib/email';
import { PageIntro, PageTransition, SectionMark } from '@/components/ui';

const TOPICS = ['PM role', 'Advisory / consulting', 'Collaboration', 'Just saying hi'];

export default function Contact() {
  const [form, setForm] = useState<ContactMessage>({ name: '', email: '', company: '', topic: TOPICS[0], message: '' });
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [copied, setCopied] = useState(false);
  const set = (k: keyof ContactMessage) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailConfigured) {
      window.location.href = mailtoFor(form);
      return;
    }
    setState('sending');
    try {
      await sendContact(form);
      setState('sent');
    } catch {
      setState('error');
    }
  };

  const copy = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const field = 'w-full rounded-xl border border-line bg-paper px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted focus:border-ink';

  return (
    <PageTransition>
      <PageIntro kicker="Contact" title={<>Let’s talk about your <em className="text-olive">next</em> product.</>}>
        Hiring a PM, looking for a founder’s view on a product, or just curious about the Ironman.
      </PageIntro>

      <div className="page grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <section className="card p-6 sm:p-8" data-ai-section="form">
          <AnimatePresence mode="wait">
            {state === 'sent' ? (
              <motion.div key="sent" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="py-16 text-center">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-olive text-paper"><Check className="h-6 w-6" /></span>
                <h2 className="mt-6 font-serif text-4xl">Message received.</h2>
                <p className="mt-3 text-muted">Thanks, {form.name.split(' ')[0]}. Robin will get back to you at {form.email}.</p>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={submit} className="space-y-5">
                <div>
                  <p className="label mb-3">What’s this about?</p>
                  <div className="flex flex-wrap gap-2">
                    {TOPICS.map((t) => (
                      <button type="button" key={t} onClick={() => setForm({ ...form, topic: t })} className={`rounded-full border px-4 py-2 text-sm transition-colors ${form.topic === t ? 'border-ink bg-ink text-paper' : 'border-line text-muted hover:border-ink'}`}>{t}</button>
                    ))}
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <input required className={field} placeholder="Your name" value={form.name} onChange={set('name')} aria-label="Your name" />
                  <input required type="email" className={field} placeholder="Email" value={form.email} onChange={set('email')} aria-label="Email" />
                </div>
                <input className={field} placeholder="Company (optional)" value={form.company} onChange={set('company')} aria-label="Company" />
                <textarea required rows={5} className={`${field} resize-none`} placeholder="Tell me about the role or the product…" value={form.message} onChange={set('message')} aria-label="Message" />
                {state === 'error' && <p className="text-sm text-marigold">That didn’t send. <a className="underline" href={mailtoFor(form)}>Send it by email instead</a>.</p>}
                <button disabled={state === 'sending'} className="btn-ink w-full justify-center !py-3.5 disabled:opacity-60">
                  {state === 'sending' ? 'Sending…' : <>Send message <ArrowRight className="h-4 w-4" /></>}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </section>

        <aside className="space-y-8" data-ai-section="direct">
          <div>
            <SectionMark>Direct line</SectionMark>
            <div className="mt-5 space-y-2">
              <button onClick={copy} className="flex w-full items-center justify-between rounded-xl border border-line px-4 py-3.5 text-left text-sm transition-colors hover:border-ink">
                <span className="flex items-center gap-3"><Mail className="h-4 w-4 text-muted" />{profile.email}</span>
                {copied ? <Check className="h-4 w-4 text-olive" /> : <Copy className="h-4 w-4 text-muted" />}
              </button>
              <a href={`https://wa.me/${profile.phoneRaw}`} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl border border-line px-4 py-3.5 text-sm transition-colors hover:border-ink"><MessageCircle className="h-4 w-4 text-muted" />WhatsApp · {profile.phone}</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl border border-line px-4 py-3.5 text-sm transition-colors hover:border-ink"><Linkedin className="h-4 w-4 text-muted" />LinkedIn</a>
              <a href={profile.resume} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl border border-line px-4 py-3.5 text-sm transition-colors hover:border-ink"><FileText className="h-4 w-4 text-muted" />Resume (PDF)</a>
            </div>
          </div>
          <div className="card p-6">
            <p className="label">Looking for</p>
            <p className="mt-3 font-serif text-2xl leading-snug">{profile.lookingFor}</p>
            <p className="label mt-5">Based in {profile.location}</p>
          </div>
        </aside>
      </div>
    </PageTransition>
  );
}
