'use strict';
// Run the actual browser entry point with graphics, DOM and clock stand-ins.
// This checks execution order and runtime state, not GPU pixels or performance.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root,file),'utf8');
const noop = () => {};
const loaded = new Set();
let draws = 0;
const gl = new Proxy({
  getShaderParameter:()=>true, getProgramParameter:()=>true,
  drawArraysInstanced(){ draws++ },
  bufferData(target, data){
    if (data instanceof Float32Array) assert(data.every(Number.isFinite),'Non-finite geometry');
  }
}, {get:(o,k)=>o[k]??noop});
const canvas = new Proxy({createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>o[k]??noop});
const elements = {};
function node(){
  return {getContext:type=>type==='webgl2'?gl:canvas, style:{}, classList:{add:noop}};
}
const document = {
  createElement:node,
  getElementById:id=>elements[id]??=node(),
  body:{appendChild(script){
    const file=script.src.split('?')[0];
    assert(!loaded.has(file),'Duplicate script '+file);
    loaded.add(file);
    vm.runInContext(read(file),ctx,{filename:file});
  }}
};
document.getElementById('title').textContent='DEADSHIFT';
const ctx=vm.createContext({
  document,window:{},console,assert,TextDecoder,innerWidth:1280,innerHeight:720,devicePixelRatio:1,
  addEventListener:noop,requestAnimationFrame:noop,
  Image:class {decode(){assert(fs.existsSync(path.join(root,this.src)))}},
  fetch:async url=>({ok:true,arrayBuffer:async()=>Uint8Array.from(fs.readFileSync(path.join(root,url.split('?')[0]))).buffer})
});
const inline=read('index.html').match(/<script>([\s\S]*?)<\/script>/)[1];
vm.runInContext(inline,ctx);
function scripts(dir){
  return fs.readdirSync(path.join(root,dir),{withFileTypes:true}).flatMap(e=>{
    const name=dir+'/'+e.name;
    return e.isDirectory()?scripts(name):name.endsWith('.js')?[name]:[];
  });
}
assert.deepEqual(loaded,new Set(scripts('src')),'Check the index.html script list');
setImmediate(()=>{
  assert.equal(elements.start.disabled,false,elements.err?.textContent);
  assert(draws>0);
  vm.runInContext(`
    reset();playing=true;render();
    onkeydown({code:'KeyF'});assert(!flashlight);onkeydown({code:'KeyF'});
    for(let i=1;i<floors.length;i++){
      Tower.enter(i);render();
      for(let j=0;j<70;j++)step(.03);
      render();
      assert(batches.every(b=>b.world.length<b.a.length));
      if(Tower.rest){
        onkeydown({code:'KeyB'});assert(Shop.open);tick(i*40000+1000);
        for(let t=1050;Shop.open&&t<38000;t+=50)tick(i*40000+t);
        assert(!Shop.open&&Tower.level===i+1);
      }
    }
    Tower.index=Tower.floor.tasks.length-2;Tower.progress=Tower.duration-1;render();
    Tower.index++;render();[x,z]=Tower.goal();step(.04);assert(!playing);
    reset();playing=true;Loadout.points=1000;
    for(let i=0;i<weapons.length;i++){
      if(!Loadout.owned[i]&&Loadout.count()===Loadout.limit)Loadout.sell(Loadout.owned.findIndex((v,k)=>v&&k!==3));
      assert(Loadout.buy(i));step(.6);render();assert.equal(slot,i);
    }
  `,ctx);
  console.log(loaded.size+' browser scripts loaded. Floor and loadout smoke checks passed.');
});
