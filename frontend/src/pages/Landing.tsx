import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import AnimatedBackground from "../components/AnimatedBackground";

const features = [
  {
    title: "Clinical-grade CNN",
    description:
      "Deep convolutional models trained on curated MRI sequences for robust tumor classification."
  },
  {
    title: "Secure patient workflow",
    description:
      "JWT authentication, encrypted storage, and audit logs for every prediction event."
  },
  {
    title: "Realtime analytics",
    description:
      "Dashboard insights with accuracy trends, scan counts, and model confidence monitoring."
  }
];

const Landing = () => {
  return (
    <section className="relative min-h-[calc(100vh-88px)] overflow-hidden bg-hero-gradient">
      <AnimatedBackground />
      <div className="relative mx-auto grid max-w-[1600px] items-center gap-14 px-6 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl font-semibold leading-tight text-white md:text-6xl lg:text-7xl"
          >
            AI-Based Brain Tumor Detection Platform
          </motion.h1>
          <p className="mt-6 text-lg text-slate-300">
            Delivering instant MRI insights with enterprise-grade security,
            adaptive AI, and a premium clinical experience.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <NavLink
              to="/signup"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-aurora-500"
            >
              Start Diagnosis
            </NavLink>
            <NavLink
              to="/dashboard"
              className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-aurora-500"
            >
              View Dashboard
            </NavLink>
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="absolute -top-6 left-8 h-24 w-24 rounded-full bg-aurora-500/40 blur-2xl" />
          <div className="glass-panel relative rounded-3xl p-8 md:p-10">
            <div className="gradient-ring absolute -right-10 -top-10 h-32 w-32 rounded-full blur-xl" />
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
              Live Diagnostics
            </p>
            <h3 className="mt-3 text-2xl font-semibold text-white">
              Confidence-ready AI output
            </h3>
            <p className="mt-4 text-sm text-slate-300">
              Upload MRI scans, visualize prediction confidence, and track patient
              history in a single secure workspace.
            </p>
            <div className="mt-6 grid gap-4">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4"
                >
                  <p className="text-sm font-semibold text-white">
                    {feature.title}
                  </p>
                  <p className="mt-2 text-xs text-slate-400">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Landing;
