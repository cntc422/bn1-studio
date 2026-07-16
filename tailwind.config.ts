import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: {
          DEFAULT: "#08080A",
          950: "#050506",
          900: "#0A0A0D",
          800: "#101013",
          700: "#17171B",
        },
        panel: {
          DEFAULT: "#131317",
          raised: "#1A1A1F",
          hairline: "#232328",
        },
        ink: {
          DEFAULT: "#F1F0EC",
          muted: "#94949C",
          faint: "#5B5B62",
        },
        brass: {
          DEFAULT: "#C9A063",
          50: "#F7EFE0",
          100: "#EFE0C2",
          300: "#DCBB86",
          500: "#C9A063",
          600: "#AD8248",
          700: "#8A6738",
        },
        ice: {
          DEFAULT: "#5EE6D0",
          400: "#7FEEDC",
          500: "#5EE6D0",
          600: "#39C3AD",
        },
        danger: "#E8604C",
        success: "#6FCF97",
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      boxShadow: {
        glass: "0 1px 0 0 rgba(255,255,255,0.04) inset, 0 0 0 1px rgba(255,255,255,0.03) inset, 0 20px 40px -12px rgba(0,0,0,0.55)",
        "glass-sm": "0 1px 0 0 rgba(255,255,255,0.03) inset, 0 8px 20px -8px rgba(0,0,0,0.5)",
        "glow-brass": "0 0 0 1px rgba(201,160,99,0.35), 0 0 24px -4px rgba(201,160,99,0.35)",
        "glow-ice": "0 0 0 1px rgba(94,230,208,0.3), 0 0 24px -4px rgba(94,230,208,0.35)",
      },
      backgroundImage: {
        "grain": "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E\")",
        "grid-fine": "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
      },
      backdropBlur: {
        xs: "2px",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      animation: {
        "scan": "scan 4.5s linear infinite",
        "pulse-slow": "pulse-slow 3s ease-in-out infinite",
        "spin-slow": "spin 18s linear infinite",
      },
      keyframes: {
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        "pulse-slow": {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
