const Loader = ({ label }: { label?: string }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-6">
      <div className="h-10 w-10 rounded-full border-4 border-brand-400 border-t-transparent animate-spin" />
      {label && <p className="text-sm text-slate-300">{label}</p>}
    </div>
  );
};

export default Loader;
