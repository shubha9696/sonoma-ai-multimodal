#!/bin/bash
ROLLUP_NATIVE=false npx vite build && npx esbuild server/index.ts --platform=node --packages=external --bundle --format=esm --outdir=api
