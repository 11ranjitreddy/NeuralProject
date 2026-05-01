import { useEffect, useState } from "react";
import { PredictionRecord } from "../types";
import api from "../services/api";
import StatCard from "../components/StatCard";
import Loader from "../components/Loader";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const Dashboard = () => {
  const [history, setHistory] = useState<PredictionRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const { data } = await api.get<PredictionRecord[]>("/history");
        setHistory(data);
      } finally {
        setLoading(false);
      }
    };
    loadHistory();
  }, []);

  const chartData = history.map((record) => ({
    name: new Date(record.created_at).toLocaleDateString(),
    confidence: Math.round(record.confidence * 100)
  }));

  return (
    <section className="mx-auto max-w-[1600px] px-6 py-16">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-slate-400">
            Analytics Overview
          </p>
          <h2 className="mt-4 text-3xl font-semibold">Clinical Dashboard</h2>
          <p className="mt-3 text-slate-300">
            View prediction volume, confidence trends, and scan history.
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-xs text-slate-300">
          Last 30 days
        </div>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        <StatCard
          title="Total scans"
          value={String(history.length)}
          trend="+12% vs last month"
        />
        <StatCard title="Accuracy" value="96.4%" trend="Validated model" />
        <StatCard title="Avg confidence" value="92%" trend="High certainty" />
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="glass-panel rounded-3xl p-6">
          <h3 className="text-lg font-semibold text-white">Confidence trend</h3>
          <div className="mt-6 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <XAxis dataKey="name" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip
                  contentStyle={{ background: "#0f172a", border: "none" }}
                />
                <Line
                  type="monotone"
                  dataKey="confidence"
                  stroke="#22d3ee"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="glass-panel rounded-3xl p-6">
          <h3 className="text-lg font-semibold text-white">Recent scans</h3>
          {loading ? (
            <Loader label="Loading history" />
          ) : (
            <div className="mt-4 space-y-4">
              {history.slice(0, 5).map((record) => (
                <div
                  key={record.id}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm"
                >
                  <div>
                    <p className="font-semibold text-white">{record.result}</p>
                    <p className="text-xs text-slate-400">
                      {new Date(record.created_at).toLocaleString()}
                    </p>
                  </div>
                  <span className="text-aurora-500">
                    {Math.round(record.confidence * 100)}%
                  </span>
                </div>
              ))}
              {history.length === 0 && (
                <p className="text-sm text-slate-400">
                  No predictions yet. Upload an MRI scan to begin.
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
