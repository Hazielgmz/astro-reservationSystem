/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        "on-primary-fixed-variant": "#00458e",
        "surface": "#f9f9ff",
        "on-secondary-fixed": "#001b3e",
        "surface-container": "#ecedf6",
        "surface-container-high": "#e6e8f1",
        "secondary-container": "#b9cffd",
        "surface-variant": "#e1e2eb",
        "on-tertiary": "#ffffff",
        "tertiary-container": "#af4900",
        "surface-bright": "#f9f9ff",
        "inverse-primary": "#aac7ff",
        "on-error": "#ffffff",
        "surface-tint": "#005cba",
        "on-surface-variant": "#414753",
        "on-secondary": "#ffffff",
        "tertiary-fixed-dim": "#ffb692",
        "tertiary-fixed": "#ffdbcb",
        "on-primary-fixed": "#001b3e",
        "primary-container": "#0066cc",
        "surface-container-highest": "#e1e2eb",
        "secondary": "#495f87",
        "secondary-fixed": "#d7e3ff",
        "on-secondary-container": "#425880",
        "outline-variant": "#c1c6d5",
        "surface-container-low": "#f2f3fc",
        "primary-fixed-dim": "#aac7ff",
        "surface-dim": "#d8d9e2",
        "on-surface": "#191c22",
        "error": "#ba1a1a",
        "outline": "#727784",
        "on-secondary-fixed-variant": "#30476d",
        "on-tertiary-fixed": "#341100",
        "on-background": "#191c22",
        "background": "#f9f9ff",
        "error-container": "#ffdad6",
        "surface-container-lowest": "#ffffff",
        "on-tertiary-container": "#ffe3d6",
        "tertiary": "#883700",
        "on-tertiary-fixed-variant": "#793000",
        "inverse-surface": "#2e3037",
        "inverse-on-surface": "#eff0f9",
        "on-primary": "#ffffff",
        "on-error-container": "#93000a",
        "primary-fixed": "#d7e3ff",
        "on-primary-container": "#dfe8ff",
        "primary": "#004e9f",
        "secondary-fixed-dim": "#b0c7f5",
        "brand-dark": "#272729",
        "brand-parchment": "#f5f5f7"
      },
      borderRadius: {
        DEFAULT: "1rem",
        lg: "2rem",
        xl: "3rem",
        full: "9999px"
      },
      spacing: {
        "section-padding-y": "120px",
        "max-width": "1200px",
        "unit": "8px",
        "margin-mobile": "20px",
        "gutter": "24px"
      },
      fontFamily: {
        "display-lg": ["Inter", "sans-serif"],
        "display-md": ["Inter", "sans-serif"],
        "body": ["Inter", "sans-serif"],
        "button-large": ["Inter", "sans-serif"],
        "subtitle": ["Inter", "sans-serif"],
        "utility": ["Inter", "sans-serif"],
        "hero-display": ["Inter", "sans-serif"]
      },
      fontSize: {
        "display-lg": ["40px", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "600" }],
        "display-md": ["34px", { lineHeight: "1.2", letterSpacing: "-0.01em", fontWeight: "600" }],
        "body": ["17px", { lineHeight: "1.47", letterSpacing: "-0.374px", fontWeight: "400" }],
        "button-large": ["18px", { lineHeight: "1", fontWeight: "300" }],
        "subtitle": ["28px", { lineHeight: "1.3", fontWeight: "400" }],
        "utility": ["14px", { lineHeight: "1.4", fontWeight: "400" }],
        "hero-display": ["56px", { lineHeight: "1.1", letterSpacing: "-0.28px", fontWeight: "600" }]
      },
      boxShadow: {
        "product": "rgba(0,0,0,0.22) 3px 5px 30px"
      }
    }
  },
  plugins: []
}
