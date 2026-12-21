import { useState } from 'react';
import { Send, Mail, MapPin, CheckCircle2, AlertCircle } from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: 'idle', text: '' });

    try {
      const apiBase = import.meta.env.VITE_API_URL || '';
      const res = await fetch(`${apiBase}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to send message');
      }

      setStatus({ type: 'success', text: 'Message sent and saved.' });
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus({ type: 'error', text: err.message || 'Something went wrong.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="border-t border-white py-20">      <div className="mx-auto max-w-5xl px-6">
        <h2 className="text-2xl font-bold tracking-tight text-[#6a0920] sm:text-3xl">
          Get to Know & Contact
        </h2>
        <p className="mt-2 text-sm text-[#6a0920]/80">
          Open to internships, entry-level software roles, and project collaborations.
        </p>

        <div className="mt-8 grid gap-8 md:grid-cols-5">
          <div className="space-y-4 md:col-span-2">
            <div className="rounded-xl border border-[#5c0e98]/35 bg-[#e2b8bf]/80 p-5">
              <div className="flex items-center gap-2.5 text-sm font-medium text-[#6a0920]">
                <Mail className="h-4 w-4 text-[#5c0e98]" />
                <span>Email</span>
              </div>
              <a
                href={`mailto:${profile.email}`}
                className="mt-2 block text-sm text-[#6a0920]/85 transition hover:text-[#eba0ec]"
              >
                {profile.email}
              </a>
            </div>

            <div className="rounded-xl border border-[#5c0e98]/35 bg-[#e2b8bf]/80 p-5">
              <div className="flex items-center gap-2.5 text-sm font-medium text-[#6a0920]">
                <MapPin className="h-4 w-4 text-[#5c0e98]" />
                <span>Location</span>
              </div>
              <p className="mt-2 text-sm text-[#6a0920]/85">{profile.location}</p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-xl border border-[#5c0e98]/35 bg-[#e2b8bf]/80 p-6 md:col-span-3"
          >
            <div>
              <label
                htmlFor="name"
                className="block text-xs font-medium text-[#6a0920]"
              >
                Your Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className="mt-1.5 w-full rounded-md border border-[#5c0e98]/40 bg-[#e2b8bf]/60 px-3.5 py-2.5 text-sm text-[#6a0920] placeholder-[#6a0920]/55 outline-none transition focus:border-[#eba0ec]"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-xs font-medium text-[#6a0920]"
              >
                Your Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-md border border-[#5c0e98]/40 bg-[#e2b8bf]/60 px-3.5 py-2.5 text-sm text-[#6a0920] placeholder-[#6a0920]/55 outline-none transition focus:border-[#eba0ec]"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-xs font-medium text-[#6a0920]"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about the role or project..."
                className="mt-1.5 w-full rounded-md border border-[#5c0e98]/40 bg-[#e2b8bf]/60 px-3.5 py-2.5 text-sm text-[#6a0920] placeholder-[#6a0920]/55 outline-none transition focus:border-[#eba0ec]"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-md border border-[#5c0e98] bg-[#5c0e98] px-5 py-2.5 text-sm font-semibold text-white transition hover:border-[#eba0ec] hover:bg-[#eba0ec] hover:text-[#6a0920] disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              {submitting ? 'Sending...' : 'Send Message'}
            </button>

            {status.type === 'success' && (
              <div className="flex items-center gap-2 text-sm text-[#5c0e98]">
                <CheckCircle2 className="h-4 w-4" />
                <span>{status.text}</span>
              </div>
            )}

            {status.type === 'error' && (
              <div className="flex items-center gap-2 text-sm text-[#6a0920]">
                <AlertCircle className="h-4 w-4" />
                <span>{status.text}</span>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}