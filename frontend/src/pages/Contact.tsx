import { useState } from "react";

const Contact = () => {
  const [sent, setSent] = useState(false);

  return (
    <section className="mx-auto max-w-[1600px] px-6 py-16">
      <div className="grid items-start gap-10 md:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-slate-400">
            Contact Us
          </p>
          <h2 className="mt-4 text-3xl font-semibold">Contact NeuroVision</h2>
          <p className="mt-4 text-slate-300">
            Reach out for partnerships, clinical pilots, or technical support.
          </p>
        </div>
        <div className="glass-panel mx-auto w-full max-w-md rounded-3xl p-8">
          {sent ? (
            <p className="text-slate-300">Message sent. We will reach out soon.</p>
          ) : (
            <form
              onSubmit={(event) => {
                event.preventDefault();
                setSent(true);
              }}
              className="space-y-4"
            >
              <input
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-aurora-500"
                placeholder="Full name"
                required
              />
              <input
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-aurora-500"
                placeholder="Email"
                type="email"
                required
              />
              <textarea
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-aurora-500"
                placeholder="Message"
                rows={4}
                required
              />
              <button
                type="submit"
                className="w-full rounded-full bg-white px-4 py-3 text-sm font-semibold text-slate-900 transition hover:bg-aurora-500"
              >
                Send message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;
