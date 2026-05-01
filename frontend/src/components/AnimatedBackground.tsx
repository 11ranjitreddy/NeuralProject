import { motion } from "framer-motion";

const AnimatedBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute -top-32 -left-32 h-80 w-80 rounded-full bg-brand-500/20 blur-3xl" />
      <div className="absolute top-40 right-10 h-64 w-64 rounded-full bg-aurora-500/20 blur-3xl" />
      <motion.div
        className="absolute bottom-0 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-brand-700/30 blur-3xl"
        animate={{ y: [0, -30, 0], scale: [1, 1.05, 1] }}
        transition={{ duration: 12, repeat: Infinity }}
      />
    </div>
  );
};

export default AnimatedBackground;
