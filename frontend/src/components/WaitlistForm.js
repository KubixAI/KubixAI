import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export const WaitlistForm = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    role: '',
    message: '',
  });
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;

    setStatus('submitting');
    setErrorMsg('');

    try {
      await axios.post(`${API}/leads`, {
        name: form.name,
        email: form.email,
        company: form.company,
        role: form.role,
        message: form.message,
        source: 'waitlist',
      });
      setStatus('success');
      setForm({ name: '', email: '', company: '', role: '', message: '' });
    } catch (err) {
      setStatus('error');
      if (err.response?.status === 409) {
        setErrorMsg('This email is already on our waitlist!');
      } else {
        setErrorMsg('Something went wrong. Please try again.');
      }
    }
  };

  return (
    <section id="waitlist" ref={ref} data-testid="waitlist-form" className="py-[var(--section-py)]">
      <div className="mx-auto w-[var(--container)] max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.02em] text-[hsl(var(--fg))] mb-4">
            Get early access
          </h2>
          <p className="font-body text-base text-[hsl(var(--fg-muted))]">
            Join the waitlist or book a demo to see Kubix.ai in action.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="p-6 md:p-8 rounded-[var(--radius-lg)] bg-[hsl(var(--bg-elev-1))] border border-[hsl(var(--border))]"
        >
          {status === 'success' ? (
            <div data-testid="waitlist-success-message" className="text-center py-8">
              <CheckCircle size={48} className="mx-auto mb-4 text-[hsl(var(--primary))]" />
              <h3 className="font-display text-xl font-semibold text-[hsl(var(--fg))] mb-2">
                You're on the list!
              </h3>
              <p className="font-body text-sm text-[hsl(var(--fg-muted))]">
                We'll reach out soon with early access details.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-display text-xs font-medium text-[hsl(var(--fg-muted))] mb-1.5 block">
                    Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    data-testid="waitlist-name-input"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2.5 rounded-lg bg-[hsl(var(--bg))] border border-[hsl(var(--border))] text-sm text-[hsl(var(--fg))] font-body placeholder:text-[hsl(var(--fg-muted),0.5)] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--ring))] focus:ring-offset-2 focus:ring-offset-[hsl(var(--bg))] transition-shadow duration-200"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="font-display text-xs font-medium text-[hsl(var(--fg-muted))] mb-1.5 block">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    data-testid="waitlist-email-input"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2.5 rounded-lg bg-[hsl(var(--bg))] border border-[hsl(var(--border))] text-sm text-[hsl(var(--fg))] font-body placeholder:text-[hsl(var(--fg-muted),0.5)] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--ring))] focus:ring-offset-2 focus:ring-offset-[hsl(var(--bg))] transition-shadow duration-200"
                    placeholder="you@company.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-display text-xs font-medium text-[hsl(var(--fg-muted))] mb-1.5 block">
                    Company
                  </label>
                  <input
                    type="text"
                    name="company"
                    data-testid="waitlist-company-input"
                    value={form.company}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-lg bg-[hsl(var(--bg))] border border-[hsl(var(--border))] text-sm text-[hsl(var(--fg))] font-body placeholder:text-[hsl(var(--fg-muted),0.5)] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--ring))] focus:ring-offset-2 focus:ring-offset-[hsl(var(--bg))] transition-shadow duration-200"
                    placeholder="Company name"
                  />
                </div>
                <div>
                  <label className="font-display text-xs font-medium text-[hsl(var(--fg-muted))] mb-1.5 block">
                    Role
                  </label>
                  <input
                    type="text"
                    name="role"
                    value={form.role}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-lg bg-[hsl(var(--bg))] border border-[hsl(var(--border))] text-sm text-[hsl(var(--fg))] font-body placeholder:text-[hsl(var(--fg-muted),0.5)] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--ring))] focus:ring-offset-2 focus:ring-offset-[hsl(var(--bg))] transition-shadow duration-200"
                    placeholder="ML Engineer, CTO..."
                  />
                </div>
              </div>

              <div>
                <label className="font-display text-xs font-medium text-[hsl(var(--fg-muted))] mb-1.5 block">
                  What are you working on?
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-4 py-2.5 rounded-lg bg-[hsl(var(--bg))] border border-[hsl(var(--border))] text-sm text-[hsl(var(--fg))] font-body placeholder:text-[hsl(var(--fg-muted),0.5)] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--ring))] focus:ring-offset-2 focus:ring-offset-[hsl(var(--bg))] resize-none transition-shadow duration-200"
                  placeholder="Tell us about your GPU workloads..."
                />
              </div>

              {status === 'error' && (
                <div data-testid="waitlist-error-message" className="flex items-center gap-2 text-red-400 text-sm">
                  <AlertCircle size={16} />
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                data-testid="waitlist-submit-button"
                disabled={status === 'submitting'}
                className="w-full flex items-center justify-center gap-2 font-display text-sm font-medium px-5 py-3 rounded-xl bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] btn-glow disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Join Waitlist
                  </>
                )}
              </button>

              <p className="text-center font-body text-[11px] text-[hsl(var(--fg-muted),0.5)]">
                We respect your privacy. No spam, ever.
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};
