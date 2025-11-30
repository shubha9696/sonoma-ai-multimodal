import fs from 'fs';
import path from 'path';

const rollupPath = path.join(process.cwd(), 'node_modules', 'rollup', 'dist', 'native.js');
if (fs.existsSync(rollupPath)) {
  let content = fs.readFileSync(rollupPath, 'utf8');
  // Replace the entire requireWithFriendlyError call with null exports
  content = content.replace(
    /const \{ parse, parseAsync, xxhashBase64Url, xxhashBase36, xxhashBase16 \} = requireWithFriendlyError\((.*?)\);/s,
    'const { parse, parseAsync, xxhashBase64Url, xxhashBase36, xxhashBase16 } = { parse: () => {}, parseAsync: async () => {}, xxhashBase64Url: () => {}, xxhashBase36: () => {}, xxhashBase16: () => {} };'
  );
  fs.writeFileSync(rollupPath, content);
  console.log('Rollup native module patched successfully.');
} else {
  console.log('Rollup native.js not found.');
}