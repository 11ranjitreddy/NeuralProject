const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-slate-950/90">
      <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-6 px-6 py-8 md:flex-row md:items-center">
        <div className="text-left">
          <p className="text-sm text-slate-400">NeuroVision Platform</p>
          <p className="text-xs text-slate-500">
            Secure AI diagnostics for clinical workflows.
          </p>
        </div>
        <div className="flex gap-6 text-xs text-slate-400">
          <span>Privacy</span>
          <span>Security</span>
          <span>Support</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
