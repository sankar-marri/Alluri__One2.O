import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Keep Vite separate from VS Code Live Server, which commonly uses 5500.
    // React/TypeScript entry points must be served through Vite's transforms.
    port: 5173,
    strictPort: true,
    host: true,
    open: false
  }
});
