import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'tsup';

function prependUseClient(files: string[]) {
  const directive = '"use client";\n';
  for (const file of files) {
    const filePath = resolve(file);
    const content = readFileSync(filePath, 'utf8');
    if (!content.startsWith('"use client"') && !content.startsWith("'use client'")) {
      writeFileSync(filePath, directive + content, 'utf8');
    }
  }
}

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  dts: {
    resolve: true,
    compilerOptions: {
      incremental: false,
    },
  },
  sourcemap: true,
  clean: true,
  treeshake: true,
  splitting: false,
  external: ['react', 'react-dom', 'react/jsx-runtime'],
  async onSuccess() {
    prependUseClient(['dist/index.js', 'dist/index.cjs']);
  },
});
