import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base relativa: funciona no GitHub Pages em qualquer nome de repositório (a navegação usa #/)
export default defineConfig({ plugins: [react()], base: './' });
