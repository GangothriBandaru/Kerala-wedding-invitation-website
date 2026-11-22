import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Assets live in the user's own `Assets/` folder and are discovered at build
// time via import.meta.glob (see src/data/assets.js). No publicDir copying.
export default defineConfig({
  plugins: [react()],
  publicDir: false,
});
