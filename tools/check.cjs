'use strict';
const {readdirSync} = require('node:fs');
const {spawnSync} = require('node:child_process');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
for (const test of readdirSync(path.join(root,'tests')).filter(n=>n.endsWith('.cjs')).sort()) {
  const result=spawnSync(process.execPath,[path.join(root,'tests',test)],{cwd:root,stdio:'inherit'});
  if (result.error) throw result.error;
  if (result.status!==0) process.exit(result.status??1);
}
