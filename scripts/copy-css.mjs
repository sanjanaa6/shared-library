import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');
const dist = resolve(root, 'dist');

mkdirSync(dist, { recursive: true });
copyFileSync(resolve(root, 'src/tokens/tokens.css'), resolve(dist, 'tokens.css'));
copyFileSync(resolve(root, 'src/tokens/theme.css'), resolve(dist, 'theme.css'));
