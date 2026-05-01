import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Sora", "sans-serif"]
      },
      colors: {
        brand: {
          50: "#eff6ff",
          100: "#dbeafe",
          200: "#bfdbfe",
          300: "#93c5fd",
          400: "#60a5fa",
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8",
          800: "#1e40af",
          900: "#1e3a8a"
        },
        midnight: {
          500: "#0f172a",
          600: "#0b1120",
          700: "#070b14"
        },
        aurora: {
          500: "#22d3ee",
          600: "#0ea5e9",
          700: "#0284c7"
        }
      },
      boxShadow: {
        glow: "0 0 45px rgba(14, 165, 233, 0.35)",
        card: "0 20px 60px rgba(15, 23, 42, 0.45)"
      },
      backgroundImage: {
        "hero-gradient": "radial-gradient(circle at top left, rgba(59,130,246,0.45), transparent 45%), radial-gradient(circle at 60% 10%, rgba(34,211,238,0.3), transparent 50%), linear-gradient(135deg, #020617 0%, #0f172a 45%, #0b1120 100%)",
        "glass-gradient": "linear-gradient(120deg, rgba(15,23,42,0.7), rgba(15,23,42,0.35))"
      }
    }
  },
  plugins: []
} satisfies Config;
