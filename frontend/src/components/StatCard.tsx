interface StatCardProps {
  title: string;
  value: string;
  trend: string;
}

const StatCard = ({ title, value, trend }: StatCardProps) => {
  return (
    <div className="glass-panel rounded-2xl p-6">
      <p className="text-sm uppercase tracking-widest text-slate-400">{title}</p>
      <h3 className="mt-3 text-3xl font-semibold text-white">{value}</h3>
      <p className="mt-2 text-sm text-aurora-500">{trend}</p>
    </div>
  );
};

export default StatCard;
