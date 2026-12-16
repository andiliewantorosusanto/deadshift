'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = name => fs.readFileSync(__dirname + '/../src/' + name + '.js', 'utf8');
const {weapons, types, floors, layouts} = vm.runInNewContext(
  ['content/weapons', 'content/zombies', 'content/campaign', 'maps/lobby',
   'maps/interiors', 'maps/roof', 'maps/layouts'].map(source).join('\n') +
  '\n;({weapons, types, floors, layouts})'
);

function checkRecords(records, numeric) {
  const ids = new Set();
  for (const record of records) {
    assert.match(record.id, /^[a-z][a-z0-9-]*$/);
    assert(!ids.has(record.id), 'Duplicate ID ' + record.id);
    ids.add(record.id);
    assert(record.name?.trim(), record.id + ' needs a display name');
    for (const key of numeric.split(' ')) {
      assert(Number.isFinite(record[key]), record.id + ' invalid ' + key);
    }
  }
}
checkRecords(weapons,'cost capacity period power speed pack swap offsetX offsetY focusY kick accent');
checkRecords(types,'hp pace height skin uniform build damage lean firstFloor');
assert.equal(weapons[2].id,'glock');
assert.equal(weapons[3].id,'knife');
assert(weapons.length<=9,'Extend shop hotkeys before adding a tenth item');
for (const w of weapons) {
  assert(w.details && w.mode && w.modifier, w.id + ' needs shop copy');
  assert(w.swap>.268 && w.power>0 && w.period>0, w.id);
  assert(w.cost>=0 && Number.isInteger(w.cost*.6), w.id + ' requires whole-point resale');
  if (w.id!=='knife') assert(w.capacity>0 && w.pack>0 && w.speed>0, w.id);
}
for (const t of types) {
  assert(t.hp>0 && t.pace>0 && t.height>0 && t.build>0 && t.damage>0, t.id);
  assert(Number.isInteger(t.uniform) && t.uniform>=0 && t.uniform<=3, t.id);
  assert(Number.isInteger(t.firstFloor) && t.firstFloor>0 && t.firstFloor<floors.length,t.id);
}
assert(types.some(t=>t.firstFloor===1));
assert.equal(floors[1].layout,'lobby');
assert.equal(floors.at(-1).tasks.at(-1)[0],'board');
const timed = new Set(['hold','gate','rest','survive','hunt']);
const kinds = new Set([...timed,'walk','jump','lift','take','drop','board']);
for (const [i,f] of floors.entries()) {
  if (!i) continue;
  assert(f.title && f.tasks.length && typeof layouts[f.layout]?.build==='function', 'Invalid floor '+i);
  assert(Number.isFinite(layouts[f.layout].light), f.layout);
  for (const [kind,x,z,label,value] of f.tasks) {
    assert(kinds.has(kind) && label && Math.abs(x)<16 && Math.abs(z)<16, f.title+' '+kind);
    if (timed.has(kind)) assert(value>0, f.title+' needs a duration or count');
  }
}
console.log(weapons.length+' items, '+types.length+' infected and '+(floors.length-1)+' floors checked.');
