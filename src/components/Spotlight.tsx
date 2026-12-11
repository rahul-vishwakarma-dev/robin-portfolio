import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CornerDownLeft, Search, Sparkles } from 'lucide-react';
import { buildSearchIndex, searchItems, type SearchItem } from '@/lib/site';

export function useSpotlight() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === '/' && !(e.target as HTMLElement)?.closest('input,textarea')) {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  return { open, setOpen };
}

export function Spotlight({ open, onClose, onAsk }: { open: boolean; onClose: () => void; onAsk: (q: string) => void }) {
  const index = useMemo(buildSearchIndex, []);
  const [q, setQ] = useState('');
  const [active, setActive] = useState(0);
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const results = useMemo(() => searchItems(index, q), [index, q]);
  const total = results.length + (q.trim() ? 1 : 0); // last row: "Ask the assistant"

  useEffect(() => {
    if (open) {
      setQ('');
      setActive(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);
  useEffect(() => setActive(0), [q]);

  const choose = (item?: SearchItem) => {
    onClose();
    if (!item) return onAsk(q.trim());
    if (item.href) window.open(item.href, item.href.startsWith('mailto') ? '_self' : '_blank');
    else if (item.path) navigate(item.path);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => (a + 1) % Math.max(total, 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => (a - 1 + total) % Math.max(total, 1)); }
    if (e.key === 'Enter') { e.preventDefault(); choose(results[active]); }
    if (e.key === 'Escape') onClose();
  };

  let lastGroup = '';
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-50 flex items-start justify-center bg-ink/30 px-3 pt-[calc(var(--safe-top)+12px)] backdrop-blur-sm sm:px-4 sm:pt-[12vh]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={onClose}>
          <motion.div
            role="dialog"
            aria-label="Search"
            className="card w-full max-w-xl overflow-hidden shadow-2xl"
            initial={{ y: -12, scale: 0.98 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: -12, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            onMouseDown={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <Search className="h-4 w-4 text-muted" />
              <input ref={inputRef} value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey} placeholder="Search or ask a question" enterKeyHint="search" autoCapitalize="off" autoCorrect="off" className="h-14 flex-1 bg-transparent text-[15px] outline-none placeholder:text-muted" />
              <button onClick={onClose} className="rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-muted"><span className="hidden sm:inline">esc</span><span className="sm:hidden">Cancel</span></button>
            </div>
            <ul className="max-h-[60dvh] overflow-y-auto overscroll-contain p-2">
              {results.map((r, i) => {
                const header = r.group !== lastGroup ? (lastGroup = r.group) : null;
                return (
                  <li key={r.id}>
                    {header && <p className="label px-3 pb-1 pt-3">{header}</p>}
                    <button onMouseEnter={() => setActive(i)} onClick={() => choose(r)} className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left ${active === i ? 'bg-ink text-paper' : ''}`}>
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-medium">{r.title}</span>
                        <span className={`block truncate text-xs ${active === i ? 'text-paper/70' : 'text-muted'}`}>{r.hint}</span>
                      </span>
                      {active === i ? <CornerDownLeft className="h-4 w-4 shrink-0" /> : <ArrowRight className="h-4 w-4 shrink-0 text-muted" />}
                    </button>
                  </li>
                );
              })}
              {q.trim() && (
                <li>
                  <p className="label px-3 pb-1 pt-3">Assistant</p>
                  <button onMouseEnter={() => setActive(results.length)} onClick={() => choose(undefined)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm ${active === results.length ? 'bg-marigold text-[#16150F]' : ''}`}>
                    <Sparkles className="h-4 w-4 shrink-0" />
                    <span className="truncate">Ask the assistant: “{q.trim()}”</span>
                  </button>
                </li>
              )}
            </ul>
            <div className="flex justify-between border-t border-line px-4 py-2 font-mono text-[10px] text-muted">
              <span className="hidden sm:inline">↑ ↓ navigate · ↵ open</span><span className="sm:hidden">Tap to open</span>
              <span>{results.length} results</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
