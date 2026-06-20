/**
 * Explicit PostCSS config.
 *
 * This project uses plain CSS + CSS Modules — no Tailwind. Declaring this config
 * is intentional and important: it stops PostCSS/Next from searching PARENT
 * directories for a config. Without it, a `postcss.config.*` sitting in a parent
 * folder (e.g. another project in your Downloads or home directory) gets picked
 * up and tries to load `tailwindcss`, which isn't installed here — producing
 * "Cannot find module 'tailwindcss'".
 *
 * We keep `autoprefixer` so vendor prefixes (e.g. -webkit-backdrop-filter for
 * Safari) are still added automatically.
 */
const config = {
  plugins: {
    autoprefixer: {},
  },
};

export default config;
