#!/usr/bin/env node
import { execSync } from 'child_process';
import { cpSync } from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

const clientEnv = { ...process.env, ROLLUP_NATIVE: '0' };

// Build client with Vite from root
console.log('Building client...');
if (process.platform === 'linux') {
  execSync('npm install @rollup/rollup-linux-x64-gnu --no-save', { stdio: 'inherit', env: clientEnv });
}
execSync('npx vite build', { stdio: 'inherit', env: clientEnv });

// Compile server services TypeScript to api/services/
const serverEnv = { ...process.env };

// Compile server services TypeScript to api/services/
console.log('Compiling server services TypeScript...');
execSync('tsc --project tsconfig.server.json', { stdio: 'inherit', env: serverEnv });

// Copy public static files to Vercel static output
console.log('Copying public files...');
cpSync('public', '.vercel/output/static', { recursive: true });

// Copy api/ directory to Vercel functions
const apiDir = join(__dirname, 'api');
const vercelFunctions = join(__dirname, '.vercel/output/functions/api');
cpSync(apiDir, vercelFunctions, { recursive: true });

console.log('Vercel build complete.');
