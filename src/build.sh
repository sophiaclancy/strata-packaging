#!/bin/sh
# rebuilds index.html from src. run `npm install` once first
cd "$(dirname "$0")"
npx esbuild main.js --bundle --minify --format=iife --outfile=.bundle.js --log-level=warning || exit 1
node -e "const f=require('fs');f.writeFileSync('../index.html',f.readFileSync('page.html','utf8').replace('/*BUNDLE*/',()=>f.readFileSync('.bundle.js','utf8')))"
rm .bundle.js
