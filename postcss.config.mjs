// Tailwind via PostCSS works with both Turbopack (default) and webpack
// (used locally on machines where Smart App Control blocks the native compiler).
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
