const About = () => {
  return (
    <section className="mx-auto max-w-[1600px] px-6 py-16">
      <div className="glass-panel rounded-3xl p-10">
        <p className="text-xs uppercase tracking-[0.4em] text-slate-400">
          Platform Story
        </p>
        <h2 className="mt-4 text-3xl font-semibold">About NeuroVision</h2>
        <p className="mt-4 text-slate-300">
          NeuroVision is a full-stack AI platform designed for clinical teams to
          interpret MRI scans with precision. The system combines advanced
          convolutional neural networks, secure data handling, and predictive
          analytics to support radiologists and researchers.
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm font-semibold text-white">Mission</p>
            <p className="mt-2 text-xs text-slate-400">
              Accelerate tumor detection with reliable AI insights.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm font-semibold text-white">Vision</p>
            <p className="mt-2 text-xs text-slate-400">
              Deliver next-gen diagnostics for every hospital.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm font-semibold text-white">Values</p>
            <p className="mt-2 text-xs text-slate-400">
              Accuracy, security, and human-centered care.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
