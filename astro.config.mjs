import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  integrations: [react()],
  // Loads the next page while the pointer is still on its link, so the transition starts at once.
  prefetch: { prefetchAll: true },
  // Hides the floating Astro bar that shows while developing.
  devToolbar: { enabled: false },
});
