import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./client/index.html", "./client/src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontSize: {
        "dx-xs": ["var(--dx-text-xs)", { lineHeight: "var(--dx-leading-20)" }],
        "dx-sm": ["var(--dx-text-sm)", { lineHeight: "var(--dx-leading-24)" }],
        "dx-base": ["var(--dx-text-base)", { lineHeight: "var(--dx-leading-24)" }],
        "dx-lg": ["var(--dx-text-lg)", { lineHeight: "var(--dx-leading-28)" }],
        "dx-xl": ["var(--dx-text-xl)", { lineHeight: "var(--dx-leading-32)" }],
        "dx-2xl": ["var(--dx-text-2xl)", { lineHeight: "var(--dx-leading-48)" }],
        "dx-3xl": ["var(--dx-text-3xl)", { lineHeight: "var(--dx-leading-69)" }],
      },
      spacing: {
        "dx-1": "var(--dx-space-1)",
        "dx-2": "var(--dx-space-2)",
        "dx-3": "var(--dx-space-3)",
        "dx-4": "var(--dx-space-4)",
        "dx-5": "var(--dx-space-5)",
        "dx-6": "var(--dx-space-6)",
        "dx-7": "var(--dx-space-7)",
        "dx-8": "var(--dx-space-8)",
        "dx-9": "var(--dx-space-9)",
        "dx-10": "var(--dx-space-10)",
        "dx-11": "var(--dx-space-11)",
        "dx-12": "var(--dx-space-12)",
        "dx-13": "var(--dx-space-13)",
        "dx-14": "var(--dx-space-14)",
        "dx-15": "var(--dx-space-15)",
        "dx-16": "var(--dx-space-16)",
        "dx-17": "var(--dx-space-17)",
        "dx-18": "var(--dx-space-18)",
      },
      borderRadius: {
        "dx-sm": "var(--dx-radius-sm)",
        "dx-md": "var(--dx-radius-md)",
        "dx-lg": "var(--dx-radius-lg)",
        "dx-xl": "var(--dx-radius-xl)",
        "dx-2xl": "var(--dx-radius-2xl)",
        "dx-full": "var(--dx-radius-pill)",
        lg: ".5625rem", /* 9px */
        md: ".375rem", /* 6px */
        sm: ".1875rem", /* 3px */
      },
      colors: {
        // Flat / base colors (regular buttons)
        background: "hsl(var(--background) / <alpha-value>)",
        foreground: "hsl(var(--foreground) / <alpha-value>)",
        border: "hsl(var(--border) / <alpha-value>)",
        input: "hsl(var(--input) / <alpha-value>)",
        card: {
          DEFAULT: "hsl(var(--card) / <alpha-value>)",
          foreground: "hsl(var(--card-foreground) / <alpha-value>)",
          border: "hsl(var(--card-border) / <alpha-value>)",
        },
        popover: {
          DEFAULT: "hsl(var(--popover) / <alpha-value>)",
          foreground: "hsl(var(--popover-foreground) / <alpha-value>)",
          border: "hsl(var(--popover-border) / <alpha-value>)",
        },
        primary: {
          DEFAULT: "hsl(var(--primary) / <alpha-value>)",
          foreground: "hsl(var(--primary-foreground) / <alpha-value>)",
          border: "var(--primary-border)",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary) / <alpha-value>)",
          foreground: "hsl(var(--secondary-foreground) / <alpha-value>)",
          border: "var(--secondary-border)",
        },
        muted: {
          DEFAULT: "hsl(var(--muted) / <alpha-value>)",
          foreground: "hsl(var(--muted-foreground) / <alpha-value>)",
          border: "var(--muted-border)",
        },
        accent: {
          DEFAULT: "hsl(var(--accent) / <alpha-value>)",
          foreground: "hsl(var(--accent-foreground) / <alpha-value>)",
          border: "var(--accent-border)",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive) / <alpha-value>)",
          foreground: "hsl(var(--destructive-foreground) / <alpha-value>)",
          border: "var(--destructive-border)",
        },
        ring: "hsl(var(--ring) / <alpha-value>)",
        chart: {
          "1": "hsl(var(--chart-1) / <alpha-value>)",
          "2": "hsl(var(--chart-2) / <alpha-value>)",
          "3": "hsl(var(--chart-3) / <alpha-value>)",
          "4": "hsl(var(--chart-4) / <alpha-value>)",
          "5": "hsl(var(--chart-5) / <alpha-value>)",
        },
        sidebar: {
          ring: "hsl(var(--sidebar-ring) / <alpha-value>)",
          DEFAULT: "hsl(var(--sidebar) / <alpha-value>)",
          foreground: "hsl(var(--sidebar-foreground) / <alpha-value>)",
          border: "hsl(var(--sidebar-border) / <alpha-value>)",
        },
        "sidebar-primary": {
          DEFAULT: "hsl(var(--sidebar-primary) / <alpha-value>)",
          foreground: "hsl(var(--sidebar-primary-foreground) / <alpha-value>)",
          border: "var(--sidebar-primary-border)",
        },
        "sidebar-accent": {
          DEFAULT: "hsl(var(--sidebar-accent) / <alpha-value>)",
          foreground: "hsl(var(--sidebar-accent-foreground) / <alpha-value>)",
          border: "var(--sidebar-accent-border)"
        },
        status: {
          online: "rgb(34 197 94)",
          away: "rgb(245 158 11)",
          busy: "rgb(239 68 68)",
          offline: "rgb(156 163 175)",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        serif: ["var(--font-serif)"],
        mono: ["var(--font-mono)"],
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
} satisfies Config;
