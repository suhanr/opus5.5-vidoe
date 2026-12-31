#!/bin/bash
# WEB = folder that holds node_modules (three, harfbuzzjs, esbuild)
cd "$(dirname "$0")"; NODE_PATH=$WEB/node_modules $WEB/node_modules/.bin/esbuild main.js --bundle --format=esm --external:module --outfile=$WEB/b.js --log-level=warning
