'use strict';
let masterGain;
function sound(f,end,d,v,rough=false){
 if(!ac)return;let a=rough?ac.createBufferSource():ac.createOscillator(),g=ac.createGain();
 if(rough)a.buffer=noise;else{a.type='triangle';a.frequency.value=f;a.frequency.exponentialRampToValueAtTime(end,ac.currentTime+d)}
 g.gain.value=v;g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+d);a.connect(g);g.connect(masterGain);a.start();a.stop(ac.currentTime+d)
}
// A transient, a short low thump and two quiet room reflections.
function reportSound(i){
 if(!ac)return;
 const now=ac.currentTime;
 function layer(start,len,hz,level,kind){
  const src=ac.createBufferSource(),filter=ac.createBiquadFilter(),gain=ac.createGain();
  src.buffer=noise;filter.type=kind;filter.frequency.setValueAtTime(hz,start);
  filter.frequency.exponentialRampToValueAtTime(hz*.24,start+len);
  gain.gain.setValueAtTime(level,start);
  gain.gain.exponentialRampToValueAtTime(.0001,start+len);
  src.connect(filter);filter.connect(gain);gain.connect(masterGain);
  src.start(start,random()*.4);src.stop(start+len)
 }
 layer(now,.07,[7100,9600,11200][i],.31,'highpass');
 layer(now,[.32,.21,.18][i],[1350,1880,2540][i],.48,'lowpass');
 layer(now+.068,.32,2070,.068,'bandpass');
 layer(now+.134,.38,1210,.039,'lowpass');
 sound([135,159,194][i],34,.21,.28)
}
