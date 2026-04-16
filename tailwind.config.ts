import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: {
          primary: "var(--color-bg-primary)",
          secondary: "var(--color-bg-secondary)",
          tertiary: "var(--color-bg-tertiary)",
          inverse: "var(--color-bg-inverse)",
        },
        accent: {
          DEFAULT: "var(--color-accent)",
          hover: "var(--color-accent-hover)",
          subtle: "var(--color-accent-subtle)",
          strong: "var(--color-accent-strong)",
          foreground: "var(--color-accent-foreground)",
        },
        border: {
          DEFAULT: "var(--color-border)",
          strong: "var(--color-border-strong)",
          subtle: "var(--color-border-subtle)",
        },
        text: {
          primary: "var(--color-text-primary)",
          secondary: "var(--color-text-secondary)",
          tertiary: "var(--color-text-tertiary)",
          inverse: "var(--color-text-inverse)",
        },
        status: {
          published: "var(--color-status-published)",
          building: "var(--color-status-building)",
          failed: "var(--color-status-failed)",
          draft: "var(--color-status-draft)",
        },
      },
      fontFamily: {
        sans: ["var(--font-work-sans)"],
        mono: ["var(--font-geist-mono)"],
      },
      borderRadius: {
        sm: "10px",
        md: "14px",
        lg: "20px",
      },
      boxShadow: {
        ambient: "0 32px 64px rgba(5, 3, 10, 0.28)",
        glow: "0 0 0 1px rgba(208, 188, 255, 0.12), 0 18px 48px rgba(52, 24, 118, 0.22)",
      },
      transitionDuration: {
        DEFAULT: "150ms",
      },
    },
  },
};

export default config;
