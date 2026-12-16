'use strict';
const iron=0x30393b,rust=0x753d29,black=0x15191d,white=0xffe9b4,orange=0xff4b0c,mint=0x47ffda;

const box=(...a)=>part(0,...a),oval=(...a)=>part(1,...a),tube=(...a)=>part(2,...a);
const entries=[],lights=[],wood=0x503528,brass=0x947043,stone=0x887d69;
let seed=723;
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
function bake(){
 for(let b of batches){b.world=b.a.slice(0,b.i);b.i=0}
}
function solid(X,Z,w,h,d,c,mat=0){
 box(X,h/2,Z,w,h,d,c,0,0,mat);Hotel.add(X,Z,w,d,h)
}
function crate(X,Z,w,d,h=.77,c=wood){
 solid(X,Z,w,h,d,c);
 for(let j of [-1,1]){
  box(X+j*w*.39,h/2,Z,.075,h+.015,d+.03,brass);
  box(X,h*.83,Z+j*d*.51,w,.056,.03,iron)
 }
}
