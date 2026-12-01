import { defineConfig } from 'astro/config';

// English lives at the root (/, /isos, /flash); every other language gets a
// prefix (/es/, /fr/, /it/, /de/).
export default defineConfig({
  site: 'https://downloads-os.inled.es',
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es', 'fr', 'it', 'de'],
    routing: {
      prefixDefaultLocale: false,
      redirectToDefaultLocale: false
    }
  }
});
