'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root,file),'utf8');
const files = ['AGENTS.md','README.md','docs/architecture.md'];
for (const topic of ['map','weapon','zombie','mechanic']) {
  const name = 'deadshift-'+topic;
  const file = '.agents/skills/'+name+'/SKILL.md';
  const doc = read(file);
  assert(doc.startsWith('---\nname: '+name+'\ndescription: '),file);
  assert.match(doc,/^description: .{30,}\n---$/m);
  assert(doc.includes('## Implementation') && doc.includes('## Verification'),file);
  assert(read('AGENTS.md').includes(file) && read('README.md').includes(file),file);
  files.push(file);
}
for (const file of files) {
  const md=read(file);
  for (const [,link] of md.matchAll(/\]\(([^)]+)\)/g)) {
    if (/^https?:/.test(link)) continue;
    assert(fs.existsSync(path.resolve(root,path.dirname(file),link)),file+' broken link '+link);
  }
  for (const [,ref] of md.matchAll(/(?:\x60|node )((?:tests|docs|src|assets|tools)\/[\w./-]+)\x60/g)) {
    assert(fs.existsSync(path.resolve(root,ref)),file+' stale path '+ref);
  }
}
console.log('Four repository skills and documentation links checked.');
