/** @type {import('tailwindcss').Config} */

// helper to support `/[opacity]` like bg-primary-500/80
const withOpacity = (cssVar) => ({ opacityValue }) =>
  opacityValue === undefined
    ? `rgb(var(${cssVar}) / 1)`
    : `rgb(var(${cssVar}) / ${opacityValue})`;


module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  withOpacity("--color-primary-50"),
          100: withOpacity("--color-primary-100"),
          200: withOpacity("--color-primary-200"),
          300: withOpacity("--color-primary-300"),
          400: withOpacity("--color-primary-400"),
          500: withOpacity("--color-primary-500"),
          600: withOpacity("--color-primary-600"),
          700: withOpacity("--color-primary-700"),
          800: withOpacity("--color-primary-800"),
          900: withOpacity("--color-primary-900"),
          on:  withOpacity("--color-on-primary"),
        },
        accent: {
          50:  withOpacity("--color-accent-50"),
          100: withOpacity("--color-accent-100"),
          200: withOpacity("--color-accent-200"),
          300: withOpacity("--color-accent-300"),
          400: withOpacity("--color-accent-400"),
          500: withOpacity("--color-accent-500"),
          600: withOpacity("--color-accent-600"),
          700: withOpacity("--color-accent-700"),
          800: withOpacity("--color-accent-800"),
          900: withOpacity("--color-accent-900"),
          on:  withOpacity("--color-on-accent"),
        },
        warn: {
          500: withOpacity("--color-warn-500"),
          on:  withOpacity("--color-on-warn"),
        },
      },
    },
  },
  plugins: [],
}

