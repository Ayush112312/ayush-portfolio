import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react';
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react';
import { site } from '../data/content';
import { socialIcon } from './BrandIcons';
import { Reveal, SectionTag } from './ui';

type FieldName = 'name' | 'email' | 'message';
type FormValues = Record<FieldName, string>;
type FormErrors = Partial<Record<FieldName, string>>;

const initialValues: FormValues = { name: '', email: '', message: '' };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Please tell me your name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Your name should be at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please add an email address so I can reply.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'That email address doesn’t look quite right.';
  }

  if (!values.message.trim()) {
    errors.message = 'Tell me a little about your idea.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'A few more details would help — at least 10 characters.';
  }

  return errors;
}

export function Contact() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'sent'>('idle');
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
    },
    [],
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const name = event.target.name as FieldName;
    const value = event.target.value;
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: undefined }));
    }
    if (status === 'sent') setStatus('idle');
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    const firstInvalid = (['name', 'email', 'message'] as FieldName[]).find(
      (field) => nextErrors[field],
    );
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    const name = values.name.trim();
    const email = values.email.trim();
    const message = values.message.trim();
    const subject = `Project enquiry from ${name}`;
    const body = `Hi Ayush,\n\n${message}\n\n— ${name}\n${email}`;

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus('sent');
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="section-pad relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[720px] bg-[radial-gradient(ellipse_at_bottom,rgba(91,140,255,0.11),transparent_65%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-[0.09] [background-size:64px_64px] [mask-image:linear-gradient(to_top,black,transparent_75%)]"
        aria-hidden="true"
      />

      <div className="container-x">
        <Reveal>
          <SectionTag index="06" label="Contact" />
        </Reveal>

        <Reveal delay={0.06} className="mt-8 sm:mt-10">
          <h2 id="contact-heading" className="display-section max-w-[18ch] text-balance">
            Have an idea?
            <br />
            Let&apos;s build <span className="serif-accent text-accent-soft">something.</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-x-12 gap-y-12 sm:mt-14 lg:grid-cols-12">
          {/* Direct contact */}
          <div className="lg:col-span-5">
            <Reveal>
              <p className="max-w-[30rem] text-pretty text-[15.5px] leading-[1.78] text-mist sm:text-base">
                Whether it&apos;s a website, an edit, a visual identity or an experiment that
                doesn&apos;t have a name yet — I&apos;d love to hear about it. Good work usually
                starts with a simple hello.
              </p>

              <div className="mt-8 flex items-end justify-between gap-4 border-b border-white/[0.1] pb-6">
                <div className="min-w-0">
                  <p className="eyebrow text-[10px] text-smoke">Email me directly</p>
                  <a
                    href={`mailto:${site.email}`}
                    className="mt-2 inline-block break-all text-[1.15rem] font-medium tracking-[-0.025em] text-paper underline decoration-white/20 decoration-1 underline-offset-[6px] transition-colors duration-300 hover:text-accent hover:decoration-accent sm:text-[1.35rem]"
                  >
                    {site.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="flex h-11 shrink-0 items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.03] px-4 text-[12.5px] font-medium text-mist transition-colors duration-300 hover:border-accent/50 hover:text-paper"
                  aria-label={copied ? 'Email address copied' : 'Copy email address'}
                >
                  {copied ? (
                    <Check size={15} strokeWidth={1.8} className="text-accent" aria-hidden="true" />
                  ) : (
                    <Copy size={14} strokeWidth={1.7} aria-hidden="true" />
                  )}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
              <span className="sr-only" role="status" aria-live="polite">
                {copied ? 'Email address copied to clipboard' : ''}
              </span>

              <div className="mt-8">
                <p className="eyebrow text-[10px] text-smoke">Find me online</p>
                <ul role="list" className="mt-3">
                  {site.socials.map((social) => {
                    const Icon = socialIcon(social.key);
                    return (
                      <li key={social.key}>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center justify-between gap-4 rounded-2xl border-b border-white/[0.08] py-4 transition-colors duration-300"
                          aria-label={`${social.label} — ${social.handle} (opens in a new tab)`}
                        >
                          <span className="flex min-w-0 items-center gap-4">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.025] text-mist transition-colors duration-300 group-hover:border-accent/40 group-hover:bg-accent/10 group-hover:text-accent">
                              <Icon className="h-[18px] w-[18px]" />
                            </span>
                            <span className="min-w-0">
                              <span className="flex flex-wrap items-baseline gap-x-2.5">
                                <span className="text-[15px] font-medium tracking-[-0.015em] text-paper">
                                  {social.label}
                                </span>
                                <span className="font-mono text-[10.5px] tracking-[0.04em] text-smoke">
                                  {social.handle}
                                </span>
                              </span>
                              <span className="mt-0.5 block truncate text-[12.5px] text-smoke transition-colors duration-300 group-hover:text-mist">
                                {social.note}
                              </span>
                            </span>
                          </span>
                          <ArrowUpRight
                            size={17}
                            strokeWidth={1.7}
                            className="shrink-0 text-smoke transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                            aria-hidden="true"
                          />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Form */}
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal delay={0.12}>
              <div className="relative overflow-hidden rounded-[1.75rem] border border-white/[0.09] bg-panel p-6 sm:p-8 lg:p-9">
                <div
                  className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(91,140,255,0.16),transparent_65%)]"
                  aria-hidden="true"
                />

                <div className="relative">
                  <h3 className="text-[1.45rem] font-medium tracking-[-0.03em] text-paper sm:text-[1.65rem]">
                    Start a conversation
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-smoke">
                    Share a few details and I&apos;ll get back to you.
                  </p>

                  <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="name"
                          className="mb-2 block text-[13px] font-medium text-mist"
                        >
                          Name <span className="text-accent" aria-hidden="true">*</span>
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          className="field"
                          placeholder="Your name"
                          value={values.name}
                          onChange={handleChange}
                          aria-required="true"
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'name-error' : undefined}
                        />
                        {errors.name && (
                          <p id="name-error" className="mt-2 text-[12.5px] text-[#ff9d9d]">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="mb-2 block text-[13px] font-medium text-mist"
                        >
                          Email <span className="text-accent" aria-hidden="true">*</span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          inputMode="email"
                          className="field"
                          placeholder="you@example.com"
                          value={values.email}
                          onChange={handleChange}
                          aria-required="true"
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'email-error' : undefined}
                        />
                        {errors.email && (
                          <p id="email-error" className="mt-2 text-[12.5px] text-[#ff9d9d]">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="mb-2 block text-[13px] font-medium text-mist"
                      >
                        Message <span className="text-accent" aria-hidden="true">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={6}
                        className="field resize-y"
                        placeholder="A few lines about your idea, timeline, or just a hello..."
                        value={values.message}
                        onChange={handleChange}
                        aria-required="true"
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'message-error' : undefined}
                      />
                      {errors.message && (
                        <p id="message-error" className="mt-2 text-[12.5px] text-[#ff9d9d]">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
                      <button type="submit" className="btn btn-primary group w-full sm:w-auto">
                        Send message
                        <Send
                          size={16}
                          strokeWidth={1.8}
                          className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </button>
                      <p className="max-w-[19rem] text-[12px] leading-relaxed text-smoke">
                        Opens your email app with the message ready to send. Nothing is stored
                        here.
                      </p>
                    </div>

                    <div role="status" aria-live="polite">
                      {status === 'sent' && (
                        <div className="rounded-2xl border border-accent/30 bg-accent/[0.08] px-4 py-3.5 text-[13px] leading-relaxed text-mist">
                          <span className="font-medium text-paper">Your email app should open now.</span>{' '}
                          If it doesn&apos;t, write to{' '}
                          <a
                            href={`mailto:${site.email}`}
                            className="font-medium text-accent underline decoration-accent/40 underline-offset-4 hover:text-accent-soft"
                          >
                            {site.email}
                          </a>{' '}
                          and I&apos;ll take it from there.
                        </div>
                      )}
                    </div>
                  </form>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
