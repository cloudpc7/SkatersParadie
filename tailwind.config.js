/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./src/**/*.{js,jsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    // Spacing tokens: 4 / 8 / 16 / 24 / 32 / 48 / 64 only.
    spacing: {
      0: "0px",
      4: "4px",
      8: "8px",
      16: "16px",
      24: "24px",
      32: "32px",
      48: "48px",
      64: "64px",
    },
    borderRadius: {
      none: "0px",
      sm: "4px",
      md: "8px",
      lg: "16px",
      full: "9999px",
    },
    fontSize: {
      caption: ["16px", { lineHeight: "24px" }],
      body: ["16px", { lineHeight: "24px" }],
      title: ["24px", { lineHeight: "32px" }],
      display: ["32px", { lineHeight: "40px" }],
    },
    extend: {
      colors: {
        gray: {
          100: "var(--color-gray-100)",
          200: "var(--color-gray-200)",
          300: "var(--color-gray-300)",
          400: "var(--color-gray-400)",
          500: "var(--color-gray-500)",
          600: "var(--color-gray-600)",
          700: "var(--color-gray-700)",
          800: "var(--color-gray-800)",
          900: "var(--color-gray-900)",
        },
        primary: {
          100: "var(--color-primary-100)",
          200: "var(--color-primary-200)",
          300: "var(--color-primary-300)",
          400: "var(--color-primary-400)",
          500: "var(--color-primary-500)",
          600: "var(--color-primary-600)",
          700: "var(--color-primary-700)",
          800: "var(--color-primary-800)",
          900: "var(--color-primary-900)",
        },
      },
      fontFamily: {
        sans: ["Inter_400Regular", "system-ui", "sans-serif"],
        "sans-medium": ["Inter_500Medium", "system-ui", "sans-serif"],
        display: ["SpaceGrotesk_700Bold", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
