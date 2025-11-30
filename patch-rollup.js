const fs = require('fs');
const path = require('path');

const rollupPath = path.join(__dirname, 'node_modules', 'rollup', 'dist', 'native.js');
if (fs.existsSync(rollupPath)) {
  let content = fs.readFileSync(rollupPath, 'utf8');
  // Replace the require with a null or false to skip loading
  content = content.replace(/const nativeModule = require\('@rollup\/rollup-win32-x64-msvc'\);/g, 'const nativeModule = null;');
  content = content.replace(/if \(nativeModule\) \{/g, 'if (false) {');
  fs.writeFileSync(rollupPath, content);
  console.log('Rollup native module patched successfully.');
} else {
  console.log('Rollup native.js not found.');
}