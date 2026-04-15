/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    tailwindcss: {},  // processes Tailwind utility classes
    autoprefixer: {}, // adds vendor prefixes for cross-browser support
  },
};

module.exports = config;
