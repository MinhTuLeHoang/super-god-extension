import { defineConfig } from 'vite';
import solid from 'vite-plugin-solid';
import tailwindcss from '@tailwindcss/vite';
import tsconfigPaths from 'vite-tsconfig-paths';
import { viteStaticCopy } from 'vite-plugin-static-copy';

export default defineConfig({
  root: 'src',
  base: '',
  plugins: [
    tailwindcss(),
    solid(),
    tsconfigPaths(),
    viteStaticCopy({
      targets: [
        {
          src: '../public/*',
          dest: '.',
        },
        {
          src: '../node_modules/onnxruntime-web/dist/ort-wasm-simd-threaded.jsep.mjs',
          dest: 'ort',
        },
        {
          src: '../node_modules/onnxruntime-web/dist/ort-wasm-simd-threaded.jsep.wasm',
          dest: 'ort',
        },
        {
          src: '../node_modules/tesseract.js/dist/worker.min.js',
          dest: 'tesseract',
        },
        {
          src: '../node_modules/.pnpm/tesseract.js-core@*/node_modules/tesseract.js-core/tesseract-core-lstm.wasm.js',
          dest: 'tesseract',
        },
        {
          src: '../node_modules/.pnpm/tesseract.js-core@*/node_modules/tesseract.js-core/tesseract-core-simd-lstm.wasm.js',
          dest: 'tesseract',
        },
        {
          src: '../node_modules/.pnpm/tesseract.js-core@*/node_modules/tesseract.js-core/tesseract-core-relaxedsimd-lstm.wasm.js',
          dest: 'tesseract',
        },
      ],
    }),
  ],
  build: {
    outDir: '../build',
    target: 'es2022',
    minify: 'esbuild',
    modulePreload: false,
    rollupOptions: {
      input: {
        popup: './src/shell/popup.html',
        sidepanel: './src/sidepanel/sidepanel.html',
        sw: './src/background/sw.ts',
        autoLoginContent: './src/content/autoLoginContent.ts',
      },
      output: {
        entryFileNames: (chunkInfo) => {
          if (chunkInfo.name === 'sw') return 'sw.js';
          if (chunkInfo.name === 'autoLoginContent') return 'autoLoginContent.js';
          if (chunkInfo.name === 'popup') return 'assets/popup.js';
          if (chunkInfo.name === 'sidepanel') return 'assets/sidepanel.js';
          return 'assets/[name]-[hash].js';
        },
        chunkFileNames: 'assets/chunk-[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash][extname]',
      },
    },
  },
});
