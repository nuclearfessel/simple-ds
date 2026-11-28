import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import dts from 'vite-plugin-dts'

const repoRoot = path.resolve(__dirname, '../..')

export default defineConfig({
  plugins: [
    react(),
    dts({
      include: ['../../src/components/**/*.tsx', '../../src/components/**/*.ts'],
      exclude: ['**/*.stories.tsx', '**/_icons.tsx'],
      entryRoot: path.resolve(repoRoot, 'src/components'),
      outDir: 'dist',
      rollupTypes: false,
      insertTypesEntry: true,
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(repoRoot, 'src'),
    },
  },
  build: {
    lib: {
      entry: path.resolve(repoRoot, 'src/components/index.ts'),
      name: 'SimpleDS',
      formats: ['es'],
      fileName: () => 'simple-ds.js',
    },
    rollupOptions: {
      external: [
        'react',
        'react-dom',
        'react/jsx-runtime',
        '@nuclearfessel/simple-ds-tokens',
        'lucide-react',
      ],
      output: {
        assetFileNames: 'simple-ds.[ext]',
      },
    },
    cssCodeSplit: false,
    sourcemap: true,
    emptyOutDir: true,
  },
})
