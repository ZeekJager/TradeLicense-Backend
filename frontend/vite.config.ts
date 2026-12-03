import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

export default defineConfig(({ mode }) => {
  // VITE_API_PROXY can be set in the shell or in .env.local to point the dev proxy at another backend port.
  const env = loadEnv(mode, fileURLToPath(new URL('.', import.meta.url)), '');
  const apiTarget = env.VITE_API_PROXY ?? 'http://localhost:8080';

  return {
    plugins: [react()],
    server: {
      port: Number(env.PORT ?? 5173),
      proxy: { '/api': apiTarget }
    },
    preview: {
      proxy: { '/api': apiTarget }
    },
    test: {
      environment: 'jsdom',
      setupFiles: './src/test/setup.ts'
    }
  };
});
