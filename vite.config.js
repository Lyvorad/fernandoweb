import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  root: '.',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        sobre: resolve(__dirname, 'sobre.html'),
        ambiental: resolve(__dirname, 'ambiental.html'),
        programacion: resolve(__dirname, 'programacion.html'),
        videojuegos: resolve(__dirname, 'videojuegos.html'),
        blog: resolve(__dirname, 'blog.html'),
        descargas: resolve(__dirname, 'descargas.html'),
        encuestas: resolve(__dirname, 'encuestas.html'),
        contacto: resolve(__dirname, 'contacto.html'),
        efectos: resolve(__dirname, 'efectos.html'),
      },
    },
  },
  server: {
    port: 3000,
    open: true
  }
});
