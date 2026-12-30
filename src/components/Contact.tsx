import { FormEvent, useState } from 'react';
import { AlertCircle, CheckCircle2, Copy, Mail, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { copyToClipboard } from '../utils/resume';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { Reveal } from './Reveal';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim() || '';

const initialForm: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function Contact() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: 'idle' | 'success' | 'error' | 'mailto';
    message?: string;
  }>({ type: 'idle' });
  const [copiedDraft, setCopiedDraft] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Please enter a subject.';
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please enter a message (at least 10 characters).';
    }
    return next;
  };

  const buildMailtoUrl = () => {
    const subject = encodeURIComponent(form.subject.trim());
    const body = encodeURIComponent(
      `Hi Tejaswini,\n\n${form.message.trim()}\n\nBest regards,\n${form.name.trim()}\n${form.email.trim()}`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setStatus({ type: 'idle' });
      return;
    }

    if (!FORMSPREE_ENDPOINT) {
      // Never fake a success message — launch the real default email client with pre-filled details.
      const mailtoUrl = buildMailtoUrl();
      window.location.href = mailtoUrl;
      setStatus({
        type: 'mailto',
        message: `Opening your email client to send this message to ${PROFILE.email}. If nothing opened, copy the message below or click Email Me directly.`,
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: 'idle' });

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      setForm(initialForm);
      setStatus({
        type: 'success',
        message: 'Your message has been sent successfully. Thank you for reaching out!',
      });
    } catch {
      setStatus({
        type: 'error',
        message: `Unable to send your message right now. Please try emailing ${PROFILE.email} directly.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyDraft = async () => {
    const text = `Subject: ${form.subject}\nFrom: ${form.name} (${form.email})\n\n${form.message}`;
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2500);
    }
  };

  return (
    <section id="contact" className="section-spacing border-t border-hairline/60">
      <div className="section-container">
        <Reveal>
          <p className="section-eyebrow">Get In Touch</p>
          <h2 className="section-title">Let&apos;s Connect</h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-mutedGray">
            {PROFILE.contactDescription}
          </p>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Contact info & direct buttons */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="surface-card flex h-full flex-col p-6 sm:p-8">
              <h3 className="font-heading text-xl font-semibold text-cement">
                Contact Information
              </h3>

              <div className="mt-6 space-y-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-mutedGray">Name</p>
                  <p className="mt-1 text-base font-medium text-softWhite">{PROFILE.name}</p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-mutedGray">Email</p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="mt-1 inline-block text-base font-medium text-softWhite transition-colors hover:text-cementLight"
                  >
                    {PROFILE.email}
                  </a>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-mutedGray">Phone</p>
                  <a
                    href={PROFILE.phoneHref}
                    className="mt-1 inline-block text-base font-medium text-softWhite transition-colors hover:text-cementLight"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3 border-t border-hairline pt-6">
                <a href={`mailto:${PROFILE.email}`} className="pill-btn px-4 py-2.5 text-sm">
                  <Mail className="h-4 w-4 text-cementLight" />
                  <span>Email Me</span>
                </a>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill-btn px-4 py-2.5 text-sm"
                >
                  <LinkedInIcon className="h-4 w-4 text-cementLight" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill-btn px-4 py-2.5 text-sm"
                >
                  <GitHubIcon className="h-4 w-4 text-cementLight" />
                  <span>GitHub</span>
                </a>
                <a href={PROFILE.phoneHref} className="pill-btn px-4 py-2.5 text-sm">
                  <Phone className="h-4 w-4 text-cementLight" />
                  <span>Call Me</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Contact form */}
          <Reveal delay={0.14} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="surface-card p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-heading text-xs font-medium uppercase tracking-[0.16em] text-cement"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    placeholder="Your name"
                    className="mt-2 w-full rounded-xl border border-hairline bg-obsidian px-4 py-3 text-sm text-softWhite placeholder:text-mutedGray/60 transition-colors focus:border-cement focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-cementLight">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-heading text-xs font-medium uppercase tracking-[0.16em] text-cement"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-xl border border-hairline bg-obsidian px-4 py-3 text-sm text-softWhite placeholder:text-mutedGray/60 transition-colors focus:border-cement focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-cementLight">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block font-heading text-xs font-medium uppercase tracking-[0.16em] text-cement"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => {
                    setForm({ ...form, subject: e.target.value });
                    if (errors.subject) setErrors({ ...errors, subject: undefined });
                  }}
                  placeholder="Internship opportunity / Project collaboration"
                  className="mt-2 w-full rounded-xl border border-hairline bg-obsidian px-4 py-3 text-sm text-softWhite placeholder:text-mutedGray/60 transition-colors focus:border-cement focus:outline-none"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-cementLight">{errors.subject}</p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block font-heading text-xs font-medium uppercase tracking-[0.16em] text-cement"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: undefined });
                  }}
                  placeholder="Write your message here..."
                  className="mt-2 w-full resize-y rounded-xl border border-hairline bg-obsidian px-4 py-3 text-sm text-softWhite placeholder:text-mutedGray/60 transition-colors focus:border-cement focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-cementLight">{errors.message}</p>
                )}
              </div>

              {status.type !== 'idle' && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-5 flex flex-col gap-3 rounded-xl border border-hairline bg-obsidian p-4 text-sm text-softWhite"
                >
                  <div className="flex items-start gap-2.5">
                    {status.type === 'success' ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cementLight" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-cementLight" />
                    )}
                    <p className="leading-relaxed text-softWhite/90">{status.message}</p>
                  </div>

                  {status.type === 'mailto' && (
                    <div className="flex flex-wrap gap-2 pl-6">
                      <button
                        type="button"
                        onClick={handleCopyDraft}
                        className="pill-btn px-3.5 py-1.5 text-xs"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        <span>{copiedDraft ? 'Message Copied' : 'Copy Message'}</span>
                      </button>
                      <a href={buildMailtoUrl()} className="pill-btn px-3.5 py-1.5 text-xs">
                        <Mail className="h-3.5 w-3.5" />
                        <span>Open Email App</span>
                      </a>
                    </div>
                  )}
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-mutedGray">
                  {FORMSPREE_ENDPOINT
                    ? 'Messages are sent directly via form service.'
                    : 'Submits via your default email client with pre-filled details.'}
                </p>

                <button
                  type="submit"
                  disabled={submitting}
                  className="pill-btn-primary disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <Send className="h-4 w-4 text-cementLight" />
                  <span>
                    {submitting
                      ? 'Sending...'
                      : FORMSPREE_ENDPOINT
                        ? 'Send Message'
                        : 'Compose Email'}
                  </span>
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
