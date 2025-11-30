const { execSync } = require('child_process');

process.env.ROLLUP_NATIVE = 'false';

execSync('vite build && esbuild server/index.ts --platform=node --packages=external --bundle --format=esm --outdir=api', { stdio: 'inherit' });