import emailjs from '@emailjs/browser';
import { profile } from '@/data/profile';

// EmailJS ids are public by design. Set them in Vercel (see .env.example).
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined;
const AUTOREPLY_ID = import.meta.env.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID as string | undefined;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined;

export const emailConfigured = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);

export interface ContactMessage {
  name: string;
  email: string;
  company?: string;
  topic: string;
  message: string;
}

export function mailtoFor(m: ContactMessage) {
  const body = `${m.message}\n\n${m.name}${m.company ? `, ${m.company}` : ''}\n${m.email}`;
  return `mailto:${profile.email}?subject=${encodeURIComponent(`[${m.topic}] from ${m.name}`)}&body=${encodeURIComponent(body)}`;
}

/** Sends the message to Robin and (if a template is set) an auto-reply to the sender. */
export async function sendContact(m: ContactMessage) {
  if (!emailConfigured) throw new Error('EmailJS is not configured');
  const params = {
    to_email: profile.email,
    from_name: m.name,
    from_email: m.email,
    name: m.name,
    email: m.email,
    company: m.company || '-',
    subject: m.topic,
    topic: m.topic,
    message: m.message,
    timestamp: new Date().toLocaleString('en-IN', { dateStyle: 'long', timeStyle: 'short' }),
  };
  const sends = [emailjs.send(SERVICE_ID!, TEMPLATE_ID!, params, { publicKey: PUBLIC_KEY! })];
  if (AUTOREPLY_ID) sends.push(emailjs.send(SERVICE_ID!, AUTOREPLY_ID, { ...params, to_email: m.email }, { publicKey: PUBLIC_KEY! }));
  await Promise.all(sends);
}
