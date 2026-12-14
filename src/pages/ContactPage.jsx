import { useState } from 'react';
import { Mail, Send } from 'lucide-react';
import Seo from '../components/seo/Seo';
import Button from '../components/ui/Button';
import { SITE } from '../config/site';

const inputClass =
  'w-full rounded-xl border border-line bg-surface px-4 text-sm text-ink placeholder:text-ink-4 transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20';

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`BreezeKit message from ${data.get('name')}`);
    const body = encodeURIComponent(`${data.get('message')}\n\n— ${data.get('name')} (${data.get('email')})`);
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <>
      <Seo
        title="Contact Us | BreezeKit"
        description="Contact the BreezeKit team. Report a bug, suggest a new free online tool or ask a question."
        path="/contact"
      />
      <section className="container-tool pf-fade-up max-w-3xl py-14 sm:py-20">
        <h1 className="text-3xl font-extrabold text-ink sm:text-4xl">Contact us</h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-2">
          Found a bug, have an idea for a new tool, or just want to say hi? Send us a message.
        </p>

        <a
          href={`mailto:${SITE.email}`}
          className="card mt-8 inline-flex items-center gap-3 px-5 py-3.5 text-sm font-medium text-ink transition-colors hover:border-brand/50"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-soft text-brand">
            <Mail size={18} />
          </span>
          {SITE.email}
        </a>

        <form onSubmit={onSubmit} className="card mt-8 space-y-5 p-6 sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="c-name" className="mb-2 block text-sm font-medium text-ink-2">
                Name
              </label>
              <input id="c-name" name="name" required className={`${inputClass} h-11`} placeholder="Your name" />
            </div>
            <div>
              <label htmlFor="c-email" className="mb-2 block text-sm font-medium text-ink-2">
                Email
              </label>
              <input id="c-email" name="email" type="email" required className={`${inputClass} h-11`} placeholder="you@example.com" />
            </div>
          </div>
          <div>
            <label htmlFor="c-message" className="mb-2 block text-sm font-medium text-ink-2">
              Message
            </label>
            <textarea
              id="c-message"
              name="message"
              required
              rows={6}
              className={`${inputClass} py-3`}
              placeholder="How can we help?"
            />
          </div>
          <Button type="submit" size="lg">
            <Send size={18} /> Send message
          </Button>
          {sent && (
            <p role="status" className="rounded-xl bg-ok-soft p-3 text-sm text-ok-ink">
              Your email app should open with the message ready to send. If it did not, write to {SITE.email} directly.
            </p>
          )}
        </form>
      </section>
    </>
  );
}
