import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowUp, FileText, Linkedin, Mail, MessageCircle, Sparkles, X } from 'lucide-react';
import { profile } from '@/data/profile';
import { runAssistant, SUGGESTIONS, type ChatAction, type ChatTurn } from '@/lib/assistant';
import { highlightSection } from '@/lib/highlight';

interface Msg extends ChatTurn { action?: ChatAction; contact?: boolean }

const GREETING: Msg = {
  role: 'assistant',
  content: 'Hi, I’m Robin’s assistant. Ask me anything about his product work, and I’ll take you to the proof on this site.',
};

/** Renders **bold** without pulling in a markdown library. */
function Text({ s }: { s: string }) {
  return <>{s.split(/(\*\*[^*]+\*\*)/g).map((p, i) => (p.startsWith('**') ? <strong key={i}>{p.slice(2, -2)}</strong> : p))}</>;
}

export function Assistant({ pending, onPendingDone }: { pending: string | null; onPendingDone: () => void }) {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>(() => {
    try { return JSON.parse(sessionStorage.getItem('rb-chat') || '') as Msg[]; } catch { return [GREETING]; }
  });
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const listRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef(location.pathname);
  pathRef.current = location.pathname;

  useEffect(() => { sessionStorage.setItem('rb-chat', JSON.stringify(msgs.slice(-30))); }, [msgs]);
  useEffect(() => { listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' }); }, [msgs, busy]);

  const send = async (text: string) => {
    const q = text.trim();
    if (!q || busy) return;
    setOpen(true);
    setInput('');
    const history: Msg[] = [...msgs, { role: 'user', content: q }];
    setMsgs(history);
    setBusy(true);
    const res = await runAssistant(
      history.filter((m) => m !== GREETING).map(({ role, content }) => ({ role, content })),
      { navigate, highlight: highlightSection, pathname: pathRef.current },
    );
    setMsgs((m) => [...m, { role: 'assistant', content: res.text, action: res.action, contact: res.showContact }]);
    setBusy(false);
  };

  useEffect(() => {
    if (pending) { void send(pending); onPendingDone(); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pending]);

  return (
    <>
      <motion.button
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-24 right-4 z-40 flex items-center gap-2 rounded-full bg-ink p-3.5 sm:py-3 sm:pl-4 sm:pr-5 text-sm font-medium text-paper shadow-[0_16px_40px_-12px_rgb(0_0_0/0.5)] lg:bottom-6 lg:right-6"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        aria-expanded={open}
        aria-label="Ask Robin's assistant"
      >
        {open ? <X className="h-4 w-4" /> : <Sparkles className="h-4 w-4 text-marigold" />}
        <span className="hidden sm:inline">{open ? 'Close' : 'Ask about Robin'}</span>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label="Assistant"
            className="card fixed bottom-40 right-4 z-40 flex h-[min(560px,62vh)] w-[min(400px,calc(100vw-2rem))] flex-col overflow-hidden shadow-2xl lg:bottom-24 lg:right-6"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
          >
            <header className="flex items-center justify-between border-b border-line px-4 py-3">
              <div>
                <p className="font-serif text-xl italic leading-none">Field assistant</p>
                <p className="label mt-1">Answers with proof from this site</p>
              </div>
              <button onClick={() => setMsgs([GREETING])} className="label hover:text-ink">Reset</button>
            </header>

            <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {msgs.map((m, i) => (
                <div key={i} className={m.role === 'user' ? 'flex justify-end' : ''}>
                  <div className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${m.role === 'user' ? 'bg-ink text-paper' : 'border border-line bg-paper'}`}>
                    <Text s={m.content} />
                    {m.action && (
                      <button onClick={() => { navigate(m.action!.path); if (m.action!.section) void highlightSection(m.action!.section, m.action!.label); }} className="mt-2 flex items-center gap-1.5 font-mono text-[11px] text-olive hover:underline">
                        ↳ {m.action.label}
                      </button>
                    )}
                    {m.contact && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        <a href={`mailto:${profile.email}`} className="chip hover:text-ink"><Mail className="h-3 w-3" />Email</a>
                        <a href={`https://wa.me/${profile.phoneRaw}`} target="_blank" rel="noreferrer" className="chip hover:text-ink"><MessageCircle className="h-3 w-3" />WhatsApp</a>
                        <a href={profile.linkedin} target="_blank" rel="noreferrer" className="chip hover:text-ink"><Linkedin className="h-3 w-3" />LinkedIn</a>
                        <a href={profile.resume} target="_blank" rel="noreferrer" className="chip hover:text-ink"><FileText className="h-3 w-3" />Resume</a>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {busy && (
                <div className="flex gap-1 px-1 py-2" aria-label="Thinking">
                  {[0, 1, 2].map((d) => <motion.span key={d} className="h-1.5 w-1.5 rounded-full bg-muted" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: d * 0.15 }} />)}
                </div>
              )}
              {msgs.length === 1 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {SUGGESTIONS.map((s) => <button key={s} onClick={() => send(s)} className="chip hover:border-ink hover:text-ink">{s}</button>)}
                </div>
              )}
            </div>

            <form onSubmit={(e) => { e.preventDefault(); void send(input); }} className="flex items-center gap-2 border-t border-line p-2.5">
              <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Is Robin a fit for an AI PM role?" className="h-10 flex-1 rounded-full bg-paper px-4 text-sm outline-none placeholder:text-muted" aria-label="Your question" />
              <button disabled={!input.trim() || busy} className="grid h-10 w-10 place-items-center rounded-full bg-ink text-paper disabled:opacity-40" aria-label="Send"><ArrowUp className="h-4 w-4" /></button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
