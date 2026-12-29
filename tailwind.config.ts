import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./client/index.html", "./client/src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    // All values come from client/src/styles/design-tokens.css.
    // fontSize and fontWeight replace Tailwind's scales, so unapproved sizes do not exist.
    fontSize: {
      xs: ["var(--dx-text-xs)", { lineHeight: "var(--dx-leading-16)" }],
      sm: ["var(--dx-text-sm)", { lineHeight: "var(--dx-leading-20)" }],
      base: ["var(--dx-text-base)", { lineHeight: "var(--dx-leading-24)" }],
      lg: ["var(--dx-text-lg)", { lineHeight: "var(--dx-leading-28)" }],
      xl: ["var(--dx-text-xl)", { lineHeight: "var(--dx-leading-32)" }],
      "2xl": ["var(--dx-text-2xl)", { lineHeight: "var(--dx-leading-48)" }],
      "3xl": ["var(--dx-text-3xl)", { lineHeight: "var(--dx-leading-69)" }],
    },
    fontWeight: {
      normal: "var(--dx-font-normal)",
      medium: "var(--dx-font-medium)",
      semibold: "var(--dx-font-semibold)",
      bold: "var(--dx-font-bold)",
    },
    extend: {
      lineHeight: {
        "4": "var(--dx-leading-16)",
        "5": "var(--dx-leading-20)",
        "6": "var(--dx-leading-24)",
        "7": "var(--dx-leading-28)",
        "8": "var(--dx-leading-32)",
      },
      spacing: {
        // Tailwind's own steps whose pixel value is on the approved scale.
        "0.5": "var(--dx-space-1)",
        "1": "var(--dx-space-2)",
        "2": "var(--dx-space-3)",
        "3": "var(--dx-space-4)",
        "4": "var(--dx-space-6)",
        "5": "var(--dx-space-7)",
        "6": "var(--dx-space-8)",
        "8": "var(--dx-space-9)",
        "10": "var(--dx-space-10)",
        "12": "var(--dx-space-12)",
        "16": "var(--dx-space-13)",
        "20": "var(--dx-space-15)",
        // The full approved scale by token number: dx-1 is space-1, dx-18 is space-18.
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
        DEFAULT: "var(--dx-radius-sm)",
        sm: "var(--dx-radius-sm)",
        md: "var(--dx-radius-md)",
        lg: "var(--dx-radius-lg)",
        xl: "var(--dx-radius-xl)",
        "2xl": "var(--dx-radius-2xl)",
        full: "var(--dx-radius-full)",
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
