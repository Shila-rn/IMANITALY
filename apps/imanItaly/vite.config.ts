// اگر vite.config.ts شما alias یا پلاگین دیگری دارد، فقط بخش server را به آن اضافه کنید.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc'; // یا '@vitejs/plugin-react'
import path from 'path';

const django = { target: 'http://127.0.0.1:8000', changeOrigin: false };

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { '@': path.resolve(__dirname, './src') } },
  server: {
    proxy: { '/api': django, '/media': django },
  },
});
