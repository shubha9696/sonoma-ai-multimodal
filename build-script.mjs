import { execSync } from 'child_process';

const env = { ...process.env, ROLLUP_NATIVE: 'false' };

execSync('npx vite build && npx esbuild server/index.ts --platform=node --packages=external --bundle --format=esm --outdir=api', { stdio: 'inherit', env });